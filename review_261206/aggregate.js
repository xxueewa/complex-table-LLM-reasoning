const fs = require('fs');
const path = require('path');
const XLSX = require('xlsx');

const ROOT = path.resolve(__dirname, '..');
const OUT = __dirname;
const OUTD = path.join(OUT, 'out');

// load questions
const all = [];
for (const l of fs.readFileSync(path.join(OUT, 'all_questions.tsv'), 'utf8').split('\n')) {
    if (!l.trim() || /^id\t/.test(l)) continue;
    const c = l.split('\t');
    all.push({ id: +c[0], doc: c[1], kt: c[2], text: c[3], current: c[4], conf: c[5], note: c[6] || '' });
}
const byId = {};
for (const q of all) byId[q.id] = q;

// load results
const results = {};
const files = fs.existsSync(OUTD) ? fs.readdirSync(OUTD).filter(f => /^G\d+\.tsv$/.test(f)).sort() : [];
for (const f of files) {
    const lines = fs.readFileSync(path.join(OUTD, f), 'utf8').split('\n').filter(l => l.trim());
    for (const l of lines) {
        if (/^id\t/.test(l)) continue;
        const c = l.split('\t');
        const id = +c[0];
        if (!Number.isInteger(id) || !byId[id]) { console.log('BAD id', f, l); continue; }
        results[id] = {
            id, verdict: (c[1] || '').toUpperCase(), proposed: c[2] || '',
            confidence: (c[3] || '').toLowerCase(), reason: c[4] || '', group: f.replace('.tsv', ''),
        };
    }
}

const stat = { OK: 0, WRONG: 0, UNSURE: 0, MISSING: 0 };
for (const q of all) {
    const r = results[q.id];
    if (!r) { stat.MISSING++; continue; }
    if (!(r.verdict in stat)) { stat.MISSING++; console.log('bad verdict', q.id, r.verdict); continue; }
    stat[r.verdict]++;
}

// validation
const valIssues = [];
for (const r of Object.values(results)) {
    const q = byId[r.id];
    if (r.verdict === 'WRONG') {
        if (!r.proposed.trim()) valIssues.push(`Q${r.id} WRONG 无 proposed`);
        if (q.kt.endsWith('/json') && !q.kt.startsWith('extract') && q.kt !== 'extract/json') {
            try { JSON.parse(r.proposed); } catch (e) { valIssues.push(`Q${r.id} proposed JSON 不可解析`); }
        }
        if (q.kt.endsWith('/number')) {
            const v = String(r.proposed).trim();
            if (!/^-?\d+(\.\d+)?([eE][-+]?\d+)?$/.test(v)) valIssues.push(`Q${r.id} number proposed 非数值: ${v.slice(0, 40)}`);
        }
    }
}

// combined tsv
const rows = ['id\tdoc\tkind/type\tverdict\tconfidence\tcurrent\tproposed\treason\tquestion'];
for (const q of all) {
    const r = results[q.id] || { verdict: 'MISSING', confidence: '', proposed: '', reason: '' };
    rows.push([q.id, q.doc, q.kt, r.verdict, r.confidence, q.current, r.proposed, r.reason, q.text]
        .map(x => String(x).replace(/[\t\n\r]/g, ' ')).join('\t'));
}
fs.writeFileSync(path.join(OUT, 'review_results.tsv'), rows.join('\n') + '\n');

// per-group stats
const gs = {};
for (const r of Object.values(results)) {
    gs[r.group] = gs[r.group] || { OK: 0, WRONG: 0, UNSURE: 0, n: 0 };
    gs[r.group][r.verdict]++; gs[r.group].n++;
}

console.log('verdict:', JSON.stringify(stat));
console.log('groups:', Object.keys(gs).sort().map(g => `${g}[${gs[g].OK}/${gs[g].WRONG}/${gs[g].UNSURE}]`).join(' '));
if (valIssues.length) { console.log('validation issues:', valIssues.length); valIssues.slice(0, 30).forEach(x => console.log('  !', x)); }
console.log('total results:', Object.keys(results).length, '/', all.length);
