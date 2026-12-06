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

function matchScore(a, b) {
    const norm = s => String(s || '').toLowerCase().replace(/[\s\u3000()（）:：,，.。\-—_/]/g, '');
    const x = norm(a), y = norm(b);
    if (!x || !y) return 0;
    if (x === y) return 100;
    if (x.includes(y) || y.includes(x)) return 70;
    let m = 0;
    for (const ch of new Set(x)) if (y.includes(ch)) m++;
    return m / new Set(x).size * 50;
}

function pickTable(tables, hint, text) {
    if (!tables || !tables.length) return null;
    if (tables.length === 1) return tables[0];
    let best = null, bs = 0;
    for (const t of tables) {
        const s = Math.max(matchScore(hint, t.name), matchScore(text, t.name));
        if (s > bs) { bs = s; best = t; }
    }
    return bs >= 40 ? best : tables[0];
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

function cellKey(c) { return JSON.stringify([c.text, c.row, c.col, c.rowspan, c.colspan]); }
function diffCells(a, b) {
    const A = new Map(a.cells.map(c => [[c.row, c.col].join(','), c]));
    const B = new Map(b.cells.map(c => [[c.row, c.col].join(','), c]));
    const out = [];
    for (const [k, ca] of A) {
        const cb = B.get(k);
        if (!cb) { out.push(`缺@${k}: "${ca.text}"`); continue; }
        if (cellKey(ca) !== cellKey(cb)) out.push(`异@${k}: 期望 ${JSON.stringify(cb.text)}(${cb.rowspan}x${cb.colspan}) 实际 ${JSON.stringify(ca.text)}(${ca.rowspan}x${ca.colspan})`);
    }
    for (const [k, cb] of B) if (!A.has(k)) out.push(`多@${k}: "${cb.text}"`);
    return out;
}

// questions
const qs = [];
for (const l of fs.readFileSync(path.join(__dirname, 'all_questions.tsv'), 'utf8').split('\n')) {
    if (!l.trim() || /^id\t/.test(l)) continue;
    const c = l.split('\t');
    qs.push({ id: +c[0], doc: c[1], kt: c[2], text: c[3], current: c[4] });
}
const hintById = {};
{
    // re-parse tests.md for hints
    let cur = null;
    for (const raw of fs.readFileSync(path.join(ROOT, 'files/tests.md'), 'utf8').split('\n')) {
        const h = /^## ([0-9]+)\./.exec(raw.trim());
        if (h) { cur = h[1].replace(/^0+/, '').padStart(3, '0'); continue; }
        const q = /^- Q(\d+) \[([^\]]+)\]\s*(.*)$/.exec(raw.trim());
        if (!q) continue;
        const m = /\(hint:\s*(.*?)\)\s*$/.exec(q[3]);
        hintById[+q[1]] = m ? m[1].trim() : '';
    }
}

const CN = { 一: 1, 二: 2, 两: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9, 十: 10 };
const pickN = m => (m ? (/^\d+$/.test(m[2]) ? +m[2] : CN[m[2]] || +m[2]) : null);
const cache = {};
const get = id => (id in cache ? cache[id] : (cache[id] = loadDoc(id)));

const structIssues = [], valueIssues = [];
let structOk = 0;
for (const q of qs) {
    const tables = get(q.doc);
    if (!tables) continue;
    if (q.kt === 'structure/json') {
        const t = pickTable(tables, hintById[q.id], q.text);
        if (!t) { structIssues.push([q.id, q.doc, '无表']); continue; }
        const rowM = /(前|第)\s*(\d+|[一二三四五六七八九十两])\s*行/.exec(q.text);
        const colM = /(前|第)\s*(\d+|[一二三四五六七八九十两])\s*[列个]/.exec(q.text);
        let rows, cols;
        if (/整个表格/.test(q.text)) { rows = t.row_count; cols = t.col_count; }
        else { rows = pickN(rowM) || t.headerRows; cols = pickN(colM) || t.col_count; }
        const exp = headerSlice(t, rows, cols);
        let cur;
        try { cur = JSON.parse(q.current); } catch (e) { structIssues.push([q.id, q.doc, '当前不可解析']); continue; }
        const d = diffCells(cur, exp);
        if (d.length) structIssues.push([q.id, q.doc, `${cur.row_count}x${cur.col_count} vs 期望 ${exp.row_count}x${exp.col_count}; ` + d.slice(0, 4).join('; ')]);
        else structOk++;
    } else if (q.kt === 'extract/number') {
        const v = String(q.current).trim();
        if (!/^-?\d+(\.\d+)?([eE][-+]?\d+)?$/.test(v)) continue;
        const body = fs.readFileSync(path.join(EX, `${q.doc}extract.md`), 'utf8');
        const plain = v.replace(/,/g, '');
        const variants = new Set([plain]);
        if (/^\d+\.\d+$/.test(plain)) { variants.add(plain.replace(/\.?0+$/, '')); }
        const found = [...variants].some(x => body.includes(x));
        if (!found) valueIssues.push([q.id, q.doc, v]);
    }
}

console.log(`structure OK=${structOk} issues=${structIssues.length}`);
for (const x of structIssues) console.log('  S', x[0], x[1], x[2].slice(0, 220));
console.log(`\nextract/number 数值在 extract 文本中未直接命中: ${valueIssues.length}`);
for (const x of valueIssues) console.log('  V', x[0], x[1], x[2]);
