const fs=require('fs'),XLSX=require('xlsx');
const tests=XLSX.utils.sheet_to_json(XLSX.readFile('tests.xlsx').Sheets.Sheet1,{header:1,defval:''}).slice(1);
function load(f){const rows=XLSX.utils.sheet_to_json(XLSX.readFile(f).Sheets.Sheet1,{header:1,defval:''}).slice(1);const o={};for(const r of rows)o[String(r[0]).trim()]=String(r[1]??'');return o;}
const cur=load('submit-answer.xlsx'),old=load('answer_261127.xlsx');
const norm=s=>String(s==null?'':s).replace(/[\s\u3000]+/g,'').toLowerCase();
const fz=s=>norm(s).replace(/[，。、；：""''‘’“”（）()《》〈〉·,.;:!?？!％%\-—_/\\|]/g,'');
const num=s=>{const x=parseFloat(String(s).replace(/[,\s，%]/g,''));return Number.isFinite(x)?x:null;};
const isArr=s=>/^\s*\[/.test(String(s));
function parseArr(s){try{const j=JSON.parse(s);return Array.isArray(j)?j:null;}catch(e){return null;}}
function classify(a,b){
  if(a===b)return 'same';
  if(a.trim()==='')return 'empty->value';
  if(b.trim()==='')return 'value->empty';
  const A=parseArr(a),B=parseArr(b);
  if(A&&B){
    const sa=A.map(x=>typeof x==='object'?JSON.stringify(x):String(x));
    const sb=B.map(x=>typeof x==='object'?JSON.stringify(x):String(x));
    if(sa.length!==sb.length)return 'array-length';
    if(sa.join('\u0001')===sb.join('\u0001'))return 'array-format';
    const ms=x=>[...x].sort().join('\u0001');
    if(ms(sa)===ms(sb))return 'array-order';
    const ns=x=>x.map(v=>/^-?\d+(\.\d+)?$/.test(v)?'N':'S').join('');
    if(ns(sa)===ns(sb)&&sa.map(norm).join('|')!==sb.map(norm).join('|'))return 'array-type/format';
    if(sa.every((v,i)=>norm(v)===norm(sb[i])))return 'array-format';
    if(sa.length===sb.length&&sa.every((v,i)=>{const x=num(v),y=num(sb[i]);return x!==null&&y!==null&&x===y;}))return 'array-number-format';
    return 'array-content';
  }
  if(A&&!B)return 'array->scalar';
  if(!A&&B)return 'scalar->array';
  if(norm(a)===norm(b))return 'format-space';
  if(fz(a)===fz(b))return 'format-punct';
  const na=num(a),nb=num(b);
  if(na!==null&&nb!==null){return na===nb?'number-format':'number-value';}
  if(/^(是|否|Yes|No)$/i.test(a)&&/^(是|否|Yes|No)$/i.test(b))return 'boolean-lang/value';
  if((/[\u4e00-\u9fff]/.test(a))!==(/[\u4e00-\u9fff]/.test(b)))return 'language/translation';
  if(norm(b).includes(norm(a)))return 'expansion';
  if(norm(a).includes(norm(b)))return 'truncation';
  // numeric inside text
  const numsA=(a.match(/-?[\d,]+(\.\d+)?/g)||[]).map(num).filter(x=>x!==null);
  const numsB=(b.match(/-?[\d,]+(\.\d+)?/g)||[]).map(num).filter(x=>x!==null);
  if(numsA.length&&numsB.length&&numsA.join(',')===numsB.join(','))return 'text-number-format';
  return 'content';
}
const out=[];const cls={};
for(const r of tests){
  const id=String(r[0]).trim(),a=cur[id]||'',b=old[id]||'',f=String(r[5]).trim(),qt=String(r[2]).trim();
  if(norm(a)===norm(b))continue;
  let c;
  if(f==='json'||qt==='structure')c='structure';
  else c=classify(a,b);
  cls[c]=(cls[c]||0)+1;out.push({id,qt,f,a,b,c,q:String(r[3])});
}
const total=out.length;
console.log('diffs',total);
for(const [k,v] of Object.entries(cls).sort((a,b)=>b[1]-a[1]))console.log(k,v,(100*v/total).toFixed(1)+'%');
// list format-only examples
console.log('\n=== format-only changes (space/punct/number-format/array-format/order/type) ===');
const fo=out.filter(x=>/format|order|boolean|language/.test(x.c));
console.log('n',fo.length);
for(const x of fo.slice(0,60))console.log('Q'+x.id,x.c,'\n  cur:',x.a.slice(0,90),'\n  old:',x.b.slice(0,90));
// number value changes
console.log('\n=== number-value changes ===');
const nv=out.filter(x=>x.c==='number-value');
console.log('n',nv.length);
for(const x of nv.slice(0,40))console.log('Q'+x.id,'cur:',x.a,'old:',x.b,'|',x.q.slice(0,55));
fs.writeFileSync('review_261206/diff_patterns.tsv',['id\ttype\tformat\tpattern\tcur\told\tquestion'].join('\t')+'\n'+out.map(x=>[x.id,x.qt,x.f,x.c,x.a.replace(/\t/g,' '),x.b.replace(/\t/g,' '),x.q.replace(/\t/g,' ')].join('\t')).join('\n')+'\n');
