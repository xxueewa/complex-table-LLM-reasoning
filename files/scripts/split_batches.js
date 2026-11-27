const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '../..');
const OUT = path.join(ROOT, 'files/answers');
fs.mkdirSync(OUT, { recursive: true });

const TESTS = fs.readFileSync(path.join(ROOT, 'files/tests.md'), 'utf8').split('\n');
let cur = null;
const qs = [];
for (const raw of TESTS) {
    const h = /^## ([0-9]+)\./.exec(raw.trim());
    if (h) { cur = h[1].replace(/^0+/, '').padStart(3, '0'); continue; }
    const q = /^- Q(\d+) \[([^\]]+)\]\s*(.*)$/.exec(raw.trim());
    if (q && cur) {
        const seg = q[2].split('/');
        const type = seg[seg.length - 1];
        const kind = ['structure', 'extract', 'thinking'].includes(seg[0]) ? seg[0] : (/^恢复|^请恢复/.test(q[3]) ? 'structure' : 'extract');
        const hm = /\(hint:\s*(.*?)\)\s*$/.exec(q[3]);
        qs.push({ id: +q[1], doc: cur, kind, type, text: q[3].replace(/\s*\(hint:.*$/, '').trim(), hint: hm ? hm[1].trim() : null });
    }
}

const draft = {};
const dfile = path.join(ROOT, 'tmp_jsscript/answers_draft.tsv');
if (fs.existsSync(dfile)) {
    fs.readFileSync(dfile, 'utf8').split('\n').slice(1).filter(Boolean).forEach(l => {
        const c = l.split('\t');
        if (c[3] === 'OK') draft[c[0]] = { answer: c[4], why: c[5] };
    });
}

const tableNames = {};
for (const f of fs.readdirSync(path.join(ROOT, 'files/extract_result'))) {
    const m = /^(\d{3})extract\.md$/.exec(f);
    if (!m) continue;
    const b = fs.readFileSync(path.join(ROOT, 'files/extract_result', f), 'utf8');
    tableNames[m[1]] = [...b.matchAll(/^### (Table[^\n]*)$/gm)].map(x => x[1]);
}

const docs = [...new Set(qs.map(q => q.doc))].sort();
const SIZE = 5;
const batches = [];
for (let i = 0; i < docs.length; i += SIZE) batches.push(docs.slice(i, i + SIZE));

let n = 0;
for (const b of batches) {
    n++;
    const lines = [`# 批次 ${n}：文档 ${b.join(', ')}\n`];
    for (const id of b) {
        const sub = qs.filter(q => q.doc === id);
        lines.push(`\n## 文档 ${id}（源表见 files/extract_result/${id}extract.md）`);
        lines.push(`可用表：${(tableNames[id] || ['（无）']).join(' | ')}`);
        for (const q of sub) {
            lines.push(`\nQ${q.id} [${q.kind}/${q.type}]${q.hint ? ` hint="${q.hint}"` : ''}`);
            lines.push(`  问：${q.text}`);
            if (draft[q.id]) lines.push(`  脚本草稿（仅供参考，可能错）：${String(draft[q.id].answer).slice(0, 200)}  (${draft[q.id].why})`);
        }
    }
    fs.writeFileSync(path.join(OUT, `batch_${String(n).padStart(2, '0')}.md`), lines.join('\n') + '\n');
}

console.log(`题目=${qs.length} 文档=${docs.length} 批次=${n}（每批 ${SIZE} 文档）`);
console.log(`脚本已给出草稿的题目=${Object.keys(draft).length}`);
console.log(`-> ${OUT}/batch_*.md`);
const t = {}; qs.forEach(q => t[`${q.kind}/${q.type}`] = (t[`${q.kind}/${q.type}`] || 0) + 1);
console.log(JSON.stringify(t));
