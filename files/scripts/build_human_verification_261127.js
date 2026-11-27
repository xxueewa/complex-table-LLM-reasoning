const fs = require('fs');
const path = require('path');
const XLSX = require('xlsx');

const ROOT = path.resolve(__dirname, '../..');
const HV = path.join(ROOT, 'human_verification.md');
const TESTS = path.join(ROOT, 'files/tests.md');
const SUBMIT = path.join(ROOT, 'submit-answer.xlsx');
const OUT = path.join(ROOT, 'human_verification_261127.md');

// 复核后仍待定的 11 条：md 拟改值与本次保留依据
const PENDING = {
    19: '13 项是营业利润以下项目；营业总收入标准构成为主营业务收入+其他业务收入',
    238: '同题原因与 024extract 均写「主分区数量=2」',
    248: '16%/23%/25% 不低于 10%；同题原因只列 6/2/5/4 四项',
    354: '该题为 extract/number，同题原因明确取数值段 121.75',
    491: '052extract 标注商品明细表为「可见主表，9 列」',
    492: '052 可见主表 Table2 r0c0=项号',
    493: '052 可见主表 Table2 r0c8=征免',
    528: '055 表内无 20299；最低活动价 399（加装行），套餐最低 20699',
    531: '056extract 主表 7 列（1 时间列 + 6 Day 列）',
    595: '062 图 Writing Quality 组 DS/Gem/Tie=4/2/0；md 的 2/4/0 是指令遵循组',
    769: '080 同题原因明确给 0 基行号 45；md 的 15 为笔误',
};
const APPLIED = [22, 106, 121, 143, 152, 158, 229, 247, 252, 259, 269, 459, 471, 484, 532, 542, 638, 703, 817, 862];
const EQUIV = [20, 849];

const Q = {};
let cur = null;
for (const raw of fs.readFileSync(TESTS, 'utf8').split('\n')) {
    const t = raw.trim();
    const h = /^## ([0-9]+)\./.exec(t);
    if (h) { cur = h[1].replace(/^0+/, '').padStart(3, '0'); continue; }
    const q = /^- Q(\d+) \[([^\]]+)\]\s*(.*)$/.exec(t);
    if (q) {
        const seg = q[2].split('/');
        Q[+q[1]] = { doc: cur, kind: seg[0], type: seg[seg.length - 1], text: q[3] };
    }
}
const typeOf = id => (Q[id] || {}).type || '';

const mdRows = [];
for (const line of fs.readFileSync(HV, 'utf8').split('\n')) {
    if (!/^\| Q\d+ /.test(line)) continue;
    const p = line.split(/(?<!\\)\|/);
    if (p.length !== 7) continue;
    const unescape = s => s.trim().replace(/\\\|/g, '|');
    mdRows.push({
        id: +p[1].trim().replace(/^Q/, ''),
        image: unescape(p[2]),
        question: unescape(p[3]),
        md: unescape(p[4]),
        reason: unescape(p[5]),
    });
}
const mdById = new Map(mdRows.map(r => [r.id, r]));

const wb = XLSX.readFile(SUBMIT);
const ws = wb.Sheets[wb.SheetNames[0]];
const range = XLSX.utils.decode_range(ws['!ref']);
const answerById = new Map();
for (let r = 1; r <= range.e.r; r++) {
    const a = ws[XLSX.utils.encode_cell({ r, c: 0 })];
    const b = ws[XLSX.utils.encode_cell({ r, c: 1 })];
    if (a && a.v !== undefined) answerById.set(Number(a.v), b ? b.v : '');
}

const cell = s => String(s).replace(/\|/g, '\\|').replace(/\r?\n/g, '<br>');
const submitted = (id, v) => {
    if (typeOf(id) === 'number' && /^-?\d+(\.\d+)?([eE][-+]?\d+)?$/.test(String(v).trim())) return String(Number(v));
    return String(v ?? '');
};
const short = (s, n = 180) => s.length > n ? s.slice(0, n - 3) + '...' : s;

const now = new Date();
const pad = n => String(n).padStart(2, '0');
const stamp = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ` +
    `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;

const pendingIds = Object.keys(PENDING).map(Number).sort((a, b) => a - b);
const missing = pendingIds.filter(id => !mdById.has(id) || !answerById.has(id));
if (missing.length) throw new Error(`待定题缺行：${missing.map(id => 'Q' + id).join(',')}`);

const out = [];
out.push('# 人工复核后待确认清单（11 题）');
out.push('');
out.push(`- 生成时间：${stamp}（本地时间）`);
out.push('- 生成脚本：`node files/scripts/build_human_verification_261127.js`');
out.push('- 来源：`human_verification.md` 的 184 条复核结果');
out.push('- 复核口径：**184 = 已处理 173 + 仍待定 11**');
out.push('  - 已处理：20 条改答案、2 条确认等价、151 条保持原值（含 Q899）');
out.push('  - 待定：md 答案与同题「原因」列或 extract/原图明确冲突的 11 条');
out.push('- 答案列：`submit-answer.xlsx` 当前实际提交值；原因列附 md 拟改值与本次保留依据');
out.push('- 图片：沿用 `human_verification.md` 的缩略图，可点击查看原图');
out.push('');
out.push('| 题号 | 图片 | 问题 | 答案 | 不确定的原因 |');
out.push('|---|---|---|---|---|');
for (const id of pendingIds) {
    const row = mdById.get(id);
    const kept = submitted(id, answerById.get(id));
    const reason = `${row.reason} 【复核未采纳 md 值】md 拟改为：${short(row.md)}；保留依据：${PENDING[id]}`;
    out.push(`| Q${id} | ${row.image} | ${cell(row.question)} | ${cell(kept)} | ${cell(reason)} |`);
}
out.push('');
out.push('## 附：本次已处理（173 条）');
out.push('');
out.push(`- 改答案 20 条：${APPLIED.map(id => 'Q' + id).join('、')}`);
out.push(`- 确认等价 2 条：${EQUIV.map(id => 'Q' + id).join('、')}（Q20 仅批注、Q849 col_count 4→9）`);
out.push('- 保持原值 151 条（含 Q899）；完整复核记录见 `human_verification.md`');
out.push('');
out.push('> 说明：`files/answers/*.tsv` 的 confidence 仍保留低置信标记；本文件只反映人工复核后的待办口径，未改动流水线元数据。');
out.push('> 若要完全按 md 拟改值覆盖这 11 条，执行 `APPLY_ALL=1 node files/scripts/apply_human_revisions.js submit-answer.xlsx submit-answer.xlsx`。');

fs.writeFileSync(OUT, out.join('\n') + '\n');

const imageMissing = pendingIds.filter(id => {
    const m = /<img src="([^"]+)"/.exec(mdById.get(id).image);
    return !m || !fs.existsSync(path.join(ROOT, m[1]));
});
console.log(`pending=${pendingIds.length} -> ${OUT} (${(fs.statSync(OUT).size / 1024).toFixed(1)} KB)`);
console.log(`images missing: ${imageMissing.length ? imageMissing.map(id => 'Q' + id).join(',') : '(none)'}`);
console.log(`md rows parsed=${mdRows.length}, submit answers=${answerById.size}`);