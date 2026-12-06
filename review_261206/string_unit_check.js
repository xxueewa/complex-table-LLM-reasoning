const fs=require('fs'),XLSX=require('xlsx');
const tests=XLSX.utils.sheet_to_json(XLSX.readFile('tests.xlsx').Sheets['Sheet1'],{header:1,defval:''}).slice(1);
const ansRows=XLSX.utils.sheet_to_json(XLSX.readFile('submit-answer.xlsx').Sheets['Sheet1'],{header:1,defval:''}).slice(1);
const ans={};for(const r of ansRows)ans[String(r[0]).trim()]=r[1];
const meta={
204:['le','表头 C%；原格无单位','不加'],
205:['le','表头 Si%；原格无单位','不加'],
206:['le','表头 C%；原格无单位','不加'],
207:['range','表头 C%；原格无单位','不加'],
236:['unit','原格含 %','已有'],
240:['bare','原格 36，无 %（同表其他格含 %）','不加（灰区）'],
337:['date','日期，无单位','不加'],
357:['bare','商品编号，无单位','不加'],
384:['bare','系数，无单位','不加'],
404:['pm','表头 cm²；原格无单位','不加'],
405:['pm','表头 cm²；原格无单位','不加'],
406:['pm','表头 N；原格无单位','不加'],
407:['pm','表头 kPa；原格无单位','不加'],
446:['unit','原格含 人','已有'],
456:['bare','出生日期原格，无单位','不加'],
507:['unit','原格含 g','已有'],
516:['unit','原格含 g','已有'],
517:['unit','原格含 g（逗号小数）','已有'],
529:['unit','计数含 个；与 Q705 口径不一致','已有（待统一）'],
551:['unit','原格含 T','已有'],
613:['mixed','表头 mm；原格无单位','不加'],
623:['unit','原格含 %','已有'],
628:['bare','年份，无单位','不加'],
633:['unit','原格含 %','已有'],
634:['unit','原格含 %','已有'],
662:['unit','原格含 %','已有'],
665:['unit','原格含 %','已有'],
682:['range','表头 /%；原格无单位','不加'],
684:['range','表头 /%；原格无单位','不加'],
695:['range','表头 /%；原格无单位','不加'],
701:['range','表头 /%；原格无单位','不加'],
703:['unit','计数含 个；与 Q705 口径不一致','已有（待统一）'],
705:['bare','计数，无单位；与 Q529/Q703 口径不一致','不加（待统一）'],
710:['bare','发票号，无单位','不加'],
735:['unit','原格含 %','已有'],
738:['unit','计算结果，% 与印值一致','已有'],
778:['bare','年份，无单位','不加'],
835:['bare','电话号码，无单位','不加'],
853:['date','日期，无单位','不加'],
855:['date','日期，无单位','不加'],
888:['unit','计算结果，% 与印值一致','已有'],
895:['unit','原格含 %','已有']
};
const ids=Object.keys(meta).map(Number).sort((a,b)=>a-b);
const out=['id\tdoc\tquestion\tnumeric_kind\tanswer\tsource_unit\tverdict'];
const seen={};
for(const id of ids){
  const r=tests.find(x=>String(x[0]).trim()===String(id));
  const a=String(ans[id]);
  out.push([id,String(r[1]).replace(/\.[^.]+$/,''),String(r[3]).replace(/\t/g,' '),meta[id][0],a.replace(/\t/g,' '),meta[id][1],meta[id][2]].join('\t'));
  seen[id]=1;
}
fs.writeFileSync('review_261206/string_numeric_units.tsv',out.join('\n')+'\n');
const kindCount={};for(const id of ids)kindCount[meta[id][0]]=(kindCount[meta[id][0]]||0)+1;
console.log('rows:',ids.length,'kinds:',JSON.stringify(kindCount));
console.log('need-unit count:',ids.filter(id=>meta[id][2].startsWith('需')).length,'| 不加:',ids.filter(id=>meta[id][2]==='不加').length,'| 已有:',ids.filter(id=>meta[id][2].startsWith('已有')).length,'| 灰区:',ids.filter(id=>meta[id][2].includes('灰区')).length);
