const fs=require('fs'),XLSX=require('xlsx');
const md=fs.readFileSync('files/headersquestion.md','utf8');
const blocks=md.split(/^### /m).slice(1);
const ref={};
for(const b of blocks){
  const m=b.match(/^Q(\d+)\s*-/);if(!m)continue;
  const jm=b.match(/```json\s*([\s\S]*?)```/);if(!jm)continue;
  try{ref[m[1]]=JSON.parse(jm[1]);}catch(e){console.log('parse err',m[1],e.message);}
}
const rows=XLSX.utils.sheet_to_json(XLSX.readFile('submit-answer.xlsx').Sheets.Sheet1,{header:1,defval:''}).slice(1);
const ans={};for(const r of rows)ans[String(r[0]).trim()]=r[1];
const struct={};
for(const [id,j] of Object.entries(ref)){
  const a=ans[id];let cur=null;try{cur=JSON.parse(a);}catch(e){}
  struct[id]={ref:j,cur};
}
const cellKey=c=>[c.text,c.row,c.col,c.rowspan,c.colspan].join('|');
for(const id of Object.keys(ref).sort((a,b)=>a-b)){
  const {ref:r,cur:c}=struct[id];
  if(!c){console.log('Q'+id,'CURRENT PARSE FAIL');continue;}
  const dims=(r.row_count===c.row_count&&r.col_count===c.col_count)?'dims=OK':`dims DIFF ref ${r.row_count}x${r.col_count} cur ${c.row_count}x${c.col_count}`;
  const rs=new Set((r.cells||[]).map(cellKey)),cs=new Set((c.cells||[]).map(cellKey));
  const onlyRef=[...rs].filter(k=>!cs.has(k)),onlyCur=[...cs].filter(k=>!rs.has(k));
  const eq=onlyRef.length===0&&onlyCur.length===0;
  console.log(`Q${id}\t${dims}\tref ${r.cells.length} cells / cur ${c.cells.length} cells\t${eq?'IDENTICAL':'DIFF'}\tonlyRef=${onlyRef.length} onlyCur=${onlyCur.length}`);
  if(!eq&&(onlyRef.length+onlyCur.length)<=6){
    for(const k of onlyRef)console.log('   ref-only:',k);
    for(const k of onlyCur)console.log('   cur-only:',k);
  }
}
