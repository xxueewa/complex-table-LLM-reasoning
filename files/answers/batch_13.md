# 批次 13：文档 065, 066, 067, 068, 069


## 文档 065（源表见 files/extract_result/065extract.md）
可用表：Table 1: 盈利预测和财务指标 | Table 2: 基础数据

Q619 [structure/json] hint="盈利预测和财务指标"
  问：请恢复 65.pdf 中“盈利预测和财务指标”的表头行结构。
  脚本草稿（仅供参考，可能错）：{"row_count":1,"col_count":6,"cells":[{"text":"盈利预测和财务指标","row":0,"col":0,"rowspan":1,"colspan":1},{"text":"2022","row":0,"col":1,"rowspan":1,"colspan":1},{"text":"2023","row":0,"col":2,"rowspan":1,"c  (表头 1 行)

Q620 [extract/number] hint="盈利预测和财务指标"
  问：请从 65.pdf 的“盈利预测和财务指标”中提取：2024E 营业收入(百万元)。

Q621 [extract/number] hint="盈利预测和财务指标"
  问：请从 65.pdf 的“盈利预测和财务指标”中提取：2025E 净利润(百万元)。

Q622 [extract/number] hint="盈利预测和财务指标"
  问：请从 65.pdf 的“盈利预测和财务指标”中提取：2026E 每股收益（元）。

Q623 [extract/string] hint="盈利预测和财务指标"
  问：请从 65.pdf 的“盈利预测和财务指标”中提取：2024E EBIT Margin。

Q624 [extract/number] hint="盈利预测和财务指标"
  问：请从 65.pdf 的“盈利预测和财务指标”中提取：2023 市盈率（PE）。

Q625 [extract/string] hint="盈利预测和财务指标"
  问：请从 65.pdf 的“盈利预测和财务指标”中提取：合理估值区间。

Q626 [thinking/number] hint="盈利预测和财务指标"
  问：请计算 2024E 到 2026E 营业收入增加了多少百万元。

Q627 [thinking/number] hint="盈利预测和财务指标"
  问：请计算 2024E、2025E、2026E 三年净利润合计。

Q628 [thinking/string] hint="盈利预测和财务指标"
  问：请根据表格找出 2022-2026E 中 PE 最低的年份。

## 文档 066（源表见 files/extract_result/066extract.md）
可用表：Table 1: 图7 盈利预测假设拆分

Q629 [structure/json]
  问：请恢复 66.pdf 中“图7 盈利预测假设拆分表”的表头行结构。
  脚本草稿（仅供参考，可能错）：{"row_count":1,"col_count":10,"cells":[{"text":"","row":0,"col":0,"rowspan":1,"colspan":1},{"text":"2022A","row":0,"col":1,"rowspan":1,"colspan":1},{"text":"2023A","row":0,"col":2,"rowspan":1,"colspan  (表头 1 行)

Q630 [extract/json_array]
  问：请从 66.pdf 的“图7 盈利预测假设拆分表”中提取：调整后 2024-2026 年收入。

Q631 [extract/json_array]
  问：请从 66.pdf 的“图7 盈利预测假设拆分表”中提取：收入前值 2024-2026 年。

Q632 [extract/json_array]
  问：请从 66.pdf 的“图7 盈利预测假设拆分表”中提取：调整后毛利率 2024-2026 年。

Q633 [extract/string]
  问：请从 66.pdf 的“图7 盈利预测假设拆分表”中提取：销售费用率 2024E 调整后。

Q634 [extract/string]
  问：请从 66.pdf 的“图7 盈利预测假设拆分表”中提取：归母净利率 2025E 调整后。

Q635 [extract/json_array]
  问：请从 66.pdf 的“图7 盈利预测假设拆分表”中提取：归母净利润前值 2024-2026 年。

Q636 [thinking/number]
  问：请计算 2026E 调整后收入比前值低多少亿元。

Q637 [thinking/number]
  问：请计算 2024E 销售费用率调整后比前值高多少百分点。

Q638 [thinking/number]
  问：请计算 2024-2026 年调整后归母净利润合计。

## 文档 067（源表见 files/extract_result/067extract.md）
可用表：Table 1: 资产负债表（百万元） | Table 2: 利润表（百万元） | Table 3: 现金流量表（百万元） | Table 4: 关键财务与估值指标

Q639 [structure/json] hint="财务预测与估值"
  问：请恢复 67.pdf 中“关键财务与估值指标”的表头行结构。
  脚本草稿（仅供参考，可能错）：{"row_count":1,"col_count":6,"cells":[{"text":"资产负债表（百万元）","row":0,"col":0,"rowspan":1,"colspan":1},{"text":"2022","row":0,"col":1,"rowspan":1,"colspan":1},{"text":"2023","row":0,"col":2,"rowspan":1,"  (表头 1 行)

Q640 [extract/number] hint="财务预测与估值"
  问：请从 67.pdf 的“财务预测与估值”中提取：资产负债表中 2026E 资产总计。
  脚本草稿（仅供参考，可能错）：["现金及现金等价物","应收款项","存货净额","其他流动资产","流动资产合计","固定资产","无形资产及其他","投资性房地产","长期股权投资","资产总计","短期借款及交易性金融负债","应付款项","其他流动负债","流动负债合计","长期借款及应付债券","其他长期负债","长期负债合计","负债合计","少数股东权益","股东权益","负债和股东权益总计"]  (多列)

Q641 [extract/number] hint="财务预测与估值"
  问：请从 67.pdf 的“财务预测与估值”中提取：利润表中 2024E 营业收入。

Q642 [extract/number] hint="财务预测与估值"
  问：请从 67.pdf 的“财务预测与估值”中提取：利润表中 2025E 销售费用。

Q643 [extract/number] hint="财务预测与估值"
  问：请从 67.pdf 的“财务预测与估值”中提取：现金流量表中 2022 净利润。

Q644 [extract/number] hint="财务预测与估值"
  问：请从 67.pdf 的“财务预测与估值”中提取：2026E 负债合计。

Q645 [extract/number] hint="财务预测与估值"
  问：请从 67.pdf 的“财务预测与估值”中提取：2023 股东权益。

Q646 [thinking/number] hint="财务预测与估值"
  问：请计算 2026E 资产总计减去负债合计。

Q647 [thinking/number] hint="财务预测与估值"
  问：请计算 2024E 到 2026E 营业收入增量。

Q648 [thinking/number] hint="财务预测与估值"
  问：请计算 2022-2026E 归属于母公司净利润合计。

## 文档 068（源表见 files/extract_result/068extract.md）
可用表：Table 1: Table 2 (TABFACT binary classification, Before/After Perturb) —— 第一张表 | Table 2: Table 3 (WTQ denotation accuracy) —— 第二张表

Q649 [structure/json]
  问：请恢复 68.pdf 中“第一张表”的表头行结构。
  脚本草稿（仅供参考，可能错）：{"row_count":2,"col_count":10,"cells":[{"text":"","row":0,"col":0,"rowspan":2,"colspan":1},{"text":"Before Perturb","row":0,"col":1,"rowspan":1,"colspan":5},{"text":"After Perturb","row":0,"col":6,"ro  (表头 2 行)

Q650 [extract/number]
  问：请从 68.pdf 的“第一张表”中提取：TABLEFORMERLARGE inter 在 TABFACT Before Perturb 的 test。

Q651 [extract/number]
  问：请从 68.pdf 的“第一张表”中提取：TAPASBASE 在 After Perturb 的 test。

Q652 [extract/number]
  问：请从 68.pdf 的“第一张表”中提取：Eisenschlos et al. (2020) 的 testsimple。

Q653 [extract/number]
  问：请从 68.pdf 的“第二张表”中提取：WTQ 表中 TABLEFORMERLARGE inter-sqa 的 test。

Q654 [extract/number]
  问：请从 68.pdf 的“第二张表”中提取：WTQ 表中 TAPASLARGE inter-sqa 的 dev。

Q655 [extract/number]
  问：请从 68.pdf 的“第一张表”中提取：TABFACT 中 TABLEFORMERBASE inter 的 testcomplex。

Q656 [thinking/number]
  问：请计算 TABFACT 中 TAPASLARGE inter 的 Before Perturb test 与 After Perturb test 的差值。

Q657 [thinking/string]
  问：请找出 WTQ 表中 test 最高的模型。

Q658 [thinking/number]
  问：请计算 TABFACT 中 TABLEFORMERLARGE inter 的 After testsimple 与 After testcomplex 的差值。

## 文档 069（源表见 files/extract_result/069extract.md）
可用表：Table 1: Table 1 SQA perturbation results

Q659 [structure/json] hint="Table 1 SQA perturbation results"
  问：请恢复 69.pdf 中“Table 1 SQA perturbation results”的表头行结构。
  脚本草稿（仅供参考，可能错）：{"row_count":2,"col_count":6,"cells":[{"text":"","row":0,"col":0,"rowspan":2,"colspan":1},{"text":"Before Perturb","row":0,"col":1,"rowspan":1,"colspan":3},{"text":"After Perturb","row":0,"col":4,"row  (表头 2 行)

Q660 [extract/number] hint="Table 1 SQA perturbation results"
  问：请从 69.pdf 的“Table 1 SQA perturbation results”中提取：TAPASBASE 的 Before ALL。

Q661 [extract/number] hint="Table 1 SQA perturbation results"
  问：请从 69.pdf 的“Table 1 SQA perturbation results”中提取：TABLEFORMERBASE 的 After ALL。
  脚本草稿（仅供参考，可能错）：66.7  (r7c4)

Q662 [extract/string] hint="Table 1 SQA perturbation results"
  问：请从 69.pdf 的“Table 1 SQA perturbation results”中提取：TAPASLARGE 的 VP。

Q663 [extract/number] hint="Table 1 SQA perturbation results"
  问：请从 69.pdf 的“Table 1 SQA perturbation results”中提取：TABLEFORMERLARGE inter 的 Before ALLd。

Q664 [extract/number] hint="Table 1 SQA perturbation results"
  问：请从 69.pdf 的“Table 1 SQA perturbation results”中提取：TAPASBASE inter 的 After ALL。
  脚本草稿（仅供参考，可能错）：61  (r10c4)

Q665 [extract/string] hint="Table 1 SQA perturbation results"
  问：请从 69.pdf 的“Table 1 SQA perturbation results”中提取：TABLEFORMERBASE inter 的 VP。

Q666 [thinking/number] hint="Table 1 SQA perturbation results"
  问：请计算 TAPASLARGE 的 Before ALL 与 After ALL 差值。

Q667 [thinking/string] hint="Table 1 SQA perturbation results"
  问：请找出表中 VP 最高的模型。

Q668 [thinking/number] hint="Table 1 SQA perturbation results"
  问：请计算 TABLEFORMERLARGE inter 的 Before ALL 与 After ALL 差值。
