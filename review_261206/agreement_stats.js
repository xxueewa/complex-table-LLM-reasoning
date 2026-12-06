const fs=require('fs'),XLSX=require('xlsx');
const tests=XLSX.utils.sheet_to_json(XLSX.readFile('tests.xlsx').Sheets.Sheet1,{header:1,defval:''}).slice(1);
function load(f){const rows=XLSX.utils.sheet_to_json(XLSX.readFile(f).Sheets.Sheet1,{header:1,defval:''}).slice(1);const o={};for(const r of rows)o[String(r[0]).trim()]=String(r[1]??'');return o;}
const cur=load('submit-answer.xlsx'),old=load('answer_261127.xlsx'),orig=load('answer.xlsx');
const n=s=>String(s).replace(/[\s\u3000]+/g,'').toLowerCase();
const T=tests.map(r=>({id:String(r[0]).trim(),doc:String(r[1]),qt:String(r[2]).trim(),q:String(r[3]),f:String(r[5]).trim(),cur:cur[String(r[0]).trim()]||'',old:old[String(r[0]).trim()]||'',orig:orig[String(r[0]).trim()]||''}));
function cnt(a,fn){const o={};for(const x of a){const k=fn(x);o[k]=(o[k]||0)+1;}return o;}
for(const [name,other] of [['answer_261127',x=>x.old],['answer(1104)',x=>x.orig]]){
  const D=T.filter(x=>n(x.cur)!==n(other(x)));
  console.log('\n=== diffs vs',name,':',D.length,'===');
  console.log(cnt(D,x=>x.qt+'|'+x.f));
  // diffs within same format that are semantically identical after JSON normalization
  let jsonEq=0;
  for(const x of D){try{const a=JSON.parse(x.cur),b=JSON.parse(other(x));if(JSON.stringify(a)===JSON.stringify(b))jsonEq++;}catch(e){}}
  console.log('JSON-equal-format-only',jsonEq);
}
// agreement by category and "both nonempty"
console.log('\n=== agreement rate by type|format (current vs 261127) ===');
for(const [k,v] of Object.entries(cnt(T,x=>x.qt+'|'+x.f))){
  const list=T.filter(x=>x.qt+'|'+x.f===k);const same=list.filter(x=>n(x.cur)===n(x.old)).length;
  console.log(k,'n='+list.length,'same='+same,(100*same/list.length).toFixed(1)+'%');
}
// numeric-string arrays
console.log('\n=== json_array containing numeric strings ===');
for(const x of T.filter(x=>x.f==='json_array')){
  try{const j=JSON.parse(x.cur);if(Array.isArray(j)&&j.some(v=>typeof v==='string'&&/^-?\d+(\.\d+)?$/.test(v)))console.log(x.id,JSON.stringify(j).slice(0,160));}catch(e){}
}
// arrays with dups
console.log('\n=== json_array with duplicate items ===');
for(const x of T.filter(x=>x.f==='json_array')){
  try{const j=JSON.parse(x.cur);if(!Array.isArray(j))continue;const ss=j.map(v=>typeof v==='object'?JSON.stringify(v):String(v));if(new Set(ss).size!==ss.length){
    const c={};for(const s of ss)c[s]=(c[s]||0)+1;const d=Object.entries(c).filter(([k,v])=>v>1);
    console.log(x.id,'n='+j.length,JSON.stringify(d).slice(0,120),'|',x.q.slice(0,55));
  }}catch(e){}
}
// number decimals
console.log('\n=== number answers by decimal places ===');
const dec={};for(const x of T.filter(x=>x.f==='number'&&/^-?\d+(\.\d+)?$/.test(x.cur))){const m=x.cur.match(/\.(\d+)/);const d=m?m[1].length:0;dec[d]=(dec[d]||0)+1;}
console.log(dec);
// long string answers
console.log('\n=== string answer length buckets ===');
const b={};for(const x of T.filter(x=>x.f==='string'&&x.cur.trim()!=='')){const L=x.cur.length;const k=L<10?'<10':L<30?'10-29':L<60?'30-59':L<120?'60-119':'>=120';b[k]=(b[k]||0)+1;}
console.log(b);
// Yes/No in Chinese questions
console.log('\n=== Yes/No answers (any format) ===');
const yn=T.filter(x=>/\[?"?Yes"?|\[?"?No"?|是|否/.test(x.cur)&&/^\[.*(Yes|No)/.test(x.cur));
console.log('array starting with Yes/No',yn.length);
for(const x of yn.slice(0,40))console.log(x.id,x.f,JSON.stringify(x.cur).slice(0,100),'|',x.q.slice(0,40));
