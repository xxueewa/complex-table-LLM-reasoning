const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const EX = path.join(ROOT, 'files/extract_result');

const qs = [];
let curDoc = null;
for (const raw of fs.readFileSync(path.join(ROOT, 'files/tests.md'), 'utf8').split('\n')) {
    const h = /^## ([0-9]+)\./.exec(raw.trim());
    if (h) { curDoc = h[1].replace(/^0+/, '').padStart(3, '0'); continue; }
    const q = /^- Q(\d+) \[([^\]]+)\]\s*(.*)$/.exec(raw.trim());
    if (!q) continue;
    if (!/主表或主区域的标题是什么/.test(q[3])) continue;
    const m = /\(hint:\s*(.*?)\)\s*$/.exec(q[3]);
    qs.push({ id: +q[1], doc: curDoc, hint: m ? m[1].trim() : '' });
}
const cur = {};
for (const l of fs.readFileSync(path.join(__dirname, 'all_questions.tsv'), 'utf8').split('\n')) {
    if (!l.trim() || /^id\t/.test(l)) continue;
    const c = l.split('\t');
    cur[+c[0]] = c[4];
}

for (const q of qs) {
    const body = fs.readFileSync(path.join(EX, `${q.doc}extract.md`), 'utf8');
    const lines = body.split('\n');
    const tableNames = lines.filter(l => /^### Table/.test(l)).map(l => l.replace(/^### /, ''));
    const titleLines = lines.filter(l => /标题|表题|caption|Caption|图题/.test(l)).slice(0, 6);
    console.log(`\nQ${q.id} ${q.doc} hint="${q.hint}"`);
    console.log(`  当前="${cur[q.id]}"`);
    tableNames.slice(0, 3).forEach(t => console.log('  T:', t.slice(0, 100)));
    titleLines.forEach(t => console.log('  ?:', t.slice(0, 140)));
}
