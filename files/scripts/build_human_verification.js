const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '../..');
const ANS = path.join(ROOT, 'files/answers');
const HQ = path.join(ROOT, 'files/headersquestion.md');
const EXTRACT = path.join(ROOT, 'files/extract_result');
const OUT = path.join(ROOT, 'human_verification.md');

const tests = fs.readFileSync(path.join(ROOT, 'files/tests.md'), 'utf8').split('\n');
let cur = null;
const Q = {};
for (const raw of tests) {
    const t = raw.trim();
    const h = /^## ([0-9]+)\./.exec(t);
    if (h) { cur = h[1].replace(/^0+/, '').padStart(3, '0'); continue; }
    const q = /^- Q(\d+) \[([^\]]+)\]\s*(.*)$/.exec(t);
    if (q) Q[+q[1]] = { doc: cur, kind: q[2], text: q[3] };
}

const ans = {}, low = {};
for (const f of fs.readdirSync(ANS).filter(f => /^a_\d+\.tsv$/.test(f))) {
    for (const l of fs.readFileSync(path.join(ANS, f), 'utf8').split('\n')) {
        if (!l.trim() || /^id\t/.test(l)) continue;
        const c = l.split('\t');
        const id = Number(c[0]);
        if (!Number.isInteger(id)) continue;
        const rec = { answer: c[1] || '', conf: (c[2] || '').toLowerCase(), note: c.slice(3).join('\t').trim() };
        ans[id] = rec;
        if (rec.conf === 'low') low[id] = rec;
    }
}

const refs = {};
if (fs.existsSync(HQ)) {
    const txt = fs.readFileSync(HQ, 'utf8');
    const re = /### Q(\d+)[^\n]*\n[\s\S]*?```json\n([\s\S]*?)```/g;
    let m;
    while ((m = re.exec(txt))) {
        try { refs[+m[1]] = JSON.parse(m[2]); } catch (e) { /* 忽略不可解析的参考条目 */ }
    }
}
const shape = t => JSON.stringify({
    r: t.row_count, c: t.col_count,
    cells: (t.cells || []).map(x => [x.text, x.row, x.col, x.rowspan, x.colspan]).sort(),
});
const diffOnly = [];
for (const id of Object.keys(refs).map(Number)) {
    if (id in low || !(id in ans)) continue;
    let mine;
    try { mine = JSON.parse(ans[id].answer); } catch (e) { continue; }
    if (shape(mine) !== shape(refs[id])) diffOnly.push(id);
}
diffOnly.sort((a, b) => a - b);

const rows = [...Object.keys(low).map(Number), ...diffOnly].sort((a, b) => a - b);
const cell = s => String(s).replace(/\|/g, '\\|').replace(/\r?\n/g, '<br>');
const typeOf = id => {
    const seg = ((Q[id] || {}).kind || '').split('/');
    return seg[seg.length - 1];
};
const submitted = (id, v) => {
    if (typeOf(id) === 'number' && /^-?\d+(\.\d+)?([eE][-+]?\d+)?$/.test(String(v).trim())) return String(Number(v));
    return v;
};

// 从 extract 的每张表「来源」行取图片；同一文档多页时按 TableN 区分
const docTables = {};
for (const id of new Set(rows.map(id => (Q[id] || {}).doc))) {
    const f = path.join(EXTRACT, `${id}extract.md`);
    const map = {};
    if (fs.existsSync(f)) {
        let curTable = null;
        for (const line of fs.readFileSync(f, 'utf8').split('\n')) {
            let m = /^### Table (\d+):/.exec(line);
            if (m) { curTable = +m[1]; continue; }
            m = /^- 来源:\s*(\S+\.(?:jpg|jpeg|png|webp))/i.exec(line);
            if (m && curTable) { map[curTable] = m[1]; curTable = null; }
        }
    }
    docTables[id] = map;
}

function imageSize(file) {
    const b = fs.readFileSync(path.join(ROOT, file));
    if (b[0] === 0x89 && b[1] === 0x50) return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
    if (b[0] === 0xFF && b[1] === 0xD8) {
        let i = 2;
        while (i < b.length - 9) {
            if (b[i] !== 0xFF) { i++; continue; }
            const marker = b[i + 1];
            if (marker === 0xD8 || marker === 0x01 || (marker >= 0xD0 && marker <= 0xD7)) { i += 2; continue; }
            if ((marker >= 0xC0 && marker <= 0xCF) && marker !== 0xC4 && marker !== 0xC8 && marker !== 0xCC) {
                return { h: b.readUInt16BE(i + 5), w: b.readUInt16BE(i + 7) };
            }
            i += 2 + b.readUInt16BE(i + 2);
        }
    }
    return null;
}

const thumbWidth = {};
const imageCell = (id, note) => {
    const map = docTables[(Q[id] || {}).doc] || {};
    const nums = Object.keys(map).map(Number).sort((a, b) => a - b);
    const m = /\bTable\s*(\d+)\b/i.exec(note);
    const img = (m && map[+m[1]]) || (nums.length ? map[nums[0]] : '');
    if (!img) return '';
    if (!(img in thumbWidth)) {
        const s = imageSize(img);
        const r = s ? s.h / s.w : 1;
        thumbWidth[img] = r > 2.5 ? 70 : r > 1.6 ? 90 : r > 1.0 ? 120 : 140;
    }
    return `<a href="${img}" target="_blank"><img src="${img}" width="${thumbWidth[img]}" alt="${path.basename(img)}" loading="lazy"></a>`;
}

const now = new Date();
const pad = n => String(n).padStart(2, '0');
const stamp = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ` +
    `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;

const out = [];
out.push('# 待人工确认清单（仅不确定答案）');
out.push('');
out.push(`- 生成时间：${stamp}（本地时间）`);
out.push('- 生成脚本：`node files/scripts/build_human_verification.js`（可重复执行）');
out.push(`- 来源：\`files/answers/*.tsv\` 中 confidence=low 的 ${Object.keys(low).length} 条` +
    (diffOnly.length ? `；另加与 \`files/headersquestion.md\` 手工参考不一致的结构题 ${diffOnly.length} 条` : ''));
out.push(`- 合计：${rows.length} 题`);
out.push('- 图片：取自 `files/extract_result/*extract.md` 各表「来源」；缩略图可点击查看原图，002/005 按题目所指表格所在页取图');
out.push('');
out.push('| 题号 | 图片 | 问题 | 答案 | 不确定的原因 |');
out.push('|---|---|---|---|---|');
for (const id of rows) {
    const q = Q[id] || {};
    const rec = low[id] || ans[id];
    let reason = rec.note || '';
    if (!(id in low) && rec) {
        const mine = JSON.parse(rec.answer);
        const same = mine.row_count === refs[id].row_count && mine.col_count === refs[id].col_count;
        const diff = same
            ? '行列数一致、单元格建模不同'
            : `行列数不同（参考 ${refs[id].row_count}×${refs[id].col_count} / 现答案 ${mine.row_count}×${mine.col_count}）`;
        reason = `与 files/headersquestion.md 手工参考答案不一致（${diff}）` + (reason ? `；${reason}` : '');
    }
    out.push(`| Q${id} | ${imageCell(id, rec ? rec.note : '')} | ${cell(q.text || '')} | ${cell(submitted(id, rec ? rec.answer : ''))} | ${cell(reason)} |`);
}

fs.writeFileSync(OUT, out.join('\n') + '\n');
console.log(`low=${Object.keys(low).length} diff-only=${diffOnly.length} total=${rows.length}`);
console.log(`-> ${OUT} (${(fs.statSync(OUT).size / 1024).toFixed(1)} KB)`);