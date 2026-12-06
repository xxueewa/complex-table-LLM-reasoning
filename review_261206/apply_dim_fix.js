const fs=require('fs'),XLSX=require('xlsx');
const {parseDoc}=require('./parse_extract_tables.js');

const M=[
 [1,'001',1],[25,'006',2],[32,'006',3],[43,'006',5],[51,'007',3],
 [549,'058',1],[559,'059',1],[569,'060',1],[579,'061',1],[589,'062',1],
 [599,'063',1],[609,'064',1],[619,'065',1],[629,'066',1],[639,'067',4],
 [649,'068',1],[659,'069',1],[669,'070',1],[679,'071',1],[689,'072',1],
 [699,'073',1],[709,'074',1],[719,'075',1],[729,'076',1],[739,'077',1],
 [749,'078',1],[759,'079',1],[779,'081',1],[789,'082',1],[799,'083',1],
 [809,'084',1],[819,'085',1],[829,'086',1],[839,'087',1],[849,'088',1],
 [879,'091',1],[889,'092',1],[899,'093',1]
];
const target={};
for(const [id,doc,tn] of M){
  const t=parseDoc(doc).find(x=>x.n===tn);
  target[id]={row:t.rowCount,col:t.colCount};
}
if(Object.keys(target).length!==38){console.error('mapping incomplete');process.exit(1);}

const file='submit-answer.xlsx';
const backup='submit-answer_261206_backup.xlsx';
if(!fs.existsSync(backup))fs.copyFileSync(file,backup);

const wb=XLSX.readFile(file);
const ws=wb.Sheets['Sheet1'];
const rows=XLSX.utils.sheet_to_json(ws,{header:1,defval:''});
const log=['id\told_row\told_col\tnew_row\tnew_col\tcells_unchanged'];
let changed=0;
for(let i=1;i<rows.length;i++){
  const id=String(rows[i][0]).trim();
  const t=target[id];
  if(!t)continue;
  const raw=rows[i][1];
  const obj=JSON.parse(raw);
  const oldR=obj.row_count, oldC=obj.col_count;
  const cellsBefore=JSON.stringify(obj.cells);
  obj.row_count=t.row;obj.col_count=t.col;
  if(JSON.stringify(obj.cells)!==cellsBefore)throw new Error('cells mutated for '+id);
  rows[i][1]=JSON.stringify(obj);
  log.push([id,oldR,oldC,t.row,t.col,'OK'].join('\t'));
  changed++;
}
if(changed!==38){console.error('changed',changed,'expected 38');process.exit(1);}

const out=XLSX.utils.aoa_to_sheet(rows);
const nwb=XLSX.utils.book_new();
XLSX.utils.book_append_sheet(nwb,out,'Sheet1');
XLSX.writeFile(nwb,file);

// verify
const wb2=XLSX.readFile(file);
const ws2=wb2.Sheets['Sheet1'];
const rows2=XLSX.utils.sheet_to_json(ws2,{header:1,defval:''});
const orig=XLSX.readFile(backup);
const origRows=XLSX.utils.sheet_to_json(orig.Sheets['Sheet1'],{header:1,defval:''});
let dimOK=0,otherDiff=0,orderBad=0;
for(let i=1;i<rows2.length;i++){
  const id=String(rows2[i][0]).trim();
  if(String(origRows[i][0]).trim()!==id)orderBad++;
  if(target[id]){
    const a=JSON.parse(rows2[i][1]), b=JSON.parse(origRows[i][1]);
    if(a.row_count===target[id].row&&a.col_count===target[id].col&&JSON.stringify(a.cells)===JSON.stringify(b.cells))dimOK++;
  }else{
    if(JSON.stringify(rows2[i])!==JSON.stringify(origRows[i]))otherDiff++;
  }
}
console.log('changed:',changed,'| dim+cells verify:',dimOK,'/38 | other rows diff:',otherDiff,'| order mismatches:',orderBad,'| rows:',rows2.length-1);
fs.writeFileSync('review_261206/dim_fix_261206.tsv',log.join('\n')+'\n');
console.log('backup:',backup,'| log: review_261206/dim_fix_261206.tsv');
