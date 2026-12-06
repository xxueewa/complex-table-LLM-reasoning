// 历史快照脚本：2026-12-06 P0 的 11 条已按核验后 extract 确认（答案不变，P0 关闭）。
// 若直接重跑，会按下方 PENDING 旧口径重新生成；更新统计与 P0 文案后再使用。
const fs = require('fs');
const path = require('path');
const XLSX = require('xlsx');

const ROOT = path.resolve(__dirname, '../..');
const P = (...a) => path.join(ROOT, ...a);

function loadXlsx(file) {
    const wb = XLSX.readFile(file);
    const ws = wb.Sheets[wb.SheetNames[0]];
    const rows = XLSX.utils.sheet_to_json(ws, { header: 1, defval: null }).slice(1);
    return new Map(rows.map(r => [Number(r[0]), r[1]]));
}

const OLD = loadXlsx(P('answer_261127.xlsx'));
const CUR = loadXlsx(P('submit-answer.xlsx'));
const PREV_FILE = '/tmp/submit-answer_before_human_revisions_20261127_195850.xlsx';
const PREV = fs.existsSync(PREV_FILE) ? loadXlsx(PREV_FILE) : null;

const Q = new Map();
let curDoc = null;
for (const raw of fs.readFileSync(P('files/tests.md'), 'utf8').split('\n')) {
    const h = /^## ([0-9]+)\./.exec(raw.trim());
    if (h) { curDoc = h[1].replace(/^0+/, '').padStart(3, '0'); continue; }
    const m = /^- Q(\d+) \[([^\]]+)\]\s*(.*)$/.exec(raw.trim());
    if (m) {
        const seg = m[2].split('/');
        const type = seg[seg.length - 1];
        const kind = ['structure', 'extract', 'thinking'].includes(seg[0])
            ? seg[0]
            : (/^恢复|^请恢复/.test(m[3]) ? 'structure' : 'extract');
        Q.set(+m[1], { doc: curDoc, kind, type, text: m[3] });
    }
}
const IDS = [...Q.keys()].sort((a, b) => a - b);

const TSV = new Map();
for (const f of fs.readdirSync(P('files/answers')).filter(f => /^a_\d+\.tsv$/.test(f))) {
    for (const l of fs.readFileSync(P('files/answers', f), 'utf8').split('\n').slice(1)) {
        if (!l.trim()) continue;
        const c = l.split('\t');
        if (!/^\d+$/.test(c[0])) continue;
        TSV.set(+c[0], { ans: c[1] ?? '', conf: c[2] || '', note: c.slice(3).join('\t') });
    }
}

const MD = new Map();
for (const line of fs.readFileSync(P('human_verification.md'), 'utf8').split('\n')) {
    if (!/^\| Q\d+ /.test(line)) continue;
    const p = line.split(/(?<!\\)\|/);
    if (p.length !== 7) continue;
    const un = s => s.trim().replace(/\\\|/g, '|');
    MD.set(+p[1].trim().replace(/^Q/, ''), {
        image: un(p[2]), question: un(p[3]), md: un(p[4]), reason: un(p[5]),
    });
}

const HQ = new Map();
if (fs.existsSync(P('files/headersquestion.md'))) {
    const txt = fs.readFileSync(P('files/headersquestion.md'), 'utf8');
    const re = /### Q(\d+)[^\n]*\n[\s\S]*?```json\n([\s\S]*?)```/g;
    let m;
    while ((m = re.exec(txt))) {
        try { HQ.set(+m[1], JSON.parse(m[2])); } catch (e) { /* ignore */ }
    }
}
const shape = t => JSON.stringify({
    r: t.row_count, c: t.col_count,
    cells: (t.cells || []).map(x => [x.text, x.row, x.col, x.rowspan, x.colspan]).sort(),
});
const hqDiff = new Set();
for (const [id, ref] of HQ) {
    if (!CUR.has(id)) continue;
    try {
        const mine = JSON.parse(String(CUR.get(id)));
        if (shape(mine) !== shape(ref)) hqDiff.add(id);
    } catch (e) { hqDiff.add(id); }
}

const CHANGED = new Set([22, 106, 121, 143, 152, 158, 229, 247, 252, 259, 269, 459, 471, 484, 532, 542, 638, 703, 817, 862]);
const EQUIV = new Set([20, 849]);
const PENDING = new Map([
    [19, '13 项是营业利润以下项目；营业总收入标准构成为主营业务收入+其他业务收入'],
    [238, '同题原因与 024extract 均写「主分区数量=2」'],
    [248, '16%/23%/25% 不低于 10%；同题原因只列 6/2/5/4 四项'],
    [354, '该题为 extract/number，同题原因明确取数值段 121.75'],
    [491, '052extract 标注商品明细表为「可见主表，9 列」'],
    [492, '052 可见主表 Table2 r0c0=项号'],
    [493, '052 可见主表 Table2 r0c8=征免'],
    [528, '055 表内无 20299；最低活动价 399（加装行），套餐最低 20699'],
    [531, '056extract 主表 7 列（1 时间列 + 6 Day 列）'],
    [595, '062 图 Writing Quality 组 DS/Gem/Tie=4/2/0；md 的 2/4/0 是指令遵循组'],
    [769, '080 同题原因明确给 0 基行号 45；md 的 15 为笔误'],
]);
const LOW = new Set([...TSV].filter(([, v]) => v.conf === 'low').map(([id]) => id));
const BLANK_CHECK = new Map([
    [252, '空串 vs "Units"：备注称 r0c0 空白、r0c1="Units"'],
    [259, '空串 vs "OCR benchmark table"：备注称图内无标题、hint 为 OCR benchmark table'],
    [459, '空串 vs "资产负债表"：备注按科目性质推定资产负债表'],
    [484, '空串 vs "Yes"：备注明确写「取含图标=Yes」，当前空串，明显冲突'],
]);
const keptLow = new Set([...LOW].filter(id => !CHANGED.has(id) && !EQUIV.has(id) && !PENDING.has(id)));
const diff = new Set([...OLD.keys()].filter(id => String(OLD.get(id) ?? '') !== String(CUR.get(id) ?? '')));
const diffNP = [...diff].filter(id => !PENDING.has(id)).sort((a, b) => a - b);

const typeOf = id => {
    const q = Q.get(id);
    if (!q) return '?';
    return q.kind === 'structure' ? 'structure' : q.type;
};
const docOf = id => Q.get(id)?.doc || '';
const textOf = id => Q.get(id)?.text || '';
const confOf = id => TSV.get(id)?.conf || '?';
const noteOf = id => TSV.get(id)?.note || MD.get(id)?.reason || '';
const curOf = id => String(CUR.get(id) ?? '');
const oldOf = id => String(OLD.get(id) ?? '');
const prevOf = id => String((PREV ? PREV.get(id) : TSV.get(id)?.ans) ?? '');
const riskWords = /待确认|不确定|推测|推断|疑似|歧义|未定|若|备选|需人工/;
const hasAlt = id => riskWords.test(noteOf(id));
const highAlt = IDS.filter(id => confOf(id) === 'high' && riskWords.test(noteOf(id)));

const esc = s => String(s ?? '').replace(/\|/g, '\\|').replace(/\r?\n/g, ' ').replace(/\s+/g, ' ').trim();
const cut = (s, n) => { s = String(s ?? ''); return s.length > n ? s.slice(0, n) + '…' : s; };
const cell = (s, n = 120) => esc(cut(s, n));
const show = s => String(s ?? '') === '' ? '(空)' : String(s ?? '');

const docImg = new Map();
for (const doc of new Set([...Q.values()].map(q => q.doc))) {
    let src = null;
    for (const ext of ['jpg', 'jpeg', 'png']) {
        const f = `files/images/${doc}.${ext}`;
        if (fs.existsSync(P(f))) { src = f; break; }
    }
    if (!src) {
        const ef = `files/extract_result/${doc}extract.md`;
        if (fs.existsSync(P(ef))) {
            const t = fs.readFileSync(P(ef), 'utf8');
            const m = t.match(/^- 来源[:：]\s*([^\s（(]+)/m);
            if (m && /\.(jpg|jpeg|png)$/i.test(m[1]) && fs.existsSync(P(m[1]))) src = m[1];
        }
    }
    if (!src) {
        const pdf = `files/pdf/${doc}.pdf`;
        if (fs.existsSync(P(pdf))) src = pdf;
    }
    docImg.set(doc, src);
}
const docCell = id => {
    const d = docOf(id);
    const src = docImg.get(d);
    if (!src) return d;
    return `${d} [${/\.pdf$/i.test(src) ? 'PDF' : '图'}](${src})`;
};

function structSummary(s) {
    try {
        const o = JSON.parse(String(s));
        return `${o.row_count}×${o.col_count} / ${(o.cells || []).length} 格`;
    } catch (e) { return cell(s, 80); }
}
function arrSummary(s) {
    try {
        const a = JSON.parse(String(s));
        if (Array.isArray(a)) {
            const objs = a.filter(x => x && typeof x === 'object').length;
            return `${a.length} 项${objs ? `（${objs} 对象）` : ''}: ${cut(JSON.stringify(a), 110)}`;
        }
    } catch (e) { /* ignore */ }
    return cut(s, 110);
}
function summary(id, val) {
    const t = typeOf(id);
    if (t === 'structure') return structSummary(val);
    if (t === 'json_array') return arrSummary(val);
    return cut(val, 105);
}
function structDiff(id) {
    try {
        const a = JSON.parse(oldOf(id)), b = JSON.parse(curOf(id));
        if (a.row_count !== b.row_count || a.col_count !== b.col_count) {
            return `尺寸 ${a.row_count}×${a.col_count} → ${b.row_count}×${b.col_count}`;
        }
        const key = c => `${c.row},${c.col}`;
        const pack = c => JSON.stringify([c.text, c.rowspan, c.colspan]);
        const ma = new Map((a.cells || []).map(c => [key(c), c]));
        const mb = new Map((b.cells || []).map(c => [key(c), c]));
        const keys = [...new Set([...ma.keys(), ...mb.keys()])];
        const diffs = [];
        for (const k of keys) {
            const ca = ma.get(k), cb = mb.get(k);
            if (!ca || !cb) {
                diffs.push(`${k} ${ca ? pack(ca) : '(缺)'} → ${cb ? pack(cb) : '(缺)'}`);
            } else if (pack(ca) !== pack(cb)) {
                if (cut(ca.text, 18) === cut(cb.text, 18)) {
                    diffs.push(`${k} ${pack(ca)} → ${pack(cb)}`);
                } else {
                    diffs.push(`${k} ${JSON.stringify(cut(ca.text, 18))} → ${JSON.stringify(cut(cb.text, 18))}`);
                }
            }
        }
        if (!diffs.length) return 'JSON 等价，仅格式不同';
        return `${diffs.length} 格变化: ${diffs.slice(0, 3).join('; ')}${diffs.length > 3 ? ' …' : ''}`;
    } catch (e) { return '解析失败'; }
}

function arrayDiff(id) {
    let a, b;
    try {
        a = JSON.parse(oldOf(id));
        b = JSON.parse(curOf(id));
    } catch (e) { return '解析失败'; }
    if (!Array.isArray(a) || !Array.isArray(b)) return '类型不同';
    if (JSON.stringify(a) === JSON.stringify(b)) return 'JSON 等价，仅格式不同';
    const out = [];
    if (a.length !== b.length) out.push(`长度 ${a.length}→${b.length}`);
    const n = Math.max(a.length, b.length);
    for (let i = 0; i < n; i++) {
        const sa = JSON.stringify(a[i]);
        const sb = JSON.stringify(b[i]);
        if (sa !== sb) out.push(`${i}: ${cut(sa ?? '空', 30)}→${cut(sb ?? '空', 30)}`);
    }
    if (!out.length) return '元素等价，仅类型/格式不同';
    return `${out.slice(0, 4).join('; ')}${out.length > 4 ? ' …' : ''}`;
}

function flagsFor(id) {
    const out = [];
    if (confOf(id) === 'low') out.push('low');
    const t = typeOf(id);
    if (t === 'structure') {
        if (hqDiff.has(id)) out.push('参考不一致');
        if (/rowspan|colspan|表头|行数|列数|合并|跨列|视觉|像素/.test(noteOf(id))) out.push('结构风险');
    } else if (t === 'json_array') {
        try {
            const a = JSON.parse(curOf(id));
            if (Array.isArray(a)) {
                if (a.some(x => x === '' || x === null)) out.push('空占位');
                if (a.some(x => typeof x === 'string' && /^-?\d+(\.\d+)?$/.test(x))) out.push('数字字符串');
                const ne = a.filter(x => x !== '' && x !== null).map(x => JSON.stringify(x));
                if (new Set(ne).size < ne.length) out.push('重复值');
            }
        } catch (e) { out.push('JSON异常'); }
        if (/顺序|去重|只列非空|空值|个数|格式/.test(noteOf(id))) out.push('口径');
    }
    if (hasAlt(id)) out.push('有备选');
    return [...new Set(out)];
}

const sortRisk = (a, b) => {
    const la = confOf(a) === 'low' ? 0 : 1;
    const lb = confOf(b) === 'low' ? 0 : 1;
    if (la !== lb) return la - lb;
    const aa = hasAlt(a) ? 0 : 1;
    const ab = hasAlt(b) ? 0 : 1;
    if (aa !== ab) return aa - ab;
    return a - b;
};

const md = [];
const total = IDS.length;
const score = 73.7, prevScore = 67.7;
const correct = Math.round(total * score / 100);
const wrong = total - correct;
const prevCorrect = Math.round(total * prevScore / 100);
const delta = correct - prevCorrect;
const lowPool = 163;
const lowScenarios = [100, 80, 70, 60].map(pct => {
    const lowErr = Math.round(lowPool * pct / 100);
    const highErr = wrong - lowErr;
    return { pct, lowErr, highErr, highRate: (highErr / 725 * 100).toFixed(1) };
});

md.push('# 低置信答案复核清单（73.7 分后）', '');
md.push(`- 生成时间：${new Date().toLocaleString('zh-CN', { hour12: false })}`);
md.push('- 生成脚本：`node files/scripts/build_low_confidence_261127.js`');
md.push(`- 提交文件：\`submit-answer.xlsx\`（${total} 行）`);
md.push(`- 当前分数：**${score.toFixed(1)}**（上一版 ${prevScore.toFixed(1)}，净增 ${(score - prevScore).toFixed(1)} 分）`);
md.push('- 复核范围：P0 待裁决 11 + P1 旧/新差异 282 + P2 保留低置信 150 + P3 高置信结构/数组 48 + P4 格式/高置信抽检');
md.push('- 说明：答案列取自当前 `submit-answer.xlsx`；TSV 的 confidence 仍是旧标记，本文件按复核状态重新分组。');
md.push('');

md.push('## 0. 用 73.7 分反推', '');
md.push(`- 908 题、73.7% ≈ **${correct} 题正确 / ${wrong} 题错误**（等权、无部分分假设；若平台加权或给部分分，题数为近似）。`);
md.push(`- 上一版 67.7% ≈ ${prevCorrect} 题正确；本版净增约 **${delta} 题**。`);
md.push('- 上一版 `answer_261127.xlsx` 与当前 `submit-answer.xlsx` 有 **293 条答案不同**；其中 11 条是后来扣下的 md 冲突项，282 条是旧 base 的差异。');
md.push('- 注意：20 条人工修订在上一版 67.7 文件里**已经存在**，所以 +6.0 分不是这 20 条带来的；它来自 282 条旧差异 + 11 条扣回项的净效果。');
md.push('- 293 条差异中净修正约 54 条；若没有回归，约 54 条修好、其余约 239 条仍未修正或仍错。总分只能给出总量，不能反推具体题号。');
md.push('');

md.push('### 0.1 剩余错误的大致归属', '');
md.push('| 旧文件在 293 条差异中原本答对的条数 x | 当前差异题中仍错 239−x | 未变 615 题中仍错 x |');
md.push('|---:|---:|---:|');
for (const x of [0, 50, 100, 150]) {
    md.push(`| ${x} | ${wrong - x} | ${x} |`);
}
md.push('');
md.push('旧值里有大量对象数组、24 个结构题和旧口径明显不对，x 不太可能很大；若 x≈50，则 282 条差异题里仍有约 **189 条错**，未变题里约 **50 条错**。因此 P1 的 282 条是最高优先复核池。');
md.push('');

md.push('### 0.2 低置信池与高置信残余', '');
md.push('- 183 条 low = 20 条已改 + 2 条等价 + 11 条待定 + 150 条保留。假设 20 条已改全对，仍有 **163 条**低置信候选（11 待定 + 150 保留 + 2 等价）。');
md.push('- 150 条保留里有 **84 条**备注仍含「若/备选/待确认/未定」，说明“保留”只是没有更强证据，不是已验证正确。');
md.push('');
md.push('| 低置信候选错误率 | 低置信错误 | 高置信 725 条中仍需承担的错误 | 高置信错误率 |');
md.push('|---:|---:|---:|---:|');
for (const s of lowScenarios) {
    md.push(`| ${s.pct}% | ${s.lowErr} | ${s.highErr} | ${s.highRate}% |`);
}
md.push('');
md.push('也就是说，**不能只查 183 条 low**；高置信组仍有大约 76–142 条错误（10%–20%）。');
md.push('');

md.push('### 0.3 复核优先级', '');
md.push('| 组 | 数量 | 为什么查 | 理论上限 |');
md.push('|---|---:|---|---:|');
md.push('| P0 待裁决 | 11 | md 与 extract/原图冲突，需最终定值 | +1.2 分 |');
md.push('| P1 旧/新差异 | 282 | 预计承载 60%–85% 的剩余错误 | +31.1 分（全错全对的上限） |');
md.push('| P2 保留 low | 150 | 复核后仍未改，84 条有明确备选 | +16.5 分（上限，和 P1 有重叠） |');
md.push('| P3 高置信结构/数组 | 48 | exact-match 敏感，旧/新一致但未必对 | +5.3 分（上限） |');
md.push(`| P4 格式/高置信抽检 | 4+11+${highAlt.length}+30 | 空值、数字格式、high 组抽样 | 用于估误差率 |`);
md.push('');
md.push('建议顺序：P0 → P1 2.0 → P1 结构/数组 → P1 数值/文本 → P2 有备选 → P3/P4 抽检。P2 有 91 条与 P1 重叠，改答案时不要重复计数；数组/结构题按 exact-match 风险处理，数字字符串、百分号、空格、全半角括号都可能整题判错。');
md.push('');

md.push('## 1. P0：11 条待裁决（md 与证据冲突）', '');
md.push('当前值保留在 `submit-answer.xlsx`；md 拟改值来自 `human_verification.md`。这 11 条不要再盲目按 md 覆盖。', '');
md.push('| 题号 | 文档 | 类型 | 当前答案 | md 拟改 | 问题 | 保留依据 |');
md.push('|---|---|---|---|---|---|---|');
for (const id of [...PENDING.keys()].sort((a, b) => a - b)) {
    const mdv = MD.get(id)?.md || '';
    md.push(`| Q${id} | ${docCell(id)} | ${typeOf(id)} | ${cell(show(curOf(id)), 200)} | ${cell(show(mdv), 200)} | ${cell(textOf(id), 100)} | ${cell(PENDING.get(id), 180)} |`);
}
md.push('');

md.push('## 2. P1：旧/新差异 282 条（最高优先复核池）', '');
md.push('“旧值”是 67.7 版 `answer_261127.xlsx`，“当前值”是 73.7 版 `submit-answer.xlsx`。完整值见 xlsx；这里只截断展示。', '');
md.push('- “结构差异/数组差异”列若写「JSON 等价，仅格式不同」，说明旧/新语义相同，可跳过；其余按差异格逐项核对。');
md.push('- 2.0 是人工挑出的高风险改动速查；2.1–2.5 是完整 282 条。');
md.push('');
const P1_RISK = [
    [488, '中英布尔口径：旧值「否/是/是」改为「No/Yes/Yes」，题面为中文'],
    [498, '中英布尔口径：语义已从旧值修正，但输出改为 Yes/No；需确认 gold 用哪种'],
    [338, '数字字符串：职级 5 改成 "5"'],
    [368, '数字字符串：上午/下午节数 5、2 改成 "5"、"2"'],
    [148, '数字字符串：页码 "37" 保留字符串'],
    [168, '数字字符串：分数 313、250 改成 "313"、"250"'],
    [118, '数字字符串：阶段数 3 改成 "3"'],
    [609, '结构文本疑似 OCR 回归：Rainfall (mm) → Rainfalla (mm)'],
    [681, '小数位：C 由 0.03 改为 0.1，备注要求 0.10'],
    [468, '小数位：7059703916.00 等改为数值，备注保留 .00'],
    [244, '百分号：旧值 "33%" 改为 33'],
    [790, '空格：标题括号内多出空格「（ 号清单）」'],
    [724, '格式：$1,000,000 改为 $1000000（去逗号）'],
    [904, '内容+空格：末项 LLL 改为 LLLL，逗号后空格被去掉'],
    [903, '格式：变量名逗号后空格被去掉'],
    [108, '格式：半角括号/斜杠改为全角括号'],
    [128, '表述：未注明/Not specified 改为 N/A'],
];
md.push(`### 2.0 高风险改动速查（${P1_RISK.length} 条）`, '');
md.push('不是断言这些一定错，而是旧/新差异里最像“口径/格式/OCR 回归”的一批，建议先看。', '');
md.push('| 题号 | 类型 | 旧值 → 当前值 | 风险 |');
md.push('|---|---|---|---|');
for (const [id, why] of P1_RISK) {
    if (!diffNP.includes(id)) continue;
    md.push(`| Q${id} | ${typeOf(id)} | ${cell(summary(id, oldOf(id)), 90)} → ${cell(summary(id, curOf(id)), 90)} | ${cell(why, 130)} |`);
}
md.push('');
const groups = [
    ['structure', '结构题'],
    ['json_array', '数组题'],
    ['number', '数值题'],
    ['string', '文本题'],
    ['other', '其他'],
];
let p1n = 0;
for (const [g, label] of groups) {
    const ids = diffNP.filter(id => {
        const t = typeOf(id);
        return g === 'other' ? !['structure', 'json_array', 'number', 'string'].includes(t) : t === g;
    }).sort(sortRisk);
    if (!ids.length) continue;
    p1n += ids.length;
    const isStruct = g === 'structure';
    const isArray = g === 'json_array';
    md.push(`### 2.${groups.findIndex(x => x[0] === g) + 1} ${label}（${ids.length} 条）`, '');
    md.push(isStruct
        ? '| 题号 | 文档 | 置信 | 旧值（67.7） | 当前值（73.7） | 结构差异 | 问题 | 复核点/备注 |'
        : isArray
            ? '| 题号 | 文档 | 置信 | 旧值（67.7） | 当前值（73.7） | 数组差异 | 问题 | 复核点/备注 |'
            : '| 题号 | 文档 | 置信 | 旧值（67.7） | 当前值（73.7） | 问题 | 复核点/备注 |');
    md.push(isStruct || isArray ? '|---|---|---|---|---|---|---|---|' : '|---|---|---|---|---|---|---|');
    for (const id of ids) {
        const oldS = summary(id, oldOf(id));
        const curS = summary(id, curOf(id));
        const fl = flagsFor(id);
        const note = (fl.length ? `[${fl.join('][')}] ` : '') + noteOf(id);
        if (isStruct) {
            md.push(`| Q${id} | ${docCell(id)} | ${confOf(id)} | ${cell(oldS, 120)} | ${cell(curS, 120)} | ${cell(structDiff(id), 150)} | ${cell(textOf(id), 90)} | ${cell(note, 200)} |`);
        } else if (isArray) {
            md.push(`| Q${id} | ${docCell(id)} | ${confOf(id)} | ${cell(oldS, 120)} | ${cell(curS, 120)} | ${cell(arrayDiff(id), 150)} | ${cell(textOf(id), 90)} | ${cell(note, 200)} |`);
        } else {
            md.push(`| Q${id} | ${docCell(id)} | ${confOf(id)} | ${cell(oldS, 120)} | ${cell(curS, 120)} | ${cell(textOf(id), 90)} | ${cell(note, 200)} |`);
        }
    }
    md.push('');
}
if (p1n !== diffNP.length) md.push(`> 警告：P1 分组数 ${p1n} 与差异数 ${diffNP.length} 不一致。`, '');

md.push('## 3. P2：保留低置信 150 条（复核后未改）', '');
md.push('这 150 条是 183 条 low 中扣掉 20 条已改、2 条等价、11 条待定后的剩余项；**保留不等于正确**。', '');
md.push(`- 有明确备选/待确认：84 条；无明确备选：66 条。`);
md.push(`- 同时在 P1 差异池：${[...keptLow].filter(id => diff.has(id)).length} 条；只在 P2：${[...keptLow].filter(id => !diff.has(id)).length} 条。`);
md.push('');
md.push('| 题号 | 文档 | 类型 | 当前答案 | 问题 | 标记 | 备注/备选 | 在P1 |');
md.push('|---|---|---|---|---|---|---|---|');
const keptIds = [...keptLow].sort((a, b) => {
    const aa = hasAlt(a) ? 0 : 1, ab = hasAlt(b) ? 0 : 1;
    if (aa !== ab) return aa - ab;
    const ia = diff.has(a) ? 1 : 0, ib = diff.has(b) ? 1 : 0;
    if (ia !== ib) return ia - ib;
    return a - b;
});
for (const id of keptIds) {
    const fl = flagsFor(id);
    md.push(`| Q${id} | ${docCell(id)} | ${typeOf(id)} | ${cell(summary(id, curOf(id)), 110)} | ${cell(textOf(id), 90)} | ${cell(fl.join(' '), 80)} | ${cell(noteOf(id), 200)} | ${diff.has(id) ? '是' : '否'} |`);
}
md.push('');

const highStructs = IDS.filter(id => typeOf(id) === 'structure' && confOf(id) === 'high'
    && !diff.has(id) && !PENDING.has(id) && !CHANGED.has(id) && !EQUIV.has(id));
const highArrays = IDS.filter(id => typeOf(id) === 'json_array' && confOf(id) === 'high'
    && !diff.has(id) && !PENDING.has(id) && !CHANGED.has(id) && !EQUIV.has(id));
md.push('## 4. P3：高置信结构/数组 48 条（旧/新一致，但 exact-match 敏感）', '');
md.push('这些题不在 P1/P2，且置信为 high；列出来做低优先级抽检，不代表已经怀疑它们是错的。', '');
md.push('| 题号 | 文档 | 类型 | 当前值/尺寸 | 问题 | 标记/备注 |');
md.push('|---|---|---|---|---|---|');
for (const id of [...highStructs, ...highArrays].sort((a, b) => a - b)) {
    const fl = flagsFor(id);
    const note = (fl.length ? `[${fl.join('][')}] ` : '') + noteOf(id);
    md.push(`| Q${id} | ${docCell(id)} | ${typeOf(id)} | ${cell(summary(id, curOf(id)), 120)} | ${cell(textOf(id), 90)} | ${cell(note, 180)} |`);
}
md.push('');

md.push('## 5. P4：格式与高置信抽检', '');
md.push('### 5.1 空答案 4 条（均需核对空串/取值口径）', '');
md.push('| 题号 | 文档 | 类型 | 当前答案 | 问题 | 空值核对 | 说明 |');
md.push('|---|---|---|---|---|---|---|');
for (const id of [252, 259, 459, 484]) {
    md.push(`| Q${id} | ${docCell(id)} | ${typeOf(id)} | (空) | ${cell(textOf(id), 100)} | ${cell(BLANK_CHECK.get(id) || '', 150)} | ${cell(noteOf(id), 180)} |`);
}
md.push('');

md.push('### 5.2 数值尾零/格式 11 条', '');
md.push('TSV 原值是带尾零的字符串，提交时按数值规范化；若判分是数值比较则无碍，若按字符串精确匹配则可能丢分。', '');
md.push('| 题号 | 文档 | TSV 原值 | 当前值 | 问题 |');
md.push('|---|---|---|---|---|');
const trailing = IDS.filter(id => typeOf(id) === 'number' && /^-?\d+\.\d*0$/.test(String(TSV.get(id)?.ans ?? '').trim()));
for (const id of trailing) {
    md.push(`| Q${id} | ${docCell(id)} | ${cell(TSV.get(id)?.ans, 40)} | ${cell(curOf(id), 40)} | ${cell(textOf(id), 90)} |`);
}
md.push('');
md.push('另：Q468 / Q681 / Q714 的备注要求保留 `.00` / `0.10`，当前 xlsx 为数值；若 gold 按字符串精确匹配，需要改回字符串。');
md.push('');

md.push(`### 5.3 高置信但备注含备选 ${highAlt.length} 条`, '');
md.push('| 题号 | 文档 | 类型 | 当前答案 | 问题 | 备注 |');
md.push('|---|---|---|---|---|---|');
for (const id of highAlt) {
    md.push(`| Q${id} | ${docCell(id)} | ${typeOf(id)} | ${cell(summary(id, curOf(id)), 100)} | ${cell(textOf(id), 90)} | ${cell(noteOf(id), 200)} |`);
}
md.push('');

md.push('### 5.4 Q112 / Q113 疑似无表头幻觉', '');
md.push('012 的 Table 1 没有表头行，当前按列语义写成「序号 / 证书要求」；若 gold 取 Table 2/3/4，则可能是「Course of Study / Remarks」。这两条同时出现在 P2/P1，需优先定表。', '');
md.push('| 题号 | 文档 | 当前答案 | 问题 | 备注 |');
md.push('|---|---|---|---|---|');
for (const id of [112, 113]) {
    md.push(`| Q${id} | ${docCell(id)} | ${cell(curOf(id), 40)} | ${cell(textOf(id), 90)} | ${cell(noteOf(id), 200)} |`);
}
md.push('');

md.push('### 5.5 高置信 number/string 抽检 30 条', '');
md.push('从 006–008、060–077、084–089、092 这些已知高风险文档中，抽 30 条 high 的 number/string；非穷举，用于估算 high 组残余错误率。', '');
const riskyDoc = d => /^00[678]$/.test(d) || /^(06\d|07[0-7])$/.test(d) || /^08[4-9]$/.test(d) || d === '092';
const samplePool = IDS.filter(id => confOf(id) === 'high'
    && ['number', 'string'].includes(typeOf(id))
    && riskyDoc(docOf(id))
    && !CHANGED.has(id) && !EQUIV.has(id) && !PENDING.has(id));
const special = [401, 441, 449, 520, 688].filter(id => samplePool.includes(id));
const rest = samplePool.filter(id => !special.includes(id));
const need = Math.max(0, 30 - special.length);
const sample = [...special];
const step = rest.length / need;
for (let i = 0; i < need; i++) sample.push(rest[Math.floor(i * step)]);
const sampleIds = [...new Set(sample)].sort((a, b) => a - b);
md.push('| 题号 | 文档 | 类型 | 当前答案 | 问题 | 备注/抽检理由 |');
md.push('|---|---|---|---|---|---|');
for (const id of sampleIds) {
    const tag = special.includes(id) ? '[重点: 备注含备选] ' : '';
    md.push(`| Q${id} | ${docCell(id)} | ${typeOf(id)} | ${cell(curOf(id), 90)} | ${cell(textOf(id), 90)} | ${cell(tag + noteOf(id), 180)} |`);
}
md.push('');

md.push('### 5.6 判分口径确认清单', '');
md.push('- 空值：`""` / `0` / 缺行，gold 用哪一种？重点看 P2 的空占位数组和 4 条空答案。');
md.push('- 合计：含不含“合计/总计/其中”行？Q7、Q8、Q22、Q35、Q57 等仍有分歧。');
md.push('- 单位：元 / 万元 / 百万元 / 亿元；百分号还是小数；保留几位小数。');
md.push('- 格式：中英混排、全角/半角括号、冒号、空格、`Co- Scholastic` 这类 OCR 空格。');
md.push('- 题型：number 题不要输出字符串；json_array 的元素顺序和类型（数字 vs 数字字符串）要统一。');
md.push('');

md.push('## 附录 A：20 条已改答案（67.7 与 73.7 都包含，列出供回归核对）', '');
md.push('| 题号 | 文档 | 类型 | 修订前 | 当前值 | 依据 |');
md.push('|---|---|---|---|---|---|');
for (const id of [...CHANGED].sort((a, b) => a - b)) {
    const basis = BLANK_CHECK.has(id)
        ? `[空值核对] ${BLANK_CHECK.get(id)}；原备注：${noteOf(id)}`
        : noteOf(id);
    md.push(`| Q${id} | ${docCell(id)} | ${typeOf(id)} | ${cell(show(prevOf(id)), 110)} | ${cell(show(curOf(id)), 110)} | ${cell(basis, 180)} |`);
}
md.push('');

md.push('## 附录 B：2 条等价确认（Q20 / Q849）', '');
md.push('| 题号 | 文档 | 类型 | 修订前 | 当前值 | md 值 | 说明 |');
md.push('|---|---|---|---|---|---|---|');
for (const id of [20, 849]) {
    const mdv = MD.get(id)?.md || '';
    md.push(`| Q${id} | ${docCell(id)} | ${typeOf(id)} | ${cell(show(prevOf(id)), 100)} | ${cell(show(curOf(id)), 100)} | ${cell(show(mdv), 100)} | ${cell(MD.get(id)?.reason || '', 180)} |`);
}
md.push('');

md.push('## 附录 C：与 `files/headersquestion.md` 参考不一致的结构题', '');
md.push('`headersquestion.md` 早于本轮重提取；071/072/073/074/075/092 的结构已按两遍复核重建。以下只作交叉核对，不改当前答案。', '');
md.push('| 题号 | 文档 | 差异 | 参考 / 当前 |');
md.push('|---|---|---|---|');
for (const id of [...hqDiff].filter(id => Q.has(id)).sort((a, b) => a - b)) {
    const ref = HQ.get(id);
    let mine = null;
    try { mine = JSON.parse(curOf(id)); } catch (e) { /* ignore */ }
    const same = mine && ref && mine.row_count === ref.row_count && mine.col_count === ref.col_count;
    const status = same ? '行列数一致、单元格建模不同' : `行列数不同（参考 ${ref?.row_count}×${ref?.col_count} / 当前 ${mine?.row_count}×${mine?.col_count}）`;
    md.push(`| Q${id} | ${docCell(id)} | ${status} | 参考：\`${cell(JSON.stringify(ref), 300)}\`<br>当前：\`${cell(JSON.stringify(mine), 300)}\` |`);
}
md.push('');

md.push('## 附：估算假设与复跑', '');
md.push('- 73.7 按每题等权、无部分分折算；若平台加权/给部分分，239 这个总数只是近似。');
md.push('- “20 条已改全对”是乐观假设；若其中有错，低置信池更大，high 组承担的错误更少。');
md.push('- “无回归”假设：若当前答案在修正旧题的同时改错了原本正确的题，净 +54 会低估实际修正数，但总错误仍是 239 左右。');
md.push('- 旧版 `low_confidence.md` 已备份到 `/tmp/low_confidence_before_261127.md`。');
md.push('- 本文件只读 `submit-answer.xlsx`，未修改提交答案。');
md.push('');

fs.writeFileSync(P('low_confidence.md'), md.join('\n') + '\n');
console.log(`-> low_confidence.md  ${(Buffer.byteLength(md.join('\n') + '\n') / 1024).toFixed(1)} KB`);
console.log(`total=${total} low=${LOW.size} keptLow=${keptLow.size} diff=${diff.size} diffNP=${diffNP.length} pending=${PENDING.size} changed=${CHANGED.size}`);
console.log(`P1 groups: structure=${diffNP.filter(id => typeOf(id) === 'structure').length} array=${diffNP.filter(id => typeOf(id) === 'json_array').length} number=${diffNP.filter(id => typeOf(id) === 'number').length} string=${diffNP.filter(id => typeOf(id) === 'string').length}`);
console.log(`P2: keptLow=${keptLow.size} inP1=${[...keptLow].filter(id => diff.has(id)).length} onlyP2=${[...keptLow].filter(id => !diff.has(id)).length} withAlt=${[...keptLow].filter(hasAlt).length}`);
console.log(`P3: highStructs=${highStructs.length} highArrays=${highArrays.length}`);
console.log(`P4: blanks=4 trailing=${trailing.length} highAlt=${highAlt.length} sample=${sampleIds.length}`);
console.log(`HQ diffs=${[...hqDiff].filter(id => Q.has(id)).length}`);