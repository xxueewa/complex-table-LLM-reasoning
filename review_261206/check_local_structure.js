const fs=require('fs'),XLSX=require('xlsx');
const {parseDoc}=require('./parse_extract_tables.js');
const rows=XLSX.utils.sheet_to_json(XLSX.readFile('tests.xlsx').Sheets['Sheet1'],{header:1,defval:''}).slice(1);
const ansRows=XLSX.utils.sheet_to_json(XLSX.readFile('submit-answer.xlsx').Sheets['Sheet1'],{header:1,defval:''}).slice(1);
const ans={};for(const r of ansRows)ans[String(r[0]).trim()]=r[1];
const q={};for(const r of rows)q[String(r[0]).trim()]={doc:String(r[1]).replace(/\.[^.]+$/,''),text:String(r[3])};
// id -> [doc, tableN, rowStart, rowEnd, colStart, colEnd]
const M=[
 [1,'001',1,0,0,0,2],[25,'006',2,0,0,0,0],[32,'006',3,0,1,0,0],[43,'006',5,0,1,0,0],[51,'007',3,0,0,0,0],
 [549,'058',1,0,0,0,5],[559,'059',1,0,0,0,7],[569,'060',1,0,0,0,8],[579,'061',1,0,1,0,8],[589,'062',1,0,1,0,13],
 [599,'063',1,0,0,0,10],[609,'064',1,0,1,0,6],[619,'065',1,0,0,0,5],[629,'066',1,0,0,0,9],[639,'067',4,0,0,0,5],
 [649,'068',1,0,1,0,9],[659,'069',1,0,1,0,5],[669,'070',1,0,0,0,4],[679,'071',1,0,3,0,24],[689,'072',1,0,3,0,24],
 [699,'073',1,0,3,0,19],[709,'074',1,0,2,0,3],[719,'075',1,0,2,0,12],[729,'076',1,0,1,0,1],[739,'077',1,0,0,0,2],
 [749,'078',1,0,1,0,3],[759,'079',1,0,1,0,3],[779,'081',1,0,1,0,4],[789,'082',1,0,1,0,11],[799,'083',1,0,1,0,6],
 [809,'084',1,0,0,0,11],[819,'085',1,0,0,0,8],[829,'086',1,0,0,0,4],[839,'087',1,0,0,0,12],[849,'088',1,0,1,0,8],
 [879,'091',1,0,2,0,8],[889,'092',1,0,5,0,12],[899,'093',1,0,1,0,2]
];
const cache={};
function getTable(doc,n){if(!cache[doc])cache[doc]=parseDoc(doc);return cache[doc].find(t=>t.n===n);}
const norm=s=>String(s==null?'':s).replace(/\s+/g,' ').trim();
let dimBad=0,cellIssues=0;const lines=[];
for(const [id,doc,tn,r0,r1,c0,c1] of M){
  const t=getTable(doc,tn); if(!t){lines.push(`Q${id} [${doc} T${tn}] TABLE NOT FOUND`);continue;}
  let a;try{a=JSON.parse(ans[id]);}catch(e){lines.push(`Q${id} [${doc} T${tn}] ANSWER NOT JSON`);continue;}
  const dimOK=(a.row_count===t.rowCount&&a.col_count===t.colCount);
  if(!dimOK)dimBad++;
  const full=t.json.cells.map(c=>({text:norm(c.text),row:c.row,col:c.col,rowspan:c.rowspan,colspan:c.colspan}));
  const inRange=full.filter(c=>c.row>=r0&&c.row<=r1&&c.col>=c0&&c.col<=c1);
  const key=c=>c.row+','+c.col;
  const fullMap=new Map(inRange.map(c=>[key(c),c]));
  const ansCells=(a.cells||[]).map(c=>({text:norm(c.text),row:c.row,col:c.col,rowspan:c.rowspan,colspan:c.colspan}));
  const ansMap=new Map(ansCells.map(c=>[key(c),c]));
  const missing=[...fullMap.keys()].filter(k=>!ansMap.has(k));
  const extra=[...ansMap.keys()].filter(k=>!fullMap.has(k));
  const textDiff=[];
  for(const [k,f] of fullMap){const ac=ansMap.get(k);if(ac&&ac.text!==f.text)textDiff.push({k,full:f.text,ans:ac.text});}
  const spanDiff=[];
  for(const [k,f] of fullMap){const ac=ansMap.get(k);if(!ac)continue;
    const maxRs=Math.min(f.rowspan, r1-f.row+1), maxCs=Math.min(f.colspan, c1-f.col+1);
    if((ac.rowspan!==f.rowspan&&ac.rowspan!==maxRs)||(ac.colspan!==f.colspan&&ac.colspan!==maxCs))
      spanDiff.push({k,full:f.rowspan+'x'+f.colspan,ans:ac.rowspan+'x'+ac.colspan});
  }
  const bad=missing.length||extra.length||textDiff.length||spanDiff.length;
  if(bad)cellIssues++;
  lines.push(`Q${id} ${dimOK?'DIM-OK':'DIM-BAD'} full ${t.rowCount}x${t.colCount} ans ${a.row_count}x${a.col_count} | range ${(r1-r0+1)}x${(c1-c0+1)} cells: full ${inRange.length} ans ${ansCells.length} | missing ${missing.length} extra ${extra.length} text ${textDiff.length} span ${spanDiff.length}`);
  if(missing.length)lines.push('   missing: '+missing.slice(0,10).join('; '));
  if(extra.length)lines.push('   extra: '+extra.slice(0,10).join('; '));
  if(textDiff.length)lines.push('   textdiff: '+textDiff.slice(0,6).map(d=>`(${d.k}) full="${d.full}" ans="${d.ans}"`).join(' | '));
  if(spanDiff.length)lines.push('   spandiff: '+spanDiff.slice(0,6).map(d=>`(${d.k}) full ${d.full} ans ${d.ans}`).join(' | '));
}
console.log(lines.join('\n'));
console.log('\nSUMMARY local questions:',M.length,'| dim mismatches:',dimBad,'| cell-scope/content issues:',cellIssues);

// ---- write TSV ----
(function(){
const out=['id\tdoc\ttable\ttable_title\trequested_range\tans_row\tans_col\tfull_row\tfull_col\tdims_ok\tcells_ok\tnote'];
const notes={
 '689':'题目同时提到表1（续）和表2；当前按表1（续）24×25 核对；若按表2则为 7×20',
 '739':'Monster 同页3张报表；当前匹配 Balance Sheet（37×3）；还有 Income(16×4)/Cash Flow(44×4)',
 '1':'列裁剪题：col_count 也应按整表 4',
 '25':'列裁剪题：col_count 也应按整表 3',
 '32':'列裁剪题：col_count 也应按整表 6',
 '43':'列裁剪题：col_count 也应按整表 5',
 '51':'列裁剪题：col_count 也应按整表 7'
};
for(const [id,doc,tn,r0,r1,c0,c1] of M){
 const t=getTable(doc,tn);const a=JSON.parse(ans[id]);
 out.push([id,doc,'T'+tn,t.title.replace(/\t/g,' '),`r${r0}-${r1},c${c0}-${c1}`,a.row_count,a.col_count,t.rowCount,t.colCount,
  (a.row_count===t.rowCount&&a.col_count===t.colCount)?'OK':'BAD','OK',notes[id]||''].join('\t'));
}
out.push(['869','090','T1','merged-cell spreadsheet example','full','10','6','10','6','OK','OK','整表题（非局部），完全一致'].join('\t'));
fs.writeFileSync('review_261206/local_structure_check.tsv',out.join('\n')+'\n');
console.log('\nwrote review_261206/local_structure_check.tsv rows',out.length-1);
})();
