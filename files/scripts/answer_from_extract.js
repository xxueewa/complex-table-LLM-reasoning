const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '../..');
const EX = path.join(ROOT, 'files/extract_result');

/* ---------- 1. 载入产物表格 ---------- */
function norm(s) {
    return String(s == null ? '' : s)
        .toLowerCase()
        .replace(/[‘’“”"'`]/g, '')
        .replace(/[\s\u3000]+/g, '')
        .replace(/[，,。.、；;：:！!？?（）()【】\[\]｜|－–—-]/g, '')
        .trim();
}
function aliases(text) {
    const t = String(text || '').trim();
    const out = new Set([norm(t)]);
    const noParen = t.replace(/[（(][^）)]*[）)]/g, '').trim();
    if (noParen) out.add(norm(noParen));
    const m = t.match(/[（(]([^）)]*)[）)]/);
    if (m) out.add(norm(m[1]));
    [...out].forEach(a => { if (a.length > 4) out.add(a.replace(/[^a-z0-9\u4e00-\u9fff]/g, '')); });
    [...out].filter(a => a).forEach(a => out.add(a));
    return [...out].filter(Boolean);
}
function toNumber(v) {
    if (typeof v === 'number') return v;
    let s = String(v == null ? '' : v).trim();
    if (!s) return null;
    let neg = false;
    if (/^\(.*\)$/.test(s)) { neg = true; s = s.slice(1, -1); }
    s = s.replace(/[,，\s\u3000]/g, '').replace(/[%￥¥$元]/g, '');
    if (/^\+?-?\d+(\.\d+)?(e[+-]?\d+)?$/i.test(s)) {
        const n = Number(s);
        return neg ? -n : n;
    }
    return null;
}

function loadDoc(id) {
    const file = path.join(EX, `${id}extract.md`);
    if (!fs.existsSync(file)) return null;
    const body = fs.readFileSync(file, 'utf8');
    const tables = [];
    const blocks = body.split(/^### /m).slice(1);
    for (const b of blocks) {
        const nameLine = b.split('\n')[0];
        const name = nameLine.replace(/^Table\s*\d+\s*[:：]\s*/i, '').trim();
        const jm = b.match(/```json\n([\s\S]*?)\n```/);
        if (!jm) continue;
        let data;
        try { data = JSON.parse(jm[1]); } catch (e) { continue; }
        const hdr = /表头行数[:：]\s*(\d+)/.exec(b);
        tables.push({
            name,
            headerRows: hdr ? +hdr[1] : 1,
            row_count: data.row_count,
            col_count: data.col_count,
            cells: data.cells,
        });
    }
    if (!tables.length) {
        const jm = body.match(/```json\n([\s\S]*?)\n```/);
        if (jm) {
            try {
                const d = JSON.parse(jm[1]);
                tables.push({ name: '', headerRows: 1, ...d });
            } catch (e) { /* ignore */ }
        }
    }
    tables.forEach(t => prep(t));
    return tables;
}

function prep(t) {
    t.grid = Array.from({ length: t.row_count }, () => Array(t.col_count).fill(null));
    for (const c of t.cells) {
        for (let r = c.row; r < c.row + c.rowspan; r++)
            for (let k = c.col; k < c.col + c.colspan; k++)
                if (t.grid[r] && r >= 0 && k >= 0) t.grid[r][k] = c;
    }
    t.colPath = [];
    for (let c = 0; c < t.col_count; c++) {
        const seen = [];
        for (let r = 0; r < t.headerRows && r < t.row_count; r++) {
            const cell = t.grid[r] && t.grid[r][c];
            if (cell && !seen.includes(cell) && cell.text != null && String(cell.text).trim() !== '') seen.push(cell);
        }
        t.colPath.push(seen.map(x => x.text));
    }
    t.rowLabel = [];
    for (let r = 0; r < t.row_count; r++) {
        const seen = [];
        for (let c = 0; c < t.col_count; c++) {
            const cell = t.grid[r][c];
            if (cell && !seen.includes(cell) && String(cell.text).trim() !== '') seen.push(cell.text);
        }
        t.rowLabel.push(seen.slice(0, 3));
    }
}

/* ---------- 2. 定位器 ---------- */
function matchScore(query, text) {
    const q = norm(query);
    if (!q) return 0;
    for (const a of aliases(text)) {
        if (!a) continue;
        if (a === q) return 100;
        if (a.startsWith(q) || q.startsWith(a)) return 80 - Math.abs(a.length - q.length);
        if (a.includes(q)) return 60 - (a.length - q.length) * 0.5;
        if (q.includes(a) && a.length >= 2) return 50 - (q.length - a.length) * 0.5;
    }
    return 0;
}

function scoreColumn(col, t, phrase) {
    const pathTexts = t.colPath[col] || [];
    if (!pathTexts.length) return 0;
    const joined = pathTexts.join(' ');
    let best = matchScore(phrase, joined);
    const parts = phrase.split(/\s+/).filter(Boolean);
    if (parts.length > 1) {
        let ok = true, s = 0;
        for (const p of parts) {
            let b = 0;
            for (const pt of pathTexts) b = Math.max(b, matchScore(p, pt));
            if (b < 40) { ok = false; break; }
            s += b;
        }
        if (ok) best = Math.max(best, s / parts.length + 10);
    }
    return best;
}

function findColumns(t, phrase) {
    const res = [];
    for (let c = 0; c < t.col_count; c++) {
        const s = scoreColumn(c, t, phrase);
        if (s >= 55) res.push({ col: c, score: s });
    }
    return res.sort((a, b) => b.score - a.score);
}

function findRows(t, phrase, fromRow) {
    const hits = [];
    for (let r = fromRow; r < t.row_count; r++) {
        let best = 0, atCol = -1;
        for (let c = 0; c < t.col_count; c++) {
            const cell = t.grid[r][c];
            if (!cell || cell.row !== r || cell.col !== c) continue;
            const s = matchScore(phrase, cell.text) - c * 4;
            if (s > best) { best = s; atCol = c; }
        }
        if (best >= 50) hits.push({ row: r, score: best, atCol });
    }
    return hits.sort((a, b) => b.score - a.score);
}

function pickTable(tables, hint) {
    if (!tables.length) return null;
    if (tables.length === 1) return tables[0];
    if (!hint) return tables[0];
    let best = null, bs = 0;
    for (const t of tables) {
        const s = matchScore(hint, t.name);
        if (s > bs) { bs = s; best = t; }
    }
    return bs >= 45 ? best : tables[0];
}

/* ---------- 3. 问题解析 ---------- */
const TESTS = fs.readFileSync(path.join(ROOT, 'files/tests.md'), 'utf8').split('\n');
const questions = [];
let curDoc = null;
for (const raw of TESTS) {
    const h = /^## ([0-9]+)\./.exec(raw.trim());
    if (h) { curDoc = h[1].replace(/^0+/, '').padStart(3, '0'); continue; }
    const q = /^- Q(\d+) \[([a-z]+)\/([a-z_]+)\]\s*(.*)$/.exec(raw.trim());
    if (q && curDoc) {
        const hintM = /\(hint:\s*(.*?)\)\s*$/.exec(q[4]);
        questions.push({
            id: +q[1], doc: curDoc, kind: q[2], type: q[3],
            text: q[4].replace(/\s*\(hint:.*$/, '').trim(),
            hint: hintM ? hintM[1].trim() : null,
        });
    }
}

/* ---------- 4. 答题 ---------- */
const cache = {};
const getTables = id => (id in cache ? cache[id] : (cache[id] = loadDoc(id)));

function headerSliceJSON(t, rows, cols) {
    rows = Math.min(rows, t.row_count);
    cols = Math.min(cols, t.col_count);
    const cells = [];
    for (const c of t.cells) {
        if (c.row >= rows) continue;
        const colspan = Math.min(c.col + c.colspan, cols) - c.col;
        const rowspan = Math.min(c.row + c.rowspan, rows) - c.row;
        if (colspan <= 0 || rowspan <= 0) continue;
        cells.push({ text: c.text, row: c.row, col: c.col, rowspan, colspan });
    }
    return { row_count: rows, col_count: cols, cells };
}
const j = o => JSON.stringify(o);
function arrOut(vals) { return JSON.stringify(vals); }
function numOrText(v, type) {
    if (type === 'number') { const n = toNumber(v); return n === null ? v : n; }
    return v;
}

const OPS = [
    { re: /的(乘积|积)/, fn: xs => xs.reduce((a, b) => a * b, 1) },
    { re: /(差值|之差|差|减|相差)/, fn: xs => xs[0] - xs[1] },
    { re: /(之和|总和|合计|加|与.*的和)/, fn: xs => xs.reduce((a, b) => a + b, 0) },
    { re: /的(商|除)/, fn: xs => xs[0] / xs[1] },
    { re: /(倍数|占比|比例)/, fn: xs => xs[0] / xs[1] },
];

function colList(t, phrase) {
    const p = phrase.trim();
    if (p.includes('/')) {
        const parts = p.split('/').map(s => s.trim()).filter(Boolean);
        if (parts.length > 1) {
            const each = parts.map(x => findColumns(t, x)[0]);
            if (each.every(c => c)) return each.map(c => ({ col: c.col, score: c.score }));
        }
    }
    return findColumns(t, p);
}

function splitSpec(seg) {
    seg = String(seg || '').trim().replace(/[。？?]$/, '').trim();
    let m = /^(.+?)\s*行\s+(.+)$/.exec(seg);
    if (m) return { row: m[1], col: m[2] };
    m = /^(.+?)\s+的\s+(.+)$/.exec(seg);
    if (m) return { row: m[1], col: m[2] };
    m = /^(.{3,}?)的(.{2,})$/.exec(seg);
    if (m) return { row: m[1], col: m[2] };
    return { row: null, col: seg };
}

function resolveValues(t, spec, ctx) {
    ctx = ctx || {};
    const { row: rowPhrase, col: colPhrase } = splitSpec(spec);
    let rows = rowPhrase ? findRows(t, rowPhrase, 0) : [];
    if (ctx.row !== undefined && !rows.length) rows = [{ row: ctx.row, score: 0, atCol: ctx.atCol }];
    const cols = colList(t, colPhrase);

    if (rows.length && cols.length) {
        return cols.slice(0, 8).map(c => {
            const cell = t.grid[rows[0].row][c.col];
            return { row: rows[0].row, col: c.col, value: cell ? cell.text : '' };
        });
    }
    if (rows.length && !cols.length) {
        const r = rows[0];
        const rest = [];
        for (let c = 0; c < t.col_count; c++) {
            if (c === r.atCol) continue;
            const cell = t.grid[r.row][c];
            if (cell && cell.row === r.row && String(cell.text).trim()) rest.push({ row: r.row, col: c, value: cell.text });
        }
        if (rest.length === 1) return rest;
        const hdrCols = findColumns(t, spec);
        if (hdrCols.length) return [{ row: 0, col: hdrCols[0].col, value: t.colPath[hdrCols[0].col].join(' ') }];
        return [];
    }
    if (!rows.length && cols.length) {
        const out = [];
        for (let r = t.headerRows; r < t.row_count; r++) {
            const cell = t.grid[r][cols[0].col];
            if (cell) out.push({ row: r, col: cols[0].col, value: cell.text });
        }
        return out.slice(0, 30);
    }
    return [];
}

function answerOne(q) {
    const tables = getTables(q.doc);
    if (!tables || !tables.length) return { status: 'NO_TABLE' };
    const t = pickTable(tables, q.hint || q.text);

    if (q.kind === 'structure') {
        const rowM = /(前|第)(\d+|[一二三四五六七八九十两])\s*行/.exec(q.text);
        const colM = /(前|第)(\d+|[一二三四五六七八九十两])\s*[列个]/.exec(q.text);
        const CN = { 一: 1, 二: 2, 两: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9, 十: 10 };
        const pick = m => (m ? (/^\d+$/.test(m[2]) ? +m[2] : CN[m[2]] || +m[2]) : null);
        if (rowM || colM) {
            const rows = pick(rowM) || t.headerRows;
            const cols = pick(colM) || t.col_count;
            return { status: 'OK', answer: j(headerSliceJSON(t, rows, cols)), why: `行列裁剪 rows=${rows} cols=${cols}` };
        }
        return { status: 'OK', answer: j(headerSliceJSON(t, t.headerRows, t.col_count)), why: `表头 ${t.headerRows} 行` };
    }

    if (q.kind === 'extract' && q.type === 'string' || q.kind === 'extract' && q.type === 'number') {
        const specM = /提取[:：]\s*(.+)$/.exec(q.text);
        if (!specM) return { status: 'PATTERN', why: '非模板句式' };
        const spec = specM[1].replace(/[。？?]$/, '').trim();
        const hits = resolveValues(t, spec);
        if (!hits.length) return { status: 'MISS_LOC', why: `未定位 "${spec}"` };
        if (hits.length === 1) return { status: 'OK', answer: numOrText(hits[0].value, q.type), why: `r${hits[0].row}c${hits[0].col}` };
        const cols = findColumns(t, spec.split(/\s+/).slice(1).join(' '));
        if (cols.length === 0) return { status: 'AMBIG', why: `命中 ${hits.length} 格` };
        return { status: 'OK', answer: arrOut(hits.map(h => numOrText(h.value, q.type))), why: '多列' };
    }

    if (q.kind === 'extract' && q.type === 'json_array') {
        const specM = /提取[:：]\s*(.+)$/.exec(q.text);
        if (!specM) return { status: 'PATTERN' };
        const raw = specM[1].replace(/[。？?]$/, '').trim();
        const subs = [raw, ...raw.split(/和|与|、/).map(s => s.trim()).filter(s => s.length > 2)];
        let hits = [];
        for (const s of subs) { hits = resolveValues(t, s); if (hits.length) break; }
        if (!hits.length) return { status: 'MISS_LOC', why: raw };
        return { status: 'OK', answer: arrOut(hits.map(h => numOrText(h.value, 'number'))), why: `n=${hits.length}` };
    }

    if (q.kind === 'thinking' && q.type === 'number') {
        const body = q.text.replace(/^请计算\s*/, '').replace(/[。？?]$/, '').trim();
        const tailM = /的([^的]{1,10})$/.exec(body);
        if (!tailM) return { status: 'PATTERN', why: '无算符尾' };
        const op = OPS.find(o => o.re.test(tailM[1]));
        if (!op) return { status: 'PATTERN', why: `尾串 "${tailM[1]}" 无算符` };
        const head = body.slice(0, tailM.index);
        const specs = head.split(/与|和|、|减|加上|加(?=[^\d])/).map(s => s.trim()).filter(s => s.length > 2);
        const vals = [];
        let ctx = {};
        for (const s of (specs.length >= 2 ? specs : [head])) {
            const hits = resolveValues(t, s, ctx);
            if (!hits.length) continue;
            ctx = { row: hits[0].row, atCol: hits[0].col };
            const n = toNumber(hits[0].value);
            if (n !== null) vals.push(n);
        }
        if (vals.length < 2) return { status: 'MISS_LOC', why: `操作数 ${vals.length}/2` };
        const r = Math.round(op.fn(vals) * 1e6) / 1e6;
        return { status: 'OK', answer: r, why: `${specs.join('|')} => ${tailM[1]}` };
    }

    return { status: 'PATTERN', why: `${q.kind}/${q.type} 交人工或 agent` };
}

/* ---------- 5. 跑 & 落盘 ---------- */
const results = questions.map(q => ({ q, r: answerOne(q) }));
const stat = {};
results.forEach(x => stat[x.r.status] = (stat[x.r.status] || 0) + 1);

const rows = ['id\tdoc\tkind/type\tstatus\tanswer\twhy'];
for (const { q, r } of results) {
    rows.push([q.id, q.doc, `${q.kind}/${q.type}`, r.status,
        String(r.answer === undefined ? '' : r.answer).replace(/[\t\n]/g, ' '),
        (r.why || '')].join('\t'));
}
fs.writeFileSync(path.join(ROOT, 'tmp_jsscript/answers_draft.tsv'), rows.join('\n') + '\n');

const okMap = {};
results.filter(x => x.r.status === 'OK').forEach(x => okMap[x.q.id] = x.r.answer);
fs.writeFileSync(path.join(ROOT, 'tmp_jsscript/answers_ok.json'), JSON.stringify(okMap, null, 0));

console.log('题目数=' + questions.length + '  可答=' + Object.keys(okMap).length);
console.log('状态分布=' + JSON.stringify(stat));
const byDoc = {};
results.forEach(x => { byDoc[x.q.doc] = byDoc[x.q.doc] || { ok: 0, all: 0 }; byDoc[x.q.doc].all++; if (x.r.status === 'OK') byDoc[x.q.doc].ok++; });
const worst = Object.entries(byDoc).sort((a, b) => (b[1].all - b[1].ok) - (a[1].all - a[1].ok)).slice(0, 14);
console.log('缺口最大文档: ' + worst.map(([k, v]) => `${k}(${v.ok}/${v.all})`).join(' '));
