const fs=require('fs');
const all=fs.readFileSync('review_261206/all_questions.tsv','utf8').split('\n').slice(1).filter(Boolean).map(l=>l.split('\t'));
const info={};for(const r of all){info[+r[0]]={doc:r[1],kt:r[2],q:r[3],cur:r[4]};}
const decisions=[
 [8,'["","","",17663778.06,"","",24132677.69,908086512.30,26653628.18,"","",3907669.91,105814633.66,"",135604327.01,3531360.81,25088416.69,161613200.00]','mid-high','002：r16为非流动资产分区行，r17-r34共18个资产行；当前17项自r18起算（债权投资行缺失），与18行逐一不对齐'],
 [20,'223689870.83','mid','003题干「不计算投资收入」＝剔除投资收益：236222873.52(r24c2)−12533002.69(r11c2)=223689870.83；当前为未剔除值，且与human_verification自述计算不符'],
 [152,'Socket','mid-high','016：Table1首行左格r0c0=Socket；extract题目对照明载Q152=Socket；human_verification理由同写Socket，但答案误填Component & Specification'],
 [158,'["set of (9) pieces","11EU/2016 R1 Page 45 of 81","Yes","No"]','mid','016：Table3 r6c0原格为set of (9) pieces consist of，数量单位应取set of (9) pieces；当前pieces为截断值，其余3项与extract一致'],
 [229,'Services performed and frequency','mid','024：extract明载表标题（hint对应）=Services performed and frequency；图内首格Services Performed仅为单元格文字，当前缺and frequency'],
 [252,'Units','low-mid','026：r0c0空白，r0c1=Units为最左有字表头；原TSV值即Units（human_verification理由亦写Units但答案留空）；反例口径：Q212取r1c0、Q392取r0c1，空白角无统一先例'],
 [259,'OCR benchmark table','mid','027：图内无标题，extract按tests.md hint给出主区域标题=OCR benchmark table；当前为空串，human_verification理由亦指向该值'],
 [459,'项目','low-mid','048：图内无caption；extract明载若按主表标题理解可见最左字段名为项目（Q459）。备选：合并资产负债表；同类无题注表Q289取首列表头'],
 [471,'4','mid','049：商品信息区Table1可见主表4列，且Q469/Q472/Q473均映射Table1；当前6=Table2尺码表，与同组模板口径不一致'],
 [484,'Yes','mid-high','051：页面左上角有海关徽标图标、无二维码；同组Q485-Q488均Yes/No，human_verification理由写含图标=Yes，答案误留空']
];
const risk=[
 [19,'低','extract无营业总收入子项，标准口径无法由表验证'],
 [179,'中','可见章节标题2.1. Santechnikos įtaisai（当前值）与hint表题并存'],
 [241,'低','025 r3c2原格为--；number题取0/空/--均可能'],
 [269,'低','028标题原文含留空年份空格（逐字保留）；hint为学期课程表'],
 [294,'中','030数据行=8、含表头=9；「行数」未限定'],
 [342,'中','035 r0c0空白；当前r1c0 Concise and readable，若按最左有字表头应为Quarkdown'],
 [351,'中','036 Table1表头区8列/Table2明细10列；extract未标注可见主表'],
 [352,'中','036 Table1最左为境内发货人；若主表为明细表应取项号'],
 [353,'中','036 Table1最右为备案号；若主表为明细表应取征免'],
 [481,'中','051extract明载可见主表8列；按商品明细表为9'],
 [529,'中','056蓝色标签6个，若含Day1/Day6标签为8'],
 [580,'中','061 Subtotal行含行标签共8项，不含标签为7项'],
 [638,'低','066正文24.0/27.6/30.0亿元合计81.6（当前值）；表内8163为百万元'],
 [689,'中','072题面含表1（续）与表2；当前取表1 4×25与extract一致'],
 [703,'中','073 Zr仅TB9/TB17两值；整体>1.5计1，区间上限>1.5计2'],
 [739,'中','077三表表头1×3/1×4；当前取Balance Sheets 1×3，所指表未定'],
 [768,'中','079括号(13777)取负则23765（当前），按绝对值则-3789'],
 [817,'中','084 c3最大值0.9658并列两行，gold取单名或并列不明'],
 [861,'低','089extract纯黄编号为3/10/17（9为橙）；Q866口径把9、10并称黄色，两口径互斥，当前9'],
 [862,'低','089extract纯黄仅10；_verify按Q866口径记[9,10]，当前[10]'],
 [870,'低','_verify/090明载绿色区域(2,0)=Row 1，当前正确']
];
const excluded=[
 [138,'014题干第4项为「之字形缝纫机最大速度」，对应Table2 r3 Zig-Zag ≥1800 spm（当前值）；extract题目对照行误指r2 Straight，按题干判定当前正确'],
 [638,'已核：正文三值为亿元合计81.6，当前正确'],
 [481,'已核：extract明载可见主表8列，当前正确'],
 [870,'已核：_verify支持Row 1，当前正确']
];
let out='id\tdoc\tkind/type\tquestion\tcurrent\tproposed\tconfidence\tevidence\n';
for(const [id,prop,conf,ev] of decisions){const i=info[id];out+=`${id}\t${i.doc}\t${i.kt}\t${i.q}\t${i.cur}\t${prop}\t${conf}\t${ev}\n`;}
fs.writeFileSync('review_261206/final_changes.tsv',out);
let out2='id\tdoc\tkind/type\tquestion\tcurrent\tconfidence\tnote\n';
for(const [id,conf,note] of risk){const i=info[id];out2+=`${id}\t${i.doc}\t${i.kt}\t${i.q}\t${i.cur}\t${conf}\t${note}\n`;}
fs.writeFileSync('review_261206/final_risks.tsv',out2);
let bad=0;for(const [id,prop] of decisions){if(/^\[|^\{/.test(prop)){try{JSON.parse(prop);}catch(e){bad++;console.log('BAD',id,e.message);}}}
console.log('changes:',decisions.length,'risks:',risk.length,'excluded:',excluded.length,'badJson:',bad);
