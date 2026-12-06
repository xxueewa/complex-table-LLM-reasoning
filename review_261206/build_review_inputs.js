const fs = require('fs');
const path = require('path');
const XLSX = require('xlsx');

const ROOT = path.resolve(__dirname, '..');
const OUT = __dirname;
const ANS = path.join(ROOT, 'files/answers');
const EX = path.join(ROOT, 'files/extract_result');

const docs = {};
let cur = null;
for (const raw of fs.readFileSync(path.join(ROOT, 'files/tests.md'), 'utf8').split('\n')) {
    const h = /^## ([0-9]+)\./.exec(raw.trim());
    if (h) { cur = h[1].replace(/^0+/, '').padStart(3, '0'); continue; }
    const q = /^- Q(\d+) \[([^\]]+)\]\s*(.*)$/.exec(raw.trim());
    if (!q || !cur) continue;
    const seg = q[2].split('/');
    const type = seg[seg.length - 1];
    const kind = ['structure', 'extract', 'thinking'].includes(seg[0])
        ? seg[0] : (/^恢复|^请恢复/.test(q[3]) ? 'structure' : 'extract');
    const hintM = /\(hint:\s*(.*?)\)\s*$/.exec(q[3]);
    const qq = {
        id: +q[1], doc: cur, kind, type,
        text: q[3].replace(/\s*\(hint:.*$/, '').trim(),
        hint: hintM ? hintM[1].trim() : '',
        current: '', conf: '', note: '',
    };
    (docs[cur] = docs[cur] || []).push(qq);
}

// TSV answers
const tsv = {};
for (const f of fs.readdirSync(ANS).filter(f => /^a_\d+\.tsv$/.test(f))) {
    for (const l of fs.readFileSync(path.join(ANS, f), 'utf8').split('\n')) {
        if (!l.trim() || /^id\t/.test(l)) continue;
        const c = l.split('\t');
        const id = Number(c[0]);
        if (!Number.isInteger(id)) continue;
        tsv[id] = { answer: c[1] === undefined ? '' : c[1], conf: c[2] || '', note: c[3] || '' };
    }
}

// xlsx submitted answer (authoritative for "current")
const wb = XLSX.readFile(path.join(ROOT, 'submit-answer.xlsx'));
const xr = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]]);
const sub = {};
for (const r of xr) sub[r.id] = r.answer === undefined ? '' : String(r.answer);

let mismatch = 0, missing = 0;
const all = [];
for (const doc of Object.keys(docs).sort()) {
    for (const q of docs[doc]) {
        q.current = sub[q.id] !== undefined ? sub[q.id] : (tsv[q.id] ? tsv[q.id].answer : '');
        if (sub[q.id] === undefined) missing++;
        else if (tsv[q.id] && String(tsv[q.id].answer) !== String(sub[q.id])) mismatch++;
        const t = tsv[q.id] || {};
        q.conf = t.conf; q.note = t.note;
        all.push(q);
    }
}
console.log(`questions=${all.length}  no-xlsx=${missing}  tsv!=xlsx=${mismatch}`);

// all_questions.tsv
const rows = ['id\tdoc\tkind/type\tquestion\tcurrent_answer\tconfidence\tnote'];
for (const q of all) rows.push([q.id, q.doc, `${q.kind}/${q.type}`, q.text, q.current, q.conf, q.note]
    .map(x => String(x).replace(/[\t\n\r]/g, ' ')).join('\t'));
fs.writeFileSync(path.join(OUT, 'all_questions.tsv'), rows.join('\n') + '\n');

// per-doc sheets
const DD = path.join(OUT, 'docs');
fs.rmSync(DD, { recursive: true, force: true });
fs.mkdirSync(DD, { recursive: true });
for (const doc of Object.keys(docs).sort()) {
    const exFile = path.join(EX, `${doc}extract.md`);
    const lines = [`# ${doc} — 复核输入`, '', `extract: files/extract_result/${doc}extract.md`, `题目数: ${docs[doc].length}`, ''];
    for (const q of docs[doc]) {
        lines.push(`## Q${q.id} [${q.kind}/${q.type}]`);
        lines.push(`问题: ${q.text}`);
        if (q.hint) lines.push(`hint: ${q.hint}`);
        lines.push(`当前答案: ${q.current}`);
        if (q.note) lines.push(`原备注: ${q.note}`);
        lines.push('');
    }
    fs.writeFileSync(path.join(DD, `${doc}.md`), lines.join('\n'));
}

// groups: ~100 questions each, keep doc order
const groups = [];
let g = { docs: [], n: 0 };
for (const doc of Object.keys(docs).sort()) {
    if (g.n >= 55 && g.docs.length) { groups.push(g); g = { docs: [], n: 0 }; }
    g.docs.push(doc); g.n += docs[doc].length;
}
if (g.docs.length) groups.push(g);
fs.writeFileSync(path.join(OUT, 'groups.json'), JSON.stringify(groups, null, 2));
console.log('groups:', groups.map((x, i) => `G${i + 1}:${x.docs[0]}..${x.docs[x.docs.length - 1]}(${x.n})`).join(' '));

// check extracts exist
const miss = Object.keys(docs).filter(d => !fs.existsSync(path.join(EX, `${d}extract.md`)));
console.log('missing extracts:', miss.length ? miss.join(',') : 'none');
