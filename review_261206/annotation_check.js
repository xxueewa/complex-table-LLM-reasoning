const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const EX = path.join(ROOT, 'files/extract_result');

const cur = {};
const qt = {};
for (const l of fs.readFileSync(path.join(__dirname, 'all_questions.tsv'), 'utf8').split('\n')) {
    if (!l.trim() || /^id\t/.test(l)) continue;
    const c = l.split('\t');
    cur[+c[0]] = c[4];
    qt[+c[0]] = { doc: c[1], kt: c[2], text: c[3], current: c[4] };
}

for (const f of fs.readdirSync(EX).filter(f => /^\d+extract\.md$/.test(f)).sort()) {
    const lines = fs.readFileSync(path.join(EX, f), 'utf8').split('\n');
    for (const l of lines) {
        const m = /Q(\d+)/.exec(l);
        if (!m) continue;
        const id = +m[1];
        if (!(id in cur)) continue;
        console.log(`Q${id}\t${f.replace('extract.md', '')}\t${qt[id].kt}\t当前=${JSON.stringify(cur[id]).slice(0, 110)}\t标注: ${l.trim().slice(0, 190)}`);
    }
}
