const fs=require('fs'),XLSX=require('xlsx');
const tests=XLSX.utils.sheet_to_json(XLSX.readFile('tests.xlsx').Sheets.Sheet1,{header:1,defval:''}).slice(1);
const rows=XLSX.utils.sheet_to_json(XLSX.readFile('submit-answer.xlsx').Sheets.Sheet1,{header:1,defval:''}).slice(1);
const ans={};for(const r of rows)ans[String(r[0]).trim()]=String(r[1]??'');
const docKey=fn=>{let b=String(fn).replace(/\.[^.]+$/,'');if(b==='0060')b='060';return b.padStart(3,'0');};
const norm=s=>String(s==null?'':s).replace(/[\s\u3000]+/g,'').toLowerCase();
const fz=s=>norm(s).replace(/[，。、；：""''‘’“”（）()《》〈〉·,.;:!?？!％%\-—_/\\|]/g,'');
const numForms=s=>{const b=String(s).replace(/[\s\u3000,，]/g,'');return [b,b.replace(/\.0+$/,''),b.replace(/^\+/,'')];};
// parse tables
const docTables={};
for(const f of fs.readdirSync('files/extract_result')){
  const m=f.match(/^(\d+)extract\.md$/);if(!m)continue;const key=m[1].padStart(3,'0');
  const md=fs.readFileSync('files/extract_result/'+f,'utf8');
  const parts=md.split(/^### Table\s+(\d+)\s*[:：]\s*/m);
  const arr=[];
  for(let i=1;i<parts.length;i+=2){
    const n=parseInt(parts[i],10);const body=parts[i+1]||'';
    const firstLine=body.split('\n')[0].trim();
    arr.push({n,title:firstLine,text:body});
  }
  docTables[key]=arr;
}
function tablesWith(docKey,s,textKind){ // returns indices of tables containing s
  const out=[];
  for(const [key,tabs] of Object.entries(docTables)){
    if(key!==docKey)continue;
    for(const t of tabs){
      const tx=norm(t.text);
      if(textKind==='num'){if(numForms(s).some(v=>v&&tx.includes(norm(v))))out.push(key+'#'+t.n);}
      else if(textKind==='str'){if(tx.includes(norm(s))||tx.includes(fz(s)))out.push(key+'#'+t.n);}
    }
  }
  return out;
}
function analyze(x){
  const a=x.a.trim();
  if(x.f==='structure'||a==='')return null;
  if(x.f==='json_array'||/^\s*\[/.test(a)){
    let j;try{j=JSON.parse(a);}catch(e){return null;}
    if(!Array.isArray(j))return null;
    const items=j.map(v=>typeof v==='object'?JSON.stringify(v):String(v)).filter(v=>v.trim()!=='');
    if(items.length===0)return null;
    const kind=items.every(v=>/^-?[\d,.]+%?$/.test(v))?'num':'str';
    const sets=items.map(v=>new Set(tablesWith(x.doc,v,kind)));
    let all=[...sets[0]];for(const s of sets.slice(1))all=all.filter(k=>s.has(k));
    const union=new Set(sets.flatMap(s=>[...s]));
    return {mode:'all',tables:all.length,tablesUnion:union.size,kind,items:items.length};
  }
  const kind=/^-?[\d,.]+%?$/.test(a)?'num':'str';
  const tabs=tablesWith(x.doc,a,kind);
  return {mode:'one',tables:tabs.length,tablesUnion:tabs.length,kind,items:1};
}
const stat={single:[],all:[],none:[]};const detail=[];
for(const r of tests){
  const x={id:String(r[0]).trim(),doc:docKey(r[1]),qt:String(r[2]).trim(),f:String(r[5]).trim(),q:String(r[3]),a:ans[String(r[0]).trim()]||'',hint:String(r[4]||'')};
  const z=analyze(x);if(!z)continue;
  const tabCount=(docTables[x.doc]||[]).length;
  const rec={...x,tabCount,...z};
  detail.push(rec);
  if(z.tablesUnion===0)stat.none.push(rec);
  else if(z.mode==='one')stat.single.push(rec);
  else stat.all.push(rec);
}
function sum(a,fn){const o={};for(const x of a){const k=fn(x);o[k]=(o[k]||0)+1;}return o;}
console.log('analyzed',detail.length);
console.log('tables found in doc: 0 =',stat.none.length,'| single =',stat.single.length,'| array all-items =',stat.all.length);
console.log('\n=== by type|format: answers in 0 tables ===');
const denom=sum(detail,x=>x.qt+'|'+x.f),zero=sum(stat.none,x=>x.qt+'|'+x.f);
for(const k of Object.keys(denom))console.log(k,'0tables',zero[k]||0,'/',denom[k],((100*(zero[k]||0))/denom[k]).toFixed(1)+'%');
console.log('\n=== multi-table ambiguity (single answers found in >1 table) ===');
const multi=stat.single.filter(x=>x.tables>1);
console.log(multi.length,'/',stat.single.length,((100*multi.length/stat.single.length).toFixed(1))+'%');
console.log(sum(multi,x=>x.qt+'|'+x.f));
console.log('\n=== docs with most tables ===');
const dt={};for(const [k,v] of Object.entries(docTables))if(v.length>1)dt[k]=v.length;
console.log(Object.entries(dt).sort((a,b)=>b[1]-a[1]).slice(0,30));
console.log('\n=== zero-table answers (first 60) ===');
for(const x of stat.none.slice(0,60))console.log(x.id,x.qt+'|'+x.f,'|',x.a.slice(0,70),'|',x.q.slice(0,60),'| hint:',x.hint.slice(0,30));
fs.writeFileSync('review_261206/table_ambiguity.tsv',['id\tdoc\ttype\tformat\tanswer\ttables_with_answer\ttables_in_doc\thint\tquestion'].join('\t')+'\n'+detail.map(x=>[x.id,x.doc,x.qt,x.f,x.a.replace(/\t/g,' '),x.tablesUnion,x.tabCount,x.hint.replace(/\t/g,' '),x.q.replace(/\t/g,' ')].join('\t')).join('\n')+'\n');
