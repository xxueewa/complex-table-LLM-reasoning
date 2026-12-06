const fs=require('fs'),XLSX=require('xlsx');
const tests=XLSX.utils.sheet_to_json(XLSX.readFile('tests.xlsx').Sheets.Sheet1,{header:1,defval:''}).slice(1);
const rows=XLSX.utils.sheet_to_json(XLSX.readFile('submit-answer.xlsx').Sheets.Sheet1,{header:1,defval:''}).slice(1);
const ans={};for(const r of rows)ans[String(r[0]).trim()]=r[1];
const T=tests.map(r=>({id:String(r[0]).trim(),doc:r[1],qt:r[2],q:r[3],f:r[5],a:String(ans[String(r[0]).trim()]??'')}));
const isNum=s=>/^-?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(s);
const hasCJK=s=>/[\u4e00-\u9fff]/.test(s);
const out=(...x)=>console.log(...x);
out('=== number-format answers with non-pure-numeric content ===');
const numBad=T.filter(x=>x.f==='number'&&!isNum(x.a.trim()));
out('count',numBad.length,'/',T.filter(x=>x.f==='number').length);
const byPat={};for(const x of numBad){const s=x.a;let p='other';if(/%/.test(s))p='%';else if(/[万亿]/.test(s))p='万亿';else if(/[,，]/.test(s))p='comma';else if(hasCJK(s))p='CJK';else if(/^[\[{]/.test(s.trim()))p='json';else if(/±|~|-/.test(s))p='range/±';byPat[p]=(byPat[p]||0)+1;}
out(byPat);
for(const x of numBad.slice(0,60))out(x.id,'|',x.a.slice(0,80),'|',x.q.slice(0,50));
out('\n=== number answers with comma/%/unit but pure digits expected? strict-numeric pass ===');
out('strict numeric',T.filter(x=>x.f==='number'&&isNum(x.a.trim())).length);
out('\n=== number answers with leading zero / trailing zeros / -0 / .0 ===');
for(const x of T.filter(x=>x.f==='number')){
  if(/^0\d+/.test(x.a)||/\.0+$/.test(x.a)||x.a==='-0'||/\.$/.test(x.a))out('FMT',x.id,JSON.stringify(x.a));
}
out('\n=== json_array answers: structure ===');
const arr=T.filter(x=>x.f==='json_array');
let parseFail=[],empty=[],nested=[],numericStr=[],long=[],dups=[],nonArr=[];
for(const x of arr){
  let j;try{j=JSON.parse(x.a);}catch(e){parseFail.push(x);continue;}
  if(!Array.isArray(j)){nonArr.push(x);continue;}
  if(j.length===0)empty.push(x);
  if(j.some(v=>Array.isArray(v)||(v&&typeof v==='object')))nested.push(x);
  if(j.some(v=>typeof v==='string'&&/^-?\d+(\.\d+)?$/.test(v)))numericStr.push(x);
  if(j.length>=10)long.push(x);
  const ss=j.map(v=>typeof v==='object'?JSON.stringify(v):String(v));
  if(new Set(ss).size!==ss.length)dups.push(x);
}
out('n',arr.length,'parseFail',parseFail.length,'nonArray',nonArr.length,'empty',empty.length,'nested',nested.length,'numericString',numericStr.length,'len>=10',long.length,'dups',dups.length);
out('parseFail ids',parseFail.map(x=>x.id).join(','));
out('nonArray ids',nonArr.map(x=>x.id).join(','));
out('empty ids',empty.map(x=>x.id).join(','));
out('dups ids',dups.map(x=>x.id).join(','));
out('nested ids',nested.map(x=>x.id).join(','));
out('\n=== json_array length distribution ===');
const hist={};for(const x of arr){try{const j=JSON.parse(x.a);if(Array.isArray(j))(hist[j.length]=(hist[j.length]||0)+1);}catch(e){}}
out(hist);
out('\n=== string answers: suspicious forms ===');
const str=T.filter(x=>x.f==='string');
const sBad=str.filter(x=>/^[\[{]/.test(x.a.trim())||/\n|\t/.test(x.a)||x.a.trim()==='');
out('string n',str.length,'suspicious',sBad.length);
for(const x of sBad)out(x.id,'|',JSON.stringify(x.a.slice(0,100)));
out('\n=== empty answers all formats ===');
for(const x of T.filter(x=>x.a.trim()===''))out(x.id,x.f,'|',x.q.slice(0,60));
