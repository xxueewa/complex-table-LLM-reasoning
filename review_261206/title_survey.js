const fs=require('fs'),path=require('path');
const all=fs.readFileSync('review_261206/all_questions.tsv','utf8').split('\n').slice(1).filter(Boolean).map(l=>l.split('\t'));
const cur={},doc={};for(const r of all){cur[r[0]]=r[4];doc[r[0]]=r[1];}
const tl=fs.readFileSync('files/tests.md','utf8').split('\n').filter(l=>/主表或主区域的标题/.test(l));
for(const l of tl){
  const m=/^- Q(\d+) /.exec(l);if(!m)continue;const id=m[1],d=doc[id];
  const hint=(/\(hint: ([^)]+)\)/.exec(l)||[])[1]||'';
  let ev='';
  const f=path.join('files/extract_result',d+'extract.md');
  if(fs.existsSync(f)){
    const b=fs.readFileSync(f,'utf8');
    const lines=b.split('\n').filter(x=>/标题|title|caption/.test(x)).slice(0,2).map(x=>x.trim().slice(0,80));
    ev=lines.join(' || ');
  }
  console.log(`Q${id}\t${d}\t当前=${JSON.stringify(cur[id]||'')}\thint=${hint}\t${ev}`);
}
