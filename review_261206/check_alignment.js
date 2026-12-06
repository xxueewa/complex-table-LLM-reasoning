const fs=require('fs'),XLSX=require('xlsx');
const norm=s=>String(s==null?'':s).replace(/\s+/g,' ').trim();
const wb=XLSX.readFile('tests.xlsx');
const rows=XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]],{header:1,defval:''}).slice(1);
const tests=[];
for(const r of rows){tests.push({id:String(r[0]).trim(),file:String(r[1]).trim(),type:String(r[2]).trim(),q:String(r[3]),hint:String(r[4]),fmt:String(r[5])});}
console.log('tests.xlsx data rows:',tests.length);
console.log('id unique:',new Set(tests.map(t=>t.id)).size);
let seqBad=[];tests.forEach((t,i)=>{if(t.id!==String(i+1))seqBad.push([i+1,t.id]);});
console.log('id sequential 1..N mismatches:',seqBad.length,seqBad.slice(0,10));
// submit-answer
const wb2=XLSX.readFile('submit-answer.xlsx');
const ansRows=XLSX.utils.sheet_to_json(wb2.Sheets[wb2.SheetNames[0]],{header:1,defval:''}).slice(1);
const ans={};let dup=0;
for(const r of ansRows){const id=String(r[0]).trim();if(id in ans)dup++;ans[id]=r[1];}
console.log('submit-answer rows:',ansRows.length,'unique ids:',Object.keys(ans).length,'dups:',dup);
const tIds=new Set(tests.map(t=>t.id));
const missingInAns=tests.filter(t=>!(t.id in ans)).map(t=>t.id);
const extraInAns=Object.keys(ans).filter(id=>!tIds.has(id));
console.log('ids missing in submit-answer:',missingInAns.length,missingInAns.slice(0,20));
console.log('extra ids in submit-answer:',extraInAns.length,extraInAns.slice(0,20));
// all_questions.tsv
const aq=fs.readFileSync('review_261206/all_questions.tsv','utf8').split('\n').slice(1).filter(Boolean).map(l=>l.split('\t'));
const aqMap={};let aqDup=0;
for(const r of aq){if(r[0] in aqMap)aqDup++;aqMap[r[0]]={doc:r[1],kt:r[2],q:r[3]};}
console.log('all_questions rows:',aq.length,'unique:',Object.keys(aqMap).length,'dups:',aqDup);
const docOfFile=f=>f.replace(/\.[^.]+$/,'');
let qDiff=[],docDiff=[],typeDiff=[],notInAq=[];
for(const t of tests){
  const a=aqMap[t.id];
  if(!a){notInAq.push(t.id);continue;}
  if(norm(a.q)!==norm(t.q))qDiff.push([t.id,norm(t.q),norm(a.q)]);
  if(a.doc!==docOfFile(t.file))docDiff.push([t.id,t.file,a.doc]);
  if(a.kt!==t.type)typeDiff.push([t.id,t.type,a.kt]);
}
console.log('ids of tests.xlsx missing in all_questions:',notInAq.length,notInAq.slice(0,20));
console.log('extra ids in all_questions:',Object.keys(aqMap).filter(id=>!tIds.has(id)).slice(0,20));
console.log('question text mismatches:',qDiff.length);
for(const d of qDiff.slice(0,30))console.log('  Q'+d[0],'\n    tests:',d[1].slice(0,120),'\n    review:',d[2].slice(0,120));
console.log('doc(file_name) mismatches:',docDiff.length);docDiff.slice(0,30).forEach(d=>console.log('  Q'+d[0],d[1],'->',d[2]));
console.log('type mismatches:',typeDiff.length);typeDiff.slice(0,30).forEach(d=>console.log('  Q'+d[0],d[1],'->',d[2]));
// review_results vs tests
const rr=fs.readFileSync('review_261206/review_results.tsv','utf8').split('\n').slice(1).filter(Boolean).map(l=>l.split('\t'));
console.log('review_results rows:',rr.length,'header check:',JSON.stringify(rr[0]&&rr[0].length));
let rrQ=[];const rrIds=new Set();
for(const r of rr){rrIds.add(r[0]);const t=tests[+r[0]-1];if(!t||norm(r[8]||r[3])===''){continue;}}
// compare question column index 8? detect header
const head=fs.readFileSync('review_261206/review_results.tsv','utf8').split('\n')[0].split('\t');
console.log('review_results columns:',head);
const qi=head.indexOf('question');
let rrQdiff=[];
for(const r of rr){const t=tests[+r[0]-1];if(!t){rrQdiff.push([r[0],'NO_TEST_ROW']);continue;}if(qi>=0&&norm(r[qi])!==norm(t.q))rrQdiff.push([r[0],norm(t.q).slice(0,80),norm(r[qi]).slice(0,80)]);}
console.log('review_results question mismatches:',rrQdiff.length);rrQdiff.slice(0,20).forEach(d=>console.log('  ',d));
console.log('review_results ids not in tests:',[...rrIds].filter(id=>!tIds.has(id)).slice(0,20));
