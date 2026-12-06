const fs=require('fs'),XLSX=require('xlsx');
const {parseDoc}=require('./parse_extract_tables.js');
const tests=XLSX.utils.sheet_to_json(XLSX.readFile('tests.xlsx').Sheets.Sheet1,{header:1,defval:''}).slice(1);
const rows=XLSX.utils.sheet_to_json(XLSX.readFile('submit-answer.xlsx').Sheets.Sheet1,{header:1,defval:''}).slice(1);
const cur={};for(const r of rows)cur[String(r[0]).trim()]=String(r[1]??'');
const docKey=fn=>{let b=String(fn).replace(/\.[^.]+$/,'');if(b==='0060')b='060';return b.padStart(3,'0');};
const norm=s=>String(s).replace(/[\s\u3000]+/g,'').toLowerCase();
function grams(s){s=norm(s);const g=[];for(let i=0;i<s.length-1;i++)g.push(s.slice(i,i+2));return g;}
function score(a,b){const A=grams(a),B=new Set(grams(b));return A.filter(x=>B.has(x)).length;}
const out=[];
for(const r of tests){
  const q=String(r[3]);if(!/列数|多少列|几列/.test(q)||/按表中顺序/.test(q))continue;
  const a=parseFloat(cur[String(r[0])]);const doc=docKey(r[1]);const hint=String(r[4]||'');
  let tabs=[];try{tabs=parseDoc(doc);}catch(e){}
  if(!tabs.length)continue;
  let best=null,bs=-1,second=-1;
  for(const t of tabs){const s=score(hint,t.title)+score(q,t.title)*0.5;if(s>bs){second=bs;bs=s;best=t;}else if(s>second)second=s;}
  out.push({id:r[0],doc,a,hint,nTabs:tabs.length,best:best.title.slice(0,40),bestCol:best.colCount,bs,second,counts:[...new Set(tabs.map(t=>t.colCount))]});
}
console.log('n',out.length);
let mm=0;
for(const x of out){
  const ok=x.a===x.bestCol;
  if(!ok){mm++;console.log('MISMATCH Q'+x.id,x.doc,'ans',x.a,'best',x.bestCol,'score',x.bs,'second',x.second,'| hint:',x.hint.slice(0,40),'| title:',x.best,'| counts',JSON.stringify(x.counts));}
}
console.log('mismatch',mm,'/',out.length);
