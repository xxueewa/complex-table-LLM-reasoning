const fs = require('fs');
const path = require('path');
const XLSX = require('xlsx');

const tests = XLSX.utils.sheet_to_json(XLSX.readFile('tests.xlsx').Sheets.Sheet1, {header:1, defval:''}).slice(1);
const curRows = XLSX.utils.sheet_to_json(XLSX.readFile('submit-answer.xlsx').Sheets.Sheet1, {header:1, defval:''}).slice(1);
const cur = {};
for (const r of curRows) cur[String(r[0]).trim()] = String(r[1] ?? '');

function docKey(doc) {
  let base = String(doc).replace(/\.[^.]+$/, '');
  if (base === '0060') return '060';
  if (base === '58') return '058';
  if (base === '59') return '059';
  return base.padStart(3, '0');
}

function clean(s) {
  return String(s ?? '').normalize('NFKC').replace(/\s+/g, ' ').trim();
}
function tight(s) {
  return clean(s).toLowerCase().replace(/[\s\-_/\\.,，。:：;；'"“”‘’()（）\[\]【】<>《》|]/g, '');
}
function parseNum(s) {
  let t = clean(s);
  if (!t) return null;
  let neg = false;
  if (/^\(.*\)$/.test(t)) { neg = true; t = t.slice(1, -1); }
  t = t.replace(/[ $￥¥€£\s]/g, '').replace(/元|个|项|种|人|台|份|%|％/g, '');
  if (/^\d{1,3}(,\d{3})+(\.\d+)?$/.test(t)) t = t.replace(/,/g, '');
  else if (/^\d+,\d{1,2}$/.test(t)) t = t.replace(',', '.');
  else t = t.replace(/,/g, '');
  if (!/^[+-]?\d+(?:\.\d+)?$/.test(t)) return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return null;
  return neg ? -n : n;
}
function isLabelNoise(s) {
  const t = clean(s);
  return /^\d+[.、]?$/.test(t) && /[.、]/.test(t);
}
function splitAnswer(a) {
  const t = clean(a);
  if (!t) return [];
  if (t.startsWith('[') && t.endsWith(']')) {
    try { const x = JSON.parse(t); if (Array.isArray(x)) return x.map(v => clean(v)); } catch (e) {}
  }
  return [];
}
function bigrams(s) {
  const t = tight(s);
  const out = [];
  for (let i = 0; i < t.length - 1; i++) out.push(t.slice(i, i + 2));
  return out;
}
function dice(a, b) {
  const A = bigrams(a), B = bigrams(b);
  if (!A.length || !B.length) return 0;
  const m = new Map();
  for (const x of A) m.set(x, (m.get(x) || 0) + 1);
  let hit = 0;
  for (const x of B) { if (m.get(x)) { hit++; m.set(x, m.get(x) - 1); } }
  return 2 * hit / (A.length + B.length);
}
function hintScore(hint, text) {
  const h = clean(hint), t = clean(text);
  if (!h || !t) return 0;
  if (t === h) return 100;
  if (t.includes(h)) return 80 + Math.min(h.length, 20);
  if (h.includes(t) && t.length >= 2) return 60 + Math.min(t.length, 20);
  return 55 * dice(h, t);
}
function distCell(a, b) {
  const ar = a.row, ac = a.col, br = b.row, bc = b.col;
  if (ar === br) return Math.abs(ac - bc);
  if (ac === bc) return Math.abs(ar - br);
  return Math.abs(ar - br) + Math.abs(ac - bc);
}

function parseDocTables(doc) {
  const key = docKey(doc);
  const file = path.join('files/extract_result', key + 'extract.md');
  if (!fs.existsSync(file)) return [];
  const s = fs.readFileSync(file, 'utf8');
  const tables = [];
  const re = /### Table\s+(\d+):\s*(.*?)\n([\s\S]*?)```json\s*([\s\S]*?)```/g;
  let m;
  while ((m = re.exec(s))) {
    try {
      const obj = JSON.parse(m[4].trim());
      if (!obj || !Array.isArray(obj.cells)) continue;
      tables.push({no: m[1], title: clean(m[2]), obj, cells: obj.cells.map(c => ({...c, text: clean(c.text)}))});
    } catch (e) {}
  }
  return tables;
}

const cache = new Map();
const rawCache = new Map();
function rawDoc(doc) {
  const key = docKey(doc);
  const file = path.join('files/extract_result', key + 'extract.md');
  if (!rawCache.has(doc)) rawCache.set(doc, fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '');
  return rawCache.get(doc);
}
function tablesFor(doc) {
  if (!cache.has(doc)) cache.set(doc, parseDocTables(doc));
  return cache.get(doc);
}

function classify(q, answer, doc) {
  const hintM = q.match(/[“"]([^”"]+)[”"]/);
  const hint = hintM ? clean(hintM[1]) : '';
  const tables = tablesFor(doc);
  const arr = splitAnswer(answer);
  const ansNum = parseNum(answer);
  let best = null;
  for (const tb of tables) {
    let score = 0, hc = null;
    for (const c of tb.cells) {
      const sc = hint ? hintScore(hint, c.text) : 0;
      if (sc > score) { score = sc; hc = c; }
    }
    if (!best || score > best.score) best = {tb, score, hc};
  }
  const inTable = (tb, pred) => tb ? tb.cells.filter(pred) : [];
  const exactCell = c => clean(c.text) === clean(answer);
  const looseCell = c => tight(c.text) === tight(answer);
  const numCell = c => ansNum !== null && !isLabelNoise(c.text) && parseNum(c.text) !== null && Math.abs(parseNum(c.text) - ansNum) < 1e-9;
  const absNumCell = c => ansNum !== null && !isLabelNoise(c.text) && parseNum(c.text) !== null && Math.abs(Math.abs(parseNum(c.text)) - Math.abs(ansNum)) < 1e-9;
  const subst = c => {
    const t = clean(c.text), a = clean(answer);
    if (a.length < 2 || t.length < 2) return false;
    if (ansNum !== null) {
      if (isLabelNoise(t)) return false;
      const re = new RegExp('(^|[^0-9.])' + a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '([^0-9.]|$)');
      return re.test(t) || t === a;
    }
    return t.includes(a) || a.includes(t);
  };
  const near = (c) => best && best.hc && distCell(c, best.hc) <= 3;
  let exact = [], loose = [], num = [], absnum = [], sub = [];
  if (best && best.tb) {
    exact = inTable(best.tb, exactCell);
    loose = inTable(best.tb, looseCell);
    num = inTable(best.tb, numCell);
    absnum = inTable(best.tb, absNumCell);
    sub = inTable(best.tb, subst);
  }
  let allExact = [], allLoose = [], allNum = [], allSub = [];
  for (const tb of tables) {
    allExact.push(...inTable(tb, exactCell));
    allLoose.push(...inTable(tb, looseCell));
    allNum.push(...inTable(tb, numCell));
    allSub.push(...inTable(tb, subst));
  }

  // array item matches
  let arrMatched = 0, arrTotal = arr.length;
  if (arr.length >= 2) {
    for (const item of arr) {
      if (!clean(item)) { arrMatched++; continue; }
      const n = parseNum(item);
      const hit = tables.some(tb => tb.cells.some(c => clean(c.text) === clean(item) || tight(c.text) === tight(item) || (n !== null && parseNum(c.text) !== null && Math.abs(parseNum(c.text) - n) < 1e-9) || (clean(item).length >= 2 && clean(c.text).includes(clean(item)))));
      if (hit) arrMatched++;
    }
  }

  const numEmbedded = ansNum !== null && tables.some(tb => tb.cells.some(c => {
    const t = clean(c.text);
    if (isLabelNoise(t)) return false;
    const re = new RegExp('(^|[^0-9.])' + clean(answer).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '([^0-9.]|$)');
    return re.test(t) && (/Qty|数量|共|合计|总计/i.test(t) || Math.abs(ansNum) >= 10);
  }));
  const yesno = /^\s*(是|否|有|无|含|不含|yes|no|true|false)\s*[，,。.；;]?/i.test(clean(answer)) && /是否|有无|含不/.test(q);
  const countQ = /数量|几个|个数|几项|几条|多少|行数|列数|天数|支持数|合计|总计|总数/.test(q);
  const raw = rawDoc(doc);
  const rawClean = clean(raw);
  const slashParts = clean(answer).split(/\s*\/\s*/).filter(x => x.length >= 2);
  const slashMatched = slashParts.length >= 2 && slashParts.every(part => rawClean.includes(clean(part)));
  const tableExternal = clean(answer).length >= 3 && hint && raw.split('\n').some(line => line.includes(hint) && line.includes(clean(answer)));
  let kind = '推理/判断/未找到';
  if (!clean(answer)) kind = '空答案';
  else if (arr.length >= 2) {
    if (arrMatched >= 2) kind = '多值组合直取';
    else kind = '推理/判断/未找到';
  } else if (exact.length && near(exact[0])) kind = '字段直取(严格对齐)';
  else if (num.length && near(num[0])) kind = '字段直取(严格对齐)';
  else if (loose.length && near(loose[0])) kind = '字段直取(严格对齐)';
  else if (allExact.length || allNum.length || allLoose.length) kind = '表内单元格直取(跨表/弱锚点)';
  else if (allSub.length) kind = '字段内嵌/截断直取';
  else if (slashMatched) kind = '多字段拼接直取';
  else if (tableExternal) kind = '表外字段直取(文档元数据)';
  else if (yesno) kind = '是否类判断(推理)';
  else if (countQ) kind = '计数类推理';
  else if (numEmbedded) kind = '字段内嵌/截断直取';
  else if (absnum.length) kind = '仅绝对值匹配';
  return {hint, answer, kind, hintScore: best ? Math.round(best.score) : 0, hintCell: best && best.hc ? best.hc.text : '', table: best && best.tb ? best.tb.title : '', exact: exact.length, num: num.length, loose: loose.length, sub: sub.length, arrTotal, arrMatched, allExact: allExact.length, allNum: allNum.length, allLoose: allLoose.length, allSub: allSub.length, numEmbedded};
}

const list = tests.filter(r => String(r[3]).includes('请提取')).map(r => {
  const id = String(r[0]).trim();
  return {id, doc: String(r[1]), fmt: r[5], q: String(r[3]), a: cur[id]};
});
const rows = list.map(x => ({...x, ...classify(x.q, x.a, x.doc)}));
const counts = {};
for (const r of rows) counts[r.kind] = (counts[r.kind] || 0) + 1;
console.log('total', rows.length, JSON.stringify(counts, null, 2));
const byFmt = {};
for (const r of rows) { byFmt[r.fmt] = byFmt[r.fmt] || {}; byFmt[r.fmt][r.kind] = (byFmt[r.fmt][r.kind] || 0) + 1; }
console.log(JSON.stringify(byFmt, null, 2));
fs.writeFileSync('review_261206/extract_field_match.tsv', ['id\tdoc\tfmt\thint\tanswer\tkind\thintScore\thintCell\ttable\texact\tnum\tloose\tsub\tarrTotal\tarrMatched\tallExact\tallNum\tallLoose\tallSub\tnumEmbedded\tquestion', ...rows.map(r => [r.id, r.doc, r.fmt, r.hint, r.a, r.kind, r.hintScore, r.hintCell, r.table, r.exact, r.num, r.loose, r.sub, r.arrTotal, r.arrMatched, r.allExact, r.allNum, r.allLoose, r.allSub, r.numEmbedded, r.q].map(v => String(v).replace(/\t/g, ' ').replace(/\n/g, ' ')).join('\t'))].join('\n'));
console.log('wrote extract_field_match.tsv');
