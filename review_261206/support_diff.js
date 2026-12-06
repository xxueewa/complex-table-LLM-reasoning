const fs=require('fs'),XLSX=require('xlsx');
const tests=XLSX.utils.sheet_to_json(XLSX.readFile('tests.xlsx').Sheets.Sheet1,{header:1,defval:''}).slice(1);
function load(f){const rows=XLSX.utils.sheet_to_json(XLSX.readFile(f).Sheets.Sheet1,{header:1,defval:''}).slice(1);const o={};for(const r of rows)o[String(r[0]).trim()]=String(r[1]??'');return o;}
const cur=load('submit-answer.xlsx'),old=load('answer_261127.xlsx');
const docKey=fn=>{let b=String(fn).replace(/\.[^.]+$/,'');if(b==='0060')b='060';return b.padStart(3,'0');};
const ext={};for(const f of fs.readdirSync('files/extract_result')){const m=f.match(/^(\d+)extract\.md$/);if(m)ext[m[1].padStart(3,'0')]=fs.readFileSync('files/extract_result/'+f,'utf8');}
const norm=s=>String(s==null?'':s).replace(/[\s\u3000]+/g,'').toLowerCase();
const fz=s=>norm(s).replace(/[，。、；：""''‘’“”（）()《》〈〉·,.;:!?？!％%\-—_/\\|]/g,'');
const numForms=s=>{const b=String(s).replace(/[\s\u3000]/g,'');const c=b.replace(/,/g,'.');return [b,c,b.replace(/\.0+$/,''),b.replace(/^\+/,''),b.replace(/[()]/g,'-')];};
function foundIn(s,text){
  const t=norm(text);
  if(t.includes(norm(s)))return true;
  if(t.includes(fz(s)))return true;
  if(/^-?[\d,.\s%]+$/.test(String(s).trim())&&numForms(s).some(v=>v&&t.includes(norm(v))))return true;
  return false;
}
function score(a,fmt,text){
  if(!a||a.trim()==='')return {ok:false,n:0,hit:0,empty:true};
  if(fmt==='json'||/^\s*\{/.test(a)){ // structure: all cell texts
    try{const j=JSON.parse(a);const cs=(j.cells||[]).map(c=>String(c.text)).filter(x=>x.trim()!=='');
      const hit=cs.filter(x=>foundIn(x,text)).length;return {ok:cs.length>0&&hit===cs.length,n:cs.length,hit,empty:false};
    }catch(e){return {ok:false,n:0,hit:0,empty:false};}
  }
  if(fmt==='json_array'||/^\s*\[/.test(a)){
    let j;try{j=JSON.parse(a);}catch(e){return {ok:foundIn(a,text),n:1,hit:foundIn(a,text)?1:0,empty:false};}
    if(!Array.isArray(j))return {ok:foundIn(a,text),n:1,hit:1,empty:false};
    const items=j.map(v=>typeof v==='object'?JSON.stringify(v):String(v)).filter(v=>v.trim()!=='');
    const hit=items.filter(x=>foundIn(x,text)).length;return {ok:items.length>0&&hit===items.length,n:items.length,hit,empty:items.length===0};
  }
  return {ok:foundIn(a,text),n:1,hit:foundIn(a,text)?1:0,empty:false};
}
const rows=tests.map(r=>{const id=String(r[0]).trim(),doc=docKey(r[1]),fmt=String(r[5]).trim(),qt=String(r[2]).trim();
  const c=cur[id]||'',o=old[id]||'';const text=ext[doc]||'';
  return {id,doc,qt,fmt,q:String(r[3]),c,o,sc:score(c,fmt,text),so:score(o,fmt,text),same:norm(c)===norm(o)};});
// current found rate by type/format
function cnt(a,fn){const o={};for(const x of a){const k=fn(x);o[k]=(o[k]||0)+1;}return o;}
console.log('=== found-in-extract rate: current ===');
for(const [k,v] of Object.entries(cnt(rows,x=>x.qt+'|'+x.fmt))){
  const list=rows.filter(x=>x.qt+'|'+x.fmt===k);
  const ok=list.filter(x=>x.sc.ok).length,empty=list.filter(x=>x.sc.empty).length;
  console.log(k,'n='+list.length,'found='+ok,(100*ok/list.length).toFixed(1)+'%','empty='+empty);
}
console.log('\n=== changed answers: current vs old support (excl structure) ===');
const D=rows.filter(x=>!x.same&&x.fmt!=='json'&&x.qt!=='structure');
const grp={curOkOldNo:0,bothOk:0,oldOkCurNo:0,neither:0,curEmpty:0,oldEmpty:0};
for(const x of D){
  if(x.sc.empty||x.so.empty){if(x.sc.empty)grp.curEmpty++;if(x.so.empty)grp.oldEmpty++;continue;}
  if(x.sc.ok&&x.so.ok)grp.bothOk++;
  else if(x.sc.ok&&!x.so.ok)grp.curOkOldNo++;
  else if(!x.sc.ok&&x.so.ok)grp.oldOkCurNo++;
  else grp.neither++;
}
console.log('D=',D.length,grp);
console.log('\n=== current not supported but old supported (likely regressions) ===');
const reg=D.filter(x=>!x.sc.ok&&x.so.ok&&!x.sc.empty&&!x.so.empty);
for(const x of reg)console.log('Q'+x.id,x.qt+'|'+x.fmt,'\n  cur:',x.c.slice(0,110),'\n  old:',x.o.slice(0,110),'\n  q:',x.q.slice(0,80));
console.log('\nregressions',reg.length);
console.log('\n=== both unsupported in changed pool ===');
const bad=D.filter(x=>!x.sc.ok&&!x.so.ok&&!x.sc.empty&&!x.so.empty);
console.log(bad.length);
for(const x of bad.slice(0,40))console.log('Q'+x.id,x.qt+'|'+x.fmt,'cur:',x.c.slice(0,80),'| old:',x.o.slice(0,80),'|',x.q.slice(0,50));
fs.writeFileSync('review_261206/support_diff.tsv',['id\tdoc\ttype\tformat\tcurrent\told\tcur_support\told_support\thit_cur\thit_old\tquestion'].join('\t')+'\n'+D.map(x=>[x.id,x.doc,x.qt,x.fmt,x.c.replace(/\t/g,' '),x.o.replace(/\t/g,' '),x.sc.ok,x.so.ok,x.sc.hit+'/'+x.sc.n,x.so.hit+'/'+x.so.n,x.q.replace(/\t/g,' ')].join('\t')).join('\n')+'\n');
