const fs=require('fs'),path=require('path');
const EX='files/extract_result';
const all=fs.readFileSync('review_261206/all_questions.tsv','utf8').split('\n').slice(1).filter(Boolean).map(l=>l.split('\t'));
const cur={};const doc={};
for(const r of all){cur[r[0]]=r[4];doc[r[0]]=r[1];}
const rows=fs.readFileSync('files/tests.md','utf8').split('\n').filter(l=>/最左侧的表头或字段名/.test(l));
for(const l of rows){
  const m=/^- Q(\d+) /.exec(l); if(!m)continue; const id=m[1],d=doc[id];
  if(!d){continue}
  let f=path.join(EX,d+'extract.md'); if(!fs.existsSync(f))continue;
  const body=fs.readFileSync(f,'utf8');
  const jm=body.match(/```json\n([\s\S]*?)\n```/);
  let r0c0='?';
  if(jm){try{const j=JSON.parse(jm[1]);const cell=j.cells.find(c=>c.row===0&&c.col===0);r0c0=cell?JSON.stringify(cell.text):'(none)';}catch(e){r0c0='(parse err)';}}
  const hint=(/hint: ([^)]+)\)/.exec(l)||[])[1]||'';
  console.log(`Q${id}\t${d}\tr0c0=${r0c0}\t当前=${JSON.stringify(cur[id]||'')}\thint=${hint}`);
}
