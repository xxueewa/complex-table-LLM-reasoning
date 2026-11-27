const fs = require('fs');
const path = require('path');
const XLSX = require('xlsx');

const ROOT = path.resolve(__dirname, '../..');
const ANS = path.join(ROOT, 'files/answers');
const OUTX = path.join(ROOT, 'submit-answer.xlsx');
const OUTLOW = path.join(ROOT, 'low_confidence.md');

const TESTS = fs.readFileSync(path.join(ROOT, 'files/tests.md'), 'utf8').split('\n');
let cur = null;
const Q = {};
for (const raw of TESTS) {
    const h = /^## ([0-9]+)\./.exec(raw.trim());
    if (h) { cur = h[1].replace(/^0+/, '').padStart(3, '0'); continue; }
    const q = /^- Q(\d+) \[([^\]]+)\]\s*(.*)$/.exec(raw.trim());
    if (q) {
        const seg = q[2].split('/');
        const type = seg[seg.length - 1];
        const kind = ['structure', 'extract', 'thinking'].includes(seg[0]) ? seg[0] : (/^恢复|^请恢复/.test(q[3]) ? 'structure' : 'extract');
        Q[+q[1]] = { doc: cur, kind, type, text: q[3] };
    }
}
const ids = Object.keys(Q).map(Number).sort((a, b) => a - b);

const rows = fs.readdirSync(ANS).filter(f => /^a_\d+\.tsv$/.test(f));
const ans = {}, low = [], dup = [];
for (const f of rows) {
    const lines = fs.readFileSync(path.join(ANS, f), 'utf8').split('\n').filter(l => l.trim());
    for (const l of lines) {
        if (/^id\t/.test(l)) continue;
        const c = l.split('\t');
        const id = Number(c[0]);
        if (!Number.isInteger(id)) continue;
        if (id in ans) dup.push(id);
        ans[id] = c[1] === undefined ? '' : c[1];
        if ((c[2] || '').toLowerCase() === 'low') low.push({ id, answer: ans[id], note: c[3] || '', file: f });
    }
}

const problems = [];
for (const id of ids) {
    if (!(id in ans)) { problems.push(`缺答案 Q${id} (${Q[id].doc} ${Q[id].kind}/${Q[id].type})`); continue; }
    const q = Q[id], v = ans[id];
    if (String(v).trim() === '') problems.push(`空答案 Q${id}`);
    if (q.type.startsWith('json') || q.kind === 'structure') {
        try { JSON.parse(v); } catch (e) { problems.push(`JSON 不可解析 Q${id}: ${String(v).slice(0, 60)}`); }
    }
    if (q.type === 'number' && /,/.test(String(v))) problems.push(`数字含千分位 Q${id}: ${v}`);
    if (q.type === 'number' && String(v).trim() !== '' && isNaN(Number(String(v).replace(/[^\d.eE+-]/g, ''))))
        problems.push(`number 题答案非数值 Q${id}: ${v}`);
}

const aoa = [['id', 'answer']];
for (const id of ids) {
    let v = ans[id] === undefined ? '' : ans[id];
    if (Q[id].type === 'number' && /^-?\d+(\.\d+)?([eE][-+]?\d+)?$/.test(String(v).trim())) v = Number(v);
    aoa.push([id, v]);
}
const ws = XLSX.utils.aoa_to_sheet(aoa);
const wb = XLSX.utils.book_new();
XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');
XLSX.writeFile(wb, OUTX);

// —— 与 files/headersquestion.md 手工参考答案的差异（17 道 structure/json 题）——
// headersquestion.md 早于本轮重提取，且部分文档（071/072/073/074/075/092）的表结构已按两遍复核重建，
// 因此这里只作交叉核对，不改写提交答案。
const HQ = path.join(ROOT, 'files/headersquestion.md');
let hqDiffs = [];
if (fs.existsSync(HQ)) {
    const txt = fs.readFileSync(HQ, 'utf8');
    const refs = {};
    const re = /### Q(\d+)[^\n]*\n[\s\S]*?```json\n([\s\S]*?)```/g;
    let m;
    while ((m = re.exec(txt))) {
        try { refs[+m[1]] = JSON.parse(m[2]); } catch (e) { /* 忽略不可解析的参考条目 */ }
    }
    const key = t => JSON.stringify({
        r: t.row_count, c: t.col_count,
        cells: (t.cells || []).map(x => [x.text, x.row, x.col, x.rowspan, x.colspan]).sort(),
    });
    for (const id of Object.keys(refs).map(Number).sort((a, b) => a - b)) {
        if (!(id in ans)) { hqDiffs.push({ id, status: '本批未答' }); continue; }
        let mine = null;
        try { mine = JSON.parse(ans[id]); } catch (e) { hqDiffs.push({ id, status: '本题非 JSON 或不可解析' }); continue; }
        if (key(mine) !== key(refs[id])) {
            const same = mine.row_count === refs[id].row_count && mine.col_count === refs[id].col_count;
            hqDiffs.push({ id, status: same ? '行列数一致、单元格建模不同' : `行列数不同（参考 ${refs[id].row_count}×${refs[id].col_count} / 现答案 ${mine.row_count}×${mine.col_count}）`, ref: refs[id], mine });
        }
    }
}

const stamp = new Date().toLocaleString('zh-CN', { hour12: false });
const md = ['# 低置信答案清单', '', `- 生成时间：${stamp}`, `- 生成脚本：\`node files/scripts/build_submit.js\``,
    `- 提交文件：\`submit-answer.xlsx\`（${ids.length} 行）`, `- 低置信条目：${low.length} 条`, ''];
md.push('| 题号 | 文档 | 类型 | 已填答案 | 问题原文 | 备注 |');
md.push('|---|---|---|---|---|---|');
for (const x of low.sort((a, b) => a.id - b.id)) {
    const q = Q[x.id] || {};
    md.push(`| Q${x.id} | ${q.doc} | ${q.kind}/${q.type} | ${String(x.answer).replace(/\|/g, '\\|').slice(0, 80)} | ${String(q.text).replace(/\|/g, '\\|').slice(0, 90)} | ${String(x.note).replace(/\|/g, '\\|').slice(0, 120)} |`);
}
if (hqDiffs.length) {
    md.push('', '## 附：与 `files/headersquestion.md` 手工参考答案不一致的结构题', '',
        '参考文件写于本轮重提取之前，其中若干文档（071/072/073/074/075/092）的表头建模已按两遍复核结果重建。',
        '以下条目**保留 extract 口径的答案进入提交**，仅在此列出供人工定夺。', '');
    md.push('| 题号 | 文档 | 差异 |');
    md.push('|---|---|---|');
    for (const d of hqDiffs) {
        const q = Q[d.id] || {};
        let detail = d.status;
        if (d.ref && d.mine) {
            detail += `<br>参考：\`${JSON.stringify(d.ref).slice(0, 300)}\``;
            detail += `<br>现答案：\`${JSON.stringify(d.mine).slice(0, 300)}\``;
        }
        md.push(`| Q${d.id} | ${q.doc} | ${detail.replace(/\|/g, '\\|')} |`);
    }
}
fs.writeFileSync(OUTLOW, md.join('\n') + '\n');

console.log(`覆盖题数=${Object.keys(ans).length}/${ids.length}  低置信=${low.length}`);
console.log(`答案文件=${rows.length} 个${dup.length ? '  重复id=' + dup.join(',') : ''}`);
const missing = problems.filter(p => p.startsWith('缺答案')).map(p => +/Q(\d+)/.exec(p)[1]);
const other = problems.filter(p => !p.startsWith('缺答案'));
console.log(`问题条目=${problems.length}（缺答案 ${missing.length} / 其他 ${other.length}）`);
if (missing.length) {
    const runs = [];
    for (const m of missing.sort((a, b) => a - b)) {
        const last = runs[runs.length - 1];
        if (last && m === last[1] + 1) last[1] = m; else runs.push([m, m]);
    }
    console.log(`  缺失区间: ${runs.map(r => r[0] === r[1] ? `Q${r[0]}` : `Q${r[0]}-Q${r[1]}`).join(' ')}`);
}
other.forEach(p => console.log('  ! ' + p));
console.log(`-> ${OUTX} / ${OUTLOW}`);
