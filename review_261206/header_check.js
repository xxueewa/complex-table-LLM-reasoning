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
    if (!/最左侧?的表头|最右侧?的表头/.test(q[3])) continue;
    qs.push({ id: +q[1], doc: curDoc, text: q[3].replace(/\s*\(hint:.*$/, '').trim() });
}
const cur = {};
for (const l of fs.readFileSync(path.join(__dirname, 'all_questions.tsv'), 'utf8').split('\n')) {
    if (!l.trim() || /^id\t/.test(l)) continue;
    const c = l.split('\t');
    cur[+c[0]] = c[4];
}

for (const q of qs) {
    const body = fs.readFileSync(path.join(EX, `${q.doc}extract.md`), 'utf8');
    const rel = body.split('\n').filter(l => /最左侧?表头|最右侧?表头|最左列|最右列|Q\d+/.test(l)).slice(0, 6);
    const json = body.match(/```json\n([\s\S]*?)\n```/);
    let hdrs = '';
    if (json) {
        try {
            const d = JSON.parse(json[1]);
            const r0 = d.cells.filter(c => c.row === 0).sort((a, b) => a.col - b.col);
            hdrs = r0.map(c => `c${c.col}:"${String(c.text).slice(0, 30)}"`).join(' ');
        } catch (e) { }
    }
    console.log(`\nQ${q.id} ${q.doc} ${q.text.slice(0, 40)}`);
    console.log(`  当前="${cur[q.id]}"`);
    if (hdrs) console.log(`  r0: ${hdrs.slice(0, 220)}`);
    rel.forEach(t => console.log('  ?:', t.slice(0, 150)));
}
