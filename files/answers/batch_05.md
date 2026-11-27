# 批次 5：文档 023, 024, 025, 026, 027


## 文档 023（源表见 files/extract_result/023extract.md）
可用表：Table 1: Malaria indicators by area

Q219 [thinking/number] hint="Malaria indicators by area"
  问：就诊次数最多的城市，患病率是多少？

Q220 [extract/string] hint="Malaria indicators by area"
  问：该表主要使用哪种语言或语言组合？

Q221 [extract/number] hint="Malaria indicators by area"
  问：请给出该表可见主表的列数；如果图片基本为空则填写 0。

Q222 [extract/string] hint="Malaria indicators by area"
  问：该表最左侧的表头或字段名是什么？

Q223 [extract/string] hint="Malaria indicators by area"
  问：该表最右侧的表头或字段名是什么？

Q224 [extract/number] hint="Malaria indicators by area"
  问：请提取“Total Children”对应的值。

Q225 [extract/number] hint="Malaria indicators by area"
  问：请提取“Total Visits”对应的值。

Q226 [extract/number] hint="Malaria indicators by area"
  问：请提取“Total Malaria visit ITN user”对应的值。

Q227 [extract/number] hint="Malaria indicators by area"
  问：请提取“Total Non-malaria visit ITN user”对应的值。

Q228 [thinking/json_array] hint="Malaria indicators by area"
  问：请按表中顺序列出以下字段的答案：Total Malaria visit non-user、Total Non-malaria visit non-user、Total Malaria prevalence、Area 数量。

## 文档 024（源表见 files/extract_result/024extract.md）
可用表：Table 1: Services Performed

Q229 [extract/string] hint="Services performed and frequency"
  问：该文件中主表或主区域的标题是什么？

Q230 [extract/string] hint="Services performed and frequency"
  问：该表主要使用哪种语言或语言组合？

Q231 [extract/number] hint="Services performed and frequency"
  问：请给出该表可见主表的列数；如果图片基本为空则填写 0。

Q232 [extract/string] hint="Services performed and frequency"
  问：该表最左侧的表头或字段名是什么？

Q233 [extract/string] hint="Services performed and frequency"
  问：该表最右侧的表头或字段名是什么？

Q234 [extract/number] hint="Services performed and frequency"
  问：请提取“Sample Size residential inland”对应的值。

Q235 [extract/number] hint="Services performed and frequency"
  问：请提取“Sample Size small commercial mild”对应的值。

Q236 [extract/string] hint="Services performed and frequency"
  问：请提取“Routine tune up residential total”对应的值。

Q237 [extract/number] hint="Services performed and frequency"
  问：请提取 "Routine tune up small commercial mild”对应的值。

Q238 [thinking/json_array] hint="Services performed and frequency"
  问：请按表中顺序列出以下字段的答案：Never serviced residential inland、Don’t know/refused residential total、Frequency once every two years residential inland、表格主分区数量。

## 文档 025（源表见 files/extract_result/025extract.md）
可用表：Table 1: Frequency

Q239 [extract/json_array]
  问：住宅客户与小型商业客户的总样本量分别是多少？

Q240 [extract/string]
  问：住宅客户中，Inland 地区选择“Never”的比例是多少？

Q241 [extract/number]
  问：“Three or more times a year”这一行中，住宅客户 Mild 列的值是什么？

Q242 [extract/json_array]
  问：提取“Twice times a year”一行的全部数据，并按照“住宅 Inland、住宅 Mild、住宅 Total、商业 Inland、商业 Mild、商业 Total”的顺序返回。

Q243 [extract/json_array]
  问：在住宅客户的 Total 列中，哪些频率对应的比例不低于 15%？

Q244 [extract/json_array]
  问：不考虑 Sample Size，住宅客户 Total 列中比例最高的选项是什么？比例是多少？

Q245 [extract/json_array]
  问：在住宅客户 Total 列中，哪些频率选项的比例相同且均为10%？

Q246 [extract/string]
  问：对于“Don’t know/Refused”，住宅客户和小型商业客户的 Total，哪类客户更高？

Q247 [thinking/number]
  问：所有样本量，总计是多少？

Q248 [thinking/json_array]
  问：在小型商业客户 Total 列中，找出比例低于10%的所有频率选项。

## 文档 026（源表见 files/extract_result/026extract.md）
可用表：Table 1: 用药差错事件跟踪表（按季度统计各类用药差错数量）

Q249 [extract/json_array]
  问：2027年各季度，剂量错误的数量是多少？

Q250 [extract/string]
  问：该表主要使用哪种语言或语言组合？

Q251 [extract/number]
  问：请给出该表可见主表的列数；如果图片基本为空则填写 0。

Q252 [extract/string]
  问：该表最左侧的表头或字段名是什么？

Q253 [extract/string]
  问：该表最右侧的表头或字段名是什么？

Q254 [extract/number]
  问：请提取“Total Baseline 4Q2016”对应的值。

Q255 [extract/number]
  问：请提取“Total 1Q2017”对应的值。

Q256 [extract/number]
  问：请提取“Total 2Q2017”对应的值。

Q257 [extract/number]
  问：请提取“Total 3Q2017”对应的值。

Q258 [thinking/json_array]
  问：请按表中顺序列出以下字段的答案：Total 4Q2017、Total YTD、Wrong Patient YTD、Procedure Not Followed YTD。

## 文档 027（源表见 files/extract_result/027extract.md）
可用表：Table 1: OCR benchmark table

Q259 [extract/string] hint="OCR benchmark table"
  问：该文件中主表或主区域的标题是什么？

Q260 [extract/string] hint="OCR benchmark table"
  问：该表主要使用哪种语言或语言组合？

Q261 [extract/number] hint="OCR benchmark table"
  问：请给出该表可见主表的列数；如果图片基本为空则填写 0。

Q262 [extract/string] hint="OCR benchmark table"
  问：该表最左侧的表头或字段名是什么？

Q263 [extract/string] hint="OCR benchmark table"
  问：该表最右侧的表头或字段名是什么？

Q264 [extract/number] hint="OCR benchmark table"
  问：请提取“GLM-OCR OmniDocBench v1.5”对应的值。

Q265 [extract/number] hint="OCR benchmark table"
  问：请提取“GLM-OCR OCRBench (Text)”对应的值。

Q266 [extract/number] hint="OCR benchmark table"
  问：请提取“GLM-OCR UniMERNet”对应的值。

Q267 [extract/number] hint="OCR benchmark table"
  问：请提取“GLM-OCR PubTabNet”对应的值。

Q268 [thinking/json_array] hint="OCR benchmark table"
  问：请按表中顺序列出以下字段的答案：GLM-OCR TEDs_TEST、GLM-OCR Nanonts-KIE、GLM-OCR Handwritten-Forms、突出显示模型。
