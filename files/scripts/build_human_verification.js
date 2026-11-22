const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '../..');
const VERIFY_DIR = path.join(ROOT, 'files/extract_result/_verify');
const EXTRACT_DIR = path.join(ROOT, 'files/extract_result');
const OUT = path.join(ROOT, 'human_verification.md');

const TESTS = fs.readFileSync(path.join(ROOT, 'files/tests.md'), 'utf8').split('\n');
const norm = s => s.replace(/^0+/, '').padStart(3, '0');

const rawRanges = [];
TESTS.forEach((line, idx) => {
    const m = /^## ([0-9]+)\.(?:jpg|jpeg|png|pdf|webp)/.exec(line.trim());
    if (m) rawRanges.push({ id: norm(m[1]), qLine: idx + 1 });
});

const qcount = {};
for (let i = 0; i < rawRanges.length; i++) {
    const start = rawRanges[i].qLine;
    const end = i + 1 < rawRanges.length ? rawRanges[i + 1].qLine - 1 : TESTS.length;
    let n = 0;
    for (let r = start; r < end; r++) if (/^- Q\d+/.test(TESTS[r])) n++;
    qcount[rawRanges[i].id] = (qcount[rawRanges[i].id] || 0) + n;
}
const docIds = [...new Set(rawRanges.map(r => r.id))].sort();

const fragments = new Map();
if (fs.existsSync(VERIFY_DIR)) {
    for (const f of fs.readdirSync(VERIFY_DIR).filter(f => f.endsWith('.md'))) {
        const id = f.replace(/\.md$/, '');
        fragments.set(id, fs.readFileSync(path.join(VERIFY_DIR, f), 'utf8').trim());
    }
}

const extractIds = fs.readdirSync(EXTRACT_DIR)
    .filter(f => /^\d{3}extract\.md$/.test(f))
    .map(f => f.replace('extract.md', ''));

const ids = [...new Set([...docIds, ...extractIds, ...fragments.keys()])].sort();

const TAGS = [
    { key: '需人工', re: /\[需人工\]/g },
    { key: '来源风险', re: /\[来源风险\]/g },
    { key: '两遍分歧', re: /\[两遍分歧/g },
    { key: '与旧版不符', re: /\[与旧版不符\]/g },
    { key: '固有风险', re: /固有风险/g },
];
const MARK_RE = /\[需人工\]|\[来源风险\]|\[两遍分歧|\[与旧版不符|固有风险/;

function tally(body) {
    const per = {};
    for (const t of TAGS) { const n = (body.match(t.re) || []).length; if (n) per[t.key] = n; }
    return per;
}

// 每文档只计一次来源：有复核片段则以片段为准，否则退回 extract.md 正文标注
const pending = new Map();
for (const id of ids) {
    const exPath = path.join(EXTRACT_DIR, `${id}extract.md`);
    if (!fs.existsSync(exPath)) continue;
    const per = fragments.has(id)
        ? tally(fragments.get(id))
        : tally(fs.readFileSync(exPath, 'utf8'));
    const total = Object.values(per).reduce((a, b) => a + b, 0);
    if (total > 0) pending.set(id, { per, total });
}
const tagTotals = {};
for (const { per } of pending.values()) for (const k in per) tagTotals[k] = (tagTotals[k] || 0) + per[k];

const out = [];
const now = new Date();
const pad = n => String(n).padStart(2, '0');
const stamp = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ` +
    `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;

out.push('# 待人工验证清单');
out.push('');
out.push(`- 生成时间：${stamp}（本地时间）`);
out.push(`- 生成脚本：\`node files/scripts/build_human_verification.js\`（可重复执行）`);
out.push(`- 校验规则：\`extraction_rule/rule.md\`；schema 机械校验：\`node files/scripts/validate_extract.js\``);
out.push(`- 产物目录：\`files/extract_result/\`（${extractIds.length} 个 \`xxxextract.md\`）`);
out.push(`- 复核片段目录：\`files/extract_result/_verify/\`（${fragments.size} 个片段）`);
out.push('');
out.push('## 一、索引：需要人工确认的文档');
out.push('');

const pendingIds = new Set(pending.keys());
out.push('| 文档 | tests.md 题数 | 需人工 | 来源风险 | 两遍分歧 | 与旧版不符 | 固有风险 | 合计 |');
out.push('|---|---|---|---|---|---|---|---|');
for (const id of [...pendingIds].sort()) {
    const { per, total } = pending.get(id);
    out.push(`| ${id} | ${qcount[id] || 0} | ${per['需人工'] || 0} | ${per['来源风险'] || 0} | ${per['两遍分歧'] || 0} | ${per['与旧版不符'] || 0} | ${per['固有风险'] || 0} | ${total} |`);
}
out.push('');
out.push(`**分类合计**：${TAGS.map(t => `${t.key} ${tagTotals[t.key] || 0}`).join(' / ')}；待确认文档 ${pendingIds.size} 个。`);
out.push('');
out.push('> 口径：**需人工** = 两遍都能读但存在判定/口径歧义或视觉遮挡；**来源风险** = 源为扫描 JPEG / 仅有 PDF 文字层，无像素级核对手段；**两遍分歧** = 第二遍与第一遍读数不同、已按证据定稿；**与旧版不符** = 本轮修正了上一版产物；**固有风险** = 文字层无格线、合并跨度只能由 x 空缺推断。');
out.push('');

out.push('## 二、两遍一致、无需人工的文档');
out.push('');
const clean = [], unverified = [];
for (const id of ids) {
    if (!fs.existsSync(path.join(EXTRACT_DIR, `${id}extract.md`))) continue;
    if (pendingIds.has(id)) continue;
    if (fragments.has(id)) clean.push(id); else unverified.push(id);
}
out.push(clean.length ? clean.join('、') : '（无）');
out.push('');
out.push('> 说明：`files/extract_result/_verify/<id>.md` 复核片段是「已完成第二遍独立复核」的唯一凭证。');
out.push('');
out.push('## 二b、有产物但缺复核片段（第二遍未留痕）');
out.push('');
out.push('| 文档 | 状态 |');
out.push('|---|---|');
for (const id of unverified) out.push(`| ${id} | 待补第二遍复核 |`);
if (!unverified.length) out.push('| — | 全部产物均已有复核片段 |');
out.push('');

out.push('## 三、未生成产物的文档');
out.push('');
out.push('| 文档 | 原因 |');
out.push('|---|---|');
const skipped = [];
for (const id of ids) {
    if (!fs.existsSync(path.join(EXTRACT_DIR, `${id}extract.md`))) skipped.push(id);
}
for (const id of skipped) {
    out.push(`| ${id} | tests.md 中无对应题目，或本机无源文件，按「只抽 tests.md 被问到的表格」口径跳过 |`);
}
if (!skipped.length) out.push('| — | 全部题库文档均已产出 |');
out.push('');

const srcIds = new Set();
for (const dir of ['files/images', 'files/pdf']) {
    const p = path.join(ROOT, dir);
    if (!fs.existsSync(p)) continue;
    for (const f of fs.readdirSync(p)) {
        const m = /^([0-9]+)\.(?:jpg|jpeg|png|pdf|webp)$/i.exec(f);
        if (m) srcIds.add(norm(m[1]));
    }
}
const orphan = [...srcIds].filter(id => !(id in qcount)).sort();
out.push(`> 本机存在源文件、但 tests.md 未出任何题目的文档（因此不抽取）：${orphan.join('、') || '无'}`);
out.push('');

out.push('## 四、明细（逐文档）');
out.push('');
for (const id of [...pendingIds].sort()) {
    out.push(`---`);
    out.push('');
    if (fragments.has(id)) {
        out.push(fragments.get(id).replace(/^# .*$/m, `# ${id} 需人工确认项`));
    } else {
        const body = fs.readFileSync(path.join(EXTRACT_DIR, `${id}extract.md`), 'utf8');
        const lines = body.split('\n').filter(l => MARK_RE.test(l));
        out.push(`# ${id} 需人工确认项`);
        out.push('');
        out.push('（缺复核片段，以下条目取自 extract.md 正文标注）');
        out.push('');
        out.push(lines.join('\n'));
    }
    out.push('');
}

fs.writeFileSync(OUT, out.join('\n'));

const withFrag = ids.filter(id => fragments.has(id)).length;
const totalItems = [...pending.values()].reduce((a, p) => a + p.total, 0);
console.log(`文档总数(题库口径)=${docIds.length} 产物=${extractIds.length} 复核片段=${fragments.size} 已复核=${ids.filter(id => fragments.has(id)).length}`);
console.log(`待确认文档=${pendingIds.size} 条目=${totalItems} | ${TAGS.map(t => `${t.key}=${tagTotals[t.key] || 0}`).join(' ')}`);
console.log(`缺复核片段的产物文档：${ids.filter(id => !fragments.has(id) && fs.existsSync(path.join(EXTRACT_DIR, `${id}extract.md`))).join('、') || '无'}`);
console.log(`human_verification.md -> ${(fs.statSync(OUT).size / 1024).toFixed(1)} KB`);
