const fs=require('fs');
function parseDoc(doc){
  const p=`files/extract_result/${doc}extract.md`;
  if(!fs.existsSync(p))return null;
  const txt=fs.readFileSync(p,'utf8');
  const lines=txt.split('\n');
  const tables=[];
  for(let i=0;i<lines.length;i++){
    const m=lines[i].match(/^###\s+Table\s+(\d+)\s*[:：]\s*(.*)$/);
    if(!m)continue;
    let headerRows=null, rowCount=null, colCount=null, json=null;
    for(let j=i+1;j<lines.length;j++){
      if(/^###\s+Table\s+\d+/.test(lines[j]))break;
      const s=lines[j];
      const hr=s.match(/表头行数[:：]\s*(\d+)/); if(hr)headerRows=+hr[1];
      if(/^```json/.test(s)){
        let buf=[];let k=j+1;while(k<lines.length&&!/^```/.test(lines[k])){buf.push(lines[k]);k++;}
        try{json=JSON.parse(buf.join('\n'));}catch(e){}
        j=k;
      }
    }
    if(json){rowCount=json.row_count;colCount=json.col_count;}
    tables.push({n:+m[1],title:m[2].trim(),headerRows,rowCount,colCount,json});
  }
  return tables;
}
module.exports={parseDoc};
if(require.main===module){
  const docs=process.argv.slice(2);
  for(const d of docs){
    const t=parseDoc(d);
    console.log('DOC',d,t?t.length+' tables':'NO EXTRACT');
    if(t)for(const x of t)console.log('  T'+x.n,'|',x.title.slice(0,60),'| hdr',x.headerRows,'| R',x.rowCount,'C',x.colCount);
  }
}
