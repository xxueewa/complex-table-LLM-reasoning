# 独立重答 vs submit-answer 比对报告

- 题目总数: 908
- 当前 submit-answer 答案数: 908
- 独立重答答案数: 908
- 完全一致: 752 (82.8%)
- 仅格式差异: 51 (5.6%)
- 有实质出入: 105 (11.6%)
- 缺失独立答案: 0
- 有出入合计（仅格式 + 实质）: 156 (17.2%)
- 注: tests.xlsx 第64行（题63）的 question_type 字段异常填成了题目文本，统计中记为 unknown。

## 按题型

| 题型 | 题数 | 完全一致 | 仅格式 | 实质出入 |
|---|---:|---:|---:|---:|
| extract | 652 | 547 | 31 | 74 |
| structure | 39 | 30 | 0 | 9 |
| thinking | 216 | 174 | 20 | 22 |
| unknown | 1 | 1 | 0 | 0 |

## 按答案格式

| 格式 | 题数 | 完全一致 | 仅格式 | 实质出入 |
|---|---:|---:|---:|---:|
| json | 40 | 30 | 1 | 9 |
| json_array | 107 | 67 | 21 | 19 |
| number | 365 | 349 | 0 | 16 |
| string | 396 | 306 | 29 | 61 |

## 实质出入分布（按文档）

| 文档 | 题数 | 实质出入 | 仅格式 | 有出入题号 |
|---|---:|---:|---:|---|
| 001.pdf | 4 | 1 | 0 | 1 |
| 002.pdf | 11 | 2 | 1 | 7, 8 |
| 003.pdf | 5 | 2 | 2 | 19, 20 |
| 005.pdf | 4 | 1 | 0 | 22 |
| 006.pdf | 26 | 9 | 1 | 25, 30, 31, 32, 33, 39, 40, 41, 43 |
| 007.pdf | 9 | 1 | 0 | 51 |
| 008.pdf | 11 | 1 | 0 | 61 |
| 010.png | 28 | 2 | 0 | 73, 87 |
| 011.jpg | 10 | 1 | 1 | 100 |
| 012.jpg | 10 | 3 | 0 | 109, 117, 118 |
| 013.jpg | 10 | 4 | 0 | 120, 121, 126, 128 |
| 014.jpg | 10 | 2 | 0 | 130, 138 |
| 015.jpg | 10 | 4 | 0 | 140, 143, 147, 148 |
| 016.jpg | 10 | 4 | 2 | 150, 152, 153, 158 |
| 017.jpg | 10 | 2 | 0 | 160, 168 |
| 018.jpg | 10 | 2 | 0 | 169, 170 |
| 019.jpg | 10 | 2 | 0 | 179, 180 |
| 020.png | 10 | 1 | 0 | 192 |
| 021.jpg | 10 | 0 | 1 |  |
| 022.png | 10 | 1 | 0 | 212 |
| 023.png | 10 | 1 | 0 | 220 |
| 024.png | 10 | 2 | 0 | 229, 230 |
| 025.png | 10 | 3 | 2 | 241, 246, 247 |
| 026.png | 10 | 3 | 0 | 249, 250, 252 |
| 027.webp | 10 | 3 | 0 | 259, 260, 262 |
| 028.jpg | 10 | 2 | 0 | 269, 270 |
| 030.png | 10 | 3 | 0 | 294, 295, 296 |
| 033.jpg | 10 | 0 | 1 |  |
| 034.png | 10 | 0 | 1 |  |
| 035.png | 10 | 2 | 1 | 340, 342 |
| 036.jpg | 10 | 2 | 0 | 349, 354 |
| 037.jpg | 10 | 0 | 1 |  |
| 038.png | 10 | 2 | 4 | 369, 378 |
| 039.png | 10 | 3 | 1 | 379, 383, 387 |
| 040.png | 10 | 1 | 1 | 392 |
| 041.png | 10 | 1 | 1 | 403 |
| 043.jpg | 10 | 1 | 3 | 414 |
| 045.jpg | 10 | 0 | 1 |  |
| 048.jpg | 10 | 1 | 1 | 459 |
| 049.jpg | 10 | 2 | 1 | 470, 471 |
| 051.jpg | 10 | 6 | 3 | 479, 480, 482, 483, 484, 488 |
| 052.jpg | 10 | 2 | 4 | 490, 498 |
| 053.jpg | 10 | 1 | 0 | 503 |
| 054.jpg | 10 | 1 | 0 | 510 |
| 055.jpg | 10 | 1 | 0 | 520 |
| 056.png | 10 | 3 | 1 | 530, 532, 533 |
| 057.jpg | 10 | 2 | 0 | 540, 542 |
| 061.pdf | 10 | 1 | 0 | 580 |
| 066.pdf | 10 | 1 | 1 | 630 |
| 071.pdf | 10 | 0 | 2 |  |
| 072.pdf | 10 | 0 | 1 |  |
| 073.pdf | 10 | 0 | 4 |  |
| 074.jpg | 10 | 0 | 2 |  |
| 076.jpg | 10 | 2 | 0 | 733, 737 |
| 082.png | 10 | 0 | 1 |  |
| 084.png | 10 | 1 | 0 | 817 |
| 089.png | 10 | 1 | 2 | 862 |
| 090.png | 10 | 2 | 1 | 870, 875 |
| 092.jpg | 10 | 1 | 1 | 889 |
| 093.jpg | 10 | 1 | 1 | 899 |
| 58.pdf | 10 | 1 | 0 | 549 |
| 59.pdf | 10 | 1 | 0 | 559 |

## 仅格式差异分布（按文档）

| 文档 | 题数 | 仅格式 | 题号 |
|---|---:|---:|---|
| 002.pdf | 11 | 1 | 9 |
| 003.pdf | 5 | 2 | 17, 18 |
| 006.pdf | 26 | 1 | 36 |
| 011.jpg | 10 | 1 | 106 |
| 016.jpg | 10 | 2 | 156, 157 |
| 021.jpg | 10 | 1 | 208 |
| 025.png | 10 | 2 | 240, 242 |
| 033.jpg | 10 | 1 | 328 |
| 034.png | 10 | 1 | 338 |
| 035.png | 10 | 1 | 345 |
| 037.jpg | 10 | 1 | 368 |
| 038.png | 10 | 4 | 374, 375, 376, 377 |
| 039.png | 10 | 1 | 388 |
| 040.png | 10 | 1 | 398 |
| 041.png | 10 | 1 | 408 |
| 043.jpg | 10 | 3 | 409, 415, 418 |
| 045.jpg | 10 | 1 | 438 |
| 048.jpg | 10 | 1 | 468 |
| 049.jpg | 10 | 1 | 478 |
| 051.jpg | 10 | 3 | 485, 486, 487 |
| 052.jpg | 10 | 4 | 494, 495, 496, 497 |
| 056.png | 10 | 1 | 529 |
| 066.pdf | 10 | 1 | 632 |
| 071.pdf | 10 | 2 | 681, 687 |
| 072.pdf | 10 | 1 | 696 |
| 073.pdf | 10 | 4 | 703, 704, 705, 706 |
| 074.jpg | 10 | 2 | 714, 715 |
| 082.png | 10 | 1 | 790 |
| 089.png | 10 | 2 | 859, 868 |
| 090.png | 10 | 1 | 877 |
| 092.jpg | 10 | 1 | 898 |
| 093.jpg | 10 | 1 | 908 |

## 结构题专项

- 结构题共 39 题：完全一致 30，实质出入 9，仅格式 0。
- 当前答案只恢复了部分表头/列，缺少题目要求的行或列：Q1、Q25、Q32、Q43、Q51。
- 独立答案把 row_count/col_count 填成了表头范围而非全表：Q549、Q559、Q889、Q899。

## 实质出入分类

| 类型 | 数量 |
|---|---:|
| 截断/扩写差异 | 24 |
| 文本内容不同 | 23 |
| 数值不同 | 14 |
| 数组内容不同 | 13 |
| 语言/翻译差异 | 13 |
| 数组长度不同 | 7 |
| 结构单元格不同 | 5 |
| 结构行列数不同 | 4 |
| 数值无法解析/非数值答案 | 2 |

## 高置信度实质出入 (40)

| 题号 | 文档 | 格式 | 差异类型 | 当前答案 | 独立答案 | 独立依据 |
|---|---|---|---|---|---|---|
| Q25 | 006.pdf | json | 结构单元格不同 | {"row_count":10,"col_count":3,"cells":[{"text":"账龄","r… | {"row_count":10,"col_count":3,"cells":[{"text":"账龄","r… | 006表2 应收账款账龄表 10x3 取第0行+第0列 |
| Q33 | 006.pdf | json_array | 数组内容不同 | [12851007.45,59.03] | [7586126.44,59.03] | 006表3 row3 单项计提 坏账准备金额/计提比例 |
| Q39 | 006.pdf | number | 数值不同 | 7969762.03 | 2704881.02 | 7586126.44-4881245.42=2704881.02 |
| Q40 | 006.pdf | number | 数值不同 | 7969762.03 | 2704881.02 | 同39 7586126.44-4881245.42=2704881.02 |
| Q43 | 006.pdf | json | 结构单元格不同 | {"row_count":7,"col_count":5,"cells":[{"text":"单位名称","… | {"row_count":7,"col_count":5,"cells":[{"text":"单位名称","… | 006表5 单项计提表 7x5 取前2行+第0列 |
| Q51 | 007.pdf | json | 结构单元格不同 | {"row_count":29,"col_count":7,"cells":[{"text":"项目","r… | {"row_count":29,"col_count":7,"cells":[{"text":"项目","r… | 007表3 固定资产情况 29x7 取第0行7格+第0列28格 |
| Q61 | 008.pdf | json_array | 数组长度不同 | ["房屋","房屋","房屋"] | ["房屋"] | 008表2 租赁资产种类列全部为房屋 |
| Q73 | 010.png | string | 截断/扩写差异 | 产品开发推进；完成可运行版本；成果：产品原型v2.0 | 产品开发推进 | 010表1 Day4 9:30-12:00 卡片标题 |
| Q87 | 010.png | string | 截断/扩写差异 | AI应用商业探索；PBI+实地走访获取真实用户反馈；BP模块：Problem | AI应用商业探索 | 010表1 Day2 9:30-12:00 卡片标题 |
| Q100 | 011.jpg | string | 文本内容不同 | 中英文双语 | 中文 + 英文 | 011字段名与值均为中英双语对照 |
| Q109 | 012.jpg | string | 文本内容不同 | (B) Co- Scholastic Achievement | Co-Scholastic Achievement | 012区域标题(B) Co-Scholastic Achievement |
| Q126 | 013.jpg | string | 语言/翻译差异 | No | 不可以 | 013室外机制冷范围18C°-55C°，17度不在范围 |
| Q138 | 014.jpg | json_array | 数组内容不同 | ["Drop feed","≥ 5 mm","2 year","≥ 1800 spm"] | ["Drop feed","≥ 5 mm","2 year","≥ 2500 spm"] | 014 Type of drop/Stitch length/Warranty/1.2 … |
| Q140 | 015.jpg | string | 文本内容不同 | 英语 | 英文 | 015全英文 |
| Q147 | 015.jpg | string | 语言/翻译差异 | No | 不对 | 015 Turns Material = Copper（铝在Conical Conduc… |
| Q150 | 016.jpg | string | 文本内容不同 | 英语 | 英文 | 016全英文 |
| Q160 | 017.jpg | string | 文本内容不同 | 英语 | 英文 | 017全英文 |
| Q170 | 018.jpg | string | 语言/翻译差异 | Spanish | 西班牙语 | 018为西班牙语文档 |
| Q180 | 019.jpg | string | 语言/翻译差异 | Lithuanian | 立陶宛语 | 019为立陶宛语 |
| Q220 | 023.png | string | 语言/翻译差异 | 英文 | English | 023 image all English |
| Q230 | 024.png | string | 语言/翻译差异 | 英文 | English | 024 image all English |
| Q246 | 025.png | string | 截断/扩写差异 | Small Commercial Customers | 小型商业客户（Small Commercial Customers） | 025 Don't know/Refused Total: 4 (commercial)… |
| Q247 | 025.png | number | 数值不同 | 597 | 1194 | 025 Sample Size 236+61+297+235+65+300 = 1194 |
| Q250 | 026.png | string | 语言/翻译差异 | 英文 | English | 026 image all English |
| Q260 | 027.webp | string | 截断/扩写差异 | 中英混合 | 中英混合（中文 + English） | 027 model/benchmark names English + category… |
| Q270 | 028.jpg | string | 截断/扩写差异 | 中文为主，含少量英文 | 中文 | 028 Chinese table; course names contain few … |
| Q340 | 035.png | string | 文本内容不同 | 英文 | 英语 | 035 English headers/features |
| Q369 | 038.png | string | 截断/扩写差异 | Initial dye concentration (mg L⁻¹) | Initial dye concentration | 038 Table1 row x3 = Initial dye concentratio… |
| Q379 | 039.png | string | 语言/翻译差异 | No | 不正确 | 039 income coeffs 0.1019,0.0841,0.0999,0.106… |
| Q387 | 039.png | string | 截断/扩写差异 | Income: $80 K and + | $80 K and + | 039 max positive income coeff 0.1065 at Inco… |
| Q480 | 051.jpg | string | 截断/扩写差异 | 简体中文为主，含英文和数字 | 中文 | 051 Chinese-dominant, some English codes |
| Q490 | 052.jpg | string | 截断/扩写差异 | 简体中文为主，夹带英文与数字 | 中文 | 052 Chinese-dominant, some English |
| Q530 | 056.png | string | 截断/扩写差异 | 中文为主，夹带英文术语 | 中文 | 056 Chinese with English terms (AI, MVP) |
| Q540 | 057.jpg | string | 截断/扩写差异 | 中文为主，夹带英文/外文 | 中文 | 057 Chinese with English source names |
| Q549 | 58.pdf | json | 结构行列数不同 | {"row_count":28,"col_count":6,"cells":[{"text":"","row… | {"row_count":1,"col_count":6,"cells":[{"text":"","row"… | 058extract row0: blank group col + Benchmark… |
| Q559 | 59.pdf | json | 结构行列数不同 | {"row_count":23,"col_count":8,"cells":[{"text":"","row… | {"row_count":1,"col_count":8,"cells":[{"text":"","row"… | 059extract row0: blank group col + Benchmark… |
| Q580 | 061.pdf | json_array | 数组长度不同 | [11,"Subtotal (小计)",1349,879,436,34,65.16,32.32,2.52] | [1349,879,436,34,65.16,32.32,2.52] | 061 Table12 Business Writing Subtotal r11 |
| Q737 | 076.jpg | number | 数值不同 | -700 | 700 | 300+250+150=700 |
| Q870 | 090.png | string | 文本内容不同 | ["ColumnSpan=\"2\"", "ColumnSpan=\"2\""] | ColumnSpan="2" | 090 row labeled Row 1: green cells C2:D2 and… |
| Q899 | 093.jpg | json | 结构行列数不同 | {"row_count":5,"col_count":3,"cells":[{"text":"XXX","r… | {"row_count":2,"col_count":3,"cells":[{"text":"XXX","r… | 093extract header rows 0-1: XXX | Summary(co… |

## 低置信度实质出入 (19)

| 题号 | 文档 | 格式 | 差异类型 | 当前答案 | 独立答案 |
|---|---|---|---|---|---|
| Q19 | 003.pdf | json_array | 数组长度不同 | ["营业成本","税金及附加","销售费用","管理费用","研发费用","财务费用",… | ["营业收入"] |
| Q117 | 012.jpg | string | 截断/扩写差异 | Art/Music/Literature | Certificate of performance awarded by Govt. … |
| Q143 | 015.jpg | string | 文本内容不同 | Component & Specification | (70) or more. |
| Q152 | 016.jpg | string | 文本内容不同 | Component | Socket |
| Q153 | 016.jpg | string | 文本内容不同 | Specification | (4) mm socket with working values. |
| Q192 | 020.png | string | 语言/翻译差异 | Program 1.1: Food regulatory activity and se… | （无表头文字，该列为项目名称列） |
| Q212 | 022.png | string | 语言/翻译差异 | ASSETS | （无表头文字，该列为项目名称列） |
| Q241 | 025.png | number | 数值无法解析/非数值答案 |  | 0 |
| Q252 | 026.png | string | 语言/翻译差异 | Target | （无表头文字，该列为差错类型列） |
| Q262 | 027.webp | string | 语言/翻译差异 | GLM-OCR | （无表头文字，该列为基准名称列） |
| Q342 | 035.png | string | 截断/扩写差异 | Concise and readable |  |
| Q392 | 040.png | string | 文本内容不同 | Control N = 938 N | Gender |
| Q459 | 048.jpg | string | 截断/扩写差异 |  | 项目 |
| Q479 | 051.jpg | string | 数组内容不同 | ["特殊关系确认：否","价格影响确认：否","支付特许权使用费确认：否","自报自缴：… | 特殊关系确认、价格影响确认、支付特许权使用费确认、自报自缴 |
| Q484 | 051.jpg | string | 文本内容不同 | 是，页面左上角含海关关徽图标，无二维码 | 是（含图标，不含二维码） |
| Q503 | 053.jpg | string | 文本内容不同 | % Daily Value | Amount Per Serving |
| Q532 | 056.png | string | 文本内容不同 | Day 1 机会发现 | 时间 |
| Q542 | 057.jpg | string | 文本内容不同 | CEO 总薪酬 | 公司 |
| Q817 | 084.png | string | 截断/扩写差异 | ["Stearalkonium Chloride", "Guar Gum"] | Stearalkonium Chloride |

## 文件

- `comparison.tsv`: 全部 908 题的逐题比对
- `comparison_substantive.tsv`: 实质出入明细
- `comparison_format_only.tsv`: 仅格式差异明细
