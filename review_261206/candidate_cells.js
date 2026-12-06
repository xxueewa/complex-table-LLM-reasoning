const fs=require('fs'),XLSX=require('xlsx');
const {parseDoc}=require('./parse_extract_tables.js');
const tests=XLSX.utils.sheet_to_json(XLSX.readFile('tests.xlsx').Sheets.Sheet1,{header:1,defval:''}).slice(1);
const rows=XLSX.utils.sheet_to_json(XLSX.readFile('submit-answer.xlsx').Sheets.Sheet1,{header:1,defval:''}).slice(1);
const ans={};for(const r of rows)ans[String(r[0]).trim()]=String(r[1]??'');
const docKey=fn=>{let b=String(fn).replace(/\.[^.]+$/,'');if(b==='0060')b='060';return b.padStart(3,'0');};
const norm=s=>String(s==null?'':s).replace(/[\s\u3000]+/g,'').toLowerCase();
const fz=s=>norm(s).replace(/[，。、；：""''‘’“”（）()《》〈〉·,.;:!?？!％%\-—_/\\|]/g,'');
function numEq(a,b){const x=parseFloat(String(a).replace(/[,\s，]/g,''));const y=parseFloat(String(b).replace(/[,\s，]/g,''));return Number.isFinite(x)&&Number.isFinite(y)&&Math.abs(x-y)<1e-9;}
const docs={};function tables(doc){if(docs[doc])return docs[doc];let t=[];try{t=parseDoc(doc).map(x=>({...x,cells:x.json.cells||[]}));}catch(e){}return docs[doc]=t;}
function candidates(doc,val,kind){
  const out=[];
  for(const t of tables(doc))for(const c of t.cells){
    const txt=String(c.text??'');
    if(txt.trim()==='')continue;
    if(kind==='num'?numEq(txt,val):(norm(txt)===norm(val)||fz(txt)===fz(val)))out.push({table:t.n,row:c.row,col:c.col,text:txt});
  }
  return out;
}
const res=[];
for(const r of tests){
  const id=String(r[0]).trim(),qt=String(r[2]).trim(),f=String(r[5]).trim(),a=ans[id]||'',doc=docKey(r[1]);
  if(f==='json'||qt==='structure'||a.trim()==='')continue;
  let vals=[],kind='str';
  if(f==='json_array'||/^\s*\[/.test(a)){
    let j;try{j=JSON.parse(a);}catch(e){continue;}
    if(!Array.isArray(j))continue;
    vals=j.map(v=>typeof v==='object'?JSON.stringify(v):String(v)).filter(v=>v.trim()!=='');
    if(vals.length===0)continue;
    kind=vals.every(v=>/^-?[\d,.]+%?$/.test(v))?'num':'str';
  } else {vals=[a];kind=/^-?[\d,.]+%?$/.test(a)?'num':'str';}
  let counts=[],zero=0,multi=0;
  for(const v of vals){const cs=candidates(doc,v,kind);counts.push(cs.length);if(cs.length===0)zero++;if(cs.length>1)multi++;}
  res.push({id,doc,qt,f,a:vals.length>1?JSON.stringify(vals):vals[0],n:vals.length,zero,multi,counts});
}
function cnt(a,fn){const o={};for(const x of a){const k=fn(x);o[k]=(o[k]||0)+1;}return o;}
console.log('analyzed',res.length);
console.log('\n=== candidate-cell count for single-value answers ===');
const single=res.filter(x=>x.n===1);
console.log(cnt(single,x=>{const c=x.counts[0];return c===0?'0':c===1?'1':c<=3?'2-3':c<=10?'4-10':'>10';}));
console.log('\n=== by type|format: any item with 0 candidates / any item with >1 candidates ===');
for(const [k,v] of Object.entries(cnt(res,x=>x.qt+'|'+x.f))){
  const list=res.filter(x=>x.qt+'|'+x.f===k);
  const z=list.filter(x=>x.zero>0).length,m=list.filter(x=>x.multi>0).length;
  console.log(k,'n='+list.length,'with0='+z,(100*z/list.length).toFixed(1)+'%','withmulti='+m,(100*m/list.length).toFixed(1)+'%');
}
console.log('\n=== answers with >10 candidate cells (sample) ===');
for(const x of single.filter(x=>x.counts[0]>10).slice(0,40))console.log('Q'+x.id,x.qt+'|'+x.f,'cands='+x.counts[0],'|',x.a.slice(0,60),'|',x.q?.slice(0,0));
fs.writeFileSync('review_261206/candidate_cells.tsv',['id\tdoc\ttype\tformat\tanswer\tn_items\tzero_items\tmulti_items\tcounts'].join('\t')+'\n'+res.map(x=>[x.id,x.doc,x.qt,x.f,x.a.replace(/\t/g,' '),x.n,x.zero,x.multi,x.counts.join(',')].join('\t')).join('\n')+'\n');
