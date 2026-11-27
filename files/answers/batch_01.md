# 批次 1：文档 001, 002, 003, 005, 006


## 文档 001（源表见 files/extract_result/001extract.md）
可用表：Table 1: 国内外智能体开发工具与平台（表1）

Q1 [structure/json]
  问：恢复一下 第一行 和 前3列的表格结构
  脚本草稿（仅供参考，可能错）：{"row_count":1,"col_count":3,"cells":[{"text":"公司名称","row":0,"col":0,"rowspan":1,"colspan":1},{"text":"工具名称","row":0,"col":1,"rowspan":1,"colspan":1},{"text":"国别","row":0,"col":2,"rowspan":1,"colspan"  (行列裁剪 rows=1 cols=3)

Q2 [extract/string]
  问：扣子的产品功能是什么？

Q3 [thinking/number]
  问：属于美国的产品有多少个？

Q4 [thinking/number]
  问：属于Openai的产品有多少个？

## 文档 002（源表见 files/extract_result/002extract.md）
可用表：Table 1: 合并资产负债表（资产） | Table 2: 合并资产负债表（续）（负债和股东权益）

Q5 [extract/json_array]
  问：应收账款,应收票据,应收款项融资,其他应收款项 上期末各是多少？

Q6 [extract/number]
  问：长期股权投资本期末金额是多少

Q7 [extract/json_array]
  问：列出所有非流动负债的本期金额

Q8 [extract/json_array]
  问：列出所有非流动资产的上期末金额

Q9 [thinking/json_array]
  问：本期和上期的资产合计分别是多少？

Q10 [thinking/number]
  问：流动资产有几项

Q11 [thinking/number]
  问：非流动资产有几项

Q12 [thinking/number]
  问：流动负债有几项

Q13 [thinking/number]
  问：应收账款+应收票据+应收款项融资+其他应收款项 本期合计金额

Q14 [thinking/json_array]
  问：负债中的应付债券包括那几部分？

Q15 [thinking/json_array]
  问：本期末去除归属母公司股东权益的股东权益有多少

## 文档 003（源表见 files/extract_result/003extract.md）
可用表：Table 1: 合并利润表

Q16 [extract/number]
  问：本期末，营业成本是多少

Q17 [extract/json_array]
  问：本期和上期，信用减值损失分别是多少？

Q18 [extract/json_array]
  问：本期和上期，管理费用各是多少？

Q19 [thinking/json_array]
  问：营业总收入由那些项组成？

Q20 [thinking/number]
  问：不计算投资收入，本期净利润是多少？

## 文档 005（源表见 files/extract_result/005extract.md）
可用表：Table 1: 合并股东权益变动表（本期金额） | Table 2: 合并股东权益变动表（上期金额）

Q21 [extract/json_array]
  问：上年末，本年初和本年末，未分配利润各是多少？

Q22 [thinking/json_array]
  问：那些项，今年有增减变动？

Q23 [thinking/json_array]
  问：专项储备，本年度增减是由那些变动引起的？

Q24 [thinking/json_array]
  问：归属母公司股东权益的包含那些部分？

## 文档 006（源表见 files/extract_result/006extract.md）
可用表：Table 1: 文档顶部残片表（上一注释的金融资产表尾行，未被 006 题目询问，仅为完整性保留） | Table 2: 应收账款表：1. 按账龄披露应收账款 | Table 3: 坏账表（期末余额）：2. 按坏账准备计提方法分类披露 | Table 4: 坏账表（期初余额，续）：2. 按坏账准备计提方法分类披露 · 续 | Table 5: 单项计提坏账准备表：3. 单项计提坏账准备的应收账款 | Table 6: 按组合计提坏账准备的应收账款：4. 按组合计提坏账准备的应收账款 | Table 7: 5. 本期计提、收回或转回的坏账准备情况

Q25 [structure/json]
  问：应收账款表，恢复一下 第一行 和 前1列的表格结构
  脚本草稿（仅供参考，可能错）：{"row_count":1,"col_count":1,"cells":[{"text":"项目","row":0,"col":0,"rowspan":1,"colspan":1}]}  (行列裁剪 rows=1 cols=1)

Q26 [extract/json_array] hint="应收账款表"
  问：应收账款表，1年以内账款，期末与期初余额是多少？

Q27 [extract/json_array] hint="应收账款表"
  问：应收账款表，5年以上账款，期末与期初余额是多少？

Q28 [thinking/number] hint="应收账款表"
  问：应收账款表，1年以内账款，本期变动是多少？

Q29 [thinking/number] hint="应收账款表"
  问：应收账款表，5年以上账款，本期变动是多少？

Q30 [thinking/number] hint="应收账款表"
  问：应收账款表，2年以内账款，本期变动是多少？

Q31 [thinking/number] hint="应收账款表"
  问：应收账款表，3年以内账款，本期变动是多少？

Q32 [structure/json] hint="坏账表中"
  问：坏账表中，恢复前2行和第一列的表格结构
  脚本草稿（仅供参考，可能错）：{"row_count":2,"col_count":1,"cells":[{"text":"项目","row":0,"col":0,"rowspan":1,"colspan":1},{"text":"分类为以公允价值计量且变动计入当期损益的金融资产小计","row":1,"col":0,"rowspan":1,"colspan":1}]}  (行列裁剪 rows=2 cols=1)

Q33 [extract/json_array] hint="坏账表中"
  问：坏账表中，期末余额中单项计提坏账准备的金额和计提比例是分别是多少？

Q34 [extract/number] hint="坏账表中"
  问：坏账表中，期末余额中坏账准备总计是多少

Q35 [extract/json_array] hint="坏账表中"
  问：坏账表中，期末余额中坏账准备中，各个分类的金额是多少

Q36 [extract/json_array] hint="坏账表中"
  问：坏账表中，期初余额中单项计提坏账准备的金额和计提比例是分别是多少？

Q37 [extract/number] hint="坏账表中"
  问：坏账表中，期初余额中坏账准备总计是多少

Q38 [extract/json_array] hint="坏账表中"
  问：坏账表中，期初余额中坏账准备，各个分类的金额是多少

Q39 [thinking/number] hint="坏账表中"
  问：坏账表中，单项计提坏账准备的金额期末余额与期初余额的差值是多少？

Q40 [thinking/number] hint="坏账表中"
  问：坏账表中，单项计提坏账准备的金额期末余额与期初余额的差值是多少？

Q41 [thinking/number] hint="坏账表中"
  问：坏账表中，按组合计提坏账准备的应收账款的金额期末余额与期初余额的插值是多少？

Q42 [thinking/json_array] hint="坏账表中"
  问：坏账表中，坏账的分类有哪些？

Q43 [structure/json] hint="单项计提坏账准备表"
  问：单项计提坏账准备表，恢复前两行和第一列
  脚本草稿（仅供参考，可能错）：{"row_count":2,"col_count":1,"cells":[{"text":"单位名称","row":0,"col":0,"rowspan":2,"colspan":1}]}  (行列裁剪 rows=2 cols=1)

Q44 [extract/json_array] hint="单项计提坏账准备表"
  问：单项计提坏账准备表，所有应收账款的公司有哪些？

Q45 [extract/number] hint="单项计提坏账准备表"
  问：单项计提坏账准备表，新疆海联三邦投资有限公司的坏账准备是多少?

Q46 [extract/number] hint="单项计提坏账准备表"
  问：单项计提坏账准备表，坏账准备总计是多少?

Q47 [thinking/string] hint="单项计提坏账准备表"
  问：单项计提坏账准备表，坏账准备最高的是哪家公司?

Q48 [thinking/number] hint="单项计提坏账准备表"
  问：单项计提坏账准备表，新疆蓝海新能源有限公司和新疆海联三邦投资有限公司合计后，计提比例是多少？

Q49 [thinking/number] hint="单项计提坏账准备表"
  问：单项计提坏账准备表，预计无法回收的账款总计多少？

Q50 [thinking/json_array] hint="单项计提坏账准备表"
  问：单项计提坏账准备表，预计无法回收的公司包括？
