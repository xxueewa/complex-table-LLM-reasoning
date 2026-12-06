const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const EX = path.join(ROOT, 'files/extract_result');

const norm = s => String(s == null ? '' : s).toLowerCase()
    .replace(/[\s\u3000]+/g, '')
    .replace(/[“”"'`‘’]/g, '')
    .replace(/[，,。.、；;：:！!？?（）()【】\[\]｜|－–—\-_/]/g, '');

const qs = [];
for (const l of fs.readFileSync(path.join(__dirname, 'all_questions.tsv'), 'utf8').split('\n')) {
    if (!l.trim() || /^id\t/.test(l)) continue;
    const c = l.split('\t');
    qs.push({ id: +c[0], doc: c[1], kt: c[2], text: c[3], current: c[4], note: c[6] || '' });
}

const cache = {};
const body = id => (id in cache ? cache[id] : (cache[id] = fs.readFileSync(path.join(EX, `${id}extract.md`), 'utf8')));
const normBody = {};
const getNormBody = id => (id in normBody ? normBody[id] : (normBody[id] = norm(body(id))));

const issues = [];
for (const q of qs) {
    if (!q.kt.startsWith('extract/')) continue;
    if (!fs.existsSync(path.join(EX, `${q.doc}extract.md`))) continue;
    const nb = getNormBody(q.doc);
    if (q.kt === 'extract/string') {
        const v = String(q.current).trim();
        if (!v || v.length < 2) continue;
        const variants = [v, v.replace(/（/g, '(').replace(/）/g, ')')];
        if (!variants.some(x => nb.includes(norm(x)))) issues.push([q.id, q.doc, 'str', v, q.text.slice(0, 50)]);
    } else if (q.kt === 'extract/json_array') {
        let arr;
        try { arr = JSON.parse(q.current); } catch (e) { continue; }
        if (!Array.isArray(arr)) continue;
        const miss = [];
        for (const v of arr) {
            if (v === '' || v == null) continue;
            const s = String(v).trim();
            if (!s) continue;
            const variants = [s, s.replace(/（/g, '(').replace(/）/g, ')'), s.replace(/\.0+$/, '')];
            if (!variants.some(x => nb.includes(norm(x)))) miss.push(s);
        }
        if (miss.length) issues.push([q.id, q.doc, `arr(${miss.length}/${arr.length})`, miss.slice(0, 4).join(' ; '), q.text.slice(0, 50)]);
    }
}

console.log('string/array 未命中条数:', issues.length);
for (const x of issues) console.log(`  ${x[0]}\t${x[1]}\t${x[2]}\t${x[3]}\t${x[4]}`);
