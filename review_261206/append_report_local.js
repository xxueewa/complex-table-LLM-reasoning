const fs=require('fs');
const ls=fs.readFileSync('review_261206/local_structure_check.tsv','utf8').split('\n').slice(1).filter(Boolean).map(l=>l.split('\t'));
const local=ls.filter(r=>r[0]!=='869');
const colCrop=local.filter(r=>/列裁剪题/.test(r[11]||''));
const rowOnly=local.filter(r=>!colCrop.includes(r));
let md='\n## 六、局部表格结构题核对（按新口径）\n\n';
md+='标准：①局部题 row_count/col_count 填完整表格的逻辑行列数；②cells 只输出题目要求范围，不补全未要求的行列。\n\n';
md+='统计：**structure 题共 39 道；局部 38 道（表头行结构 33 + 左上角列裁剪 5），整表 1 道（Q869）。**\n\n';
md+='- 标准②：38/38 通过。所有答案的 cells 与 requested range 完全一致（无缺失、无越界、无文本/合并跨度错误）。\n';
md+='- 标准①：0/38 通过。全部答案把 row_count 写成“裁剪后的行数”；其中 5 道列裁剪题的 col_count 也写成裁剪列数而非整表列数。\n';
md+='- 整表题 Q869：10×6、36 个单元格与 extract 完全一致，通过。\n\n';
md+='### 列裁剪题（row_count、col_count 均需改为整表值）\n\n| id | doc | 表 | 题目范围 | 当前 | 应为 |\n|---|---|---|---|---|---|\n';
for(const r of colCrop)md+=`| ${r[0]} | ${r[1]} | ${r[2]} | ${r[4]} | ${r[5]}×${r[6]} | ${r[7]}×${r[8]} |\n`;
md+='\n### 表头行结构题（row_count 需改为整表值，col_count 已正确）\n\n| id | doc | 表 | 表头范围 | 当前 | 应为 |\n|---|---|---|---|---|---|\n';
for(const r of rowOnly){
  const note=r[11]?`（${r[11]}）`:'';
  md+=`| ${r[0]} | ${r[1]} | ${r[2]} | ${r[4]} | ${r[5]}×${r[6]} | ${r[7]}×${r[8]}${note} |\n`;
}
md+='\n> 修改时 cells 数组无需改动，只需把 row_count/col_count 替换为“应为”值。Q689 若按表2口径应为 7×20；Q739 若按 Income/Cash Flow 报表口径分别为 16×4/44×4。\n';
fs.appendFileSync('review_261206/report_261206.md',md);
console.log('appended; colCrop',colCrop.length,'rowOnly',rowOnly.length);
