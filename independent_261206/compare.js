const fs = require('fs');
const path = require('path');
const XLSX = require('xlsx');

const PROJ = path.resolve(__dirname, '..');
const OUT = __dirname;

function readSheet(fn) {
  const wb = XLSX.readFile(path.join(PROJ, fn));
  const ws = wb.Sheets[wb.SheetNames[0]];
  return XLSX.utils.sheet_to_json(ws, { header: 1, defval: '' });
}

function esc(s) {
  return String(s == null ? '' : s).replace(/\t/g, ' ').replace(/\r?\n/g, ' ');
}

function trunc(s, n) {
  s = String(s == null ? '' : s).replace(/\s+/g, ' ').trim();
  return s.length > n ? s.slice(0, n - 1) + '…' : s;
}

function parseJSONMaybe(v) {
  if (typeof v !== 'string') return { ok: true, val: v };
  const s = v.trim();
  if (!s) return { ok: false, val: v };
  try { return { ok: true, val: JSON.parse(s) }; } catch (e) { return { ok: false, val: v }; }
}

function coerce(v, fmt) {
  let val = v;
  if (typeof val === 'string') {
    const p = parseJSONMaybe(val);
    if (p.ok) {
      const parsed = p.val;
      if (fmt === 'json' || fmt === 'json_array') {
        if (typeof parsed === 'string') {
          const p2 = parseJSONMaybe(parsed);
          if (p2.ok && (Array.isArray(p2.val) || (p2.val && typeof p2.val === 'object'))) return p2.val;
        }
        return parsed;
      }
      if (fmt === 'number') {
        if (typeof parsed === 'number' || typeof parsed === 'string') return parsed;
        return val;
      }
      if (fmt === 'string') {
        if (typeof parsed === 'string') return parsed;
        if (parsed && typeof parsed === 'object') return parsed;
        return val;
      }
      return parsed;
    }
  }
  return val;
}

function canonical(v) {
  if (typeof v === 'string') return v;
  if (v === null || v === undefined) return '';
  if (typeof v === 'number' || typeof v === 'boolean') return String(v);
  return JSON.stringify(v);
}

function deepEqual(a, b) {
  if (a === b) return true;
  if (typeof a === 'number' && typeof b === 'number') return a === b || (Number.isNaN(a) && Number.isNaN(b));
  if (a === null || b === null || typeof a !== 'object' || typeof b !== 'object') return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  if (Array.isArray(a)) {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) if (!deepEqual(a[i], b[i])) return false;
    return true;
  }
  const ka = Object.keys(a), kb = Object.keys(b);
  if (ka.length !== kb.length) return false;
  for (const k of ka) { if (!Object.prototype.hasOwnProperty.call(b, k) || !deepEqual(a[k], b[k])) return false; }
  return true;
}

function numParse(v) {
  if (typeof v === 'number') return isFinite(v) ? v : null;
  if (v === null || v === undefined) return null;
  let s = String(v).trim().replace(/\s+/g, '');
  if (!s) return null;
  let neg = false;
  if (/^\(.*\)$/.test(s)) { neg = true; s = s.slice(1, -1); }
  s = s.replace(/[,，]/g, '').replace(/^[¥$€£]/, '');
  const m = s.match(/^[^\d+\-.]*([+\-]?\d+(?:\.\d+)?(?:[eE][+\-]?\d+)?)(.*)$/);
  if (!m) return null;
  let suffix = m[2] || '';
  if (/\d/.test(suffix)) return null;
  let n = Number(m[1]);
  if (!isFinite(n)) return null;
  if (/^万/.test(suffix)) n *= 1e4;
  else if (/^亿/.test(suffix)) n *= 1e8;
  if (neg) n = -n;
  return n;
}

function closeNum(a, b) {
  if (a === b) return true;
  return Math.abs(a - b) <= Math.max(1e-6, Math.abs(a) * 1e-9, Math.abs(b) * 1e-9);
}

function normText(s) {
  return String(s == null ? '' : s)
    .normalize('NFKC')
    .replace(/\u00a0/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function normTextLoose(s) {
  return normText(s).replace(/[.。;；,，、]+$/, '').trim();
}

function stripSpace(s) {
  return normText(s).replace(/\s+/g, '');
}

function normDeep(v) {
  if (typeof v === 'number') return v;
  if (typeof v === 'string') {
    const n = numParse(v);
    return n !== null && /^[^\d]*[+\-]?\d/.test(v) ? n : normTextLoose(v);
  }
  if (Array.isArray(v)) return v.map(normDeep);
  if (v && typeof v === 'object') {
    const o = {};
    for (const k of Object.keys(v).sort()) o[k] = normDeep(v[k]);
    return o;
  }
  return v;
}

function multisetKey(v) {
  const x = normDeep(v);
  if (x && typeof x === 'object') return JSON.stringify(x);
  return String(typeof x) + ':' + String(x);
}

function arrMultisetEqual(a, b) {
  if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
  const ka = a.map(multisetKey).sort();
  const kb = b.map(multisetKey).sort();
  for (let i = 0; i < ka.length; i++) if (ka[i] !== kb[i]) return false;
  return true;
}

function numericDecorationOnly(v) {
  let s = normText(v).replace(/\s+/g, '');
  if (!s) return false;
  if (/^\(.*\)$/.test(s)) s = s.slice(1, -1);
  s = s.replace(/^约/, '').replace(/^[¥$€£]+/, '');
  if (!/^[+\-]?\d[\d,]*(?:\.\d+)?/.test(s)) return false;
  s = s.replace(/^[+\-]?\d[\d,]*(?:\.\d+)?/, '');
  return /^(%|％|个|元|万元|亿元|万|亿|人|家|项|条|行|列|天|年|月|日|次|倍|米|平方米|㎡|kg|KG|g|G|mg|mm|cm|km|ml|mL|L|l|小时|分钟|秒|岁|分|点|美元|左右|多|以上|以下|起)?$/.test(s);
}

function boolVal(v) {
  const s = normText(v).toLowerCase();
  if (['yes', 'true', 'y', '是', '有', '支持', '包含', '存在'].includes(s)) return true;
  if (['no', 'false', 'n', '否', '没有', '不支持', '不包含', '不存在'].includes(s)) return false;
  return null;
}

function hasCJK(s) { return /[\u3400-\u9fff]/.test(String(s)); }

function listify(v) {
  if (Array.isArray(v)) return v;
  if (typeof v !== 'string') return null;
  const parts = v.split(/[,，、;；\n]/).map(x => x.trim()).filter(x => x !== '');
  return parts.length >= 2 ? parts : null;
}

function cellKey(c) {
  return [c.row, c.col, c.rowspan == null ? 1 : c.rowspan, c.colspan == null ? 1 : c.colspan, normText(c.text)].join('|');
}

function structOf(v) {
  if (typeof v === 'string') {
    const p = parseJSONMaybe(v);
    if (!p.ok) return null;
    v = p.val;
  }
  if (!v || typeof v !== 'object' || !Array.isArray(v.cells)) return null;
  return v;
}

function structureCompare(cur, ind) {
  const a = structOf(cur), b = structOf(ind);
  if (!a || !b) return { same: false, kind: !a && !b ? '双方均非结构JSON' : (!a ? '当前非结构JSON' : '独立答案非结构JSON'), detail: '' };
  if (deepEqual(a, b)) return { same: true, formatOnly: true, kind: '结构JSON格式差异', detail: '' };
  const dimsSame = Number(a.row_count) === Number(b.row_count) && Number(a.col_count) === Number(b.col_count);
  const ca = a.cells.map(cellKey), cb = b.cells.map(cellKey);
  const cellSetSame = ca.length === cb.length && ca.slice().sort().join('\n') === cb.slice().sort().join('\n');
  if (dimsSame && cellSetSame) return { same: true, formatOnly: true, kind: '结构单元格顺序/格式差异', detail: '' };
  const msgs = [];
  if (!dimsSame) msgs.push(`行列数: 当前 ${a.row_count}x${a.col_count} vs 独立 ${b.row_count}x${b.col_count}`);
  if (ca.length !== cb.length) msgs.push(`单元格数: 当前 ${ca.length} vs 独立 ${cb.length}`);
  const setA = new Set(ca), setB = new Set(cb);
  const onlyA = ca.filter(x => !setB.has(x));
  const onlyB = cb.filter(x => !setA.has(x));
  if (onlyA.length || onlyB.length) {
    msgs.push(`仅当前 ${onlyA.length} 个, 仅独立 ${onlyB.length} 个`);
    const fmtCell = k => { const p = k.split('|'); return `(${p[0]},${p[1]}) "${trunc(p[4], 18)}"`; };
    if (onlyA.length) msgs.push(`当前独有: ${onlyA.slice(0, 3).map(fmtCell).join('; ')}`);
    if (onlyB.length) msgs.push(`独立独有: ${onlyB.slice(0, 3).map(fmtCell).join('; ')}`);
  }
  let kind = '结构内容不同';
  if (dimsSame && !cellSetSame) kind = '结构单元格不同';
  else if (!dimsSame && cellSetSame) kind = '结构行列数不同';
  else if (!dimsSame) kind = '结构行列数及单元格不同';
  return { same: false, kind, detail: msgs.join('; ') };
}

function classifyArray(cur, ind) {
  const a = Array.isArray(cur) ? cur : null;
  const b = Array.isArray(ind) ? ind : null;
  if (!a || !b) return { same: false, kind: '数组/标量类型不同', detail: '' };
  if (deepEqual(a, b)) return { same: true, formatOnly: true, kind: '数组JSON格式差异', detail: '' };
  if (deepEqual(normDeep(a), normDeep(b))) return { same: true, formatOnly: true, kind: '数组元素数值/空格格式差异', detail: '' };
  if (arrMultisetEqual(a, b)) return { same: true, formatOnly: true, kind: '数组顺序差异', detail: '' };
  const msgs = [];
  if (a.length !== b.length) msgs.push(`长度: 当前 ${a.length} vs 独立 ${b.length}`);
  const sa = new Set(a.map(multisetKey)), sb = new Set(b.map(multisetKey));
  const onlyA = a.filter(x => !sb.has(multisetKey(x)));
  const onlyB = b.filter(x => !sa.has(multisetKey(x)));
  if (onlyA.length) msgs.push(`当前独有: ${onlyA.slice(0, 4).map(x => trunc(canonical(x), 25)).join(' | ')}`);
  if (onlyB.length) msgs.push(`独立独有: ${onlyB.slice(0, 4).map(x => trunc(canonical(x), 25)).join(' | ')}`);
  let kind = '数组内容不同';
  if (a.length !== b.length) kind = '数组长度不同';
  return { same: false, kind, detail: msgs.join('; ') };
}

function textClassify(curS, indS) {
  const cur = normText(curS), ind = normText(indS);
  if (cur === ind) return { same: true, formatOnly: true, kind: '文本空格/全半角格式差异', detail: '' };
  if (stripSpace(cur).toLowerCase() === stripSpace(ind).toLowerCase()) return { same: true, formatOnly: true, kind: '大小写/空格格式差异', detail: '' };
  if (normTextLoose(curS).toLowerCase() === normTextLoose(indS).toLowerCase()) return { same: true, formatOnly: true, kind: '标点/句末格式差异', detail: '' };
  const cn = numParse(curS), inn = numParse(indS);
  if (cn !== null && inn !== null && closeNum(cn, inn) && numericDecorationOnly(curS) && numericDecorationOnly(indS)) return { same: true, formatOnly: true, kind: '数值格式/单位差异', detail: `数值均为 ${cn}` };
  const ba = boolVal(curS), bb = boolVal(indS);
  if (ba !== null && bb !== null) {
    if (ba === bb) return { same: true, formatOnly: true, kind: '是否表示差异', detail: '' };
    return { same: false, kind: '是/否结论相反', detail: '' };
  }
  const pa = parseJSONMaybe(curS), pb = parseJSONMaybe(indS);
  if (pa.ok && pb.ok && (Array.isArray(pa.val) || (pa.val && typeof pa.val === 'object')) &&
      (Array.isArray(pb.val) || (pb.val && typeof pb.val === 'object'))) {
    if (Array.isArray(pa.val) && Array.isArray(pb.val)) return classifyArray(pa.val, pb.val);
    if (deepEqual(pa.val, pb.val)) return { same: true, formatOnly: true, kind: '字符串中JSON格式差异', detail: '' };
  }
  if (Array.isArray(pa.val) || Array.isArray(pb.val)) {
    const la = Array.isArray(pa.val) ? pa.val : listify(curS);
    const lb = Array.isArray(pb.val) ? pb.val : listify(indS);
    if (la && lb) {
      const arrRes = classifyArray(la, lb);
      if (arrRes.same) return { ...arrRes, kind: '列表分隔/JSON表示差异' };
      return arrRes;
    }
  }
  const la = listify(curS), lb = listify(indS);
  if (la && lb) {
    const arrRes = classifyArray(la, lb);
    if (arrRes.same) return { ...arrRes, kind: '列表分隔/顺序差异' };
  }
  const ncur = cur.toLowerCase(), nind = ind.toLowerCase();
  if (ncur.includes(nind) || nind.includes(ncur)) {
    const shorter = ncur.length <= nind.length ? '当前' : '独立';
    return { same: false, kind: '截断/扩写差异', detail: `${shorter}答案更短; 当前 ${cur.length} 字符 vs 独立 ${ind.length} 字符` };
  }
  if (hasCJK(curS) !== hasCJK(indS)) return { same: false, kind: '语言/翻译差异', detail: '' };
  if (cn !== null && inn !== null && !closeNum(cn, inn)) return { same: false, kind: '数值不同', detail: `当前 ${cn} vs 独立 ${inn}` };
  return { same: false, kind: '文本内容不同', detail: '' };
}

function classifyAnswer(curRaw, indRaw, fmt) {
  const curStr = canonical(curRaw).trim();
  const indStr = canonical(indRaw).trim();
  if (curStr === indStr) return { same: true, exact: true, kind: '完全一致', detail: '' };
  const cur = coerce(curRaw, fmt);
  const ind = coerce(indRaw, fmt);
  if (fmt === 'number') {
    const a = numParse(cur), b = numParse(ind);
    if (a !== null && b !== null) {
      if (closeNum(a, b)) return { same: true, formatOnly: true, kind: '数值格式差异', detail: `均为 ${a}` };
      return { same: false, kind: '数值不同', detail: `当前 ${a} vs 独立 ${b}; 差 ${b - a}` };
    }
    return { same: false, kind: '数值无法解析/非数值答案', detail: `当前 ${trunc(curStr, 40)}; 独立 ${trunc(indStr, 40)}` };
  }
  if (fmt === 'json') {
    const p1 = parseJSONMaybe(cur), p2 = parseJSONMaybe(ind);
    if (p1.ok && p2.ok && (Array.isArray(p1.val) || (p1.val && typeof p1.val === 'object'))) {
      const s1 = structOf(p1.val), s2 = structOf(p2.val);
      if (s1 && s2) return structureCompare(p1.val, p2.val);
      const unwrap = x => (x && !Array.isArray(x) && typeof x === 'object' && Object.keys(x).length === 1) ? Object.values(x)[0] : x;
      if (deepEqual(unwrap(p1.val), unwrap(p2.val))) return { same: true, formatOnly: true, kind: 'JSON包装/类型差异', detail: '' };
      if (Array.isArray(p1.val) || Array.isArray(p2.val)) return classifyArray(p1.val, p2.val);
      if (deepEqual(p1.val, p2.val)) return { same: true, formatOnly: true, kind: 'JSON格式/键序差异', detail: '' };
      return { same: false, kind: 'JSON内容不同', detail: `当前 ${trunc(JSON.stringify(p1.val), 50)}; 独立 ${trunc(JSON.stringify(p2.val), 50)}` };
    }
    return { same: false, kind: 'JSON无法解析', detail: '' };
  }
  if (fmt === 'json_array') {
    const p1 = parseJSONMaybe(cur), p2 = parseJSONMaybe(ind);
    if (p1.ok && p2.ok && Array.isArray(p1.val) && Array.isArray(p2.val)) return classifyArray(p1.val, p2.val);
    return { same: false, kind: '数组无法解析/类型不同', detail: `当前 ${trunc(curStr, 40)}; 独立 ${trunc(indStr, 40)}` };
  }
  return textClassify(curStr, indStr);
}

function main() {
  const testsRows = readSheet('tests.xlsx');
  const tests = [];
  const header = testsRows[0].map(x => String(x).trim());
  const idx = {};
  header.forEach((h, i) => idx[h] = i);
  for (let i = 1; i < testsRows.length; i++) {
    const r = testsRows[i];
    if (!r[idx.id]) continue;
    const qtRaw = String(r[idx.question_type] || '').trim();
    tests.push({
      id: String(r[idx.id]).trim(),
      doc: String(r[idx.file_name] || '').trim(),
      qtype: ['structure', 'extract', 'thinking'].includes(qtRaw) ? qtRaw : 'unknown',
      q: String(r[idx.question] || '').trim(),
      hint: String(r[idx.table_hint] || '').trim(),
      fmt: String(r[idx.answer_format] || '').trim(),
    });
  }

  const curRows = readSheet('submit-answer.xlsx');
  const curMap = new Map();
  for (let i = 1; i < curRows.length; i++) {
    const r = curRows[i];
    if (r[0] === '' || r[0] == null) continue;
    curMap.set(String(r[0]).trim(), r[1] == null ? '' : r[1]);
  }

  const partsDir = path.join(OUT, 'parts');
  const files = fs.existsSync(partsDir) ? fs.readdirSync(partsDir).filter(f => /^part_[A-Z]\.tsv$/.test(f)).sort() : [];
  const indMap = new Map();
  const duplicates = [], parseErrors = [], partStats = {};
  for (const f of files) {
    const lines = fs.readFileSync(path.join(partsDir, f), 'utf8').split(/\r?\n/).filter(x => x.trim() !== '');
    let n = 0;
    for (let i = 0; i < lines.length; i++) {
      if (i === 0 && /^id\t/i.test(lines[i])) continue;
      const cols = lines[i].split('\t');
      if (cols.length < 2) { parseErrors.push(`${f}:${i + 1} 列数不足`); continue; }
      const id = cols[0].trim();
      const ansField = cols[1];
      const conf = (cols[2] || '').trim();
      const basis = cols.slice(3).join(' ').trim();
      if (!/^\d+$/.test(id)) { parseErrors.push(`${f}:${i + 1} 非法id ${trunc(id, 10)}`); continue; }
      if (indMap.has(id)) duplicates.push(id);
      let val, ok = true;
      try { val = JSON.parse(ansField); } catch (e) { ok = false; val = ansField; }
      if (!ok) parseErrors.push(`${f}:${i + 1} Q${id} answer_json非JSON`);
      indMap.set(id, { val, conf, basis, file: f, line: i + 1 });
      n++;
    }
    partStats[f] = n;
  }

  const allIds = tests.map(t => t.id);
  const testIdSet = new Set(allIds);
  const missing = allIds.filter(id => !indMap.has(id));
  const extra = [...indMap.keys()].filter(id => !testIdSet.has(id));
  const missingCur = allIds.filter(id => !curMap.has(id));

  const rows = [];
  for (const t of tests) {
    const cur = curMap.has(t.id) ? curMap.get(t.id) : '';
    const indObj = indMap.get(t.id);
    let status, cls, indVal = '', indConf = '', indBasis = '';
    if (!indObj) {
      status = '缺失独立答案'; cls = { same: false, kind: '缺失独立答案', detail: '' };
    } else {
      indVal = indObj.val; indConf = indObj.conf; indBasis = indObj.basis;
      cls = classifyAnswer(cur, indVal, t.fmt);
      status = cls.exact ? '一致（完全）' : (cls.same ? '一致（仅格式）' : '有出入');
    }
    rows.push({
      id: t.id, doc: t.doc, qtype: t.qtype, fmt: t.fmt, q: t.q,
      cur, ind: indVal, conf: indConf, basis: indBasis, status,
      kind: cls.kind, detail: cls.detail || '',
    });
  }

  const outHeader = ['id', 'doc', 'question_type', 'answer_format', 'status', 'diff_kind', 'indep_confidence', 'question', 'current_answer', 'independent_answer', 'detail', 'indep_basis'];
  const tsv = [outHeader.join('\t')];
  for (const r of rows) {
    tsv.push([r.id, r.doc, r.qtype, r.fmt, r.status, r.kind, r.conf, esc(r.q), esc(canonical(r.cur)), esc(canonical(r.ind)), esc(r.detail), esc(r.basis)].join('\t'));
  }
  fs.writeFileSync(path.join(OUT, 'comparison.tsv'), tsv.join('\n'));

  const subst = rows.filter(r => r.status === '有出入');
  const fmtOnly = rows.filter(r => r.status === '一致（仅格式）');
  const exact = rows.filter(r => r.status === '一致（完全）');
  const missingRows = rows.filter(r => r.status === '缺失独立答案');

  const subHeader = ['id', 'doc', 'question_type', 'answer_format', 'diff_kind', 'indep_confidence', 'question', 'current_answer', 'independent_answer', 'detail', 'indep_basis'];
  const subTsv = [subHeader.join('\t')];
  for (const r of subst) subTsv.push([r.id, r.doc, r.qtype, r.fmt, r.kind, r.conf, esc(r.q), esc(canonical(r.cur)), esc(canonical(r.ind)), esc(r.detail), esc(r.basis)].join('\t'));
  fs.writeFileSync(path.join(OUT, 'comparison_substantive.tsv'), subTsv.join('\n'));

  const fmtTsv = [subHeader.join('\t')];
  for (const r of fmtOnly) fmtTsv.push([r.id, r.doc, r.qtype, r.fmt, r.kind, r.conf, esc(r.q), esc(canonical(r.cur)), esc(canonical(r.ind)), esc(r.detail), esc(r.basis)].join('\t'));
  fs.writeFileSync(path.join(OUT, 'comparison_format_only.tsv'), fmtTsv.join('\n'));

  function groupCount(arr, key) {
    const m = {};
    for (const x of arr) m[x[key]] = (m[x[key]] || 0) + 1;
    return m;
  }
  const byQtype = groupCount(rows, 'qtype');
  const byFmt = groupCount(rows, 'fmt');
  const substByQtype = groupCount(subst, 'qtype');
  const substByFmt = groupCount(subst, 'fmt');
  const fmtByQtype = groupCount(fmtOnly, 'qtype');
  const fmtByFmt = groupCount(fmtOnly, 'fmt');

  const byDoc = {};
  for (const r of rows) {
    if (!byDoc[r.doc]) byDoc[r.doc] = { total: 0, subst: 0, fmt: 0, exact: 0, ids: [], fmtIds: [] };
    byDoc[r.doc].total++;
    if (r.status === '有出入') { byDoc[r.doc].subst++; byDoc[r.doc].ids.push(r.id); }
    else if (r.status === '一致（仅格式）') { byDoc[r.doc].fmt++; byDoc[r.doc].fmtIds.push(r.id); }
    else if (r.status === '一致（完全）') byDoc[r.doc].exact++;
  }

  const highSub = subst.filter(r => r.conf === 'high');
  const lowSub = subst.filter(r => r.conf === 'low');

  const pct = n => (rows.length ? (n / rows.length * 100).toFixed(1) : '0.0') + '%';
  const L = [];
  L.push('# 独立重答 vs submit-answer 比对报告');
  L.push('');
  L.push(`- 题目总数: ${rows.length}`);
  L.push(`- 当前 submit-answer 答案数: ${rows.length - missingCur.length}`);
  L.push(`- 独立重答答案数: ${indMap.size}`);
  L.push(`- 完全一致: ${exact.length} (${pct(exact.length)})`);
  L.push(`- 仅格式差异: ${fmtOnly.length} (${pct(fmtOnly.length)})`);
  L.push(`- 有实质出入: ${subst.length} (${pct(subst.length)})`);
  L.push(`- 缺失独立答案: ${missingRows.length}`);
  L.push(`- 有出入合计（仅格式 + 实质）: ${fmtOnly.length + subst.length} (${pct(fmtOnly.length + subst.length)})`);
  if (rows.some(r => r.qtype === 'unknown')) L.push('- 注: tests.xlsx 第64行（题63）的 question_type 字段异常填成了题目文本，统计中记为 unknown。');
  if (missingCur.length) L.push(`- 当前答案缺失: ${missingCur.join(', ')}`);
  if (missing.length) L.push(`- 缺失独立答案 id: ${missing.join(', ')}`);
  if (extra.length) L.push(`- 多余独立答案 id: ${extra.join(', ')}`);
  if (duplicates.length) L.push(`- 重复独立答案 id: ${duplicates.join(', ')}`);
  if (parseErrors.length) L.push(`- 解析告警: ${parseErrors.slice(0, 20).join('; ')}${parseErrors.length > 20 ? ` ...共${parseErrors.length}条` : ''}`);
  L.push('');
  L.push('## 按题型');
  L.push('');
  L.push('| 题型 | 题数 | 完全一致 | 仅格式 | 实质出入 |');
  L.push('|---|---:|---:|---:|---:|');
  for (const k of Object.keys(byQtype).sort()) {
    L.push(`| ${k} | ${byQtype[k]} | ${groupCount(exact, 'qtype')[k] || 0} | ${fmtByQtype[k] || 0} | ${substByQtype[k] || 0} |`);
  }
  L.push('');
  L.push('## 按答案格式');
  L.push('');
  L.push('| 格式 | 题数 | 完全一致 | 仅格式 | 实质出入 |');
  L.push('|---|---:|---:|---:|---:|');
  for (const k of Object.keys(byFmt).sort()) {
    L.push(`| ${k} | ${byFmt[k]} | ${groupCount(exact, 'fmt')[k] || 0} | ${fmtByFmt[k] || 0} | ${substByFmt[k] || 0} |`);
  }
  L.push('');
  L.push('## 实质出入分布（按文档）');
  L.push('');
  L.push('| 文档 | 题数 | 实质出入 | 仅格式 | 有出入题号 |');
  L.push('|---|---:|---:|---:|---|');
  for (const doc of Object.keys(byDoc).sort()) {
    const d = byDoc[doc];
    if (!d.subst && !d.fmt) continue;
    L.push(`| ${doc} | ${d.total} | ${d.subst} | ${d.fmt} | ${d.ids.join(', ') || ''} |`);
  }
  L.push('');
  L.push('## 仅格式差异分布（按文档）');
  L.push('');
  L.push('| 文档 | 题数 | 仅格式 | 题号 |');
  L.push('|---|---:|---:|---|');
  for (const doc of Object.keys(byDoc).sort()) {
    const d = byDoc[doc];
    if (!d.fmt) continue;
    L.push(`| ${doc} | ${d.total} | ${d.fmt} | ${d.fmtIds.join(', ')} |`);
  }
  L.push('');
  L.push('## 结构题专项');
  L.push('');
  const structSub = subst.filter(r => r.qtype === 'structure' || String(r.kind).startsWith('结构'));
  const structExact = exact.filter(r => r.qtype === 'structure');
  L.push(`- 结构题共 ${rows.filter(r => r.qtype === 'structure').length} 题：完全一致 ${structExact.length}，实质出入 ${structSub.length}，仅格式 0。`);
  const curMissing = [];
  const indHeaderOnly = [];
  for (const r of structSub) {
    const a = structOf(coerce(r.cur, 'json')), b = structOf(coerce(r.ind, 'json'));
    if (!a || !b) continue;
    const dimsSame = Number(a.row_count) === Number(b.row_count) && Number(a.col_count) === Number(b.col_count);
    if (dimsSame && a.cells.length < b.cells.length) curMissing.push(r.id);
    else if (!dimsSame && a.cells.length === b.cells.length) indHeaderOnly.push(r.id);
  }
  L.push(`- 当前答案只恢复了部分表头/列，缺少题目要求的行或列：${curMissing.length ? curMissing.map(id => 'Q' + id).join('、') : '无'}。`);
  L.push(`- 独立答案把 row_count/col_count 填成了表头范围而非全表：${indHeaderOnly.length ? indHeaderOnly.map(id => 'Q' + id).join('、') : '无'}。`);
  L.push('');
  L.push('## 实质出入分类');
  L.push('');
  const kinds = groupCount(subst, 'kind');
  L.push('| 类型 | 数量 |');
  L.push('|---|---:|');
  for (const k of Object.keys(kinds).sort((a, b) => kinds[b] - kinds[a])) L.push(`| ${k} | ${kinds[k]} |`);
  L.push('');
  L.push(`## 高置信度实质出入 (${highSub.length})`);
  L.push('');
  L.push('| 题号 | 文档 | 格式 | 差异类型 | 当前答案 | 独立答案 | 独立依据 |');
  L.push('|---|---|---|---|---|---|---|');
  for (const r of highSub) L.push(`| Q${r.id} | ${r.doc} | ${r.fmt} | ${r.kind} | ${trunc(canonical(r.cur), 55)} | ${trunc(canonical(r.ind), 55)} | ${trunc(r.basis, 45)} |`);
  if (lowSub.length) {
    L.push('');
    L.push(`## 低置信度实质出入 (${lowSub.length})`);
    L.push('');
    L.push('| 题号 | 文档 | 格式 | 差异类型 | 当前答案 | 独立答案 |');
    L.push('|---|---|---|---|---|---|');
    for (const r of lowSub) L.push(`| Q${r.id} | ${r.doc} | ${r.fmt} | ${r.kind} | ${trunc(canonical(r.cur), 45)} | ${trunc(canonical(r.ind), 45)} |`);
  }
  L.push('');
  L.push('## 文件');
  L.push('');
  L.push('- `comparison.tsv`: 全部 908 题的逐题比对');
  L.push('- `comparison_substantive.tsv`: 实质出入明细');
  L.push('- `comparison_format_only.tsv`: 仅格式差异明细');
  L.push('');
  fs.writeFileSync(path.join(OUT, 'comparison_report.md'), L.join('\n'));

  console.log(JSON.stringify({
    parts: partStats, tests: tests.length, current: curMap.size, independent: indMap.size,
    exact: exact.length, formatOnly: fmtOnly.length, substantive: subst.length,
    missing: missing.length, missingCur: missingCur.length, extra: extra.length,
    duplicates: duplicates.length, parseErrors: parseErrors.length,
    highSub: highSub.length, lowSub: lowSub.length,
  }, null, 2));
  if (missing.length) console.log('MISSING', missing.join(','));
  if (extra.length) console.log('EXTRA', extra.join(','));
  if (duplicates.length) console.log('DUP', duplicates.join(','));
  if (parseErrors.length) console.log('PARSE_ERRORS', parseErrors.slice(0, 10).join('; '));
}

main();
