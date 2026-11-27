const fs = require('fs');
const path = require('path');
const XLSX = require('xlsx');

const ROOT = path.resolve(__dirname, '../..');
const HV = path.join(ROOT, 'human_verification.md');
const TESTS = path.join(ROOT, 'files/tests.md');
const ANS = path.join(ROOT, 'files/answers');
const SRC = process.argv[2] ? path.resolve(ROOT, process.argv[2]) : path.join(ROOT, 'answer.xlsx');
const OUT = process.argv[3] ? path.resolve(ROOT, process.argv[3]) : path.join(ROOT, 'answer_261127.xlsx');
const DRY = process.argv.includes('--dry');

const Q = {};
let cur = null;
for (const raw of fs.readFileSync(TESTS, 'utf8').split('\n')) {
    const t = raw.trim();
    const h = /^## ([0-9]+)\./.exec(t);
    if (h) { cur = h[1].replace(/^0+/, '').padStart(3, '0'); continue; }
    const q = /^- Q(\d+) \[([^\]]+)\]\s*(.*)$/.exec(t);
    if (q) {
        const seg = q[2].split('/');
        Q[+q[1]] = { doc: cur, kind: seg[0], type: seg[seg.length - 1] };
    }
}
const typeOf = id => (Q[id] || {}).type || '';
const kindOf = id => (Q[id] || {}).kind || '';

const md = {};
for (const line of fs.readFileSync(HV, 'utf8').split('\n')) {
    if (!/^\| Q\d+ /.test(line)) continue;
    const p = line.split(/(?<!\\)\|/);
    if (p.length !== 7) continue;
    md[+p[1].trim().replace(/^Q/, '')] = p[4].trim().replace(/\\\|/g, '|');
}

const submitted = (id, v) => {
    if (typeOf(id) === 'number' && /^-?\d+(\.\d+)?([eE][-+]?\d+)?$/.test(String(v).trim())) return String(Number(v));
    return String(v);
};
const base = {};
for (const f of fs.readdirSync(ANS).filter(f => /^a_\d+\.tsv$/.test(f))) {
    for (const l of fs.readFileSync(path.join(ANS, f), 'utf8').split('\n')) {
        if (!l.trim() || /^id\t/.test(l)) continue;
        const c = l.split('\t');
        base[+c[0]] = submitted(+c[0], c[1] || '');
    }
}

const notes = [];
const MANUAL_FIX = {
    106: {
        from: '生物信息学算法原理/Alogorithems in computational biology',
        to: '生物信息学算法原理/Algorithms in computational biology',
        note: '按 011extract 源表英文名修正拼写 Alogorithems → Algorithms',
    },
};
function sanitize(id, answer) {
    let v = answer;
    const ann = /\s*<-\s*.*$/.exec(v);
    if (ann) {
        notes.push(`Q${id}: 去除答案内批注「${ann[0].trim()}」`);
        v = v.slice(0, ann.index).trim();
    }
    if (v === '""' && typeOf(id) === 'string') {
        notes.push(`Q${id}: 答案 "" 按空字符串处理`);
        v = '';
    }
    if (MANUAL_FIX[id] && v === MANUAL_FIX[id].from) {
        notes.push(`Q${id}: ${MANUAL_FIX[id].note}`);
        v = MANUAL_FIX[id].to;
    }
    if (kindOf(id) === 'structure') {
        let obj;
        try { obj = JSON.parse(v); } catch (e) { notes.push(`Q${id}: JSON 解析失败，跳过（${e.message}）`); return null; }
        const cells = Array.isArray(obj.cells) ? obj.cells : [];
        const maxC = Math.max(0, ...cells.map(c => (c.col || 0) + (c.colspan || 1)));
        const maxR = Math.max(0, ...cells.map(c => (c.row || 0) + (c.rowspan || 1)));
        if (obj.col_count < maxC) { notes.push(`Q${id}: col_count ${obj.col_count} → ${maxC}（单元格超列）`); obj.col_count = maxC; }
        if (obj.row_count < maxR) { notes.push(`Q${id}: row_count ${obj.row_count} → ${maxR}（单元格超行）`); obj.row_count = maxR; }
        v = JSON.stringify(obj);
    }
    return v;
}

const HOLD = process.env.APPLY_ALL ? {} : {
    19: 'md 13 项是营业利润以下项目；营业总收入标准构成为主营业务收入+其他业务收入（旧值）',
    238: 'md 42 与原因/024extract「主分区数量=2」冲突，按 2（旧值）',
    248: 'md 把 16%/23%/25% 的选项也列入；低于 10% 应为 Once every two years / three years / four years or less / Don’t know-Refused 四项（旧值）',
    354: 'extract/number 题，原因列明确取数值段 121.75（旧值）',
    491: '052extract 标注商品明细表为「可见主表，9 列」；按 9（旧值）',
    492: '052 可见主表 Table2 r0c0=项号（旧值）',
    493: '052 可见主表 Table2 r0c8=征免（旧值）',
    528: '055 表内无 20299；最低活动价 399（加装行），套餐最低 20699；按 399（旧值）',
    531: '056extract 主表 7 列（1 时间列 + 6 Day 列）；按 7（旧值）',
    595: '062 表 Writing Quality 组 DS/Gem/Tie=4/2/0；md 的 2/4/0 是指令遵循组',
    769: '080 原因列明确给 0 基行号 45；md 的 15 为笔误',
};
const allRevisions = Object.keys(md).map(Number)
    .filter(id => (id in base) && md[id] !== base[id])
    .sort((a, b) => a - b);
const held = allRevisions.filter(id => HOLD[id]);
const revisions = allRevisions.filter(id => !HOLD[id]);

const wb = XLSX.readFile(SRC);
const ws = wb.Sheets[wb.SheetNames[0]];
const range = XLSX.utils.decode_range(ws['!ref']);
const rowById = new Map();
for (let r = 1; r <= range.e.r; r++) {
    const c = ws[XLSX.utils.encode_cell({ r, c: 0 })];
    if (c && c.v !== undefined) rowById.set(Number(c.v), r);
}

const shape = t => JSON.stringify({
    r: t.row_count, c: t.col_count,
    cells: (t.cells || []).map(x => [x.text, x.row, x.col, x.rowspan, x.colspan]).sort(),
});
function same(id, old, out) {
    if (kindOf(id) === 'structure') {
        try { return shape(JSON.parse(String(old))) === shape(JSON.parse(String(out))); } catch (e) { /* 退回字符串比较 */ }
    }
    return String(old ?? '') === String(out);
}

const changed = [], unchanged = [];
for (const id of revisions) {
    const v = sanitize(id, md[id]);
    if (v === null) continue;
    const r = rowById.get(id);
    if (r === undefined) { notes.push(`Q${id}: ${path.basename(SRC)} 中无此 id，跳过`); continue; }
    const addr = XLSX.utils.encode_cell({ r, c: 1 });
    const old = ws[addr] ? ws[addr].v : '';
    const out = typeOf(id) === 'number' && /^-?\d+(\.\d+)?([eE][-+]?\d+)?$/.test(v) ? Number(v) : v;
    if (same(id, old, out)) { unchanged.push(id); continue; }
    ws[addr] = typeof out === 'number' ? { t: 'n', v: out } : { t: 's', v: String(out) };
    changed.push({ id, old, new: out });
}
ws['!ref'] = XLSX.utils.encode_range(range);
if (!DRY) XLSX.writeFile(wb, OUT);

console.log(`人工修订 ${allRevisions.length} 处；保留旧值 ${held.length} 处；应用 ${revisions.length} 处` +
    `（写入 ${changed.length} 处，语义相同 ${unchanged.length} 处${unchanged.length ? `：${unchanged.map(id => 'Q' + id).join(',')}` : ''}）`);
for (const id of held) console.log(`  = Q${id}: ${HOLD[id]}`);
for (const x of changed) console.log(`  Q${x.id}: ${JSON.stringify(String(x.old ?? '').slice(0, 50))} -> ${JSON.stringify(String(x.new).slice(0, 50))}`);
for (const n of notes) console.log('  ! ' + n);
console.log(`-> ${DRY ? '(dry-run，未写入)' : OUT}`);