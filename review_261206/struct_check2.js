const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const EX = path.join(ROOT, 'files/extract_result');

function loadDoc(id) {
    const file = path.join(EX, `${id}extract.md`);
    if (!fs.existsSync(file)) return null;
    const body = fs.readFileSync(file, 'utf8');
    const tables = [];
    for (const b of body.split(/^### /m).slice(1)) {
        const name = b.split('\n')[0].replace(/^Table\s*\d+\s*[:：]\s*/i, '').trim();
        const jm = b.match(/```json\n([\s\S]*?)\n```/);
        if (!jm) continue;
        let data;
        try { data = JSON.parse(jm[1]); } catch (e) { continue; }
        const hdr = /表头行数[:：]\s*(\d+)/.exec(b);
        tables.push({ name, headerRows: hdr ? +hdr[1] : 1, ...data });
    }
    return tables;
}

const ALIAS = s => String(s || '').toLowerCase()
    .replace(/[\s\u3000()（）"'“”‘’:：,，.。;；\-—_/]/g, '');
function nameSim(a, b) {
    const x = ALIAS(a), y = ALIAS(b);
    if (!x || !y) return 0;
    if (x === y) return 100;
    if (x.includes(y) || y.includes(x)) return 75;
    // longest common substring ratio
    let best = 0;
    for (let i = 0; i < x.length; i++) {
        for (let j = i + 2; j <= x.length; j++) {
            const seg = x.slice(i, j);
            if (y.includes(seg) && seg.length > best) best = seg.length;
        }
    }
    return best / Math.max(x.length, y.length) * 60;
}

function headerSlice(t, rows, cols) {
    rows = Math.min(rows, t.row_count);
    cols = Math.min(cols, t.col_count);
    const cells = [];
    for (const c of t.cells) {
        if (c.row >= rows || c.col >= cols) continue;
        const colspan = Math.min(c.col + (c.colspan || 1), cols) - c.col;
        const rowspan = Math.min(c.row + (c.rowspan || 1), rows) - c.row;
        if (colspan <= 0 || rowspan <= 0) continue;
        cells.push({ text: c.text == null ? '' : String(c.text), row: c.row, col: c.col, rowspan, colspan });
    }
    return { row_count: rows, col_count: cols, cells };
}

function canonCells(cells) {
    // drop 1x1 empty cells; keep others
    return cells.filter(c => !(c.text === '' && c.rowspan === 1 && c.colspan === 1));
}
function diffCells(cur, exp) {
    const A = canonCells(cur.cells), B = canonCells(exp.cells);
    const ma = new Map(A.map(c => [[c.row, c.col].join(','), c]));
    const mb = new Map(B.map(c => [[c.row, c.col].join(','), c]));
    const diffs = [];
    for (const [k, a] of ma) {
        const b = mb.get(k);
        if (!b) { diffs.push(`多@${k}"${a.text}"`); continue; }
        if (a.text !== b.text || a.rowspan !== b.rowspan || a.colspan !== b.colspan)
            diffs.push(`异@${k} 期望"${b.text}"(${b.rowspan}x${b.colspan}) 实际"${a.text}"(${a.rowspan}x${a.colspan})`);
    }
    for (const [k, b] of mb) if (!ma.has(k)) diffs.push(`缺@${k}"${b.text}"`);
    return diffs;
}

const qs = [];
let curDoc = null;
const hints = {};
for (const raw of fs.readFileSync(path.join(ROOT, 'files/tests.md'), 'utf8').split('\n')) {
    const h = /^## ([0-9]+)\./.exec(raw.trim());
    if (h) { curDoc = h[1].replace(/^0+/, '').padStart(3, '0'); continue; }
    const q = /^- Q(\d+) \[([^\]]+)\]\s*(.*)$/.exec(raw.trim());
    if (!q) continue;
    const seg = q[2].split('/');
    const type = seg[seg.length - 1];
    const m = /\(hint:\s*(.*?)\)\s*$/.exec(q[3]);
    if (type === 'json' && q[2].includes('structure')) {
        qs.push({ id: +q[1], doc: curDoc, text: q[3].replace(/\s*\(hint:.*$/, '').trim(), hint: m ? m[1].trim() : '' });
    }
}
const cur = {};
for (const l of fs.readFileSync(path.join(__dirname, 'all_questions.tsv'), 'utf8').split('\n')) {
    if (!l.trim() || /^id\t/.test(l)) continue;
    const c = l.split('\t');
    cur[+c[0]] = c[4];
}

const CN = { 一: 1, 二: 2, 两: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9, 十: 10 };
const pickN = m => (m ? (/^\d+$/.test(m[2]) ? +m[2] : CN[m[2]] || +m[2]) : null);

for (const q of qs) {
    const tables = loadDoc(q.doc);
    if (!tables || !tables.length) { console.log(`Q${q.id} ${q.doc} 无表`); continue; }
    let curJ;
    try { curJ = JSON.parse(cur[q.id]); } catch (e) { console.log(`Q${q.id} ${q.doc} 当前JSON不可解析`); continue; }
    const rowM = /(前|第)\s*(\d+|[一二三四五六七八九十两])\s*行/.exec(q.text);
    const colM = /(前|第)\s*(\d+|[一二三四五六七八九十两])\s*[列个]/.exec(q.text);
    const whole = /整个表格/.test(q.text);

    // score all tables
    const scored = tables.map(t => ({ t, s: Math.max(nameSim(q.hint, t.name), nameSim(q.text, t.name)) }))
        .sort((a, b) => b.s - a.s);
    const results = [];
    for (const { t, s } of scored.slice(0, 3)) {
        const rows = whole ? t.row_count : (pickN(rowM) || t.headerRows);
        const cols = pickN(colM) || t.col_count;
        const exp = headerSlice(t, rows, cols);
        const d = diffCells(curJ, exp);
        results.push({ t, s, rows, cols, d });
    }
    const best = results.find(r => r.d.length === 0);
    if (best) continue;
    console.log(`\nQ${q.id} ${q.doc} 当前 ${curJ.row_count}x${curJ.col_count} | 题: ${q.text.slice(0, 60)}`);
    for (const r of results) {
        console.log(`  [表"${r.t.name.slice(0, 40)}" 匹配${r.s.toFixed(0)} 表头${r.t.headerRows}行] 期望${r.rows}x${r.cols}: ${r.d.length ? r.d.slice(0, 5).join(' | ') : '一致'}`);
    }
}
