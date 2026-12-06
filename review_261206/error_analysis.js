const fs=require('fs'),XLSX=require('xlsx');
const tests=XLSX.utils.sheet_to_json(XLSX.readFile('tests.xlsx').Sheets.Sheet1,{header:1,defval:''}).slice(1);
const ansRows=XLSX.utils.sheet_to_json(XLSX.readFile('submit-answer.xlsx').Sheets.Sheet1,{header:1,defval:''}).slice(1);
const ans={};for(const r of ansRows)ans[String(r[0]).trim()]=r[1];
const docKey=fn=>{let b=String(fn).replace(/\.[^.]+$/,'');if(b==='0060')b='060';b=b.padStart(3,'0');return b;};
const ext={};for(const f of fs.readdirSync('files/extract_result')){const m=f.match(/^(\d+)extract\.md$/);if(m)ext[m[1].padStart(3,'0')]=fs.readFileSync('files/extract_result/'+f,'utf8');}
const norm=s=>String(s==null?'':s).replace(/[\s\u3000]+/g,'').toLowerCase();
const fuzzy=s=>norm(s).replace(/[，。、；：""''‘’“”（）()《》〈〉·,.;:!?？!％%\-—_/\\|]/g,'');
const normNum=s=>String(s).replace(/[\s\u3000,，]/g,'');
function foundIn(s,text){
  if(!s)return 'empty';
  const t=norm(text);
  if(t.includes(norm(s)))return 'exact';
  if(t.includes(fuzzy(s)))return 'fuzzy';
  // numbers: allow comma/space differences
  if(/^-?[\d,，.\s]+%?$/.test(String(s).trim())){
    if(t.includes(normNum(s)))return 'num';
  }
  return 'notfound';
}
function qintent(q){
  q=String(q);
  if(/多少|几个|数量|总数|有幾|多少种|几种/.test(q))return 'count/quantity';
  if(/计算|合计|总和|平均|总计|相差|差值|差额|增长|下降|比例|占比|百分比|率|合计|累计|求和/.test(q))return 'compute';
  if(/是什么|哪些|分别|提取|给出|列出|填写|填写出|内容/.test(q))return 'lookup';
  return 'other';
}
const rows=[];
for(const r of tests){
  const id=String(r[0]).trim(),doc=docKey(r[1]),fmt=String(r[5]).trim();
  let qt=String(r[2]).trim();if(qt!=='structure'&&qt!=='extract'&&qt!=='thinking')qt='corrupt';
  const a=ans[id],text=ext[doc]||'';
  let kind='text',occ='',nItems='',missItems='',aNorm='';
  if(a==null||String(a).trim()===''){kind='empty';occ='empty';}
  else if(fmt==='json'&&/^\s*\{/.test(String(a))){
    kind='structure';
    try{const j=JSON.parse(a);const cells=j.cells||[];let miss=0;
      for(const c of cells){const f=foundIn(c.text,text);if(f==='notfound'&&String(c.text).trim()!=='')miss++;}
      occ=miss===0?'allfound':(miss+'/'+cells.length+' missing');nItems=cells.length;missItems=miss;
    }catch(e){occ='parse_error';}
  } else if(fmt==='json_array'||/^\s*\[/.test(String(a))){
    kind='array';
    try{const j=JSON.parse(a);const items=Array.isArray(j)?j:[j];let miss=0;
      for(const it of items){const s=typeof it==='object'?JSON.stringify(it):String(it);if(foundIn(s,text)==='notfound')miss++;}
      occ=miss===0?'allfound':(miss+'/'+items.length+' missing');nItems=items.length;missItems=miss;
    }catch(e){kind='array_text';occ=foundIn(a,text);}
  } else {
    const s=String(a);
    if(/^-?[\d,，.]+%?$/.test(s.trim()))kind='number_like';
    else if(/^-?\d{4}[-/.]\d{1,2}([-/.]\d{1,2})?$/.test(s.trim()))kind='date_like';
    else kind='text';
    occ=foundIn(s,text);
  }
  rows.push({id,doc,qt,fmt,qkind:kind,occ,nItems,missItems,qlen:String(r[3]).length,alen:String(a==null?'':a).length,
    intent:qintent(r[3]),ans:String(a==null?'':a).replace(/\t/g,' ').replace(/\n/g,' '),q:String(r[3]).replace(/\t/g,' ').replace(/\n/g,' '),file:String(r[1])});
}
fs.writeFileSync('review_261206/error_analysis.tsv',['id\tdoc\ttype\tformat\tanswer_kind\toccurrence\tn_items\tmissing_items\tq_len\ta_len\tintent\tanswer\tquestion\tfile'].map(h=>h).join('\t')===''?'':['id','doc','type','format','answer_kind','occurrence','n_items','missing_items','q_len','a_len','intent','answer','question','file'].join('\t')+'\n'+rows.map(r=>[r.id,r.doc,r.qt,r.fmt,r.qkind,r.occ,r.nItems,r.missItems,r.qlen,r.alen,r.intent,r.ans,r.q,r.file].join('\t')).join('\n')+'\n');
// summaries
function cnt(arr,fn){const o={};for(const x of arr){const k=fn(x);o[k]=(o[k]||0)+1;}return o;}
function pct(o,total){const r={};for(const[k,v]of Object.entries(o))r[k]=v+' ('+(100*v/total).toFixed(1)+'%)';return r;}
console.log('=== type|format ===');console.log(pct(cnt(rows,r=>r.qt+'|'+r.fmt),rows.length));
console.log('\n=== occurrence by type|format ===');
const key=r=>r.qt+'|'+r.fmt;const byk={};for(const r of rows){(byk[key(r)]=byk[key(r)]||[]).push(r);}
for(const[k,v]of Object.entries(byk)){const o=cnt(v,r=>r.occ);const notf=(o.notfound||0)+(o.parse_error||0);console.log(k,'n='+v.length,'notfound='+notf,'('+(100*notf/v.length).toFixed(1)+'%)',JSON.stringify(o));}
console.log('\n=== answer_kind ===');console.log(pct(cnt(rows,r=>r.qkind),rows.length));
console.log('\n=== intent ===');console.log(pct(cnt(rows,r=>r.intent),rows.length));
console.log('\n=== notfound by intent (non-structure) ===');
for(const[k,v]of Object.entries(cnt(rows.filter(r=>r.qt!=='structure'),r=>r.intent))){const nf=rows.filter(r=>r.qt!=='structure'&&r.intent===k&&r.occ==='notfound').length;console.log(k,v,'nf',nf,(100*nf/v).toFixed(1)+'%');}
console.log('\n=== top docs by notfound (excl structure) ===');
const docs={};for(const r of rows){if(r.qt==='structure')continue;(docs[r.doc]=docs[r.doc]||[]).push(r);}
const dsum=Object.entries(docs).map(([d,v])=>({d,n:v.length,nf:v.filter(r=>r.occ==='notfound').length}));dsum.sort((a,b)=>b.nf-a.nf||b.n-a.n);console.log(dsum.slice(0,20));
console.log('\n=== total notfound excl structure ===',rows.filter(r=>r.qt!=='structure'&&r.occ==='notfound').length,'/',rows.filter(r=>r.qt!=='structure').length);
