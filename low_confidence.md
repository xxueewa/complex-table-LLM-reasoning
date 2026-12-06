# 低置信答案复核清单（73.7 分后）

- 生成时间：2026/11/27 21:55:13
- 生成脚本：`node files/scripts/build_low_confidence_261127.js`
- 提交文件：`submit-answer.xlsx`（908 行）
- 当前分数：**73.7**（上一版 67.7，净增 6.0 分）
- 复核范围：P0 已核验 11 + P1 旧/新差异 282 + P2 保留低置信 150 + P3 高置信结构/数组 48 + P4 格式/高置信抽检
- 说明：答案列取自当前 `submit-answer.xlsx`；本文件按 2026-11-27 复核状态分组。2026-12-06 已将 P0 的 11 条在 TSV 中标记为 high。
- **2026-12-06 更新：P0 的 11 条已按核验后的 extract 逐题确认，当前答案全部保持不变，P0 关闭；P1–P4 仍为 73.7 分时的历史复核快照。**

## 0. 用 73.7 分反推

- 908 题、73.7% ≈ **669 题正确 / 239 题错误**（等权、无部分分假设；若平台加权或给部分分，题数为近似）。
- 上一版 67.7% ≈ 615 题正确；本版净增约 **54 题**。
- 上一版 `answer_261127.xlsx` 与当前 `submit-answer.xlsx` 有 **293 条答案不同**；其中 11 条是后来扣下的 md 冲突项，282 条是旧 base 的差异。
- 注意：20 条人工修订在上一版 67.7 文件里**已经存在**，所以 +6.0 分不是这 20 条带来的；它来自 282 条旧差异 + 11 条扣回项的净效果。
- 293 条差异中净修正约 54 条；若没有回归，约 54 条修好、其余约 239 条仍未修正或仍错。总分只能给出总量，不能反推具体题号。

### 0.1 剩余错误的大致归属

| 旧文件在 293 条差异中原本答对的条数 x | 当前差异题中仍错 239−x | 未变 615 题中仍错 x |
|---:|---:|---:|
| 0 | 239 | 0 |
| 50 | 189 | 50 |
| 100 | 139 | 100 |
| 150 | 89 | 150 |

旧值里有大量对象数组、24 个结构题和旧口径明显不对，x 不太可能很大；若 x≈50，则 282 条差异题里仍有约 **189 条错**，未变题里约 **50 条错**。因此 P1 的 282 条是最高优先复核池。

### 0.2 低置信池与高置信残余

- 截至 2026-11-27（P0 关闭前）：183 条 low = 20 条已改 + 2 条等价 + 11 条待定 + 150 条保留。假设 20 条已改全对，仍有 **163 条**低置信候选（11 待定 + 150 保留 + 2 等价）。
- 150 条保留里有 **84 条**备注仍含「若/备选/待确认/未定」，说明“保留”只是没有更强证据，不是已验证正确。

| 低置信候选错误率 | 低置信错误 | 高置信 725 条中仍需承担的错误 | 高置信错误率 |
|---:|---:|---:|---:|
| 100% | 163 | 76 | 10.5% |
| 80% | 130 | 109 | 15.0% |
| 70% | 114 | 125 | 17.2% |
| 60% | 98 | 141 | 19.4% |

也就是说，**不能只查 183 条 low**；高置信组仍有大约 76–142 条错误（10%–20%）。

### 0.3 复核优先级

| 组 | 数量 | 为什么查 | 理论上限 |
|---|---:|---|---:|
| P0 已核验 | 11 | 2026-12-06 按 extract 确认，答案不变 | 已关闭 |
| P1 旧/新差异 | 282 | 预计承载 60%–85% 的剩余错误 | +31.1 分（全错全对的上限） |
| P2 保留 low | 150 | 复核后仍未改，84 条有明确备选 | +16.5 分（上限，和 P1 有重叠） |
| P3 高置信结构/数组 | 48 | exact-match 敏感，旧/新一致但未必对 | +5.3 分（上限） |
| P4 格式/高置信抽检 | 4+11+5+30 | 空值、数字格式、high 组抽样 | 用于估误差率 |

建议顺序：P1 2.0 → P1 结构/数组 → P1 数值/文本 → P2 有备选 → P3/P4 抽检。P2 有 91 条与 P1 重叠，改答案时不要重复计数；数组/结构题按 exact-match 风险处理，数字字符串、百分号、空格、全半角括号都可能整题判错。

## 1. P0：11 条已核验（2026-12-06 关闭，答案不变）

当前值保留在 `submit-answer.xlsx`；已按核验后的 extract 逐题确认。md 拟改值来自 `human_verification.md`，均不应覆盖。

| 题号 | 文档 | 类型 | 当前答案 | md 拟改 | 问题 | 保留依据 |
|---|---|---|---|---|---|---|
| Q19 | 003 [图](files/output_images/003/embedded01.jpg) | json_array | ["主营业务收入","其他业务收入"] | ["营业成本","税金及附加","销售费用","管理费用","研发费用","财务费用","其他收益","投资收益","净敞口套期收益","公允价值变动收益","信用减值损失","资产减值损失","资产处置收益"] | 营业总收入由那些项组成？ | 13 项是营业利润以下项目；营业总收入标准构成为主营业务收入+其他业务收入 |
| Q238 | 024 [图](files/images/024.png) | json_array | [20,2,10,2] | [20,2,10,42] | 请按表中顺序列出以下字段的答案：Never serviced residential inland、Don’t know/refused residential total、Frequency onc… | 同题原因与 024extract 均写「主分区数量=2」 |
| Q248 | 025 [图](files/images/025.png) | json_array | ["Once every two years","Once every three years","Once every four years or less frequently","Don’t know/Refused"] | ["Two times a year","Once a year or annually","Once every two years","Once every three years","Once every four years or less frequently","Never","Don’t know/Refused"] | 在小型商业客户 Total 列中，找出比例低于10%的所有频率选项。 | 16%/23%/25% 不低于 10%；同题原因只列 6/2/5/4 四项 |
| Q354 | 036 [图](files/images/036.jpg) | number | 121.75 | 1 pct,121.75,1.2 | 手写批注的值是什么？ | 该题为 extract/number，同题原因明确取数值段 121.75 |
| Q491 | 052 [图](files/images/052.jpg) | number | 9 | 8 | 请给出该表可见主表的列数；如果图片基本为空则填写 0。 | 052extract 标注商品明细表为「可见主表，9 列」 |
| Q492 | 052 [图](files/images/052.jpg) | string | 项号 | 境内发货人 | 该表最左侧的表头或字段名是什么？ | 052 可见主表 Table2 r0c0=项号 |
| Q493 | 052 [图](files/images/052.jpg) | string | 征免 | "" | 该表最右侧的表头或字段名是什么？ | 052 可见主表 Table2 r0c8=征免 |
| Q528 | 055 [图](files/images/055.jpg) | json_array | [399,79999,"是",3] | [20299,79999,"是",3] | 请按表中顺序列出以下字段的答案：最低活动价、最高活动价、备注中是否含退换规则、表格下方说明条数。 (hint: 套餐表) | 055 表内无 20299；最低活动价 399（加装行），套餐最低 20699 |
| Q531 | 056 [图](files/images/056.png) | number | 7 | 6 | 请给出该表可见主表的列数；如果图片基本为空则填写 0。 (hint: 夏令营日程表) | 056extract 主表 7 列（1 时间列 + 6 Day 列） |
| Q595 | 062 [图](files/images/062.jpg) | json_array | [4,2,0] | [2,4,0] | 请从 62.pdf 的“Table 13 中文创意写作评估”中提取：Creative Writing (创意写作) 的写作质量 DS/Gem/Tie。 (hint: Table 13 中文创意写作评估… | 062 图 Writing Quality 组 DS/Gem/Tie=4/2/0；md 的 2/4/0 是指令遵循组 |
| Q769 | 080 [图](files/images/080.png) | number | 45 | 15 | 请恢复 80.png 中 Balance 表的 Cash 行，对应在 CashFlow 表的哪一行？ (hint: Historical Results financial statements) | 080 同题原因明确给 0 基行号 45；md 的 15 为笔误 |

## 2. P1：旧/新差异 282 条（最高优先复核池）

“旧值”是 67.7 版 `answer_261127.xlsx`，“当前值”是 73.7 版 `submit-answer.xlsx`。完整值见 xlsx；这里只截断展示。

- “结构差异/数组差异”列若写「JSON 等价，仅格式不同」，说明旧/新语义相同，可跳过；其余按差异格逐项核对。
- 2.0 是人工挑出的高风险改动速查；2.1–2.5 是完整 282 条。

### 2.0 高风险改动速查（17 条）

不是断言这些一定错，而是旧/新差异里最像“口径/格式/OCR 回归”的一批，建议先看。

| 题号 | 类型 | 旧值 → 当前值 | 风险 |
|---|---|---|---|
| Q488 | json_array | 3 项: ["否","是","是"] → 3 项: ["No","Yes","Yes"] | 中英布尔口径：旧值「否/是/是」改为「No/Yes/Yes」，题面为中文 |
| Q498 | json_array | 4 项: ["否","否","是","否"] → 4 项: ["Yes","Yes","Yes","No"] | 中英布尔口径：语义已从旧值修正，但输出改为 Yes/No；需确认 gold 用哪种 |
| Q338 | json_array | 4 项: ["13902167523","wangsong@wuyuan.com","重庆因瀚信息技术有限公司",5] → 4 项: ["13902167523","wangsong@wuyuan.com","重庆因瀚信息技术有限公司","5"] | 数字字符串：职级 5 改成 "5" |
| Q368 | json_array | 4 项: ["数学","音乐",5,2] → 4 项: ["数学","音乐","5","2"] | 数字字符串：上午/下午节数 5、2 改成 "5"、"2" |
| Q148 | json_array | 4 项: ["未注明/Not specified","37","是/Yes","否/No"] → 4 项: ["N/A","37","Yes","Yes"] | 数字字符串：页码 "37" 保留字符串 |
| Q168 | json_array | 4 项: ["Idaho State University",313,250,"Fall 2012 NDT Ranking Report"] → 4 项: ["Idaho State University","313","250","Page 13"] | 数字字符串：分数 313、250 改成 "313"、"250" |
| Q118 | json_array | 4 项: [3,"Physics, Chemistry, Biology","History, Geography","是/Yes"] → 4 项: ["3","Chemistry、Biology、Zoology","History、Geography","Yes"] | 数字字符串：阶段数 3 改成 "3" |
| Q609 | structure | 2×7 / 8 格 → 2×7 / 8 格 | 结构文本疑似 OCR 回归：Rainfall (mm) → Rainfalla (mm) |
| Q681 | json_array | 5 项: ["0.15","0.03","0.03","0.015","0.15"] → 5 项: [0.15,0.1,0.03,0.015,0.15] | 小数位：C 由 0.03 改为 0.1，备注要求 0.10 |
| Q468 | json_array | 4 项: ["7059703916.00","4428852485.11","11211345599.37","344034065.45"] → 4 项: [7059703916,4428852485.11,11211345599.37,344034065.45] | 小数位：7059703916.00 等改为数值，备注保留 .00 |
| Q244 | json_array | 2 项: ["Never","33%"] → 2 项: ["Never",33] | 百分号：旧值 "33%" 改为 33 |
| Q790 | string | 表1-2 分部分项工程量清单及计价表（号清单） → 表1-2 分部分项工程量清单及计价表（ 号清单） | 空格：标题括号内多出空格「（ 号清单）」 |
| Q724 | string | $1,000,000 → $1000000 | 格式：$1,000,000 改为 $1000000（去逗号） |
| Q904 | string | REDS, XXX, NNN, LLL, LLL → REDS,XXX,NNN,LLL,LLLL | 内容+空格：末项 LLL 改为 LLLL，逗号后空格被去掉 |
| Q903 | string | NNN, NNN1, NNN2, NNNNNN2, XYZDDD, SOURCE, TARGET → NNN,NNN1,NNN2,NNNNNN2,XYZDDD,SOURCE,TARGET | 格式：变量名逗号后空格被去掉 |
| Q108 | json_array | 4 项: ["双语/全英文(Chinese or English)","生命科学技术学院/School of Life Sciences and Biotechnology","概… → 4 项: ["双语/全英文（Chinese or English）","生命科学技术学院（School of Life Sciences and Biotechnology）","… | 格式：半角括号/斜杠改为全角括号 |
| Q128 | json_array | 4 项: ["AC≥(220)V/(50)Hz","Available","未注明/Not specified","Compressor (5) Year. Other parts… → 4 项: ["AC≥ (220)V/(50)Hz","Available","N/A","Compressor (5) Year. Other parts: ≥ (2) Year… | 表述：未注明/Not specified 改为 N/A |

### 2.1 结构题（24 条）

| 题号 | 文档 | 置信 | 旧值（67.7） | 当前值（73.7） | 结构差异 | 问题 | 复核点/备注 |
|---|---|---|---|---|---|---|---|
| Q649 | 068 [图](files/remaining/068.jpg) | low | 2×9 / 11 格 | 2×10 / 12 格 | 尺寸 2×9 → 2×10 | 请恢复 68.pdf 中“第一张表”的表头行结构。 | [low][结构风险][有备选] 068 Table1 表头2行；Before跨5列/After跨4列及首列rowspan=2 由x中心推断，无像素核对 |
| Q659 | 069 [图](files/remaining/069.jpg) | low | 2×5 / 7 格 | 2×6 / 8 格 | 尺寸 2×5 → 2×6 | 请恢复 69.pdf 中“Table 1 SQA perturbation results”的表头行结构。 (hint: Table 1 SQA perturbation resu… | [low][结构风险][有备选] 069 Table1 表头2行；Before跨3列/After跨2列由x中心(≈26.9/≈29.9)推断，竖线位置无像素验证 |
| Q679 | 071 [图](files/remaining/071.jpg) | low | 4×25 / 29 格 | 4×25 / 29 格 | 6 格变化: 0,0 ["合金牌号",3,1] → ["合金牌号",4,1]; 0,1 ["名义化学成分",3,1] → ["名义化学成分",4,1]; 0,23 ["化学成分（质量分数）/%",3,1] → (缺) … | 请恢复 71.pdf 中“表1 工业纯钛、α型和近α型钛合金牌号和化学成分”的表头行结构。 | [low][参考不一致][结构风险][有备选] 按 extract 4 行平铺；列组「杂质，不大于」按 colspan=7 覆盖 col18–24（含「其他元素」单一/总和），若按 colspan=5 则「其他元素」应上移第 1 行；files/headersquestion.md 的 Q679 参考 JSON 另把 合金牌号/名义化学成分 记 rowspan=3、「化学成分（质量分数）/%」记 … |
| Q689 | 072 [图](files/remaining/072.jpg) | low | 1×15 / 15 格 | 4×25 / 29 格 | 尺寸 1×15 → 4×25 | 请恢复 72.pdf 中“表1（续）和表2 β型和近β型钛合金牌号及化学成分”的表头行结构。 | [low][结构风险][有备选] 题面含两张表：本答案取 Table1「表1（续）」4×25 表头（与 071 同）；Table2 表2 的表头为 4×20（主要成分 col2–12、杂质，不大于 col13–19），若 gold 取表2 需换用；列组「杂质，不大于」按 colspan=7 作答（colspan=5 口径未决） |
| Q699 | 073 [图](files/remaining/073.jpg) | low | 4×20 / 24 格 | 4×20 / 24 格 | 10 格变化: 0,0 ["合金牌号",3,1] → ["合金牌号",4,1]; 0,1 "化学成分（质量分数）/%" → "名义化学成分"; 2,6 "Mo" → "Cr" … | 请恢复 73.pdf 中“表2（续）”的表头行结构。 | [low][参考不一致][结构风险][有备选] 按 extract 4×20 平铺；列组「杂质，不大于」col13–19 按 colspan=7（含「其他元素」单一/总和），colspan=5 口径未决；files/headersquestion.md 的 Q699 参考 JSON 元素顺序记为 Ti Al Si V Mo Cr Fe Cu Zr Nb Pd（含 Cu、无 Sn）且 合金牌号 ro… |
| Q709 | 074 [图](files/images/074.jpg) | low | 3×4 / 8 格 | 3×4 / 8 格 | 2 格变化: 1,0 "Pay to:" → "Pay to: Acme Billi…"; 1,2 "Customer:" → "Customer: John Smi…" | 请恢复 74.jpg 中“A complex table invoice”的表头行结构。 (hint: A complex table invoice) | [low][参考不一致][结构风险][有备选] 按 extract 的「表头行数: 3」（HTML 语义：Invoice 行 3+1、地址行 2+2、列名行 1+1+1+1）；若按视觉文字行计 6 行表头（全表 row_count 8→11）则需重算；files/headersquestion.md Q709 的合并写法与此一致，但其 row1 文本仅写「Pay to:」「Customer:」（本… |
| Q729 | 076 [图](files/images/076.jpg) | low | 1×2 / 2 格 | 2×2 / 3 格 | 尺寸 1×2 → 2×2 | 请恢复 76.jpg 中“Simple Income Statement”的表头行结构。 (hint: Simple Income Statement) | [low][结构风险][有备选] 076 Table1 表头按现产物 row_count=2（r0 "Income Statement:" colspan=2；r1 "Revenue:" + "Year 1"）。未决：若把整行深蓝条视作标题带、只认 "Year 1" 一行为列头，则 row_count=1，见 _verify/076.md |
| Q739 | 077 [图](files/images/077.jpg) | low | 1×3 / 3 格 | 1×3 / 3 格 | 1 格变化: 0,0 "ASSETS" → "" | 请恢复 77.pdf 中“Monster Beverage consolidated financial statements”的表头行结构。 (hint: Monster Bev… | [low][结构风险][有备选] 077 hint 为整页级，实含三表（Balance Sheets 1x3、Income Statement/Cash Flows 1x4），取第一张 Table1 表头（r0c0 空、r0c1/c2 日期）。备选口径：{"",2021,2020,2019}（Table2/3），见 _verify/077.md |
| Q889 | 092 [图](files/images/092.jpg) | low | 6×13 / 43 格 | 6×13 / 43 格 | 4 格变化: 1,3 ["Debaljit Mukherjee",1,9] → ["Debaljit Mukherjee",1,10]; 5,5 ["YTD DAILY ACTIVITY REPORT(PROPOSAL / DISCUSSION %)",1,1] → ["YTD DAILY ACTI… | 请恢复 92.jpg 中“Funnel management plan conversion rates”的表头行结构。 (hint: Funnel management plan… | [low][参考不一致][结构风险][有备选] 表头 6 行裁剪自 092extract.md；Account Manager=colspan3 / Debaljit Mukherjee=colspan10（_verify/092 像素+中心+算术定稿），但 headersquestion.md 参考仍为旧值 colspan9，且 DATA FROM 文本相差空格，需人工定夺 |
| Q549 | 058 [图](files/images/058.jpg) | low | 1×5 / 5 格 | 1×6 / 6 格 | 尺寸 1×5 → 1×6 | 请恢复 58.pdf 中“Table 1 DeepSeek 基座模型对比”的表头行结构。 (hint: Table 1 DeepSeek 基座模型对比) | [low][结构风险] 58.pdf Table 1 表头仅 1 行、6 列（首列为竖排大类列、表头空白）；_verify/058 第2条记旧版按 5 列建模（丢弃首列）或将 Benchmark 记 colspan=2，且来自 pdf 文字层重建无像素核对 |
| Q559 | 059 [图](files/images/059.jpg) | low | 1×7 / 7 格 | 1×8 / 8 格 | 尺寸 1×7 → 1×8 | 请恢复 59.pdf 中“Table 6 DeepSeek-V4-Pro-Max 与其他模型对比”的表头行结构。 (hint: Table 6 DeepSeek-V4-Pro-Ma… | [low][结构风险] 59.pdf Table 6 表头 1 行 8 列（首列竖排大类列无表头文字）；_verify/059 第2条记旧版 col_count=7 未含该列，且来自 pdf 文字层重建无像素核对 |
| Q719 | 075 [图](files/images/075.jpg) | low | 3×13 / 19 格 | 3×13 / 22 格 | 5 格变化: 1,9 ["$20,000,000 Multiple",1,2] → (缺); 1,11 (缺) → ["$20000000",1,1]; 1,12 (缺) → ["Multiple",1,1] … | 请恢复 75.jpg 中“Pro Forma Capitalization Table”的表头行结构。 (hint: Pro Forma Capitalization Table) | [low][参考不一致][结构风险] 075 Table1 r0-r2；按现产物：Exit 下 $20000000(r1c11)/Multiple(r1c12) 各 rowspan=1、r2c11-12 补空格；角格 Common rowspan=3。未决口径见 _verify/075.md（参考 headersquestion Q719 写成 r1 "$20,000,000 Multiple" … |
| Q1 | 001 [PDF](files/pdf/001.pdf) | high | 1×3 / 3 格 | 1×3 / 3 格 | 3 格变化: 0,0 "OpenAI" → "公司名称"; 0,1 "AgentKit" → "工具名称"; 0,2 "美国" → "国别" | 恢复一下 第一行 和 前3列的表格结构 | [结构风险] Table1 表头行r0×c0-c2，4列单层表头无合并（草稿一致） |
| Q25 | 006 [图](files/images/006.jpg) | high | 1×1 / 1 格 | 1×1 / 1 格 | 1 格变化: 0,0 "1年以内" → "账龄" | 应收账款表，恢复一下 第一行 和 前1列的表格结构 | Table2按账龄披露应收账款 r0c0=账龄；草稿"项目"取自Table1残片表，为误 |
| Q32 | 006 [图](files/images/006.jpg) | high | 2×1 / 2 格 | 2×1 / 1 格 | 2 格变化: 0,0 "单项计提坏账准备的应收账款" → "类别"; 1,0 ["按组合计提坏账准备的应收账款",1,1] → (缺) | 坏账表中，恢复前2行和第一列的表格结构 (hint: 坏账表中) | [结构风险] Table3坏账表(期末)r0c0类别rowspan=3裁入2行×1列；Table4表头同构故结论不依赖表选择；草稿取Table1为误 |
| Q43 | 006 [图](files/images/006.jpg) | high | 2×1 / 2 格 | 2×1 / 1 格 | 2 格变化: 0,0 "新疆蓝海新能源有限公司" → "单位名称"; 1,0 ["新疆海联三邦投资有限公司",1,1] → (缺) | 单项计提坏账准备表，恢复前两行和第一列 (hint: 单项计提坏账准备表) | [结构风险] Table5 r0c0单位名称rowspan=2，正好覆盖2行×1列 |
| Q51 | 007 [图](files/images/007.jpg) | high | 1×1 / 1 格 | 1×1 / 1 格 | 1 格变化: 0,0 "一、账面原值" → "项目" | 恢复固定资产情况表的第一行，第一列表结构。 (hint: 固定资产情况表) | Table3 固定资产情况 第0行×第0列裁剪，1×1 平铺 |
| Q579 | 061 [图](files/images/061.jpg) | high | 2×9 / 10 格 | 2×9 / 10 格 | 1 格变化: 0,3 ["Internal Evaluation(内部综合评估)",1,6] → ["Internal Evaluation (内部综合评估)",1,6] | 请恢复 61.pdf 中“Table 12 中文功能写作评估”的表头行结构。 (hint: Table 12 中文功能写作评估) | [结构风险] Table 12 表头2行×9列，唯一列组 Internal Evaluation (内部综合评估) colspan=6 覆盖 c3–c8；与草稿一致 |
| Q599 | 063 [图](files/remaining/063.jpg) | high | 1×10 / 10 格 | 1×11 / 11 格 | 尺寸 1×10 → 1×11 | 请恢复 63.pdf 中“Table 1 catchment site characteristics”的表头行结构。 (hint: Table 1 catchment site … | [结构风险] Table 1 表头1行×11列，单层无列组；首列（站点名）表头为空串；与草稿一致 |
| Q609 | 064 [图](files/remaining/064.jpg) | high | 2×7 / 8 格 | 2×7 / 8 格 | 3 格变化: 0,2 "Rainfall (mm)" → "Rainfalla (mm)"; 1,5 ["Total flow reduction (%)",1,1] → ["Total flow reduction (%)b",1,1]; 1,6 ["Low flow reduction (%)"… | 请恢复 64.pdf 中“Table 5”的表头行结构。 (hint: Table 5 paired catchment flow reductions) | [结构风险] Table 5 表头2行×7列，列组 Estimated from Fig. 4 覆盖 c5–c6（Estimated total/low），c3/c4 为 Published 两列；与草稿一致 |
| Q629 | 066 [图](files/remaining/066.jpg) | high | 1×9 / 9 格 | 1×10 / 10 格 | 尺寸 1×9 → 1×10 | 请恢复 66.pdf 中“图7 盈利预测假设拆分表”的表头行结构。 | [结构风险] 066 Table1 表头1行 r0c0-c9；年列与半年列间为虚线，无跨列合并 |
| Q669 | 070 [图](files/remaining/070.jpg) | high | 1×5 / 5 格 | 1×5 / 5 格 | 3 格变化: 0,2 "MDE/s" → "MDE/s¹"; 0,3 "FPS" → "FPS²"; 0,4 "Error" → "Error³" | 请恢复 70.pdf 中“Table II real-time stereo matching methods”的表头行结构。 (hint: Table II real-time … | [结构风险] 070 Table II 单行表头，5 个列组各 1 行 1 列、无跨行跨列（extract 表头行数=1） |
| Q869 | 090 [图](files/images/090.png) | high | 9×7 / 23 格 | 10×6 / 36 格 | 尺寸 9×7 → 10×6 | 请恢复 90.png 中的整个表格。 (hint: merged-cell spreadsheet example) | [结构风险] Table1 整表 10x6，原样取自 090extract.md（含列标行 A-F 与空白行1），合并跨度见 _verify/090.md |
| Q899 | 093 [图](files/images/093.jpg) | high | 2×3 / 4 格 | 2×3 / 5 格 | 1 格变化: 1,0 (缺) → ["",1,1] | 请恢复 93.jpg 中“ASCII Summary records table”的表头行结构。 (hint: ASCII Summary records table) | [参考不一致][结构风险] 表头 2 行裁剪自 093extract.md；按平铺要求补 (1,0)="" 空格，headersquestion.md 参考未写该空格 |

### 2.2 数组题（51 条）

| 题号 | 文档 | 置信 | 旧值（67.7） | 当前值（73.7） | 数组差异 | 问题 | 复核点/备注 |
|---|---|---|---|---|---|---|---|
| Q5 | 002 [图](files/output_images/002/embedded01.jpg) | low | 4 项（4 对象）: [{"item":"应收账款","value":188661393.95},{"item":"应收票据","value":0},{"item":"应收款项融资","value":0},{"item":"其他应收款","… | 4 项: [188661393.95,"","",46023324.74] | 0: {"item":"应收账款","value":1886613…→188661393.95; 1: {"item":"应收票据","value":0}→""; 2: {"item":"应收款项融资","value":0}→""; 3: {"item":"其他应收款","value":460233… | 应收账款,应收票据,应收款项融资,其他应收款项 上期末各是多少？ | [low][空占位][口径][有备选] Table1 c3(上期期末)：r6应收账款/r5应收票据(空)/r7应收款项融资(空)/r9其他应收款；空值口径未定（0或""） |
| Q7 | 002 [图](files/output_images/002/embedded01.jpg) | low | 5 项（5 对象）: [{"item":"长期借款","value":95250987.68},{"item":"租赁负债","value":881323.23},{"item":"递延收益","value":15401527.35},{"… | 11 项: [95250987.68,"","","",881323.23,"","","",15401527.35,10540766.93,""] | 长度 5→11; 0: {"item":"长期借款","value":9525098…→95250987.68; 1: {"item":"租赁负债","value":881323.…→""; 2: {"item":"递延收益","value":1540152…→"" … | 列出所有非流动负债的本期金额 | [low][空占位][口径][有备选] Table2 非流动负债r17-r27×c2（不含合计r28）；11行中仅4行有值，是否只列非空待确认 |
| Q33 | 006 [图](files/images/006.jpg) | low | 2 项: [7586126.44,59.03] | 2 项: [12851007.45,59.03] | 0: 7586126.44→12851007.45 | 坏账表中，期末余额中单项计提坏账准备的金额和计提比例是分别是多少？ (hint: 坏账表中) | [low][有备选] Table3 r3：账面余额金额c1=12851007.45、计提比例c4=59.03；若"金额"指坏账准备列c3则为7586126.44 |
| Q57 | 007 [图](files/images/007.jpg) | low | 5 项（5 对象）: [{"item":"房屋及建筑物","value":311640136.81},{"item":"管网设备","value":1502429632.12},{"item":"机器设备","value":80281554… | 5 项: [311640136.81,1502429632.12,802815549.18,33551089.51,24711347.91] | 0: {"item":"房屋及建筑物","value":31164…→311640136.81; 1: {"item":"管网设备","value":1502429…→1502429632.12; 2: {"item":"机器设备","value":8028155…→802815549.18; 3:… | 固定资产情况表中账面原值期末余额按资产类别列出。 (hint: 固定资产情况表) | [low][有备选] Table3 一、账面原值 4.期末余额 r10c1..c5 按5类；若需含合计再补2675147755.53（口径不确定） |
| Q58 | 007 [图](files/images/007.jpg) | low | 5 项（5 对象）: [{"item":"房屋及建筑物","value":6581441.34},{"item":"管网设备","value":34512218.51},{"item":"机器设备","value":356388.24},{… | 5 项: ["","",81371.67,1876349.13,1767848.19] | 0: {"item":"房屋及建筑物","value":65814…→""; 1: {"item":"管网设备","value":3451221…→""; 2: {"item":"机器设备","value":356388.…→81371.67; 3: {"item":"运输工具","value":1… | 固定资产情况表本期购置的各分类资产金额是多少？ (hint: 固定资产情况表) | [low][空占位][口径][有备选] Table3 账面原值 购置 r4c1..c5；房屋及建筑物与管网设备原表为空（合计3725568.99勾稽通过）；空值是否写0不确定 |
| Q59 | 007 [图](files/images/007.jpg) | low | 3 项: [6581441.34,34512218.51,1876349.13] | 3 项: ["","",1876349.13] | 0: 6581441.34→""; 1: 34512218.51→"" | 固定资产情况表本期购置的房屋及建筑，官网设备，运输工具分别是多少？ (hint: 固定资产情况表) | [low][空占位][口径][有备选] Table3 购置 r4：房屋及建筑物c1空、管网设备（题面「官网设备」）c2空、运输工具c4=1876349.13；空值写法不确定 |
| Q94 | 010 [图](files/images/010.png) | low | 3 项: ["Day 3","Day 4","Day 5"] | 5 项: ["Day 1","Day 3","Day 4","Day 5","Day 6"] | 长度 3→5; 0: "Day 3"→"Day 1"; 1: "Day 4"→"Day 3"; 2: "Day 5"→"Day 4" … | 14:00-17:30 时段中，哪些天的卡片带有绿色“成果”标签？ | [low][有备选] extract 颜色说明：14:00\|17:30 绿色标签为 Day1成果启动:项目立项、Day3产品逻辑图、Day4测试数据、Day5原型v4.0、Day6结营证书+项目档案；若只认字面「成果：」前缀则去掉 Day 6 |
| Q118 | 012 [图](files/images/012.jpg) | low | 4 项: [3,"Physics, Chemistry, Biology","History, Geography","是/Yes"] | 4 项: ["3","Chemistry、Biology、Zoology","History、Geography","Yes"] | 0: 3→"3"; 1: "Physics, Chemistry, Biology"→"Chemistry、Biology、Zoology"; 2: "History, Geography"→"History、Geography"; 3: "是/Yes"→"Yes" | 请按表中顺序列出以下字段的答案：数学表的阶段数、科学表包含科目、社会科学表包含科目、是否多级表头。 (hint: Co-Scholastic Achievement) | [low][数字字符串][有备选] Table2 三个学年(Ist/Ilnd/IIrd Year)=3；Table3 科目 Chemistry/Biology/Zoology；Table4 科目 History/Geography；两级表头=是；数组元素用字符串还是子数组、是否用「是」不确定 |
| Q178 | 018 [图](files/images/018.jpg) | low | 4 项: ["Teatro (334.06 Teatro Principal)","Deportes","5","PCT gasóleo C / consumo de combustible"] | 4 项: ["Teatro Principal","Servicios generales",5,"PCT gasóleo C"] | 0: "Teatro (334.06 Teatro Princip…→"Teatro Principal"; 1: "Deportes"→"Servicios generales"; 2: "5"→5; 3: "PCT gasóleo C / consumo de co…→"PCT gasóleo … | 请按表中顺序列出以下字段的答案：标黄服务、标蓝分组、表格页码、文件主题。 (hint: Datos de consumo estimado) | [low][有备选] 标黄=334.06 Teatro Principal；标蓝=920.03 Servicios generales（橙色才是 Deportes）；页码取页脚 Página 5 de 14；主题取页脚 PCT gasóleo C，属推断 |
| Q278 | 028 [图](files/images/028.jpg) | low | 4 项: ["大学生心理健康教育 (1-4周)","网络设备及应用 (1-16周)","",5] | 4 项: ["大学生心理健康教育(1-4周)","网络设备及应用(1-16周)","",5] | 0: "大学生心理健康教育 (1-4周)"→"大学生心理健康教育(1-4周)"; 1: "网络设备及应用 (1-16周)"→"网络设备及应用(1-16周)" | 请按表中顺序列出以下字段的答案：星期三第一二节、星期五第九十节、午休行文本、每周列数。 (hint: 学期课程表) | [low][空占位][有备选] 028 r1c2/r2c3…：周三第1、2节=r1c3、r2c3=大学生心理健康教育(1-4周)；周五第9、10节=r9c5、r10c5=网络设备及应用(1-16周)；extract 明确表中无午休行→空串；「每周列数」按星期列计=5（若按总列数则6），口径需推断 |
| Q378 | 038 [图](files/images/038.png) | low | 4 项: [8.635,84.172,"Coded name",4] | 4 项: [8.635,84.172,"Coded name",4] | JSON 等价，仅格式不同 | 请按表中顺序列出以下字段的答案：HCMRM total pore volume、HCMRM average particle size、编码列名、设计因素数量。 | [low][有备选] 038 Table3 r1c2=8.635、r1c3=84.172（题面 HCMRM，图中实为 HCMM，extract 已注明）；编码列名取表头 Coded name（若指编码取值则为 x1–x4）；设计因素数量 4（Table1 四行） |
| Q438 | 045 [图](files/images/045.jpg) | low | 4 项: ["96.31","97.50","PTN","2"] | 4 项: [96.31,97.5,"PTN",2] | 0: "96.31"→96.31; 1: "97.50"→97.5; 3: "2"→2 | 请按表中顺序列出以下字段的答案：PubTabNet VAST TEDS、PubTabNet TSRFormer S-TEDS、训练数据集类型之一、表中分组数量。 (hint: Fi… | [low][有备选] VAST TEDS r20c3=96.31；TSRFormer S-TEDS r18c2=97.50；训练数据集类型取值有PTN/FTN/SciTSR三种，取出现最多的PTN（gold取哪一种不确定）；分组=FinTabNet+PubTabNet 共2 |
| Q630 | 066 [图](files/remaining/066.jpg) | low | 3 项: [210.2,227.8,246] | 3 项: [21021,22776,24601] | 0: 210.2→21021; 1: 227.8→22776; 2: 246→24601 | 请从 66.pdf 的“图7 盈利预测假设拆分表”中提取：调整后 2024-2026 年收入。 | [low][有备选] 收入金额 r1 c3/c4/c5（表内单位百万元）；「调整后」=表内值（正文210.2/227.8/246.0亿元印证），若gold按亿元则应为[210.2,227.8,246.0] |
| Q632 | 066 [图](files/remaining/066.jpg) | low | 3 项: [44.4,44.6,44.6] | 3 项: ["44.4%","44.6%","44.6%"] | 0: 44.4→"44.4%"; 1: 44.6→"44.6%"; 2: 44.6→"44.6%" | 请从 66.pdf 的“图7 盈利预测假设拆分表”中提取：调整后毛利率 2024-2026 年。 | [low][重复值][有备选] 毛利率 r13 c3/c4/c5，正文2印证；保留百分号写法（若gold数值化则为[44.4,44.6,44.6]） |
| Q8 | 002 [图](files/output_images/002/embedded01.jpg) | low | 11 项（11 对象）: [{"item":"长期股权投资","value":17663778.06},{"item":"投资性房地产","value":24132677.69},{"item":"固定资产","value":9080865… | 17 项: ["","",17663778.06,"","",24132677.69,908086512.3,26653628.18,"","",3907669.91,105814633.66,"",135604327.01,353… | 长度 11→17; 0: {"item":"长期股权投资","value":17663…→""; 1: {"item":"投资性房地产","value":24132…→""; 2: {"item":"固定资产","value":9080865…→17663778.06 … | 列出所有非流动资产的上期末金额 | [low][空占位] Table1 非流动资产r17-r34×c3（不含合计r35）；18项，多数为空按"" |
| Q23 | 005 [图](files/output_images/005/embedded01.jpg) | low | 2 项（2 对象）: [{"item":"本期提取","value":10805362.4},{"item":"本期使用","value":-2715764.99}] | 2 项: ["本期提取","本期使用"] | 0: {"item":"本期提取","value":1080536…→"本期提取"; 1: {"item":"本期使用","value":-271576…→"本期使用" | 专项储备，本年度增减是由那些变动引起的？ | [low] Table1 c8：r29本期提取10805362.40 + r30本期使用-2715764.99 = r28专项储备变动8089597.41；原表标签为"1．本期提取""2．本期使用" |
| Q128 | 013 [图](files/images/013.jpg) | low | 4 项: ["AC≥(220)V/(50)Hz","Available","未注明/Not specified","Compressor (5) Year. Other parts: ≥(2) Year"] | 4 项: ["AC≥ (220)V/(50)Hz","Available","N/A","Compressor (5) Year. Other parts: ≥ (2) Year"] | 0: "AC≥(220)V/(50)Hz"→"AC≥ (220)V/(50)Hz"; 2: "未注明/Not specified"→"N/A"; 3: "Compressor (5) Year. Other pa…→"Compressor (5) Year. Other p… | 请按表中顺序列出以下字段的答案：电源、过滤网、室内机颜色、保修。 (hint: Air conditioner specification) | [low][口径] 依题目顺序：电源 r17c2 / 过滤网 r11c2 / 室内机颜色(extract 与读 013.jpg 一次均无该字段→N/A) / 保修 r23c2+r23c3 |
| Q138 | 014 [图](files/images/014.jpg) | low | 4 项: ["Drop feed","≥ 30 mm","2 year","≥ 2500 spm"] | 4 项: ["Drop feed","≥ 5 mm","2 year","≥ 1800 spm"] | 1: "≥ 30 mm"→"≥ 5 mm"; 3: "≥ 2500 spm"→"≥ 1800 spm" | 请按表中顺序列出以下字段的答案：直缝纫机送料机构、直缝纫机针距、直缝纫机保修、之字形缝纫机最大速度。 (hint: Lot No.1 sewing and ironing mach… | [low] Table1 r2c1 送料机构 / r6c1 Stitch length / r15c1 Warranty / Table2 r3「Zig-Zag stitch sewing : ≥ 1800 spm」；extract 对照给 ≥ 2500 spm 实为 Straight stitch 速度，题面问之字形故取 1800 |
| Q148 | 015 [图](files/images/015.jpg) | low | 4 项: ["未注明/Not specified","37","是/Yes","否/No"] | 4 项: ["N/A","37","Yes","Yes"] | 0: "未注明/Not specified"→"N/A"; 2: "是/Yes"→"Yes"; 3: "否/No"→"Yes" | 请按表中顺序列出以下字段的答案：电风扇颜色、表格所在页码、圆形线圈表包含规格区、电风扇表包含 Specifications 区。 (hint: Circular Coil and … | [low][数字字符串][重复值] 电风扇颜色：Table3 仅 Dimensions 一行，读 015.jpg 一次仍无颜色字段→N/A；页码 Page 37 of 81；Table1 r1c0 与 Table3 r1c0 均有 Component & Specification |
| Q168 | 017 [图](files/images/017.jpg) | low | 4 项: ["Idaho State University",313,250,"Fall 2012 NDT Ranking Report"] | 4 项: ["Idaho State University","313","250","Page 13"] | 1: 313→"313"; 2: 250→"250"; 3: "Fall 2012 NDT Ranking Report"→"Page 13" | 请按表中顺序列出以下字段的答案：District 2 第二名学校、District 1 第一名分数、District 2 第一名分数、页脚。 (hint: Overall Rank… | [low][数字字符串] Table2 r3c2 / Table1 r2c1 / Table2 r2c1 / 页脚右 Page 13（页脚左为 Fall 2012 NDT Ranking Report） |
| Q208 | 021 [图](files/images/021.jpg) | low | 4 项: [0.26,0.45,6,8] | 4 项: [0.22,0.45,8,16] | 0: 0.26→0.22; 2: 6→8; 3: 8→16 | 请按表中顺序列出以下字段的答案：BTM Si%、2HM C%、红色限制单元数量、绿色数值单元数量。 (hint: Material composition limits) | [low] BTM 疑为 B7M 笔误，取实测行 r10c2=0.220→0.22；2HM C% 取实测行 r12c1=0.450→0.45；红色限值单元=4 限值行×2 列=8，绿色数值单元=8 实测行×2 列=16（extract 配色核验注） |
| Q249 | 026 [图](files/images/026.png) | low | 5 项: [3,1,"","",""] | 4 项: [3,1,"",""] | 长度 5→4; 4: ""→空 | 2027年各季度，剂量错误的数量是多少？ | [low][空占位] 026 Wrong Dose r2：1Q2017=3、2Q2017=1、3Q2017与4Q2017为空单元格；题目"2027"应为2017(表内年份) |
| Q388 | 039 [图](files/images/039.png) | low | 2 项: [0.1028,0.0877] | 2 项: [0.1028,0.0877] | JSON 等价，仅格式不同 | 请按表中顺序列出以下字段的答案：Multiple R-squared、Adjusted R-squared。 | [low] 039 Table1 r13c2、r14c2（EQ-5D 模型）；AD 效用减值模型对应 0.1415、0.1208，题目未指明模型 |
| Q428 | 044 [图](files/images/044.jpg) | low | 4 项: ["10.41%","合同签订之日起至2024年12月31日，具体项目及工期按每个项目施工合同中确定","王永平、梁卫风、胡浙明","2023年4月12日"] | 4 项: ["10.41%","合同签订之日起至2024年12月31日，具体项目及工期按每个项目施工合同中确定","王永平","2023年4月12日"] | 2: "王永平、梁卫风、胡浙明"→"王永平" | 请按表中顺序列出以下字段的答案：中标价、工期、项目经理、合同签订时间。 (hint: 中标项目表) | [low] 中标价r1c4 rowspan3；工期r1c5虽题头为「天」实为文字说明；项目经理列三行不同（王永平/梁卫凤/胡浙明），单值字段取第1行；合同签订时间r1c6 |
| Q554 | 058 [图](files/images/058.jpg) | low | 3 项: [63.9,69.5,76.8] | 3 项: [62.8,69.5,76.8] | 0: 63.9→62.8 | 请从 58.pdf 的“Table 1 DeepSeek 基座模型对比”中提取：HumanEval (Pass@1) 的三列分数。 (hint: Table 1 DeepSeek … | [low] 58.pdf r22c3/c4/c5 HumanEval (Pass@1)；文字层重建，列归属待核 |
| Q580 | 061 [图](files/images/061.jpg) | low | 7 项: [1049,720,396,30,68.64,37.75,2.86] | 8 项: ["Subtotal (小计)",1349,879,436,34,65.16,32.32,2.52] | 长度 7→8; 0: 1049→"Subtotal (小计)"; 1: 720→1349; 2: 396→879 … | 请从 61.pdf 的“Table 12 中文功能写作评估”中提取：Business Writing 的 Subtotal 行。 (hint: Table 12 中文功能写作评估) | [low] Table 12 Business Writing 组 Subtotal 行 r11 全行（c3–c8 属 Internal Evaluation 列组，c0 被大类 rowspan 覆盖）；是否包含行标签口径不明，纯数值版为[1349,879,436,34,65.16,32.32,2.52] |
| Q9 | 002 [图](files/output_images/002/embedded01.jpg) | high | 2 项（2 对象）: [{"period":"本期","value":2794275324.1},{"period":"上期","value":2918275906.82}] | 2 项: [2794275324.1,2918275906.82] | 0: {"period":"本期","value":2794275…→2794275324.1; 1: {"period":"上期","value":2918275…→2918275906.82 | 本期和上期的资产合计分别是多少？ | Table1 r36 资产总计 c2/c3 |
| Q15 | 002 [图](files/output_images/002/embedded01.jpg) | high | 1 项（1 对象）: [{"item":"少数股东权益","value":135088205.15}] | 1 项: [135088205.15] | 0: {"item":"少数股东权益","value":13508…→135088205.15 | 本期末去除归属母公司股东权益的股东权益有多少 | Table2 股东权益合计r43c2 1875575636.71 − 归母合计r41c2 1740487431.56 = 少数股东权益r42c2 |
| Q17 | 003 [图](files/output_images/003/embedded01.jpg) | high | 2 项（2 对象）: [{"period":"本期","value":-5323072.7},{"period":"上期","value":-9220946.25}] | 2 项: [-5323072.7,-9220946.25] | 0: {"period":"本期","value":-532307…→-5323072.7; 1: {"period":"上期","value":-922094…→-9220946.25 | 本期和上期，信用减值损失分别是多少？ | Table1 r16 信用减值损失 × c2/c3 |
| Q18 | 003 [图](files/output_images/003/embedded01.jpg) | high | 2 项（2 对象）: [{"period":"本期","value":3964034.48},{"period":"上期","value":5451708.1}] | 2 项: [40864603.3,41567841.56] | 0: {"period":"本期","value":3964034…→40864603.3; 1: {"period":"上期","value":5451708…→41567841.56 | 本期和上期，管理费用各是多少？ | Table1 r5 管理费用 × c2/c3 |
| Q21 | 005 [图](files/output_images/005/embedded01.jpg) | high | 3 项（3 对象）: [{"period":"上年末","value":407166999.88},{"period":"本年初","value":407166999.88},{"period":"本年末","value":45281769… | 3 项: [407166999.88,407166999.88,452817690.44] | 0: {"period":"上年末","value":407166…→407166999.88; 1: {"period":"本年初","value":407166…→407166999.88; 2: {"period":"本年末","value":452817…→452817690.44 | 上年末，本年初和本年末，未分配利润各是多少？ | [重复值] Table1(本期)c10未分配利润：r4上年年末/r9本年年初/r32本年年末 |
| Q36 | 006 [图](files/images/006.jpg) | high | 2 项: [4881245.42,100] | 2 项: [4881245.42,100] | JSON 等价，仅格式不同 | 坏账表中，期初余额中单项计提坏账准备的金额和计提比例是分别是多少？ (hint: 坏账表中) | Table4 r3：账面余额与坏账准备均为4881245.42（c1=c3），计提比例c4=100.00 |
| Q83 | 010 [图](files/images/010.png) | high | 6 项: ["Day 1","Day 2","Day 3","Day 4","Day 5","Day 6"] | 5 项: ["Day 1","Day 3","Day 4","Day 5","Day 6"] | 长度 6→5; 1: "Day 2"→"Day 3"; 2: "Day 3"→"Day 4"; 3: "Day 4"→"Day 5" … | 哪些天包含绿色“成果”标签？ | extract 颜色说明：绿色成果标签覆盖 Day1(成果启动:项目立项)/Day3(产品逻辑图)/Day4(原型v2.0、测试数据)/Day5(原型v4.0)/Day6(Pitch路演全记录)，Day2 无 |
| Q108 | 011 [图](files/images/011.jpg) | high | 4 项: ["双语/全英文(Chinese or English)","生命科学技术学院/School of Life Sciences and Biotechnology","概率统计/Probability and Stati… | 4 项: ["双语/全英文（Chinese or English）","生命科学技术学院（School of Life Sciences and Biotechnology）","概率统计（Probability and Stat… | 0: "双语/全英文(Chinese or English)"→"双语/全英文（Chinese or English）"; 1: "生命科学技术学院/School of Life Scien…→"生命科学技术学院（School of Life Scien…; 2: "概率统计/Probability… | 请按表中顺序列出以下字段的答案：授课语言/Language of Instruction、开课院系/School、先修课程/Prerequisite、授课教师/Teacher。 (… | Table1 r6c1、r7c1、r8c1、r9c1 依次为授课语言/开课院系/先修课程/授课教师 |
| Q188 | 019 [图](files/images/019.jpg) | high | 4 项: ["Virtuvės kriauklės čiaupai",2,"l/min.",3] | 4 项: ["Virtuvės kriauklės čiaupai",6,"l/min.",3] | 1: 2→6 | 请按表中顺序列出以下字段的答案：1.3 表第一个 gaminių pogrupis、1.3 表第一个水流值、主要单位、表格数量。 (hint: Santykinis ir maks… | Table3(1.3 表) r1c1 与 r1c3=6,0→6；单位取表头 [l/min.]；本文档共 3 表 |
| Q198 | 020 [图](files/images/020.png) | high | 4 项: [129,129,"$000",5] | 4 项: [129,129,"$'000",5] | 2: "$000"→"$'000" | 请按表中顺序列出以下字段的答案：2011-12 Average staffing level、2012-13 Average staffing level、列单位、年度列数。 (h… | [重复值] Table2 r1c1/r1c2=129；Table1 r1c1–c5 单位 $'000；年度列 r0c1–r0c5 共 5 |
| Q218 | 022 [图](files/images/022.png) | high | 4 项: [2955,6485,5735,5] | 4 项: [2806,6485,5735,5] | 0: 2955→2806 | 请按表中顺序列出以下字段的答案：2011-12 Cash and cash equivalents、2012-13 Receivables、2014-15 Employee pro… | r4c1 Cash 2011-12=2806；r5c2 Receivables 2012-13=6485；r23c4 Employees 2014-15=5735；年度列 5 |
| Q244 | 025 [图](files/images/025.png) | high | 2 项: ["Never","33%"] | 2 项: ["Never",33] | 1: "33%"→33 | 不考虑 Sample Size，住宅客户 Total 列中比例最高的选项是什么？比例是多少？ | 025 c3列最大频率值=33(r9 Never)，Sample Size 297已排除 |
| Q298 | 030 [图](files/images/030.png) | high | 4 项: ["15. apríla","15. augusta","31.12.","Prislúchajúci právny predpis"] | 4 项: ["15. apríla","15. augustu","31.12.","Prislúchajúci právny predpis"] | 1: "15. augusta"→"15. augustu" | 请按表中顺序列出以下字段的答案：第五条日期、第六条日期、第八条日期、法律依据列名。 (hint: Povinnosti výrobcu) | 030 r5c0 第5条=15. apríla；r6c0 第6条=15. augustu；r8c0 第8条=31.12.；法律依据列名 r0c1 |
| Q338 | 034 [图](files/images/034.png) | high | 4 项: ["13902167523","wangsong@wuyuan.com","重庆因瀚信息技术有限公司",5] | 4 项: ["13902167523","wangsong@wuyuan.com","重庆因瀚信息技术有限公司","5"] | 3: 5→"5" | 请按表中顺序列出以下字段的答案：手机、电子邮件、入职公司、职级。 (hint: 员工工作信息表) | [数字字符串] 手机/电子邮件=Table2 r0c1、r0c3；入职公司=Table4 r0c3；职级=Table4 r5c3 |
| Q368 | 037 [图](files/images/037.jpg) | high | 4 项: ["数学","音乐",5,2] | 4 项: ["数学","音乐","5","2"] | 2: 5→"5"; 3: 2→"2" | 请按表中顺序列出以下字段的答案：周三第三节、周四第六节、上午节数、下午节数。 (hint: 课程表) | [数字字符串] 周三第三节 r5c4；周四第六节 r11c5；上午5节/下午2节正课见其他文字 |
| Q398 | 040 [图](files/images/040.png) | high | 4 项: ["14.1","18.0","54.5","55.1"] | 4 项: [14.1,18,54.5,55.1] | 0: "14.1"→14.1; 1: "18.0"→18; 2: "54.5"→54.5; 3: "55.1"→55.1 | 请按表中顺序列出以下字段的答案：Current smoker control percent、Current smoker case percent、Age mean contro… | 040 Table1 r5c2=14.1、r5c4=18.0；Table2 r1c1=54.5、r1c3=55.1 |
| Q408 | 041 [图](files/images/041.png) | high | 4 项: ["77.7786±10.078","2","4","4"] | 4 项: ["213.564±45.475",2,3,4] | 0: "77.7786±10.078"→"213.564±45.475"; 1: "2"→2; 2: "4"→3; 3: "4"→4 | 请按表中顺序列出以下字段的答案：Elderly total peak pressure C、分组数量、面罩类别数量、指标区块数量。 | 041 Table2 r6c4（Elderly/Total Peak pressure C）；分组数量 2（Young/Elderly）、面罩类别数量 3、指标区块数量 4（extract 元数据行明示） |
| Q409 | 043 [图](files/images/043.jpg) | high | 2 项: ["应用广度","应用深度"] | 2 项: ["应用广度","应用深度"] | JSON 等价，仅格式不同 | 应用能力包括哪几种？ (hint: 能力分类表) | 043 Table1 r8c1、r9c1（分类=应用能力 下辖一级项）；其二级为已覆盖的行业数、客户业务流程关键环节渗透度 |
| Q418 | 043 [图](files/images/043.jpg) | high | 3 项: ["功能丰富度","对用户数据隐私保护、数据安全措施","已覆盖的行业数"] | 3 项: ["功能丰富度","对用户数据隐私保护、数据安全措施","已覆盖的行业数"] | JSON 等价，仅格式不同 | 请按表中顺序列出以下字段的答案：工具平台能力二级之一、开发性二级说明之二、应用广度二级说明。 (hint: 能力分类表) | 043 Table1 r3c2（工具平台能力二级之一，亦可取平台成熟度/易上手程度）、r7c2（开放性第二项，题面「开发性」应为「开放性」笔误）、r8c2（应用广度二级） |
| Q468 | 048 [图](files/images/048.jpg) | high | 4 项: ["7059703916.00","4428852485.11","11211345599.37","344034065.45"] | 4 项: [7059703916,4428852485.11,11211345599.37,344034065.45] | 0: "7059703916.00"→7059703916; 1: "4428852485.11"→4428852485.11; 2: "11211345599.37"→11211345599.37; 3: "344034065.45"→344034065.45 | 请按表中顺序列出以下字段的答案：流动资产合计期末余额、流动资产合计年初余额、固定资产期末余额、在建工程期末余额。 | 048 Table1 r21c1/r21c2/r29c1/r30c1；勾稽校验通过：流动资产各分项相加期末=7059703916.00、年初=4428852485.11，与合计行一致 |
| Q488 | 051 [图](files/images/051.jpg) | high | 3 项: ["否","是","是"] | 3 项: ["No","Yes","Yes"] | 0: "否"→"No"; 1: "是"→"Yes"; 2: "是"→"Yes" | 请按表中顺序列出以下字段的答案：是否含税率列、是否含日期字段、是否含签章栏。 | [重复值] 051 无税率列（仅「征免」列）；含日期字段（出口日期、申报日期）；含签章栏（申报单位（签章）、海关批注及签章） |
| Q498 | 052 [图](files/images/052.jpg) | high | 4 项: ["否","否","是","否"] | 4 项: ["Yes","Yes","Yes","No"] | 0: "否"→"Yes"; 1: "否"→"Yes"; 2: "是"→"Yes"; 3: "否"→"No" | 请按表中顺序列出以下字段的答案：是否含单价列、是否含金额列、是否含多行明细、是否横向拍摄。 | [重复值] 052 单价/总价/币制列存在（值被打码）；金额（总价、运费(USD) 50、保费(USD) 82.06）存在；2 行明细+4 空行；页面为纵向竖版非横向 |
| Q681 | 071 [图](files/remaining/071.jpg) | high | 5 项: ["0.15","0.03","0.03","0.015","0.15"] | 5 项: [0.15,0.1,0.03,0.015,0.15] | 0: "0.15"→0.15; 1: "0.03"→0.1; 2: "0.03"→0.03; 3: "0.015"→0.015 … | 请从 71.pdf 的“表1 工业纯钛、α型和近α型钛合金牌号和化学成分”中提取：TA0 的杂质 Fe、C、N、H、O。 | [重复值] 列组「杂质，不大于」下子列 Fe/C/N/H/O = r4 c18/c19/c20/c21/c22；小数位按原表（C 为 0.10 而非 0.1）；草稿只给 1 个元素（跨列组继承 bug） |
| Q714 | 074 [图](files/images/074.jpg) | high | 3 项: [1000,0.01,10] | 3 项: [1000,0.01,10] | JSON 等价，仅格式不同 | 请从 74.jpg 的“A complex table invoice”中提取：Paperclips 的 Qty、单价、Cost。 (hint: A complex table i… | Paperclips r3：列「Qty.」c1=1000、列「@」c2=0.01、列「Cost」c3=10.00（小数位按原表） |
| Q868 | 089 [图](files/images/089.png) | high | 9 项: [1,4,5,6,7,11,13,17,18] | 10 项: [1,4,5,6,7,11,12,13,17,18] | 长度 9→10; 6: 13→12; 7: 17→13; 8: 18→17 … | 请按从上到下列出最左列可见编号。 (hint: colored merged-cell layout) | 089 Table1 col0 自上而下含编号块：1(r0-2)、4(r3)、5(r4)、6(r5)、7(r6-9)、11(r10)、12(r11,c0-2)、13(r12-16,c0-2)、17(r17)、18(r18)；_verify/089.md 覆盖检查一致 |

### 2.3 数值题（70 条）

| 题号 | 文档 | 置信 | 旧值（67.7） | 当前值（73.7） | 问题 | 复核点/备注 |
|---|---|---|---|---|---|---|
| Q30 | 006 [图](files/images/006.jpg) | low | -18037722.890000015 | 1882715.86 | 应收账款表，2年以内账款，本期变动是多少？ (hint: 应收账款表) | [low][有备选] 题面"2年以内"表内无该行，取最近行"1-2年"r2：14971288.67−13088572.81；若按≤2年累计口径为-18037722.89 |
| Q31 | 006 [图](files/images/006.jpg) | low | -18099563.840000004 | -61840.95 | 应收账款表，3年以内账款，本期变动是多少？ (hint: 应收账款表) | [low][有备选] 题面"3年以内"表内无该行，取"2-3年"r3：5320416.74−5382257.69；若按≤3年累计口径为-18099563.84 |
| Q39 | 006 [图](files/images/006.jpg) | low | 2704881.0200000005 | 7969762.03 | 坏账表中，单项计提坏账准备的金额期末余额与期初余额的差值是多少？ (hint: 坏账表中) | [low][有备选] Table3 r3c1 12851007.45 − Table4 r3c1 4881245.42；若"金额"取坏账准备列则7586126.44−4881245.42=2704881.02 |
| Q40 | 006 [图](files/images/006.jpg) | low | 2704881.0200000005 | 7969762.03 | 坏账表中，单项计提坏账准备的金额期末余额与期初余额的差值是多少？ (hint: 坏账表中) | [low][有备选] 与Q39题面完全重复，同一算式；备选口径2704881.02 |
| Q41 | 006 [图](files/images/006.jpg) | low | -1115570.4200000018 | -27003325.59 | 坏账表中，按组合计提坏账准备的应收账款的金额期末余额与期初余额的插值是多少？ (hint: 坏账表中) | [low][有备选] Table3 r4c1 187427014.64 − Table4 r4c1 214430340.23；若取坏账准备列则24653375.86−25768946.28=-1115570.42 |
| Q111 | 012 [图](files/images/012.jpg) | low | 9 | 3 | 请给出该表可见主表的列数；如果图片基本为空则填写 0。 (hint: Co-Scholastic Achievement) | [low][有备选] 按 hint 所指 Table 1（Co-Scholastic Achievement）为 3 列（序号\|项目\|证书要求）；若「主表」指 TGT 学科表则按最细一层为 11 列 |
| Q351 | 036 [图](files/images/036.jpg) | low | 10 | 8 | 请给出该表可见主表的列数；如果图片基本为空则填写 0。 | [low][有备选] 主表取 Table1 报关单表头信息区 col_count=8；若"主表"指 Table2 商品明细表则=10 |
| Q414 | 043 [图](files/images/043.jpg) | low | 3 | 6 | 请提取“一级分类数量”对应的值。 (hint: 能力分类表) | [low][有备选] 043 Table1「一级」列去重 6 项：模型能力、工具平台能力、开放性、应用广度、应用深度、应用生态；若指「分类」列一级则为 3 |
| Q481 | 051 [图](files/images/051.jpg) | low | 9 | 8 | 请给出该表可见主表的列数；如果图片基本为空则填写 0。 | [low][有备选] 051 Table1 可见主表列数 8（按最细第 4 行计）；若按 Table2 出口商品明细表则 9，extract 自身亦注明两种口径 |
| Q616 | 064 [图](files/remaining/064.jpg) | low | 9 | -9 | 请计算 Redhill 的 Published total flow reduction 与 Estimated total flow reduction 的差值。 (hint: … | [low][有备选] Table 5 Redhill Published total r7c3 66 − Estimated total r7c5 75 = -9；若评测按绝对值则为 9 |
| Q707 | 073 [图](files/remaining/073.jpg) | low | 2 | 4 | 请计算该 PDF 的页数与第1页可见主表数量的乘积。 | [low][有备选] 页数 2 × 第 1 页可见主表 2 张（表2（续）、表3）= 4；若「主表」只算被提取的表2（续）则为 2×1=2 |
| Q737 | 076 [图](files/images/076.jpg) | low | 700 | -700 | 请计算 Sales & Marketing、Research & Development、General & Administrative 三项经营费用合计。 (hint: Sim… | [low][有备选] 076 r15(-300)+r16(-250)+r17(-150)=-700，等于 r18 Total Operating Expenses "(700)"。符号口径未决：若按费用绝对值口径应为 700 |
| Q768 | 079 [图](files/images/079.png) | low | -3779 | 23765 | 请计算 2017 Sales and maturities of marketable securities 减 Purchases of marketable securitie… | [low][有备选] 079 r22c3 9988 减 r23c3 "(13777)"：按括号转负号口径 9988-(-13777)=23765；若按绝对值口径为 9988-13777=-3789，符号约定未决（_verify/079.md 同记） |
| Q876 | 090 [图](files/images/090.png) | low | 6 | 8 | 请计算包含 RowSpan="3" 的两个合并区域覆盖的行数合计。 (hint: merged-cell spreadsheet example) | [low][有备选] 两个同时含 RowSpan+ColumnSpan 标注的区域：C3:D5(3行)+E3:F7(5行)=8；若仅按字面 RowSpan="3" 则只有 1 个区域=3 |
| Q565 | 059 [图](files/images/059.jpg) | low | 50 | 40.7 | 请从 59.pdf 的“Table 6 DeepSeek-V4-Pro-Max 与其他模型对比”中提取：Toolathlon (Pass@1) 中 GLM-5.1 Thinking… | [low] 59.pdf r22c6（Toolathlon (Pass@1) GLM-5.1 Thinking）；文字层重建 |
| Q566 | 059 [图](files/images/059.jpg) | low | 3.8 | 4.2 | 请计算 GPQA Diamond 中 Gemini-3.1-Pro High 与 DS-V4-Pro Max 的分差。 (hint: Table 6 DeepSeek-V4-Pro… | [low] 59.pdf GPQA Diamond r4c4 94.3 − r4c7 90.1 = 4.2；文字层重建，列归属待核 |
| Q567 | 059 [图](files/images/059.jpg) | low | 90.2 | 60.9 | 请找出 Apex (Pass@1) 六个模型中的最高分。 (hint: Table 6 DeepSeek-V4-Pro-Max 与其他模型对比) | [low] 59.pdf Apex (Pass@1) r10 c2-c7 = 34.5/54.1/60.9/24.0/11.5/38.3，最高 60.9（Gemini-3.1-Pro High）；文字层重建 |
| Q568 | 059 [图](files/images/059.jpg) | low | 84.17 | 82.8 | 请计算 BrowseComp (Pass@1) 中 Gemini-3.1-Pro High、K2.6 Thinking、GLM-5.1 Thinking 三者平均分，保留两位小数。… | [low] 59.pdf BrowseComp (Pass@1) r18：c4 85.9 + c5 83.2 + c6 79.3 = 248.4，÷3 = 82.80；文字层重建，列归属待核 |
| Q848 | 087 [图](files/images/087.png) | low | 0.67 | 0.73 | 请计算 Banana 在前三个 Data2-Orig 指标的平均值，保留两位小数。 (hint: Classification Results Heatmap) | [low] 087 Table1 Banana Data2-Orig 三项 c4/c5/c6 = 0.86/0.81/0.53，(0.86+0.81+0.53)/3 = 0.7333 → 0.73（两位小数）；色阶反演值 |
| Q861 | 089 [图](files/images/089.png) | low | 2 | 9 | 请从 89.png 的“colored merged-cell layout”中提取：黄色小块中位于上方的编号。 (hint: colored merged-cell layout… | [low] 089 _verify/089.md 登记的未决口径：按 Q862/Q866 对"黄色小块"的同一口径（紫色块右侧 r8c1=9、r9c1=10），上方者为 9（row8）；另一口径按像素纯黄(255,255,0)小块 3(r2,c1-2)/10(r9,c1)/17(r17,c0)，最靠上为 3。证据不硬，标 low |
| Q401 | 041 [图](files/images/041.png) | high | 13 | 8 | 请给出该表可见主表的列数；如果图片基本为空则填写 0。 | [有备选] 041 Table1 可见主表列数 8（Subjects+Mask+3 接触面积+3 最大力）；若整幅四指标块合并计 14 列 |
| Q11 | 002 [图](files/output_images/002/embedded01.jpg) | high | 10 | 18 | 非流动资产有几项 | Table1 非流动资产明细r17-r34（不含标题r16与合计r35） |
| Q12 | 002 [图](files/output_images/002/embedded01.jpg) | high | 8 | 13 | 流动负债有几项 | Table2 流动负债明细r2-r14（不含标题r1与合计r15） |
| Q29 | 006 [图](files/images/006.jpg) | high | -3713312.6599999983 | -3713312.66 | 应收账款表，5年以上账款，本期变动是多少？ (hint: 应收账款表) | Table2 r6：13470966.56 − 17184279.22 |
| Q64 | 008 [图](files/images/008.jpg) | high | 956363.0199999996 | 956363.02 | 关键管理人员薪酬本期比上期减少多少？ (hint: 关联租赁情况) | Table3 r1：6087088.05 − 5130725.03（hint 标错表，实为关键管理人员薪酬） |
| Q101 | 011 [图](files/images/011.jpg) | high | 2 | 6 | 请给出该表可见主表的列数；如果图片基本为空则填写 0。 (hint: Course Outline) | extract 说明：主表可见列数 6（col0 字段名 + trial/学时48/学分3） |
| Q131 | 014 [图](files/images/014.jpg) | high | 4 | 2 | 请给出该表可见主表的列数；如果图片基本为空则填写 0。 (hint: Lot No.1 sewing and ironing machines) | Table1 col_count=2（字段名 \| 取值） |
| Q141 | 015 [图](files/images/015.jpg) | high | 4 | 2 | 请给出该表可见主表的列数；如果图片基本为空则填写 0。 (hint: Circular Coil and Electric Fan) | Table1 col_count=2；Table2 为 3 列（主表按 Table1） |
| Q151 | 016 [图](files/images/016.jpg) | high | 4 | 2 | 请给出该表可见主表的列数；如果图片基本为空则填写 0。 (hint: Photoelectric and Leads Set) | Table2/Table3 正文两列；Table1(上页续表)最细 3 列 |
| Q174 | 018 [图](files/images/018.jpg) | high | 10.2 | 10200 | 请提取“Teatro principal 消耗”对应的值。 (hint: Datos de consumo estimado) | Table4 r2c2，原图 10.200 litros（点号为千分位） |
| Q175 | 018 [图](files/images/018.jpg) | high | 16 | 16000 | 请提取“Casa Consistorial 消耗”对应的值。 (hint: Datos de consumo estimado) | Table4 r12c2（920.03 Casa Consistorial） |
| Q176 | 018 [图](files/images/018.jpg) | high | 10 | 10000 | 请提取“Nuevas oficinas 消耗”对应的值。 (hint: Datos de consumo estimado) | Table4 r13c2（920.03 Nuevas oficinas） |
| Q214 | 022 [图](files/images/022.png) | high | 9440 | 12884 | 请提取“2011-12 Total assets”对应的值。 (hint: Statement of financial position) | Table1 r13c1（Total assets × Estimated actual 2011-12） |
| Q219 | 023 [图](files/images/023.png) | high | 50.2 | 36.6 | 就诊次数最多的城市，患病率是多少？ (hint: Malaria indicators by area) | 023 Table1: Visits列(col2)最大值6652在Area10(row10)，同行Malaria prevalence(col7)=36.6 |
| Q221 | 023 [图](files/images/023.png) | high | 8 | 9 | 请给出该表可见主表的列数；如果图片基本为空则填写 0。 (hint: Malaria indicators by area) | 023 Table1 col_count=9，单行表头无合并 |
| Q331 | 034 [图](files/images/034.png) | high | 4 | 5 | 请给出该表可见主表的列数；如果图片基本为空则填写 0。 (hint: 员工工作信息表) | 主表 Table1 员工基本信息 col_count=5（col4 为头像列） |
| Q371 | 038 [图](files/images/038.png) | high | 7 | 6 | 请给出该表可见主表的列数；如果图片基本为空则填写 0。 | 038 Table1（主表）row0 Factor 跨2列+Levels 跨4列，按最细一层计 6 列；扁平化 Table2 为 7 列（多行号列） |
| Q381 | 039 [图](files/images/039.png) | high | 4 | 6 | 请给出该表可见主表的列数；如果图片基本为空则填写 0。 | 039 Table1 两个模型组各跨2列，按最细一层计 6 列 |
| Q385 | 039 [图](files/images/039.png) | high | 0 | 0.017 | 请提取“Gender female coefficient”对应的值。 | 039 Table1 r4c2（Gender Female versus male 行 Coefficient） |
| Q436 | 045 [图](files/images/045.jpg) | high | 90.10 | 90.1 | 请提取“PubTabNet TabStructNet TEDS”对应的值。 (hint: FinTabNet and PubTabNet results) | 045 Table1 PubTabNet组 r8 TabStructNet [31] 行 TEDS 列（c3） |
| Q437 | 045 [图](files/images/045.jpg) | high | 95.10 | 95.1 | 请提取“PubTabNet FLAG-Net TEDS”对应的值。 (hint: FinTabNet and PubTabNet results) | 045 Table1 PubTabNet组 r9 FLAG-Net [20] 行 TEDS 列（c3） |
| Q451 | 047 [图](files/images/047.jpg) | high | 7 | 9 | 请给出该表可见主表的列数；如果图片基本为空则填写 0。 | 047 Table1 col_count=9（姓名/雅资/性别/男/民族/汉/出生日期/1992.5 + 最右空白照片栏rowspan=4）；不计空白照片栏则8 |
| Q521 | 055 [图](files/images/055.jpg) | high | 11 | 13 | 请给出该表可见主表的列数；如果图片基本为空则填写 0。 (hint: 套餐表) | 055 Table1 col_count=13（套餐/处理器/内存/固态硬盘1/固态硬盘2/机械盘1/机械盘2/系统/屏幕/显卡/显存/价格/活动价） |
| Q541 | 057 [图](files/images/057.jpg) | high | 4 | 5 | 请给出该表可见主表的列数；如果图片基本为空则填写 0。 (hint: 芯片公司薪酬图表) | 057 Table1 col_count=5（公司名列/年份列/CEO总薪酬/人均工资/人均奖金） |
| Q581 | 061 [图](files/images/061.jpg) | high | 62.89 | 73.29 | 请从 61.pdf 的“Table 12 中文功能写作评估”中提取：Email & Letter (邮件书信) 的 DS%。 (hint: Table 12 中文功能写作评估) | Table 12 Email & Letter r5c6 DS%，属 Internal Evaluation 列组 |
| Q583 | 061 [图](files/images/061.jpg) | high | 71 | 68 | 请从 61.pdf 的“Table 12 中文功能写作评估”中提取：Everyday Writing 中 Reflection 的 DS win。 (hint: Table 12 … | Table 12 Everyday Writing 组 Reflection r23c3 DS win；脚本草稿 54 落在 r21c3（Congratulatory）为错行 |
| Q588 | 061 [图](files/images/061.jpg) | high | 1315 | 642 | 请计算 Media Writing 的 Subtotal 中 DS win 与 Gem win 的合计。 (hint: Table 12 中文功能写作评估) | Table 12 Media Writing Subtotal r20c3 DS win 386 + r20c4 Gem win 256 = 642（Internal Evaluation 列组） |
| Q591 | 062 [图](files/images/062.jpg) | high | 53.49 | 26.67 | 请从 62.pdf 的“Table 13 中文创意写作评估”中提取：Lyrics (歌词) 的指令遵循 DS%。 (hint: Table 13 中文创意写作评估) | Table 13 Lyrics (歌词) r12c5 = 指令遵循组 DS%；写作质量组 DS% 在 r12c11=53.33 |
| Q593 | 062 [图](files/images/062.jpg) | high | 82.14 | 76.79 | 请从 62.pdf 的“Table 13 中文创意写作评估”中提取：Writing Style (文笔) 的写作质量 DS%。 (hint: Table 13 中文创意写作评估) | Table 13 Writing Style (文笔) r9c11 = 写作质量组 DS%；指令遵循组 DS% 在 r9c5=72.32 |
| Q594 | 062 [图](files/images/062.jpg) | high | 67.25 | 52.17 | 请从 62.pdf 的“Table 13 中文创意写作评估”中提取：General Narrative (泛记叙文) 的指令遵循 Gem%。 (hint: Table 13 中文创… | Table 13 General Narrative (泛记叙文) r15c6 = 指令遵循组 Gem%；写作质量组 Gem% 在 r15c12=34.78 |
| Q596 | 062 [图](files/images/062.jpg) | high | 310 | 515 | 请计算 Fiction 的写作质量 DS win 与 Gem win 的差值。 (hint: Table 13 中文创意写作评估) | 写作质量组 DS r2c8 672 − 写作质量组 Gem r2c9 157 = 515；脚本草稿 349 用了指令遵循组 DS r2c2 504，属跨组错配 |
| Q663 | 069 [图](files/remaining/069.jpg) | high | 72.4 | 75.9 | 请从 69.pdf 的“Table 1 SQA perturbation results”中提取：TABLEFORMERLARGE inter 的 Before ALLd。 (hi… | Table1 TABLEFORMERLARGE inter r13 Before ALLd c3=75.9（ALLd列另一数值74.5属Liu et al. r5） |
| Q700 | 073 [图](files/remaining/073.jpg) | high | 15 | 13 | 请从 73.pdf 的“表2（续）”中一共分析了多少种材料 | 表2（续）数据行 TB5–TB17 共 13 行（row_count 17 − 表头 4 行） |
| Q733 | 076 [图](files/images/076.jpg) | high | 100 | -100 | 请从 76.jpg 的“Simple Income Statement”中提取：Total Cost of Goods Sold (COGS)。 (hint: Simple Inc… | 076 r8 Total COGS: c1="(100)" → 括号转负号 -100（-(50)-(50)） |
| Q740 | 077 [图](files/images/077.jpg) | high | 7523196 | 7804784 | 请从 77.pdf 的“Monster Beverage consolidated financial statements”中提取：Balance Sheets 中 2021 T… | 077 Table1 r16 Total Assets c1(2021)=7804784；分项合计勾稽通过 |
| Q741 | 077 [图](files/images/077.jpg) | high | 740880 | 749988 | 请从 77.pdf 的“Monster Beverage consolidated financial statements”中提取：Balance Sheets 中 2020 T… | 077 Table1 r25 Total current liabilities c2(2020)=749988；六项之和勾稽通过 |
| Q742 | 077 [图](files/images/077.jpg) | high | 5541357 | 5541352 | 请从 77.pdf 的“Monster Beverage consolidated financial statements”中提取：Income Statement 中 2021… | 077 Table2 r1 NET SALES c1(2021)=5541352；减 COST OF SALES 得 r3 GROSS PROFIT 3108513 |
| Q744 | 077 [图](files/images/077.jpg) | high | 1555747 | 1155741 | 请从 77.pdf 的“Monster Beverage consolidated financial statements”中提取：Cash Flows 中 2021 Net c… | 077 Table3 r22 Net cash provided by operating activities c1(2021)=1155741；全列逐项加总勾稽通过 |
| Q745 | 077 [图](files/images/077.jpg) | high | 707039 | 797957 | 请从 77.pdf 的“Monster Beverage consolidated financial statements”中提取：Cash Flows 中 2019 CASH … | 077 Table3 r39 CASH AND CASH EQUIVALENTS, end of year c3(2019)=797957；637513+160444 勾稽通过 |
| Q746 | 077 [图](files/images/077.jpg) | high | 1712257 | 1602068 | 请计算 2021 Total Assets 与 2020 Total Assets 的差值。 (hint: Monster Beverage consolidated financ… | 077 Table1 r16：7804784(2021)-6202716(2020)=1602068 |
| Q747 | 077 [图](files/images/077.jpg) | high | 3098518 | 3108513 | 请计算 2021 NET SALES 减 2021 COST OF SALES。 (hint: Monster Beverage consolidated financial st… | 077 Table2 r1-r2：5541352-2432839=3108513，与 r3 GROSS PROFIT 一致 |
| Q767 | 079 [图](files/images/079.png) | high | 1640 | 1642 | 请计算 2015-2017 三年 Cash paid for income taxes 合计。 (hint: Amazon consolidated statements of c… | 079 r37 Cash paid for income taxes, net of refunds：273+412+957=1642 |
| Q773 | 080 [图](files/images/080.png) | high | 295351 | 295951 | 请从 80.png 的“Historical Results financial statements”中提取：2016 Total Assets。 (hint: Historic… | 080 Table1 row20 "Total Assets" col5(2016)=295951=35671+260280 |
| Q776 | 080 [图](files/images/080.png) | high | 98536 | 99736 | 请计算 2017 Revenue 减 2017 COGS。 (hint: Historical Results financial statements) | 080 Table1 2017 Revenue 158311 - 2017 COGS 58575 = 99736（与 row4 Gross Profit 2017 吻合） |
| Q777 | 080 [图](files/images/080.png) | high | 13839 | 13239 | 请计算 2013 Closing Cash Balance 与 2012 Closing Cash Balance 的差值。 (hint: Historical Results f… | 080 Table1 row45 Closing Cash Balance：2013 181210 - 2012 167971 = 13239（与 row43 Net Increase in Cash 2013 吻合） |
| Q818 | 084 [图](files/images/084.png) | high | 200 | 205 | 请计算 Ortho-Dichlorobenzene 的 Pack size 与 Ethoxylated Fatty Acid 的 Pack size 合计。 (hint: Cata… | 084 Table1 col8 Pack size：Ortho-Dichlorobenzene 105.00(row10) + Ethoxylated Fatty Acid 100.00(row11) = 205 |
| Q827 | 085 [图](files/images/085.png) | high | 33751.56 | 33761.56 | 请计算 Formosa 汇总行 Sold Europe 与 Sold Asia 合计。 (hint: Production and distribution) | 085 Table1 Formosa r6：Sold Europe 15712.75 + Sold Asia 18048.81 = 33761.56（注意 LG Chem. Sold Europe=129406.7 为可疑值，本题不用） |
| Q875 | 090 [图](files/images/090.png) | high | 8 | 9 | 请从 90.png 的“merged-cell spreadsheet example”中提取：可见总行数。 (hint: merged-cell spreadsheet exam… | 图中完整可见行 1-9 共 9 行（第10行仅露边缘未计入）；JSON row_count=10 含列标行 |
| Q891 | 092 [图](files/images/092.jpg) | high | 1600000 | 16000000 | 请从 92.jpg 的“Funnel management plan conversion rates”中提取：2016-17 行 Annual Target。 (hint: Fu… | 2016-17 行 r6c1 ANNUAL TARGET |
| Q896 | 092 [图](files/images/092.jpg) | high | 8750000 | 8999997.75 | 请计算 Rework 行 Contracts Generated per Month 与 Avg Target per Month 的乘积。 (hint: Funnel manag… | Rework col9 6.75 × col11 1333333=8999997.75（6.75=8×90%✓，1333333=16000000/12✓） |

### 2.4 文本题（136 条）

| 题号 | 文档 | 置信 | 旧值（67.7） | 当前值（73.7） | 问题 | 复核点/备注 |
|---|---|---|---|---|---|---|
| Q109 | 012 [图](files/images/012.jpg) | low | Co-Scholastic Achievement | (B) Co- Scholastic Achievement | 该文件中主表或主区域的标题是什么？ (hint: Co-Scholastic Achievement) | [low][有备选] extract 其他文字：Table 1 上方小节标题逐字为「(B) Co- Scholastic Achievement :」；是否需去括号编号与冒号不确定 |
| Q112 | 012 [图](files/images/012.jpg) | low | Course of Study | 序号 | 请给出该表可见主表的最左侧的表头或字段名是什么？ (hint: Co-Scholastic Achievement) | [low][有备选] Table 1 无表头行（表头行数0），最左列仅为序号 1–9，按 extract 列语义写作「序号」；若指 Table 2/3/4 则为「Course of Study」 |
| Q113 | 012 [图](files/images/012.jpg) | low | Remarks | 证书要求 | 请给出该表可见主表的最右侧的表头或字段名是什么？ (hint: Co-Scholastic Achievement) | [low][有备选] 同上：Table 1 最右列为证书要求（值均为 Attach copy of certificate）；若指 Table 2/3/4 则为「Remarks」 |
| Q120 | 013 [图](files/images/013.jpg) | low | Arabic/English | 阿拉伯语+英语 | 该表主要使用哪种语言或语言组合？ (hint: Air conditioner specification) | [low][有备选] 013extract 其他文字：表内全英文、仅表上方阿拉伯语标题；若按正文口径应为 英语 |
| Q133 | 014 [图](files/images/014.jpg) | low | Each | Lock stitch | 该表最右侧的表头或字段名是什么？ (hint: Lot No.1 sewing and ironing machines) | [low][有备选] extract 指定 Q133=Table1 r1c1，但右列本身无独立表头（备选 Warranty r15c0） |
| Q153 | 016 [图](files/images/016.jpg) | low | Specification value (rightmost column) | Component & Specification | 该表最右侧的表头或字段名是什么？ (hint: Photoelectric and Leads Set) | [low][有备选] 取值列无独立表头文字；跨列标题 Table2 r1c0（备选：续表标签列 Capacitors r2c1） |
| Q156 | 016 [图](files/images/016.jpg) | low | Banana plugs, Flexible leads, Double (PVC) covered | ["Banana plugs.","Flexible leads.","Double (PVC) covered."] | 请提取“Leads Set 组成”对应的值。 (hint: Photoelectric and Leads Set) | [low][有备选] Table3 r2c1/r3c1/r4c1（字段 Leads Set）；若按 r6「set of (9) pieces consist of」口径则为 (25)/(50)/(100) cm 三种长度 |
| Q297 | 030 [图](files/images/030.png) | low | 15. auguste | najneskôr 30 dní pred uvedením zariadenia výrobcu elektriny do prevádzky | 请提取“第三条期限”对应的值。 (hint: Povinnosti výrobcu) | [low][有备选] 030 r3c0 含两个时间条件：「uvedených do prevádzky po 15. auguste」与「najneskôr 30 dní pred uvedením …」；取作为期限的那句，extract 备注亦并列两者，口径不确定 |
| Q374 | 038 [图](files/images/038.png) | low | 25-35 | ["25", "30", "35"] | 请提取“Temperature levels”对应的值。 | [low][有备选] 038 Table1 r2c3–c5（−1/0/1 三水平）；Levels 组另含 Range 列 25–35，若计入则为 ["25–35","25","30","35"] |
| Q403 | 041 [图](files/images/041.png) | low | Maximum mean pressure (kPa) | Maximum force (N) | 该表最右侧的表头或字段名是什么？ | [low][有备选] 041 Table1 r0c5（跨3列，本表最右指标组）；最右列叶子表头为 C；若以整幅图下半 Table2 为准则最右组为 Maximum mean pressure (kPa) |
| Q419 | 044 [图](files/images/044.jpg) | low | 标段（包）编号 | 中标项目表 | 该文件中主表或主区域的标题是什么？ (hint: 中标项目表) | [low][有备选] 044 Table1；图内无caption（上下均无标题/表号，外框完整），取tests.md hint名；若gold要求图内原文则取不到 |
| Q470 | 049 [图](files/images/049.jpg) | low | 中文 | 中文为主，含英文 | 该表主要使用哪种语言或语言组合？ | [low][有备选] 049 extract 其他文字：中文为主，商品名称/介绍含 NIKE SB COACHES、Nike Shield 等英文品牌技术名；语言组合表述口径不确定 |
| Q479 | 051 [图](files/images/051.jpg) | low | 项号 商品编号 商品名称及规格型号 数量及单位 单价/总价/币制 原产国（地区） 最终目的国（地区） 境内货源地 征免 | ["特殊关系确认：否","价格影响确认：否","支付特许权使用费确认：否","自报自缴："] | 最后一个表格的表头是什么？ | [low][有备选] 051 Table3（最后一个表格）row0 四个表头单元格原样；若只取字段名则去掉「：否」 |
| Q480 | 051 [图](files/images/051.jpg) | low | 中文 | 简体中文为主，含英文和数字 | 该表主要使用哪种语言或语言组合？ | [low][有备选] 051 extract 其他文字（Q480）：简体中文，含 FOB、ROSSINKA、84818090.00；组合口径不确定 |
| Q490 | 052 [图](files/images/052.jpg) | low | 中文 | 简体中文为主，夹带英文与数字 | 该表主要使用哪种语言或语言组合？ | [low][有备选] 052 extract：简体中文，夹 SOUTH MANILA, PHILIPPINES / PALLETS / CIF / USD；组合口径不确定 |
| Q502 | 053 [图](files/images/053.jpg) | low | Nutrition Facts | Serving Size | 该表最左侧的表头或字段名是什么？ (hint: Nutrition Facts) | [low][有备选] 053 无独立表头行；左列 c0 首个字段名 r1c0（extract 称左列为字段名/营养素名一列，备选 r0c0 标题 Nutrition Facts） |
| Q503 | 053 [图](files/images/053.jpg) | low | Amount Per Serving | % Daily Value | 该表最右侧的表头或字段名是什么？ (hint: Nutrition Facts) | [low][有备选] 053 右列 c1 无表头；r12 整行「% Daily Value」为含量列口径标题（备选 Amount Per Serving r3、或首个取值 About 1/4 cup (7g)） |
| Q625 | 065 [图](files/remaining/065.jpg) | low | 6.5-7.0元 | 6.50 - 7.00 元 | 请从 65.pdf 的“盈利预测和财务指标”中提取：合理估值区间。 (hint: 盈利预测和财务指标) | [low][有备选] 值不在 Table1，取自065 Table2 基础数据 r2c1「合理估值」（hint 指向盈利预测表，表选择靠推断；文字层为 6.50-7.00元，空格为第一遍可读写法） |
| Q704 | 073 [图](files/remaining/073.jpg) | low | ["2.5~3.5","2.5~3.5","2.5~3.5","2.5~3.5","2.5~3.5","3.5~4.5","2.5~3.5","4.5~5.5","2.5~3.5","2.5~3.5","-",… | 2.5~3.5、2.6~3.4、—、2.5~3.5、3.0~4.0、2.5~3.5、—、—、3.0~4.5、—、3.5~4.5、2.5~3.5、3.5~5.5 | 请从 73.pdf 的“表2（续）”中提取：表格中的 Al 列单元格内容。 | [low][有备选] 列组「主要成分」下子列 Al（c3）TB5→TB17 共 13 格、按行序以「、」连接（题型为 string，非数组）；若 gold 只要表头文本则为「Al」，若要求杂质组需另计（本表 Al 只在「主要成分」组出现一次） |
| Q708 | 073 [图](files/remaining/073.jpg) | low | Cr | Nb | 请从 73.pdf 的““表2（续）”中TB14中含量最多的元素？ | [low][有备选] TB14（Ti-45Nb）列组「主要成分」下子列 Nb（c9）=42.0~47.0 为唯一大值元素；但同组 Ti 列（c2）为「余量」（约 53%~58%），若把「余量」计入则含量最多的是 Ti——两种结果：计入=Ti、不计入=Nb |
| Q710 | 074 [图](files/images/074.jpg) | low | #123456789 | 123456789 | 请从 74.jpg 的“A complex table invoice”中提取：Invoice 编号。 (hint: A complex table invoice) | [low][有备选] row0 合并格（col0 colspan=3）原文为「Invoice #123456789」；题问「编号」故取纯数字，若 gold 要求原样整格文本则为「Invoice #123456789」（或 #123456789） |
| Q890 | 092 [图](files/images/092.jpg) | low | Debashit Mukherjee | Debaljit Mukherjee | 请从 92.jpg 的“Funnel management plan conversion rates”中提取：Account Manager。 (hint: Funnel man… | [low][有备选] r1 col3-col12 即 Account Manager 标签格的取值；若题目只要标签本身则答案为 "Account Manager" |
| Q130 | 014 [图](files/images/014.jpg) | low | Arabic/English | 阿拉伯语+英语 | 该表主要使用哪种语言或语言组合？ (hint: Lot No.1 sewing and ironing machines) | [low] 014extract 语言行：标题行阿拉伯语、表格正文全英语；按正文口径可为 英语 |
| Q240 | 025 [图](files/images/025.png) | low | 36% | 36 | 住宅客户中，Inland 地区选择“Never”的比例是多少？ | [low] 025 r9"Never" Residential Inland r9c1原文存为"36"(该行其余格亦无%)，如按百分比读为36% |
| Q333 | 034 [图](files/images/034.png) | low | 从事职业 | 姓名拼音 | 该表最右侧的表头或字段名是什么？ (hint: 员工工作信息表) | [low] Table1 字段名分布在 col0 与 col2，最右侧字段名列首格 r0c2；col4 为无文字头像 |
| Q375 | 038 [图](files/images/038.png) | low | 4-8 | ["4", "6", "8"] | 请提取“pH levels”对应的值。 | [low] 038 Table1 r3c3–c5；同上未计入 Range 列 4–8 |
| Q376 | 038 [图](files/images/038.png) | low | 4-8 | ["4", "6", "8"] | 请提取“Initial dye concentration levels”对应的值。 | [low] 038 Table1 r4c3–c5；同上未计入 Range 列 4–8 |
| Q377 | 038 [图](files/images/038.png) | low | 50-150 | ["50", "100", "150"] | 请提取“Mesh size levels”对应的值。 | [low] 038 Table1 r5c3–c5；同上未计入 Range 列 50–150 |
| Q383 | 039 [图](files/images/039.png) | low | Bootstrap SE | Utility decrement associated with moderate AD health state | 该表最右侧的表头或字段名是什么？ | [low] 039 Table1 r0c4（跨2列，最右组表头）；最右列叶子表头为 Bootstrap SE* |
| Q392 | 040 [图](files/images/040.png) | low | Gender | Control N = 938 N | 该表最左侧的表头或字段名是什么？ | [low] 040 Table1 r0c1（图中竖排三行 Control / N = 938 / N）；第 0 列（行名称列）表头为空，故取最左侧非空表头 |
| Q429 | 045 [图](files/images/045.jpg) | low | FinTabNet | FinTabNet and PubTabNet results | 该文件中主表或主区域的标题是什么？ (hint: FinTabNet and PubTabNet results) | [low] 045 Table1；图片本身无caption行，仅有FinTabNet/PubTabNet两个分组标题行，取tests.md hint（论文表题写法） |
| Q440 | 046 [图](files/images/046.jpg) | low | 中文和英文 | 中英双语 | 该表主要使用哪种语言或语言组合？ | [low] 046 Table1 字段名均为「English 中文」并列（如Vehicle department 用车部门），gold措辞可能为中英文/中英混合 |
| Q520 | 055 [图](files/images/055.jpg) | high | 中文 | 中文为主，夹带英文/型号与单位 | 该表主要使用哪种语言或语言组合？ (hint: 套餐表) | [有备选] 055 extract 语言项原文「简体中文为主，夹带英文/型号与单位（DDR4、ECC、i7-8750H、P2000、G 等）」；若 gold 为短口径可能写作「中文」或「中英混合」 |
| Q688 | 071 [图](files/remaining/071.jpg) | high | 杂质, 不大于 | 杂质，不大于 | 请找出该页表头中横跨 Fe、C、N、H、O 的上级栏目名称。 | [有备选] 第 1 行列组名（r1c18，colspan=7 覆盖 col18–24，其中 Fe C N H O 为 col18–22）；若按 colspan=5 口径其覆盖恰为 Fe…O，答案文本不变 |
| Q54 | 007 [图](files/images/007.jpg) | high | 房屋及建筑物 | 管网设备 | 固定资产期末账面价值最高的资产类别是什么？ (hint: 固定资产情况表) | Table3 r27 期末账面价值最大：管网设备429265075.91 > 机器设备224837402.61 > 房屋161545571.17 |
| Q73 | 010 [图](files/images/010.png) | high | 产品开发推进 | 产品开发推进；完成可运行版本；成果：产品原型v2.0 | Day 4 上午 9:30-12:00 的任务是什么？ | Table1 r2c4（Day4 × 9:30\|12:00）单元格原样 |
| Q87 | 010 [图](files/images/010.png) | high | AI应用商业探索 | AI应用商业探索；PBI+实地走访获取真实用户反馈；BP模块：Problem | Day 2 上午 9:30-12:00 的任务是什么？ | Table1 r2c2 单元格原样 |
| Q88 | 010 [图](files/images/010.png) | high | Business | BP模块：Business | Day 5 上午 9:30-12:00 的 BP 模块是什么？ | Table1 r2c5 末段蓝标签 |
| Q96 | 010 [图](files/images/010.png) | high | 产品原型v2.0 | 成果：产品原型v2.0 | Day 4 上午 9:30-12:00 的成果标签是什么？ | Table1 r2c4 末段绿色标签 |
| Q100 | 011 [图](files/images/011.jpg) | high | 中文/英文 (Chinese/English) | 中英文双语 | 该表主要使用哪种语言或语言组合？ (hint: Course Outline) | extract 其他文字：中文+英文双语对照，字段名均为「中文（English）」形式 |
| Q102 | 011 [图](files/images/011.jpg) | high | 课程代码/Course Code | 课程代码（Course Code） | 该表最左侧的表头或字段名是什么？ (hint: Course Outline) | Table1 r1c0，首个字段名单元格 |
| Q103 | 011 [图](files/images/011.jpg) | high | 学分/Credits | 学分（Credits） | 该表最右侧的表头或字段名是什么？ (hint: Course Outline) | Table1 r1c5，第1行最右字段名（extract 亦明确） |
| Q110 | 012 [图](files/images/012.jpg) | high | English | 英文 | 该表主要使用哪种语言或语言组合？ (hint: Co-Scholastic Achievement) | extract 其他文字：全部为英文（无中文），含 NCC/NSS/SGFI/TGT/B.Sc/B.A 缩写 |
| Q116 | 012 [图](files/images/012.jpg) | high | NCC C / B / A Certificate | NCC 'C' / 'B' / 'A' Certificate | 请提取“NCC 项目”对应的值。 (hint: Co-Scholastic Achievement) | Table1 r3c1（序号4 行） |
| Q119 | 013 [图](files/images/013.jpg) | high | مواصفات المجموعة الثانية / Air condition 2 ton | Air conditioner specification | 该文件中主表或主区域的标题是什么？ (hint: Air conditioner specification) | 文档级标题(与 hint 一致)；图内仅有阿拉伯语抬头 المواصفات المجموعة الثانية，表内无英文总标题 |
| Q126 | 013 [图](files/images/013.jpg) | high | 不可以/No | No | 室外机在17度可以制冷么？ (hint: Air conditioner specification) | Table1 r6c2 Outdoor unit → 制冷 r6c3 (18)C°-(55)C°，17C° 低于下限 18C°（制热 r6c4 为 (-7)C°-(30)C°） |
| Q129 | 014 [图](files/images/014.jpg) | high | Lot No.1 | Lot No.1 sewing and ironing machines | 该文件中主表或主区域的标题是什么？ (hint: Lot No.1 sewing and ironing machines) | 文档级标题(与 hint 一致)；页内抬头 «خامس: المواصفات الفنية» + «Lot No.1» |
| Q132 | 014 [图](files/images/014.jpg) | high | Item description/specification field (leftmost specification label) | Stitch type | 该表最左侧的表头或字段名是什么？ (hint: Lot No.1 sewing and ironing machines) | Table1 r1c0 |
| Q139 | 015 [图](files/images/015.jpg) | high | Circular Coil / Conical Conductor / Electric Fan | Circular Coil and Electric Fan | 该文件中主表或主区域的标题是什么？ (hint: Circular Coil and Electric Fan) | 文档级标题(与 hint 一致)；图内无页面总标题，仅三个 Item 子表 |
| Q140 | 015 [图](files/images/015.jpg) | high | English | 英语 | 该表主要使用哪种语言或语言组合？ (hint: Circular Coil and Electric Fan) | 015extract 语言行；三表正文全英语 |
| Q142 | 015 [图](files/images/015.jpg) | high | Item No | No. Of Turns | 该表可见主表最左侧的表头或字段名是什么？ (hint: Circular Coil and Electric Fan) | Table1 r2c0 正文首个字段名（表头带为 Item No/Item Name） |
| Q147 | 015 [图](files/images/015.jpg) | high | 不对/No | No | Circular Coil 含有铝，这个表述对么？ (hint: Circular Coil and Electric Fan) | Table1 r3c1 Turns Material = Copper.；Aluminum 只出现在 Table2 r3c2（Conical Conductor） |
| Q149 | 016 [图](files/images/016.jpg) | high | Photoelectric effect apparatus with solar cell / Leads Set (Banana) | Photoelectric and Leads Set | 该文件中主表或主区域的标题是什么？ (hint: Photoelectric and Leads Set) | 文档级标题(与 hint 一致) |
| Q150 | 016 [图](files/images/016.jpg) | high | English | 英语 | 该表主要使用哪种语言或语言组合？ (hint: Photoelectric and Leads Set) | 016extract 语言行 |
| Q157 | 016 [图](files/images/016.jpg) | high | Copper | Copper. | 请提取“Leads Set 材质”对应的值。 (hint: Photoelectric and Leads Set) | Table3 r5c0 Material → r5c1 Copper. |
| Q160 | 017 [图](files/images/017.jpg) | high | English | 英语 | 该表主要使用哪种语言或语言组合？ (hint: Overall Rankings by District) | 017extract 语言行 |
| Q220 | 023 [图](files/images/023.png) | high | English | 英文 | 该表主要使用哪种语言或语言组合？ (hint: Malaria indicators by area) | 023 extract「其他文字」语言：英文(English)，表头/数值均英文 |
| Q230 | 024 [图](files/images/024.png) | high | English | 英文 | 该表主要使用哪种语言或语言组合？ (hint: Services performed and frequency) | 024 extract 语言：英文(English) |
| Q246 | 025 [图](files/images/025.png) | high | Small commercial customers | Small Commercial Customers | 对于“Don’t know/Refused”，住宅客户和小型商业客户的 Total，哪类客户更高？ | 025 r10 Don't know/Refused：Residential Total c3=2 < Small Commercial Total c6=4 |
| Q250 | 026 [图](files/images/026.png) | high | English | 英文 | 该表主要使用哪种语言或语言组合？ | 026 extract：语言英文(English)，无其他语言混排 |
| Q260 | 027 [图](files/images/027.jpg) | high | Chinese and English | 中英混合 | 该表主要使用哪种语言或语言组合？ (hint: OCR benchmark table) | 027 extract：模型名/基准名为英文，类别标签(OCR专项/通用大模型、文档解析等)为中文 |
| Q263 | 027 [图](files/images/027.jpg) | high | GPT-5.2-20 25-12-11 | GPT-5.2-2025-12-11 | 该表最右侧的表头或字段名是什么？ (hint: OCR benchmark table) | 027 表头最右 r0c7="GPT-5.2-2025-12-11" |
| Q270 | 028 [图](files/images/028.jpg) | high | Chinese | 中文为主，含少量英文 | 该表主要使用哪种语言或语言组合？ (hint: 学期课程表) | 028 extract 其他文字：语言 中文为主，课程名含 windows 等英文技术词 |
| Q277 | 028 [图](files/images/028.jpg) | high | windows网络服务搭建配置与管理 (1-15周) | windows网络服务搭建配置与管理(1-15周) | 请提取“星期一第一二节”对应的值。 (hint: 学期课程表) | 028 Table1 r1c1 与 r2c1 文本相同（星期一第1、2节），extract 未合并故两格同值 |
| Q280 | 029 [图](files/images/029.png) | high | Norwegian | 挪威语 | 该表主要使用哪种语言或语言组合？ | 029 extract：挪威语（Norsk），含少量英文借词 Engelsk，无中文 |
| Q295 | 030 [图](files/images/030.png) | high | vrátiť prevádzkovateľovi regionálnej distribučnej sústavy doplatok | vrátiť | 请提取“第一条义务关键词”对应的值。 (hint: Povinnosti výrobcu) | 030 r1c0「1. vrátiť prevádzkovateľovi …」首句动词 |
| Q296 | 030 [图](files/images/030.png) | high | predložiť PDS potvrdenie o pôvode vyrobenej elektriny | predložiť | 请提取“第二条义务关键词”对应的值。 (hint: Povinnosti výrobcu) | 030 r2c0「2. predložiť PDS potvrdenie o pôvode …」首句动词 |
| Q310 | 032 [图](files/images/032.jpg) | high | 中文 | 简体中文 | 该表主要使用哪种语言或语言组合？ (hint: Excel测试成绩单) | 032 extract：表头与数据均中文，分数为阿拉伯数字 |
| Q314 | 032 [图](files/images/032.jpg) | high | 张明 | 江凤 | 请提取“第一名学生”对应的值。 (hint: Excel测试成绩单) | 032 分数列最大值 93 在 r7，姓名=江凤（计应9班） |
| Q317 | 032 [图](files/images/032.jpg) | high | 江飞 | 江凤 | 请提取“最高分姓名”对应的值。 (hint: Excel测试成绩单) | 032 r7c1，对应 r7c4=93 |
| Q320 | 033 [图](files/images/033.jpg) | high | 中文 | 简体中文 | 该表主要使用哪种语言或语言组合？ (hint: 不动产权信息表) | 033extract 其他文字「语言：简体中文」 |
| Q330 | 034 [图](files/images/034.png) | high | 中文 | 简体中文 | 该表主要使用哪种语言或语言组合？ (hint: 员工工作信息表) | 其他文字「简体中文为主，夹带英文/拼音」，取主要语言 |
| Q340 | 035 [图](files/images/035.png) | high | 英语 | 英文 | 该表主要使用哪种语言或语言组合？ (hint: Markup format comparison) | 其他文字「语言：英文」 |
| Q345 | 035 [图](files/images/035.png) | high | AsciiDoc, MDX | ["AsciiDoc","MDX"] | 请提取“Full document control 不支持工具”对应的值。 (hint: Markup format comparison) | r2c4、r2c5 为 ❌ |
| Q350 | 036 [图](files/images/036.jpg) | high | 中文/英语 | 简体中文 | 该表主要使用哪种语言或语言组合？ | 其他文字「简体中文为主，并夹带英文/拼音」，取主要语言 |
| Q356 | 036 [图](files/images/036.jpg) | high | 是 | 否 | 请提取“是否含多级表头”对应的值。 | 其他文字「多级表头：无」 |
| Q360 | 037 [图](files/images/037.jpg) | high | 中文 | 简体中文 | 该表主要使用哪种语言或语言组合？ (hint: 课程表) | 其他文字「语言：简体中文」 |
| Q370 | 038 [图](files/images/038.png) | high | 英语 | 英文 | 该表主要使用哪种语言或语言组合？ | 038 全文档语言：Table1–4 全为英文（extract「文档语言：英文」） |
| Q373 | 038 [图](files/images/038.png) | high | 1 | Levels | 该表最右侧的表头或字段名是什么？ | 038 Table1 r0c2（跨4列）；第1行最右字段名为 1 |
| Q379 | 039 [图](files/images/039.png) | high | 不正确 | No | 随着收入从 $20-40K 增加到 $80K+，其对“自我评估当前健康状况”的正面影响（系数）呈现持续下降的趋势，是否正确 | 039 Table1 c2 收入四档系数 0.1019/0.0841/0.0999/0.1065（r7–r10），非单调下降 |
| Q380 | 039 [图](files/images/039.png) | high | 英语 | 英文 | 该表主要使用哪种语言或语言组合？ | 039 extract「文档语言：英文」 |
| Q384 | 039 [图](files/images/039.png) | high | -0.0033 | -0.0014 | 请提取“Age utility coefficient”对应的值。 | 039 Table1 r3c2（Age/Years 行 EQ-5D health utility 列 Coefficient；另一列为效用减值 −0.0035） |
| Q387 | 039 [图](files/images/039.png) | high | Income: $60 to 80 K | Income: $80 K and + | “自我评估当前健康状况”的正面系数最高的收入群体是？ | 039 Table1 r10，EQ-5D Coefficient 0.1065 为四档收入中最高 |
| Q390 | 040 [图](files/images/040.png) | high | English | 英文 | 该表主要使用哪种语言或语言组合？ | 040 extract「文档语言：英文」 |
| Q400 | 041 [图](files/images/041.png) | high | English | 英文 | 该表主要使用哪种语言或语言组合？ | 041 extract「文档语言：英文」 |
| Q404 | 041 [图](files/images/041.png) | high | 142.87±68.584 | 142.877±6.584 | 请提取“Young total contact area A”对应的值。 | 041 Table1 r2c2（Young/Total 行 Contact area A 列） |
| Q405 | 041 [图](files/images/041.png) | high | 131.85±20.0934 | 131.852±10.934 | 请提取“Young total contact area B”对应的值。 | 041 Table1 r2c3（Young/Total 行 Contact area B 列） |
| Q407 | 041 [图](files/images/041.png) | high | 270.869±70.80 | 270.869±70.830 | 请提取“Young total peak pressure A”对应的值。 | 041 Table2 r2c2（Young/Total 行 Peak pressure A 列） |
| Q415 | 043 [图](files/images/043.jpg) | high | 模型能力、工具平台能力、开放性 | ["模型能力", "工具平台能力", "开放性"] | 请提取“产品能力下一级”对应的值。 (hint: 能力分类表) | 043 Table1 分类=产品能力（r1–r7，rowspan=7）下辖一级三项 |
| Q430 | 045 [图](files/images/045.jpg) | high | English | 英文 | 该表主要使用哪种语言或语言组合？ (hint: FinTabNet and PubTabNet results) | 045 Table1 全表英文（方法名/列名/数据集缩写）+阿拉伯数字，无中文 |
| Q447 | 046 [图](files/images/046.jpg) | high | 上海静安区市北·云立方A座 | 上海静安区市北 · 云立方A座 | 请提取“Destination”对应的值。 | 046 Table1 r1c1 colspan=5 |
| Q469 | 049 [图](files/images/049.jpg) | high | NIKE SB COACHES 樱花粉 男女教练夹克 | 商品名称 | 该表第一行的标题是什么？ | 049 Table1 r0c0（第 0 行最左字段名，其取值 colspan=3） |
| Q473 | 049 [图](files/images/049.jpg) | high | XL | 注意事项 | 该表最右侧的表头或字段名是什么？ | 049 Table1 r3c2（本区块第 3 行最右字段名；第 1、2 行最右字段名为 产地 1/产地 2，extract 标注 Q473） |
| Q476 | 049 [图](files/images/049.jpg) | high | 中国 829510-678 | 中国 829510 -678 | 请提取“产地1”对应的值。 | 049 Table1 r1c3（产地 1 行右侧取值，原样含空格） |
| Q477 | 049 [图](files/images/049.jpg) | high | 印尼 829509-678 | 印尼 829509 -678 | 请提取“产地2”对应的值。 | 049 Table1 r2c3（产地 2 行右侧取值，原样含空格） |
| Q482 | 051 [图](files/images/051.jpg) | high | 项号 | 境外收货人 | 该表最左侧的表头或字段名是什么？ | 051 Table1 r1c0（本区块最左字段名，第 0、2 行最左单元格为空，extract 标注 Q482） |
| Q483 | 051 [图](files/images/051.jpg) | high | 征免 | 杂费 | 该表最右侧的表头或字段名是什么？ | 051 Table1 r4c7（最细一行最右字段名，extract 标注 Q483） |
| Q485 | 051 [图](files/images/051.jpg) | high | 是 | Yes | 请提取“是否含明细行”对应的值。 | 051 Table2 含明细行 项号 1-5 |
| Q486 | 051 [图](files/images/051.jpg) | high | 否 | No | 请提取“是否含合计区”对应的值。 | 051 全表未见合计/总计行（Table2 仅 5 项明细，无汇总） |
| Q487 | 051 [图](files/images/051.jpg) | high | 否 | Yes | 请提取“是否横向拍摄”对应的值。 | 051 图片 landscape 2048×1448，版面倾斜，属横向拍摄/扫描 |
| Q494 | 052 [图](files/images/052.jpg) | high | 是 | Yes | 请提取“是否含审核/签字栏”对应的值。 | 052 Table3 报关人员/报关人员证号/电话 + 海关批注及盖章（申报与批注栏） |
| Q495 | 052 [图](files/images/052.jpg) | high | 是 | No | 请提取“是否含物料编码”对应的值。 | 052 仅海关 HS 商品编号 8477101090，无企业内部物料编码列 |
| Q496 | 052 [图](files/images/052.jpg) | high | 是 | Yes | 请提取“是否含规格型号”对应的值。 | 052 Table2 c2 列名即「商品名称及规格型号」，值含 MA3200ⅡS/1700 等型号 |
| Q497 | 052 [图](files/images/052.jpg) | high | 是 | Yes | 请提取“是否含数量列”对应的值。 | 052 Table2 c3「数量及单位」，值 1 台 |
| Q510 | 054 [图](files/images/054.jpg) | high | 荷兰语/法语 | 荷兰语和法语 | 该表主要使用哪种语言或语言组合？ (hint: Voeding / Nutrition) | 054 行名荷兰语/法语并列：Vetten / Matières grasses、Eiwitten / Protéines、Zout / Sel |
| Q512 | 054 [图](files/images/054.jpg) | high | Gemiddelde waarden per: / Valeurs moyennes pour: | Gemiddelde waarden per: Valeurs moyennes pour : | 该表最左侧的表头或字段名是什么？ (hint: Voeding / Nutrition) | 054 Table1 r0c0 |
| Q513 | 054 [图](files/images/054.jpg) | high | % RI* / % AR* | % RI* % AR** | 该表最右侧的表头或字段名是什么？ (hint: Voeding / Nutrition) | 054 Table1 r0c3 |
| Q514 | 054 [图](files/images/054.jpg) | high | 255 kJ / 60 kcal | 255 kJ 60 kcal | 请提取“Energy 100g”对应的值。 (hint: Voeding / Nutrition) | 054 Table1 r1c1（Energie × 100 g） |
| Q515 | 054 [图](files/images/054.jpg) | high | 319 kJ / 75 kcal | 319 kJ 75 kcal | 请提取“Energy 125g”对应的值。 (hint: Voeding / Nutrition) | 054 Table1 r1c2（Energie × 125 g） |
| Q530 | 056 [图](files/images/056.png) | high | 中文 | 中文为主，夹带英文术语 | 该表主要使用哪种语言或语言组合？ (hint: 夏令营日程表) | 056 extract 语言项原文（AI、PBI、BP模块、MVP、Vibe Coding、Pitch Deck、Story） |
| Q533 | 056 [图](files/images/056.png) | high | Day 6 | Day 6 / 路演与成果 | 该表最右侧的表头或字段名是什么？ (hint: 夏令营日程表) | 056 extract「最右侧字段：Day 6 / 路演与成果」（r0c6，单元格含 Day 名 + 彩色标签两行） |
| Q540 | 057 [图](files/images/057.jpg) | high | 中文 | 中文为主，夹带英文/外文 | 该表主要使用哪种语言或语言组合？ (hint: 芯片公司薪酬图表) | 057 extract 语言项原文（CEO、SK、Wind、The Chosun Daily、The Korea Herald、Finance.BigGo、THE PAPER） |
| Q597 | 062 [图](files/images/062.jpg) | high | [] | Lyrics (歌词) | 请找出指令遵循 DS% 低于 30% 的已列子类名称。 (hint: Table 13 中文创意写作评估) | Table 13 指令遵循组 DS% 列 c5，遍历子类 r2–r19：60.58/55.67/62.32/54.95/67.25/66.94/66.07/72.32/50.00/53.49/26.67/74.07/62.50/47.83/55.56/33.33/100.00/50.00，仅 Lyrics 26.67<30；Total r20 60.03 不计 |
| Q607 | 063 [图](files/remaining/063.jpg) | high | Biesievlei (SA) | Lambrechtbos B (SA) | 请找出 BFI 最高的 catchment。 (hint: Table 1 catchment site characteristics) | Table 1 BFI 列 c9：0.37/0.39/0.26/0.28/0.64/0.66/0.75/0.78/0.87/0.72，最大 r9c9=0.87 对应 Lambrechtbos B (SA) |
| Q628 | 065 [图](files/remaining/065.jpg) | high | 2026E | 2023 | 请根据表格找出 2022-2026E 中 PE 最低的年份。 (hint: 盈利预测和财务指标) | PE 行 r8：11.3/8.4/11.3/9.8/9.0，最低 8.4 → 2023 |
| Q657 | 068 [图](files/remaining/068.jpg) | high | TABLEFORMER_LARGE inter-sqa | TABLEFORMERLARGE inter-sqa | 请找出 WTQ 表中 test 最高的模型。 | Table2 WTQ test 列最大值 52.6（r10），高于TAPASLARGE inter-sqa 50.4 |
| Q682 | 071 [图](files/remaining/071.jpg) | high | 5.5~6.5 | 4.0~5.5 | 请从 71.pdf 的“表1 工业纯钛、α型和近α型钛合金牌号和化学成分”中提取：TA6 的 Al 范围。 | 列组「主要成分」下子列 Al（TA6 r18c3），非杂质组 |
| Q683 | 071 [图](files/remaining/071.jpg) | high | Ti-5.5Al-1Sn-2Zr-1Mo-0.25Si | Ti-8Al-1Mo-1V | 请从 71.pdf 的“表1 工业纯钛、α型和近α型钛合金牌号和化学成分”中提取：TA11 的名义化学成分。 | 列「名义化学成分」r26c1 |
| Q684 | 071 [图](files/remaining/071.jpg) | high | — | 4.0~6.0 | 请从 71.pdf 的“表1 工业纯钛、α型和近α型钛合金牌号和化学成分”中提取：TA14 的 Zr 范围。 | 列组「主要成分」下子列 Zr（TA14 r30c10） |
| Q687 | 071 [图](files/remaining/071.jpg) | high | 是 | No | 请判断 TA14 的主要成分中是否包含 Cu。 | 列组「主要成分」下子列 Cu（TA14 r30c9）为「—」；名义成分 Ti-2.3Al-11Sn-5Zr-1Mo-0.2Si 亦无 Cu |
| Q692 | 072 [图](files/remaining/072.jpg) | high | 表 1（续） | 表1（续） | 请从 72.pdf 的“表1（续）和表2 β型和近β型钛合金牌号及化学成分”中提取：第1页左侧竖排表名。 | 第 1 页左侧竖排表名 |
| Q693 | 072 [图](files/remaining/072.jpg) | high | 表 2 β型和近β型钛合金牌号及化学成分 | 表2 β型和近β型钛合金牌号及化学成分 | 请从 72.pdf 的“表1（续）和表2 β型和近β型钛合金牌号及化学成分”中提取：第1页右侧竖排表名。 | 第 1 页右侧竖排表名 |
| Q695 | 072 [图](files/remaining/072.jpg) | high | 2.5~3.5 | 3.0~4.5 | 请从 72.pdf 的“表1（续）和表2 β型和近β型钛合金牌号及化学成分”中提取：TB4 的 Al 范围。 | Table2 列组「主要成分」下子列 Al（TB4 r6c3） |
| Q698 | 072 [图](files/remaining/072.jpg) | high | ["TB3","TB6"] | TB4 | 请从第1页右侧表2中找出 V 范围为 9.0～10.5 的牌号。 | Table2 列组「主要成分」下子列 V（col5）=9.0~10.5 仅 TB4（TB2 4.7~5.7、TB3 7.5~8.5） |
| Q701 | 073 [图](files/remaining/073.jpg) | high | 1.5~2.5 | 1.6~2.2 | 请从 73.pdf 的“表2（续）”中TB6的铁含量是多少。 | 列组「主要成分」下子列 Fe（TB6 r5c7）=1.6~2.2；同表列组「杂质，不大于」下子列 Fe（c13）为「—」，故按有值的「主要成分」组作答 |
| Q705 | 073 [图](files/remaining/073.jpg) | high | 9 | 8 | 请从 73.pdf 的““表2（续）”中Mo元素含量大于 0.5 的有多少个? | 列组「主要成分」下子列 Mo（c10）值>0.5 的行：TB7 30.0~34.0、TB8 14.0~16.0、TB9 3.5~4.5、TB10 4.5~5.5、TB11 14.0~16.0、TB15 4.5~5.5、TB16 4.5~5.7、TB17 5.0~7.5 = 8 个；按上限或下限口径均为 8（「—」5 行不计） |
| Q706 | 073 [图](files/remaining/073.jpg) | high | 是 | Yes | 请判断 73.pdf 是否跨页展示同一标准中的多个表格。 | 第 1 页有表2（续）＋表3 α-β型…，第 2 页为表3（续），均属 GB/T 3620.1—2016 |
| Q715 | 074 [图](files/images/074.jpg) | high | $118.80 | $ 118.80 | 请从 74.jpg 的“A complex table invoice”中提取：Grand Total。 (hint: A complex table invoice) | Grand Total r7 c3（colspan=3 标签 + 1 数值格），原样含「$ 」 |
| Q721 | 075 [图](files/images/075.jpg) | high | $750,000 | $750000 | 请从 75.jpg 的“Pro Forma Capitalization Table”中提取：Round 1 Premoney Valuation。 (hint: Pro Form… | 075 Table2 r1c2="Round 1 Premoney Valuation" → r1c3=$750000（原图带千分位 $750,000，extract 文本已去逗号） |
| Q722 | 075 [图](files/images/075.jpg) | high | $250,000 | $250000 | 请从 75.jpg 的“Pro Forma Capitalization Table”中提取：Round 1 Raise。 (hint: Pro Forma Capitalizat… | 075 Table2 r2c2="Round 1 Raise" → r2c3=$250000（原图 $250,000） |
| Q723 | 075 [图](files/images/075.jpg) | high | $3,000,000 | $3000000 | 请从 75.jpg 的“Pro Forma Capitalization Table”中提取：Round 2 Premoney value。 (hint: Pro Forma Ca… | 075 Table2 r1c4="Round 2 Premoney value" → r1c5=$3000000（原图 $3,000,000） |
| Q724 | 075 [图](files/images/075.jpg) | high | $1,000,000 | $1000000 | 请从 75.jpg 的“Pro Forma Capitalization Table”中提取：Round 2 Raise。 (hint: Pro Forma Capitalizat… | 075 Table2 r2c4="Round 2 Raise" → r2c5=$1000000（原图 $1,000,000） |
| Q790 | 082 [图](files/images/082.png) | high | 表1-2 分部分项工程量清单及计价表（号清单） | 表1-2 分部分项工程量清单及计价表（ 号清单） | 请从 82.png 的“表1-2 分部分项工程量清单及计价表（号清单）”中提取：表格标题。 (hint: 表1-2 分部分项工程量清单及计价表（号清单）) | 082「其他文字」表格标题（居中加粗，括号内「号」前留空，图中无内容） |
| Q870 | 090 [图](files/images/090.png) | high | ColumnSpan="2" | Row 1 | 请从 90.png 的“merged-cell spreadsheet example”中提取：Row 1 中绿色区域显示的文本。 (hint: merged-cell sprea… | 绿色行=电子表格第2行，唯一文本 A2(row2,col0)="Row 1"；_verify/090.md 覆盖性检查同此 |
| Q903 | 093 [图](files/images/093.jpg) | high | NNN, NNN1, NNN2, NNNNNN2, XYZDDD, SOURCE, TARGET | NNN,NNN1,NNN2,NNNNNN2,XYZDDD,SOURCE,TARGET | 请从 93.jpg 的“ASCII Summary records table”中提取：RECORDS 下 basic structure 的变量名。 (hint: ASCII S… | r3c2；原图折两行 "NNN,NNN1,NNN2,NNNNNN2," + "XYZDDD,SOURCE, TARGET"，JSON 按逗号规范化 |
| Q904 | 093 [图](files/images/093.jpg) | high | REDS, XXX, NNN, LLL, LLL | REDS,XXX,NNN,LLL,LLLL | 请从 93.jpg 的“ASCII Summary records table”中提取：RECORDS 下 local structure perturbations 的变量名。 … | r4c2 |

### 2.5 其他（1 条）

| 题号 | 文档 | 置信 | 旧值（67.7） | 当前值（73.7） | 问题 | 复核点/备注 |
|---|---|---|---|---|---|---|
| Q859 | 089 [图](files/images/089.png) | low | [1,8,15] | {"count":10} | 请恢复 89.png 中红色的方块一共有多少个？ (hint: colored merged-cell layout) | [low] _verify/089.md 判读：红色(255,0,0)连通块共 10 个 = 带编号 1(r0-2,c0)/8(r7-9,c3)/15(r14,c3) 三块 + 7 个空白红块（见 089extract.md 颜色补充说明）；另一口径「仅带编号的红块」为 3。题问"一共有多少个"取 10 |

## 3. P2：保留低置信 150 条（复核后未改）

这 150 条是 P0 关闭前 183 条 low 中扣掉 20 条已改、2 条等价、11 条待定后的剩余项；**保留不等于正确**。

- 有明确备选/待确认：84 条；无明确备选：66 条。
- 同时在 P1 差异池：91 条；只在 P2：59 条。

| 题号 | 文档 | 类型 | 当前答案 | 问题 | 标记 | 备注/备选 | 在P1 |
|---|---|---|---|---|---|---|---|
| Q35 | 006 [图](files/images/006.jpg) | json_array | 2 项: [7586126.44,24653375.86] | 坏账表中，期末余额中坏账准备中，各个分类的金额是多少 (hint: 坏账表中) | low 有备选 | Table3 c3：r3单项计提/r4按组合计提；r5其中：信用风险特征组合与r4同值，是否列入待确认 | 否 |
| Q48 | 006 [图](files/images/006.jpg) | number | 57.94 | 单项计提坏账准备表，新疆蓝海新能源有限公司和新疆海联三邦投资有限公司合计后，计提比例是多少？ (hint: 单项计提坏账准备表) | low 有备选 | (5264881.02+1987509.80)/(10529762.03+1987509.80)=57.9391%；按表内百分比数值口径，若要小数则0.5794 | 否 |
| Q61 | 008 [图](files/images/008.jpg) | json_array | 3 项: ["房屋","房屋","房屋"] | 关联租赁情况表中租赁资产种类是什么？ (hint: 关联租赁情况) | low 重复值 口径 有备选 | Table2 c1 租赁资产种类三行均为「房屋」；若参考答案去重则为["房屋"] | 否 |
| Q74 | 010 [图](files/images/010.png) | number | 30 | 复盘的持续时间是多少分钟？ | low 有备选 | Table1「阶段复盘+明确次日目标」在 r8(21:30)，下一时刻标签 r9=22:00，推断 30 分钟；表内无时长字段 | 否 |
| Q75 | 010 [图](files/images/010.png) | json_array | 2 项: ["发布成果与成长","家长结营交接"] | Day 6 下午 14:00-17:30 包含哪些事项？ | low 有备选 | Table1 Day6 14:00\|17:30 两张卡片 r4c6、r5c6 标题；若需整格文字则为「发布成果与成长；颁发证书与荣誉奖项；结营证书+项目档案」与「家长结营交接；有序返程」 | 否 |
| Q79 | 010 [图](files/images/010.png) | number | 0.5 | “阶段复盘 + 明确次日目标”持续多少小时？ | low 有备选 | 同 Q74 推断：21:30→22:00 = 0.5 小时，表内无结束时刻 | 否 |
| Q89 | 010 [图](files/images/010.png) | json_array | 2 项: ["用户验证实验","基于数据分析"] | Day 4 下午 14:00-17:30 包含哪两个任务？ | low 有备选 | Table1 Day4 14:00\|17:30 上下两卡 r4c4、r5c4 标题；若需整格文字含说明与成果标签 | 否 |
| Q99 | 011 [图](files/images/011.jpg) | string | Course Outline | 该文件中主表或主区域的标题是什么？ (hint: Course Outline) | low 有备选 | 011 页面上方居中标题（extract 其他文字记为「页面主标题，hint 对应」）；若指表内首行跨列总标题则为「课程基本信息（Course Information）」 | 否 |
| Q117 | 012 [图](files/images/012.jpg) | string | Art/Music/Literature | 请提取“包含的文化活动”对应的值。 (hint: Co-Scholastic Achievement) | low 有备选 | Table1 r6c1/r7c1 提及的文化活动为 Art/Music/Literature；若题目指课外活动条目则可能为 NCC/NSS/Scout & Guide | 否 |
| Q241 | 025 [图](files/images/025.png) | number | 0 | “Three or more times a year”这一行中，住宅客户 Mild 列的值是什么？ | low 有备选 | 025 r3「Three or more times a year」Residential Mild 原格印作 --（无数据）；题型为 number，按 --→0 处理。若口径要求空值请改回 "" | 否 |
| Q294 | 030 [图](files/images/030.png) | number | 8 | 请提取“行数”对应的值。 (hint: Povinnosti výrobcu) | low 有备选 | 030 数据行（义务 1.–8.）=8，含表头共 9 行（JSON row_count=9）；按「义务条数」取 8，口径需推断 | 否 |
| Q319 | 033 [图](files/images/033.jpg) | number | 116.03 | 房产面积是多少？ (hint: 不动产权信息表) | low 有备选 | Table1 r7c1 面积="共有宗地面积46768.6㎡/房屋建筑面积116.03㎡"；"房产面积"取房屋建筑面积，与宗地面积存在口径歧义 | 否 |
| Q322 | 033 [图](files/images/033.jpg) | string | 权利人 | 该表最左侧的表头或字段名是什么？ (hint: 不动产权信息表) | low 有备选 | 表头行数为0，取左列首个字段名 r0c0（口径为推断） | 否 |
| Q323 | 033 [图](files/images/033.jpg) | string | 权利其他状况 | 该表最下侧的表头或字段名是什么？ (hint: 不动产权信息表) | low 有备选 | 表头行数为0，取左列最末字段名 r9c0（口径为推断） | 否 |
| Q342 | 035 [图](files/images/035.png) | string | Concise and readable | 该表最左侧的表头或字段名是什么？ (hint: Markup format comparison) | low 有备选 | 第1列表头单元格为空（无列名），取最左列首个字段名 r1c0；若按有文字表头则为 Quarkdown(r0c1) | 否 |
| Q352 | 036 [图](files/images/036.jpg) | string | 境内发货人 | 该表最左侧的表头或字段名是什么？ | low 有备选 | 表头行数为0，Table1 r0c0；跨三个表存在歧义 | 否 |
| Q353 | 036 [图](files/images/036.jpg) | string | 备案号 | 该表最右侧的表头或字段名是什么？ | low 有备选 | Table1 顶行最右字段 r0c6(colspan2)；若以商品明细表为主表则为「征免」 | 否 |
| Q448 | 046 [图](files/images/046.jpg) | json_array | 4 项: ["021-88888888","公务出行","沪M888888","合小安"] | 请按表中顺序列出以下字段的答案：Driver contact number、Car reason、License plate number、Driver name。 | low 有备选 | Driver contact number取第4-5行司机信息块（与License plate/Driver's name同块）的contact number联系电话=021-88888888；另有第2行「Contact 联系人 合小合」旁18888888888，两口径歧义（human_verification旧稿取18888888888）；Car reason原文为「Car reason(用车事… | 否 |
| Q450 | 047 [图](files/images/047.jpg) | string | 中文 | 该表主要使用哪种语言或语言组合？ | low 有备选 | 047 Table1（基本信息）以中文为主，夹E-mail等英文；若按整页含PS/CAD/Adobe计则可能标为中英混合 | 否 |
| Q529 | 056 [图](files/images/056.png) | string | 6 | 包含蓝色标签的模块一共有多少个？ (hint: 夏令营日程表) | low 有备选 | 056 正文模块内蓝色标签 6 个（Day2 BP模块Problem 上午、Day3 BP模块Product、Day5 BP模块Business、Day2 BP模块Problem 下午、Day2 BP模块Solution、Day5 Story\|Pitch Deck）；若连表头 Day1「机会发现」/Day6「路演与成果」一起计则为 8，与_verify/056 第1条登记的 6/8 口径分歧一致 | 否 |
| Q592 | 062 [图](files/images/062.jpg) | json_array | 3 项: [24,24,0] | 请从 62.pdf 的“Table 13 中文创意写作评估”中提取：Classical Poetry (古诗文) 的指令遵循 DS/Gem/Tie。 (hint: Table 13… | low 重复值 口径 有备选 | Table 13 Classical Poetry r10c2/c3/c4 = 指令遵循组 DS/Gem/Tie 三值；脚本草稿[24,24,0,50,50,0]把同组 DS%/Gem%/Tie% 也带上，取值个数口径待定（备选[24,24,0,50.00,50.00,0.00]） | 否 |
| Q631 | 066 [图](files/remaining/066.jpg) | json_array | 3 项: [220.2,247.7,275.3] | 请从 66.pdf 的“图7 盈利预测假设拆分表”中提取：收入前值 2024-2026 年。 | low 有备选 | 表内无前值行，取066正文1「收入…（前值为220.2/247.7/275.3 亿元）」，单位亿元（若折百万元则22020/24770/27530） | 否 |
| Q636 | 066 [图](files/remaining/066.jpg) | number | 29.3 | 请计算 2026E 调整后收入比前值低多少亿元。 | low 有备选 | 前值275.3 − 调整后246.0 = 29.3 亿元（若用表内精确值24601→246.01则29.29） | 否 |
| Q738 | 076 [图](files/images/076.jpg) | string | 15.0% | 请用 Net Income 除以 Total Revenue 计算净利率。 (hint: Simple Income Statement) | low 有备选 | 076 150/1000=0.15 → 15.0%，与 r26 印值一致。string 形式不确定（也可能要 0.15 或 15%） | 否 |
| Q791 | 082 [图](files/images/082.png) | string | 第 7 页 共 10 页 | 请从 82.png 的“表1-2 分部分项工程量清单及计价表（号清单）”中提取：页码标识。 (hint: 表1-2 分部分项工程量清单及计价表（号清单）) | low 有备选 | 082「其他文字」表头上方右侧页码标识；截图底部续页表头另有一处「第 8 页 共 10 页」，本表数据行所在页为第 7 页；图中数字两侧空格数不确定 | 否 |
| Q5 | 002 [图](files/output_images/002/embedded01.jpg) | json_array | 4 项: [188661393.95,"","",46023324.74] | 应收账款,应收票据,应收款项融资,其他应收款项 上期末各是多少？ | low 空占位 口径 有备选 | Table1 c3(上期期末)：r6应收账款/r5应收票据(空)/r7应收款项融资(空)/r9其他应收款；空值口径未定（0或""） | 是 |
| Q7 | 002 [图](files/output_images/002/embedded01.jpg) | json_array | 11 项: [95250987.68,"","","",881323.23,"","","",15401527.35,10540766.93,""] | 列出所有非流动负债的本期金额 | low 空占位 口径 有备选 | Table2 非流动负债r17-r27×c2（不含合计r28）；11行中仅4行有值，是否只列非空待确认 | 是 |
| Q30 | 006 [图](files/images/006.jpg) | number | 1882715.86 | 应收账款表，2年以内账款，本期变动是多少？ (hint: 应收账款表) | low 有备选 | 题面"2年以内"表内无该行，取最近行"1-2年"r2：14971288.67−13088572.81；若按≤2年累计口径为-18037722.89 | 是 |
| Q31 | 006 [图](files/images/006.jpg) | number | -61840.95 | 应收账款表，3年以内账款，本期变动是多少？ (hint: 应收账款表) | low 有备选 | 题面"3年以内"表内无该行，取"2-3年"r3：5320416.74−5382257.69；若按≤3年累计口径为-18099563.84 | 是 |
| Q33 | 006 [图](files/images/006.jpg) | json_array | 2 项: [12851007.45,59.03] | 坏账表中，期末余额中单项计提坏账准备的金额和计提比例是分别是多少？ (hint: 坏账表中) | low 有备选 | Table3 r3：账面余额金额c1=12851007.45、计提比例c4=59.03；若"金额"指坏账准备列c3则为7586126.44 | 是 |
| Q39 | 006 [图](files/images/006.jpg) | number | 7969762.03 | 坏账表中，单项计提坏账准备的金额期末余额与期初余额的差值是多少？ (hint: 坏账表中) | low 有备选 | Table3 r3c1 12851007.45 − Table4 r3c1 4881245.42；若"金额"取坏账准备列则7586126.44−4881245.42=2704881.02 | 是 |
| Q40 | 006 [图](files/images/006.jpg) | number | 7969762.03 | 坏账表中，单项计提坏账准备的金额期末余额与期初余额的差值是多少？ (hint: 坏账表中) | low 有备选 | 与Q39题面完全重复，同一算式；备选口径2704881.02 | 是 |
| Q41 | 006 [图](files/images/006.jpg) | number | -27003325.59 | 坏账表中，按组合计提坏账准备的应收账款的金额期末余额与期初余额的插值是多少？ (hint: 坏账表中) | low 有备选 | Table3 r4c1 187427014.64 − Table4 r4c1 214430340.23；若取坏账准备列则24653375.86−25768946.28=-1115570.42 | 是 |
| Q57 | 007 [图](files/images/007.jpg) | json_array | 5 项: [311640136.81,1502429632.12,802815549.18,33551089.51,24711347.91] | 固定资产情况表中账面原值期末余额按资产类别列出。 (hint: 固定资产情况表) | low 有备选 | Table3 一、账面原值 4.期末余额 r10c1..c5 按5类；若需含合计再补2675147755.53（口径不确定） | 是 |
| Q58 | 007 [图](files/images/007.jpg) | json_array | 5 项: ["","",81371.67,1876349.13,1767848.19] | 固定资产情况表本期购置的各分类资产金额是多少？ (hint: 固定资产情况表) | low 空占位 口径 有备选 | Table3 账面原值 购置 r4c1..c5；房屋及建筑物与管网设备原表为空（合计3725568.99勾稽通过）；空值是否写0不确定 | 是 |
| Q59 | 007 [图](files/images/007.jpg) | json_array | 3 项: ["","",1876349.13] | 固定资产情况表本期购置的房屋及建筑，官网设备，运输工具分别是多少？ (hint: 固定资产情况表) | low 空占位 口径 有备选 | Table3 购置 r4：房屋及建筑物c1空、管网设备（题面「官网设备」）c2空、运输工具c4=1876349.13；空值写法不确定 | 是 |
| Q94 | 010 [图](files/images/010.png) | json_array | 5 项: ["Day 1","Day 3","Day 4","Day 5","Day 6"] | 14:00-17:30 时段中，哪些天的卡片带有绿色“成果”标签？ | low 有备选 | extract 颜色说明：14:00\|17:30 绿色标签为 Day1成果启动:项目立项、Day3产品逻辑图、Day4测试数据、Day5原型v4.0、Day6结营证书+项目档案；若只认字面「成果：」前缀则去掉 Day 6 | 是 |
| Q109 | 012 [图](files/images/012.jpg) | string | (B) Co- Scholastic Achievement | 该文件中主表或主区域的标题是什么？ (hint: Co-Scholastic Achievement) | low 有备选 | extract 其他文字：Table 1 上方小节标题逐字为「(B) Co- Scholastic Achievement :」；是否需去括号编号与冒号不确定 | 是 |
| Q111 | 012 [图](files/images/012.jpg) | number | 3 | 请给出该表可见主表的列数；如果图片基本为空则填写 0。 (hint: Co-Scholastic Achievement) | low 有备选 | 按 hint 所指 Table 1（Co-Scholastic Achievement）为 3 列（序号\|项目\|证书要求）；若「主表」指 TGT 学科表则按最细一层为 11 列 | 是 |
| Q112 | 012 [图](files/images/012.jpg) | string | 序号 | 请给出该表可见主表的最左侧的表头或字段名是什么？ (hint: Co-Scholastic Achievement) | low 有备选 | Table 1 无表头行（表头行数0），最左列仅为序号 1–9，按 extract 列语义写作「序号」；若指 Table 2/3/4 则为「Course of Study」 | 是 |
| Q113 | 012 [图](files/images/012.jpg) | string | 证书要求 | 请给出该表可见主表的最右侧的表头或字段名是什么？ (hint: Co-Scholastic Achievement) | low 有备选 | 同上：Table 1 最右列为证书要求（值均为 Attach copy of certificate）；若指 Table 2/3/4 则为「Remarks」 | 是 |
| Q118 | 012 [图](files/images/012.jpg) | json_array | 4 项: ["3","Chemistry、Biology、Zoology","History、Geography","Yes"] | 请按表中顺序列出以下字段的答案：数学表的阶段数、科学表包含科目、社会科学表包含科目、是否多级表头。 (hint: Co-Scholastic Achievement) | low 数字字符串 有备选 | Table2 三个学年(Ist/Ilnd/IIrd Year)=3；Table3 科目 Chemistry/Biology/Zoology；Table4 科目 History/Geography；两级表头=是；数组元素用字符串还是子数组、是否用「是」不确定 | 是 |
| Q120 | 013 [图](files/images/013.jpg) | string | 阿拉伯语+英语 | 该表主要使用哪种语言或语言组合？ (hint: Air conditioner specification) | low 有备选 | 013extract 其他文字：表内全英文、仅表上方阿拉伯语标题；若按正文口径应为 英语 | 是 |
| Q133 | 014 [图](files/images/014.jpg) | string | Lock stitch | 该表最右侧的表头或字段名是什么？ (hint: Lot No.1 sewing and ironing machines) | low 有备选 | extract 指定 Q133=Table1 r1c1，但右列本身无独立表头（备选 Warranty r15c0） | 是 |
| Q153 | 016 [图](files/images/016.jpg) | string | Component & Specification | 该表最右侧的表头或字段名是什么？ (hint: Photoelectric and Leads Set) | low 有备选 | 取值列无独立表头文字；跨列标题 Table2 r1c0（备选：续表标签列 Capacitors r2c1） | 是 |
| Q156 | 016 [图](files/images/016.jpg) | string | ["Banana plugs.","Flexible leads.","Double (PVC) covered."] | 请提取“Leads Set 组成”对应的值。 (hint: Photoelectric and Leads Set) | low 有备选 | Table3 r2c1/r3c1/r4c1（字段 Leads Set）；若按 r6「set of (9) pieces consist of」口径则为 (25)/(50)/(100) cm 三种长度 | 是 |
| Q178 | 018 [图](files/images/018.jpg) | json_array | 4 项: ["Teatro Principal","Servicios generales",5,"PCT gasóleo C"] | 请按表中顺序列出以下字段的答案：标黄服务、标蓝分组、表格页码、文件主题。 (hint: Datos de consumo estimado) | low 有备选 | 标黄=334.06 Teatro Principal；标蓝=920.03 Servicios generales（橙色才是 Deportes）；页码取页脚 Página 5 de 14；主题取页脚 PCT gasóleo C，属推断 | 是 |
| Q278 | 028 [图](files/images/028.jpg) | json_array | 4 项: ["大学生心理健康教育(1-4周)","网络设备及应用(1-16周)","",5] | 请按表中顺序列出以下字段的答案：星期三第一二节、星期五第九十节、午休行文本、每周列数。 (hint: 学期课程表) | low 空占位 有备选 | 028 r1c2/r2c3…：周三第1、2节=r1c3、r2c3=大学生心理健康教育(1-4周)；周五第9、10节=r9c5、r10c5=网络设备及应用(1-16周)；extract 明确表中无午休行→空串；「每周列数」按星期列计=5（若按总列数则6），口径需推断 | 是 |
| Q297 | 030 [图](files/images/030.png) | string | najneskôr 30 dní pred uvedením zariadenia výrobcu elektriny do prevádzky | 请提取“第三条期限”对应的值。 (hint: Povinnosti výrobcu) | low 有备选 | 030 r3c0 含两个时间条件：「uvedených do prevádzky po 15. auguste」与「najneskôr 30 dní pred uvedením …」；取作为期限的那句，extract 备注亦并列两者，口径不确定 | 是 |
| Q351 | 036 [图](files/images/036.jpg) | number | 8 | 请给出该表可见主表的列数；如果图片基本为空则填写 0。 | low 有备选 | 主表取 Table1 报关单表头信息区 col_count=8；若"主表"指 Table2 商品明细表则=10 | 是 |
| Q374 | 038 [图](files/images/038.png) | string | ["25", "30", "35"] | 请提取“Temperature levels”对应的值。 | low 有备选 | 038 Table1 r2c3–c5（−1/0/1 三水平）；Levels 组另含 Range 列 25–35，若计入则为 ["25–35","25","30","35"] | 是 |
| Q378 | 038 [图](files/images/038.png) | json_array | 4 项: [8.635,84.172,"Coded name",4] | 请按表中顺序列出以下字段的答案：HCMRM total pore volume、HCMRM average particle size、编码列名、设计因素数量。 | low 有备选 | 038 Table3 r1c2=8.635、r1c3=84.172（题面 HCMRM，图中实为 HCMM，extract 已注明）；编码列名取表头 Coded name（若指编码取值则为 x1–x4）；设计因素数量 4（Table1 四行） | 是 |
| Q403 | 041 [图](files/images/041.png) | string | Maximum force (N) | 该表最右侧的表头或字段名是什么？ | low 有备选 | 041 Table1 r0c5（跨3列，本表最右指标组）；最右列叶子表头为 C；若以整幅图下半 Table2 为准则最右组为 Maximum mean pressure (kPa) | 是 |
| Q414 | 043 [图](files/images/043.jpg) | number | 6 | 请提取“一级分类数量”对应的值。 (hint: 能力分类表) | low 有备选 | 043 Table1「一级」列去重 6 项：模型能力、工具平台能力、开放性、应用广度、应用深度、应用生态；若指「分类」列一级则为 3 | 是 |
| Q419 | 044 [图](files/images/044.jpg) | string | 中标项目表 | 该文件中主表或主区域的标题是什么？ (hint: 中标项目表) | low 有备选 | 044 Table1；图内无caption（上下均无标题/表号，外框完整），取tests.md hint名；若gold要求图内原文则取不到 | 是 |
| Q438 | 045 [图](files/images/045.jpg) | json_array | 4 项: [96.31,97.5,"PTN",2] | 请按表中顺序列出以下字段的答案：PubTabNet VAST TEDS、PubTabNet TSRFormer S-TEDS、训练数据集类型之一、表中分组数量。 (hint: Fi… | low 有备选 | VAST TEDS r20c3=96.31；TSRFormer S-TEDS r18c2=97.50；训练数据集类型取值有PTN/FTN/SciTSR三种，取出现最多的PTN（gold取哪一种不确定）；分组=FinTabNet+PubTabNet 共2 | 是 |
| Q470 | 049 [图](files/images/049.jpg) | string | 中文为主，含英文 | 该表主要使用哪种语言或语言组合？ | low 有备选 | 049 extract 其他文字：中文为主，商品名称/介绍含 NIKE SB COACHES、Nike Shield 等英文品牌技术名；语言组合表述口径不确定 | 是 |
| Q479 | 051 [图](files/images/051.jpg) | string | ["特殊关系确认：否","价格影响确认：否","支付特许权使用费确认：否","自报自缴："] | 最后一个表格的表头是什么？ | low 有备选 | 051 Table3（最后一个表格）row0 四个表头单元格原样；若只取字段名则去掉「：否」 | 是 |
| Q480 | 051 [图](files/images/051.jpg) | string | 简体中文为主，含英文和数字 | 该表主要使用哪种语言或语言组合？ | low 有备选 | 051 extract 其他文字（Q480）：简体中文，含 FOB、ROSSINKA、84818090.00；组合口径不确定 | 是 |
| Q481 | 051 [图](files/images/051.jpg) | number | 8 | 请给出该表可见主表的列数；如果图片基本为空则填写 0。 | low 有备选 | 051 Table1 可见主表列数 8（按最细第 4 行计）；若按 Table2 出口商品明细表则 9，extract 自身亦注明两种口径 | 是 |
| Q490 | 052 [图](files/images/052.jpg) | string | 简体中文为主，夹带英文与数字 | 该表主要使用哪种语言或语言组合？ | low 有备选 | 052 extract：简体中文，夹 SOUTH MANILA, PHILIPPINES / PALLETS / CIF / USD；组合口径不确定 | 是 |
| Q502 | 053 [图](files/images/053.jpg) | string | Serving Size | 该表最左侧的表头或字段名是什么？ (hint: Nutrition Facts) | low 有备选 | 053 无独立表头行；左列 c0 首个字段名 r1c0（extract 称左列为字段名/营养素名一列，备选 r0c0 标题 Nutrition Facts） | 是 |
| Q503 | 053 [图](files/images/053.jpg) | string | % Daily Value | 该表最右侧的表头或字段名是什么？ (hint: Nutrition Facts) | low 有备选 | 053 右列 c1 无表头；r12 整行「% Daily Value」为含量列口径标题（备选 Amount Per Serving r3、或首个取值 About 1/4 cup (7g)） | 是 |
| Q616 | 064 [图](files/remaining/064.jpg) | number | -9 | 请计算 Redhill 的 Published total flow reduction 与 Estimated total flow reduction 的差值。 (hint: … | low 有备选 | Table 5 Redhill Published total r7c3 66 − Estimated total r7c5 75 = -9；若评测按绝对值则为 9 | 是 |
| Q625 | 065 [图](files/remaining/065.jpg) | string | 6.50 - 7.00 元 | 请从 65.pdf 的“盈利预测和财务指标”中提取：合理估值区间。 (hint: 盈利预测和财务指标) | low 有备选 | 值不在 Table1，取自065 Table2 基础数据 r2c1「合理估值」（hint 指向盈利预测表，表选择靠推断；文字层为 6.50-7.00元，空格为第一遍可读写法） | 是 |
| Q630 | 066 [图](files/remaining/066.jpg) | json_array | 3 项: [21021,22776,24601] | 请从 66.pdf 的“图7 盈利预测假设拆分表”中提取：调整后 2024-2026 年收入。 | low 有备选 | 收入金额 r1 c3/c4/c5（表内单位百万元）；「调整后」=表内值（正文210.2/227.8/246.0亿元印证），若gold按亿元则应为[210.2,227.8,246.0] | 是 |
| Q632 | 066 [图](files/remaining/066.jpg) | json_array | 3 项: ["44.4%","44.6%","44.6%"] | 请从 66.pdf 的“图7 盈利预测假设拆分表”中提取：调整后毛利率 2024-2026 年。 | low 重复值 有备选 | 毛利率 r13 c3/c4/c5，正文2印证；保留百分号写法（若gold数值化则为[44.4,44.6,44.6]） | 是 |
| Q649 | 068 [图](files/remaining/068.jpg) | structure | 2×10 / 12 格 | 请恢复 68.pdf 中“第一张表”的表头行结构。 | low 结构风险 有备选 | 068 Table1 表头2行；Before跨5列/After跨4列及首列rowspan=2 由x中心推断，无像素核对 | 是 |
| Q659 | 069 [图](files/remaining/069.jpg) | structure | 2×6 / 8 格 | 请恢复 69.pdf 中“Table 1 SQA perturbation results”的表头行结构。 (hint: Table 1 SQA perturbation resu… | low 结构风险 有备选 | 069 Table1 表头2行；Before跨3列/After跨2列由x中心(≈26.9/≈29.9)推断，竖线位置无像素验证 | 是 |
| Q679 | 071 [图](files/remaining/071.jpg) | structure | 4×25 / 29 格 | 请恢复 71.pdf 中“表1 工业纯钛、α型和近α型钛合金牌号和化学成分”的表头行结构。 | low 参考不一致 结构风险 有备选 | 按 extract 4 行平铺；列组「杂质，不大于」按 colspan=7 覆盖 col18–24（含「其他元素」单一/总和），若按 colspan=5 则「其他元素」应上移第 1 行；files/headersquestion.md 的 Q679 参考 JSON 另把 合金牌号/名义化学成分 记 rowspan=3、「化学成分（质量分数）/%」记 row0 col23 colspan=1（与「其… | 是 |
| Q689 | 072 [图](files/remaining/072.jpg) | structure | 4×25 / 29 格 | 请恢复 72.pdf 中“表1（续）和表2 β型和近β型钛合金牌号及化学成分”的表头行结构。 | low 结构风险 有备选 | 题面含两张表：本答案取 Table1「表1（续）」4×25 表头（与 071 同）；Table2 表2 的表头为 4×20（主要成分 col2–12、杂质，不大于 col13–19），若 gold 取表2 需换用；列组「杂质，不大于」按 colspan=7 作答（colspan=5 口径未决） | 是 |
| Q699 | 073 [图](files/remaining/073.jpg) | structure | 4×20 / 24 格 | 请恢复 73.pdf 中“表2（续）”的表头行结构。 | low 参考不一致 结构风险 有备选 | 按 extract 4×20 平铺；列组「杂质，不大于」col13–19 按 colspan=7（含「其他元素」单一/总和），colspan=5 口径未决；files/headersquestion.md 的 Q699 参考 JSON 元素顺序记为 Ti Al Si V Mo Cr Fe Cu Zr Nb Pd（含 Cu、无 Sn）且 合金牌号 rowspan=3，与像素复核的 extract 不… | 是 |
| Q704 | 073 [图](files/remaining/073.jpg) | string | 2.5~3.5、2.6~3.4、—、2.5~3.5、3.0~4.0、2.5~3.5、—、—、3.0~4.5、—、3.5~4.5、2.5~3.5、3.5~5.5 | 请从 73.pdf 的“表2（续）”中提取：表格中的 Al 列单元格内容。 | low 有备选 | 列组「主要成分」下子列 Al（c3）TB5→TB17 共 13 格、按行序以「、」连接（题型为 string，非数组）；若 gold 只要表头文本则为「Al」，若要求杂质组需另计（本表 Al 只在「主要成分」组出现一次） | 是 |
| Q707 | 073 [图](files/remaining/073.jpg) | number | 4 | 请计算该 PDF 的页数与第1页可见主表数量的乘积。 | low 有备选 | 页数 2 × 第 1 页可见主表 2 张（表2（续）、表3）= 4；若「主表」只算被提取的表2（续）则为 2×1=2 | 是 |
| Q708 | 073 [图](files/remaining/073.jpg) | string | Nb | 请从 73.pdf 的““表2（续）”中TB14中含量最多的元素？ | low 有备选 | TB14（Ti-45Nb）列组「主要成分」下子列 Nb（c9）=42.0~47.0 为唯一大值元素；但同组 Ti 列（c2）为「余量」（约 53%~58%），若把「余量」计入则含量最多的是 Ti——两种结果：计入=Ti、不计入=Nb | 是 |
| Q709 | 074 [图](files/images/074.jpg) | structure | 3×4 / 8 格 | 请恢复 74.jpg 中“A complex table invoice”的表头行结构。 (hint: A complex table invoice) | low 参考不一致 结构风险 有备选 | 按 extract 的「表头行数: 3」（HTML 语义：Invoice 行 3+1、地址行 2+2、列名行 1+1+1+1）；若按视觉文字行计 6 行表头（全表 row_count 8→11）则需重算；files/headersquestion.md Q709 的合并写法与此一致，但其 row1 文本仅写「Pay to:」「Customer:」（本答案按 extract 保留整格原文） | 是 |
| Q710 | 074 [图](files/images/074.jpg) | string | 123456789 | 请从 74.jpg 的“A complex table invoice”中提取：Invoice 编号。 (hint: A complex table invoice) | low 有备选 | row0 合并格（col0 colspan=3）原文为「Invoice #123456789」；题问「编号」故取纯数字，若 gold 要求原样整格文本则为「Invoice #123456789」（或 #123456789） | 是 |
| Q729 | 076 [图](files/images/076.jpg) | structure | 2×2 / 3 格 | 请恢复 76.jpg 中“Simple Income Statement”的表头行结构。 (hint: Simple Income Statement) | low 结构风险 有备选 | 076 Table1 表头按现产物 row_count=2（r0 "Income Statement:" colspan=2；r1 "Revenue:" + "Year 1"）。未决：若把整行深蓝条视作标题带、只认 "Year 1" 一行为列头，则 row_count=1，见 _verify/076.md | 是 |
| Q737 | 076 [图](files/images/076.jpg) | number | -700 | 请计算 Sales & Marketing、Research & Development、General & Administrative 三项经营费用合计。 (hint: Sim… | low 有备选 | 076 r15(-300)+r16(-250)+r17(-150)=-700，等于 r18 Total Operating Expenses "(700)"。符号口径未决：若按费用绝对值口径应为 700 | 是 |
| Q739 | 077 [图](files/images/077.jpg) | structure | 1×3 / 3 格 | 请恢复 77.pdf 中“Monster Beverage consolidated financial statements”的表头行结构。 (hint: Monster Bev… | low 结构风险 有备选 | 077 hint 为整页级，实含三表（Balance Sheets 1x3、Income Statement/Cash Flows 1x4），取第一张 Table1 表头（r0c0 空、r0c1/c2 日期）。备选口径：{"",2021,2020,2019}（Table2/3），见 _verify/077.md | 是 |
| Q768 | 079 [图](files/images/079.png) | number | 23765 | 请计算 2017 Sales and maturities of marketable securities 减 Purchases of marketable securitie… | low 有备选 | 079 r22c3 9988 减 r23c3 "(13777)"：按括号转负号口径 9988-(-13777)=23765；若按绝对值口径为 9988-13777=-3789，符号约定未决（_verify/079.md 同记） | 是 |
| Q876 | 090 [图](files/images/090.png) | number | 8 | 请计算包含 RowSpan="3" 的两个合并区域覆盖的行数合计。 (hint: merged-cell spreadsheet example) | low 有备选 | 两个同时含 RowSpan+ColumnSpan 标注的区域：C3:D5(3行)+E3:F7(5行)=8；若仅按字面 RowSpan="3" 则只有 1 个区域=3 | 是 |
| Q889 | 092 [图](files/images/092.jpg) | structure | 6×13 / 43 格 | 请恢复 92.jpg 中“Funnel management plan conversion rates”的表头行结构。 (hint: Funnel management plan… | low 参考不一致 结构风险 有备选 | 表头 6 行裁剪自 092extract.md；Account Manager=colspan3 / Debaljit Mukherjee=colspan10（_verify/092 像素+中心+算术定稿），但 headersquestion.md 参考仍为旧值 colspan9，且 DATA FROM 文本相差空格，需人工定夺 | 是 |
| Q890 | 092 [图](files/images/092.jpg) | string | Debaljit Mukherjee | 请从 92.jpg 的“Funnel management plan conversion rates”中提取：Account Manager。 (hint: Funnel man… | low 有备选 | r1 col3-col12 即 Account Manager 标签格的取值；若题目只要标签本身则答案为 "Account Manager" | 是 |
| Q38 | 006 [图](files/images/006.jpg) | json_array | 2 项: [4881245.42,25768946.28] | 坏账表中，期初余额中坏账准备，各个分类的金额是多少 (hint: 坏账表中) | low | Table4 c3：r3单项计提/r4按组合计提；r5其中行为r4重复值 | 否 |
| Q90 | 010 [图](files/images/010.png) | json_array | 2 项: ["发布成果与成长","家长结营交接"] | Day 6 下午 14:00-17:30 包含哪两个事项？ | low | Table1 Day6 r4c6、r5c6 卡片标题（同 Q75） | 否 |
| Q179 | 019 [图](files/images/019.jpg) | string | 2.1. Santechnikos įtaisai | 该文件中主表或主区域的标题是什么？ (hint: Santykinis ir maksimalusis vandens srautas) | low | extract 记左栏框首行章节标题为该文字；题面 hint「Santykinis ir maksimalusis vandens srautas」在 extract 中无对应 | 否 |
| Q192 | 020 [图](files/images/020.png) | string | Program 1.1: Food regulatory activity and services to the Minister and Parliament | 该表最左侧的表头或字段名是什么？ (hint: Program 1.1 financial table) | low | Table1 r0c0/r1c0 皆空，行名列无表头文字，取左列首个标签 r2c0 | 否 |
| Q196 | 020 [图](files/images/020.png) | number | 0 | 请提取“2013-14 Operating deficit (surplus)”对应的值。 (hint: Program 1.1 financial table) | low | Table1 r6c3（Operating deficit (surplus) × 2013-14）为「-」，按 nil 记 0 | 否 |
| Q197 | 020 [图](files/images/020.png) | number | 2169 | 请提取“2015-16 Expenses from own-source income”对应的值。 (hint: Program 1.1 financial table) | low | extract 中无「Expenses from own-source income」行，取最接近行 Revenues from independent sources r5c5 | 否 |
| Q212 | 022 [图](files/images/022.png) | string | ASSETS | 该表最左侧的表头或字段名是什么？ (hint: Statement of financial position) | low | r0c0/r1c0 空，最左项目列无表头文字，取左列首个标签 r2c0 | 否 |
| Q262 | 027 [图](files/images/027.jpg) | string | GLM-OCR | 该表最左侧的表头或字段名是什么？ (hint: OCR benchmark table) | low | 027 表头r0c0为空白，最左有字表头为r0c1="GLM-OCR"(其下为基准名/类别标签列) | 否 |
| Q315 | 032 [图](files/images/032.jpg) | number | 91 | 请提取“张萌分数”对应的值。 (hint: Excel测试成绩单) | low | 032 表内无「张萌」，只有 r1「张明」分数 91；按最接近行取值，题面姓名与 extract 对不上 | 否 |
| Q332 | 034 [图](files/images/034.png) | string | 姓名 | 该表最左侧的表头或字段名是什么？ (hint: 员工工作信息表) | low | 表头行数为0，左列字段名首格 Table1 r0c0 | 否 |
| Q524 | 055 [图](files/images/055.jpg) | string | 官方标配(原封) | 请提取“套餐分类之一”对应的值。 (hint: 套餐表) | low | 055 Table1 r1c0 为「套餐」列第一个分类值；同列其余取值 套餐A-F(定制/原封)、套餐G/H(原封)、加内存(定制)、加机械硬盘(定制)，「之一」gold 可能取其中任一项 | 否 |
| Q550 | 058 [图](files/images/058.jpg) | json_array | 3 项: ["MoE","MoE","MoE"] | 请从 58.pdf 的“Table 1 DeepSeek 基座模型对比”中提取：Architecture 行三个模型的值。 (hint: Table 1 DeepSeek 基座模型… | low 重复值 | 58.pdf r1c3/c4/c5（Architecture 行三模型列，按表头左→右 V3.2/Flash/Pro）；058 为文字层重建，列归属未经像素核对 | 否 |
| Q551 | 058 [图](files/images/058.jpg) | string | 1.6T | 请从 58.pdf 的“Table 1 DeepSeek 基座模型对比”中提取：DeepSeek-V4-Pro Base 的 # Total Params。 (hint: Tabl… | low | 58.pdf r3c5（# Total Params 行 DeepSeek-V4-Pro Base）；纯数值口径则为 1.6；文字层重建，列归属待核 | 否 |
| Q552 | 058 [图](files/images/058.jpg) | json_array | 3 项: [80.1,82.6,83.1] | 请从 58.pdf 的“Table 1 DeepSeek 基座模型对比”中提取：AGIEval (EM) 的三列分数。 (hint: Table 1 DeepSeek 基座模型对比… | low | 58.pdf r4c3/c4/c5 AGIEval (EM) 三模型列；文字层重建，列归属待核 | 否 |
| Q553 | 058 [图](files/images/058.jpg) | number | 73.5 | 请从 58.pdf 的“Table 1 DeepSeek 基座模型对比”中提取：MMLU-Pro (EM) 中 DeepSeek-V4-Pro Base 的分数。 (hint: T… | low | 58.pdf r7c5（MMLU-Pro (EM) 行 DeepSeek-V4-Pro Base）；文字层重建，列归属待核 | 否 |
| Q555 | 058 [图](files/images/058.jpg) | number | 44.7 | 请从 58.pdf 的“Table 1 DeepSeek 基座模型对比”中提取：LongBench-V2 (EM) 中 DeepSeek-V4-Flash Base 的分数。 (h… | low | 58.pdf r27c4（LongBench-V2 (EM)，Long Context 组唯一一行，Flash Base 列）；文字层重建，列归属待核 | 否 |
| Q556 | 058 [图](files/images/058.jpg) | number | 8 | 请计算 MMLU-Pro (EM) 中 DeepSeek-V4-Pro Base 比 DeepSeek-V3.2 Base 高多少分。 (hint: Table 1 DeepSee… | low | 58.pdf r7c5 73.5 − r7c3 65.5 = 8.0；文字层重建，列归属待核 | 否 |
| Q557 | 058 [图](files/images/058.jpg) | string | DeepSeek-V4-Pro Base | 请判断 AGIEval (EM) 三个模型中分数最高的模型名称。 (hint: Table 1 DeepSeek 基座模型对比) | low | 58.pdf AGIEval (EM) r4 三值 80.1/82.6/83.1，最高 83.1 落在 c5 即 DeepSeek-V4-Pro Base；文字层重建 | 否 |
| Q558 | 058 [图](files/images/058.jpg) | number | 183.9 | 请计算 World Knowl. 下 C-Eval 与 CMMLU 两项中 DeepSeek-V4-Pro Base 分数之和。 (hint: Table 1 DeepSeek 基… | low | 58.pdf World Knowl. 组 C-Eval (EM) r9c5 93.1 + CMMLU (EM) r10c5 90.8 = 183.9；文字层重建，列归属待核 | 否 |
| Q560 | 059 [图](files/images/059.jpg) | json_array | 6 项: [46.2,45.3,75.6,36.9,38.1,57.9] | 请从 59.pdf 的“Table 6 DeepSeek-V4-Pro-Max 与其他模型对比”中提取：SimpleQA-Verified (Pass@1) 六个模型分数。 (hi… | low 口径 | 59.pdf r2c2-c7 SimpleQA-Verified (Pass@1)，按表头六模型列 Opus/GPT/Gemini/K2.6/GLM/DS 顺序；文字层重建，列归属待核 | 否 |
| Q561 | 059 [图](files/images/059.jpg) | number | 3206 | 请从 59.pdf 的“Table 6 DeepSeek-V4-Pro-Max 与其他模型对比”中提取：Codeforces (Rating) 中 DS-V4-Pro Max 的值… | low | 59.pdf r7c7（Codeforces (Rating) DS-V4-Pro Max）；文字层重建 | 否 |
| Q562 | 059 [图](files/images/059.jpg) | number | 90.2 | 请从 59.pdf 的“Table 6 DeepSeek-V4-Pro-Max 与其他模型对比”中提取：Apex Shortlist (Pass@1) 中 DS-V4-Pro Ma… | low | 59.pdf r11c7（Apex Shortlist (Pass@1) DS-V4-Pro Max）；文字层重建 | 否 |
| Q563 | 059 [图](files/images/059.jpg) | number | 75.1 | 请从 59.pdf 的“Table 6 DeepSeek-V4-Pro-Max 与其他模型对比”中提取：Terminal Bench 2.0 (Acc) 中 GPT-5.4 xHi… | low | 59.pdf r14c3（Terminal Bench 2.0 (Acc) GPT-5.4 xHigh）；文字层重建 | 否 |
| Q564 | 059 [图](files/images/059.jpg) | number | 1619 | 请从 59.pdf 的“Table 6 DeepSeek-V4-Pro-Max 与其他模型对比”中提取：GDPval-AA (Elo) 中 Opus-4.6 Max 的值。 (hi… | low | 59.pdf r20c2（GDPval-AA (Elo) Opus-4.6 Max）；文字层重建 | 否 |
| Q615 | 064 [图](files/remaining/064.jpg) | json_array | 2 项: [32,35] | 请从 64.pdf 的“Table 5”中提取：Average reduction 行的 Estimated total/low flow reduction。 (hint: Ta… | low | Table 5 列组 Estimated from Fig. 4 内 c5=32、c6=35；脚本草稿[32,"<20"]把 Published 组 c4 当成 Estimated low flow，属跨列组错配；另 extract r9c0=Glendhu 与 r9c1=Average reduction 同行，疑两行被合并，Glendhu 自身数据缺失，建议看图核实 | 否 |
| Q635 | 066 [图](files/remaining/066.jpg) | json_array | 3 项: [28.5,32.7,36.2] | 请从 66.pdf 的“图7 盈利预测假设拆分表”中提取：归母净利润前值 2024-2026 年。 | low | 表内无前值行，取066正文「归母净利润…（前值为 28.5/32.7/36.2 亿元）」，单位亿元 | 否 |
| Q637 | 066 [图](files/remaining/066.jpg) | number | 1.1 | 请计算 2024E 销售费用率调整后比前值高多少百分点。 | low | 22.6%(表 r20c3) − 21.5%(正文前值2024E) = 1.1 百分点；前值仅见于正文 | 否 |
| Q840 | 087 [图](files/images/087.png) | number | 0.91 | 请从 87.png 的“Classification Results Heatmap”中提取：Apple 在 Data1-Recall 的值。 (hint: Classificat… | low | 087 Table1 Apple r1 × Data1-Recall c2；色阶反演值（Pass2-A 与格内标注一致，最大偏差 0.0036） | 否 |
| Q841 | 087 [图](files/images/087.png) | number | 0.86 | 请从 87.png 的“Classification Results Heatmap”中提取：Banana 在 Data2-Orig-Precision 的值。 (hint: Cl… | low | 087 Table1 Banana r2 × Data2-Orig-Precision c4；色阶反演值 | 否 |
| Q842 | 087 [图](files/images/087.png) | number | 0.28 | 请从 87.png 的“Classification Results Heatmap”中提取：Grapes 在 Data2-Exp3-Recall 的值。 (hint: Class… | low | 087 Table1 Grapes r3 × Data2-Exp3-Recall c8；色阶反演值 | 否 |
| Q843 | 087 [图](files/images/087.png) | number | 0.87 | 请从 87.png 的“Classification Results Heatmap”中提取：Mango 在 Data2-Orig-Precision 的值。 (hint: Cla… | low | 087 Table1 Mango r4 × Data2-Orig-Precision c4；色阶反演值 | 否 |
| Q844 | 087 [图](files/images/087.png) | number | 0.18 | 请从 87.png 的“Classification Results Heatmap”中提取：Orange 在 Data1-F1 的值。 (hint: Classification… | low | 087 Table1 Orange r5 × Data1-F1 c3；色阶反演值 | 否 |
| Q845 | 087 [图](files/images/087.png) | number | 0.87 | 请从 87.png 的“Classification Results Heatmap”中提取：Apple 在 Data2-Exp4-F1 的值。 (hint: Classifica… | low | 087 Table1 Apple r1 × Data2-Exp4-F1 c12；色阶反演值 | 否 |
| Q846 | 087 [图](files/images/087.png) | number | 0.76 | 请计算 Apple 的 Data1-Precision 与 Data1-Recall 的平均值。 (hint: Classification Results Heatmap) | low | 087 Table1 Apple：(Data1-Precision r1c1 0.61 + Data1-Recall r1c2 0.91)/2 = 0.76；色阶反演值 | 否 |
| Q8 | 002 [图](files/output_images/002/embedded01.jpg) | json_array | 17 项: ["","",17663778.06,"","",24132677.69,908086512.3,26653628.18,"","",3907669.91,105814633.66,"",135604327.… | 列出所有非流动资产的上期末金额 | low 空占位 | Table1 非流动资产r17-r34×c3（不含合计r35）；18项，多数为空按"" | 是 |
| Q23 | 005 [图](files/output_images/005/embedded01.jpg) | json_array | 2 项: ["本期提取","本期使用"] | 专项储备，本年度增减是由那些变动引起的？ | low | Table1 c8：r29本期提取10805362.40 + r30本期使用-2715764.99 = r28专项储备变动8089597.41；原表标签为"1．本期提取""2．本期使用" | 是 |
| Q128 | 013 [图](files/images/013.jpg) | json_array | 4 项: ["AC≥ (220)V/(50)Hz","Available","N/A","Compressor (5) Year. Other parts: ≥ (2) Year"] | 请按表中顺序列出以下字段的答案：电源、过滤网、室内机颜色、保修。 (hint: Air conditioner specification) | low 口径 | 依题目顺序：电源 r17c2 / 过滤网 r11c2 / 室内机颜色(extract 与读 013.jpg 一次均无该字段→N/A) / 保修 r23c2+r23c3 | 是 |
| Q130 | 014 [图](files/images/014.jpg) | string | 阿拉伯语+英语 | 该表主要使用哪种语言或语言组合？ (hint: Lot No.1 sewing and ironing machines) | low | 014extract 语言行：标题行阿拉伯语、表格正文全英语；按正文口径可为 英语 | 是 |
| Q138 | 014 [图](files/images/014.jpg) | json_array | 4 项: ["Drop feed","≥ 5 mm","2 year","≥ 1800 spm"] | 请按表中顺序列出以下字段的答案：直缝纫机送料机构、直缝纫机针距、直缝纫机保修、之字形缝纫机最大速度。 (hint: Lot No.1 sewing and ironing mach… | low | Table1 r2c1 送料机构 / r6c1 Stitch length / r15c1 Warranty / Table2 r3「Zig-Zag stitch sewing : ≥ 1800 spm」；extract 对照给 ≥ 2500 spm 实为 Straight stitch 速度，题面问之字形故取 1800 | 是 |
| Q148 | 015 [图](files/images/015.jpg) | json_array | 4 项: ["N/A","37","Yes","Yes"] | 请按表中顺序列出以下字段的答案：电风扇颜色、表格所在页码、圆形线圈表包含规格区、电风扇表包含 Specifications 区。 (hint: Circular Coil and … | low 数字字符串 重复值 | 电风扇颜色：Table3 仅 Dimensions 一行，读 015.jpg 一次仍无颜色字段→N/A；页码 Page 37 of 81；Table1 r1c0 与 Table3 r1c0 均有 Component & Specification | 是 |
| Q168 | 017 [图](files/images/017.jpg) | json_array | 4 项: ["Idaho State University","313","250","Page 13"] | 请按表中顺序列出以下字段的答案：District 2 第二名学校、District 1 第一名分数、District 2 第一名分数、页脚。 (hint: Overall Rank… | low 数字字符串 | Table2 r3c2 / Table1 r2c1 / Table2 r2c1 / 页脚右 Page 13（页脚左为 Fall 2012 NDT Ranking Report） | 是 |
| Q208 | 021 [图](files/images/021.jpg) | json_array | 4 项: [0.22,0.45,8,16] | 请按表中顺序列出以下字段的答案：BTM Si%、2HM C%、红色限制单元数量、绿色数值单元数量。 (hint: Material composition limits) | low | BTM 疑为 B7M 笔误，取实测行 r10c2=0.220→0.22；2HM C% 取实测行 r12c1=0.450→0.45；红色限值单元=4 限值行×2 列=8，绿色数值单元=8 实测行×2 列=16（extract 配色核验注） | 是 |
| Q240 | 025 [图](files/images/025.png) | string | 36 | 住宅客户中，Inland 地区选择“Never”的比例是多少？ | low | 025 r9"Never" Residential Inland r9c1原文存为"36"(该行其余格亦无%)，如按百分比读为36% | 是 |
| Q249 | 026 [图](files/images/026.png) | json_array | 4 项: [3,1,"",""] | 2027年各季度，剂量错误的数量是多少？ | low 空占位 | 026 Wrong Dose r2：1Q2017=3、2Q2017=1、3Q2017与4Q2017为空单元格；题目"2027"应为2017(表内年份) | 是 |
| Q333 | 034 [图](files/images/034.png) | string | 姓名拼音 | 该表最右侧的表头或字段名是什么？ (hint: 员工工作信息表) | low | Table1 字段名分布在 col0 与 col2，最右侧字段名列首格 r0c2；col4 为无文字头像 | 是 |
| Q375 | 038 [图](files/images/038.png) | string | ["4", "6", "8"] | 请提取“pH levels”对应的值。 | low | 038 Table1 r3c3–c5；同上未计入 Range 列 4–8 | 是 |
| Q376 | 038 [图](files/images/038.png) | string | ["4", "6", "8"] | 请提取“Initial dye concentration levels”对应的值。 | low | 038 Table1 r4c3–c5；同上未计入 Range 列 4–8 | 是 |
| Q377 | 038 [图](files/images/038.png) | string | ["50", "100", "150"] | 请提取“Mesh size levels”对应的值。 | low | 038 Table1 r5c3–c5；同上未计入 Range 列 50–150 | 是 |
| Q383 | 039 [图](files/images/039.png) | string | Utility decrement associated with moderate AD health state | 该表最右侧的表头或字段名是什么？ | low | 039 Table1 r0c4（跨2列，最右组表头）；最右列叶子表头为 Bootstrap SE* | 是 |
| Q388 | 039 [图](files/images/039.png) | json_array | 2 项: [0.1028,0.0877] | 请按表中顺序列出以下字段的答案：Multiple R-squared、Adjusted R-squared。 | low | 039 Table1 r13c2、r14c2（EQ-5D 模型）；AD 效用减值模型对应 0.1415、0.1208，题目未指明模型 | 是 |
| Q392 | 040 [图](files/images/040.png) | string | Control N = 938 N | 该表最左侧的表头或字段名是什么？ | low | 040 Table1 r0c1（图中竖排三行 Control / N = 938 / N）；第 0 列（行名称列）表头为空，故取最左侧非空表头 | 是 |
| Q428 | 044 [图](files/images/044.jpg) | json_array | 4 项: ["10.41%","合同签订之日起至2024年12月31日，具体项目及工期按每个项目施工合同中确定","王永平","2023年4月12日"] | 请按表中顺序列出以下字段的答案：中标价、工期、项目经理、合同签订时间。 (hint: 中标项目表) | low | 中标价r1c4 rowspan3；工期r1c5虽题头为「天」实为文字说明；项目经理列三行不同（王永平/梁卫凤/胡浙明），单值字段取第1行；合同签订时间r1c6 | 是 |
| Q429 | 045 [图](files/images/045.jpg) | string | FinTabNet and PubTabNet results | 该文件中主表或主区域的标题是什么？ (hint: FinTabNet and PubTabNet results) | low | 045 Table1；图片本身无caption行，仅有FinTabNet/PubTabNet两个分组标题行，取tests.md hint（论文表题写法） | 是 |
| Q440 | 046 [图](files/images/046.jpg) | string | 中英双语 | 该表主要使用哪种语言或语言组合？ | low | 046 Table1 字段名均为「English 中文」并列（如Vehicle department 用车部门），gold措辞可能为中英文/中英混合 | 是 |
| Q549 | 058 [图](files/images/058.jpg) | structure | 1×6 / 6 格 | 请恢复 58.pdf 中“Table 1 DeepSeek 基座模型对比”的表头行结构。 (hint: Table 1 DeepSeek 基座模型对比) | low 结构风险 | 58.pdf Table 1 表头仅 1 行、6 列（首列为竖排大类列、表头空白）；_verify/058 第2条记旧版按 5 列建模（丢弃首列）或将 Benchmark 记 colspan=2，且来自 pdf 文字层重建无像素核对 | 是 |
| Q554 | 058 [图](files/images/058.jpg) | json_array | 3 项: [62.8,69.5,76.8] | 请从 58.pdf 的“Table 1 DeepSeek 基座模型对比”中提取：HumanEval (Pass@1) 的三列分数。 (hint: Table 1 DeepSeek … | low | 58.pdf r22c3/c4/c5 HumanEval (Pass@1)；文字层重建，列归属待核 | 是 |
| Q559 | 059 [图](files/images/059.jpg) | structure | 1×8 / 8 格 | 请恢复 59.pdf 中“Table 6 DeepSeek-V4-Pro-Max 与其他模型对比”的表头行结构。 (hint: Table 6 DeepSeek-V4-Pro-Ma… | low 结构风险 | 59.pdf Table 6 表头 1 行 8 列（首列竖排大类列无表头文字）；_verify/059 第2条记旧版 col_count=7 未含该列，且来自 pdf 文字层重建无像素核对 | 是 |
| Q565 | 059 [图](files/images/059.jpg) | number | 40.7 | 请从 59.pdf 的“Table 6 DeepSeek-V4-Pro-Max 与其他模型对比”中提取：Toolathlon (Pass@1) 中 GLM-5.1 Thinking… | low | 59.pdf r22c6（Toolathlon (Pass@1) GLM-5.1 Thinking）；文字层重建 | 是 |
| Q566 | 059 [图](files/images/059.jpg) | number | 4.2 | 请计算 GPQA Diamond 中 Gemini-3.1-Pro High 与 DS-V4-Pro Max 的分差。 (hint: Table 6 DeepSeek-V4-Pro… | low | 59.pdf GPQA Diamond r4c4 94.3 − r4c7 90.1 = 4.2；文字层重建，列归属待核 | 是 |
| Q567 | 059 [图](files/images/059.jpg) | number | 60.9 | 请找出 Apex (Pass@1) 六个模型中的最高分。 (hint: Table 6 DeepSeek-V4-Pro-Max 与其他模型对比) | low | 59.pdf Apex (Pass@1) r10 c2-c7 = 34.5/54.1/60.9/24.0/11.5/38.3，最高 60.9（Gemini-3.1-Pro High）；文字层重建 | 是 |
| Q568 | 059 [图](files/images/059.jpg) | number | 82.8 | 请计算 BrowseComp (Pass@1) 中 Gemini-3.1-Pro High、K2.6 Thinking、GLM-5.1 Thinking 三者平均分，保留两位小数。… | low | 59.pdf BrowseComp (Pass@1) r18：c4 85.9 + c5 83.2 + c6 79.3 = 248.4，÷3 = 82.80；文字层重建，列归属待核 | 是 |
| Q580 | 061 [图](files/images/061.jpg) | json_array | 8 项: ["Subtotal (小计)",1349,879,436,34,65.16,32.32,2.52] | 请从 61.pdf 的“Table 12 中文功能写作评估”中提取：Business Writing 的 Subtotal 行。 (hint: Table 12 中文功能写作评估) | low | Table 12 Business Writing 组 Subtotal 行 r11 全行（c3–c8 属 Internal Evaluation 列组，c0 被大类 rowspan 覆盖）；是否包含行标签口径不明，纯数值版为[1349,879,436,34,65.16,32.32,2.52] | 是 |
| Q719 | 075 [图](files/images/075.jpg) | structure | 3×13 / 22 格 | 请恢复 75.jpg 中“Pro Forma Capitalization Table”的表头行结构。 (hint: Pro Forma Capitalization Table) | low 参考不一致 结构风险 | 075 Table1 r0-r2；按现产物：Exit 下 $20000000(r1c11)/Multiple(r1c12) 各 rowspan=1、r2c11-12 补空格；角格 Common rowspan=3。未决口径见 _verify/075.md（参考 headersquestion Q719 写成 r1 "$20,000,000 Multiple" col9 colspan2 且 r2 … | 是 |
| Q848 | 087 [图](files/images/087.png) | number | 0.73 | 请计算 Banana 在前三个 Data2-Orig 指标的平均值，保留两位小数。 (hint: Classification Results Heatmap) | low | 087 Table1 Banana Data2-Orig 三项 c4/c5/c6 = 0.86/0.81/0.53，(0.86+0.81+0.53)/3 = 0.7333 → 0.73（两位小数）；色阶反演值 | 是 |
| Q859 | 089 [图](files/images/089.png) | json | {"count":10} | 请恢复 89.png 中红色的方块一共有多少个？ (hint: colored merged-cell layout) | low | _verify/089.md 判读：红色(255,0,0)连通块共 10 个 = 带编号 1(r0-2,c0)/8(r7-9,c3)/15(r14,c3) 三块 + 7 个空白红块（见 089extract.md 颜色补充说明）；另一口径「仅带编号的红块」为 3。题问"一共有多少个"取 10 | 是 |
| Q861 | 089 [图](files/images/089.png) | number | 9 | 请从 89.png 的“colored merged-cell layout”中提取：黄色小块中位于上方的编号。 (hint: colored merged-cell layout… | low | 089 _verify/089.md 登记的未决口径：按 Q862/Q866 对"黄色小块"的同一口径（紫色块右侧 r8c1=9、r9c1=10），上方者为 9（row8）；另一口径按像素纯黄(255,255,0)小块 3(r2,c1-2)/10(r9,c1)/17(r17,c0)，最靠上为 3。证据不硬，标 low | 是 |

## 4. P3：高置信结构/数组 48 条（旧/新一致，但 exact-match 敏感）

这些题不在 P1/P2，且置信为 high；列出来做低优先级抽检，不代表已经怀疑它们是错的。

| 题号 | 文档 | 类型 | 当前值/尺寸 | 问题 | 标记/备注 |
|---|---|---|---|---|---|
| Q14 | 002 [图](files/output_images/002/embedded01.jpg) | json_array | 2 项: ["优先股","永续债"] | 负债中的应付债券包括那几部分？ | Table2 r18应付债券下两子行r19其中：优先股/r20永续债 |
| Q24 | 005 [图](files/output_images/005/embedded01.jpg) | json_array | 8 项: ["股本","其他权益工具","资本公积","减：库存股","其他综合收益","专项储备","盈余公积","未分配利润"] | 归属母公司股东权益的包含那些部分？ | Table1表头 r1 归属于母公司股东权益 colspan=10 → c1-c10（其他权益工具下含优先股/永续债/其他） |
| Q26 | 006 [图](files/images/006.jpg) | json_array | 2 项: [160112139.83,180032578.58] | 应收账款表，1年以内账款，期末与期初余额是多少？ (hint: 应收账款表) | Table2 r1 1年以内 c1期末/c2期初 |
| Q27 | 006 [图](files/images/006.jpg) | json_array | 2 项: [13470966.56,17184279.22] | 应收账款表，5年以上账款，期末与期初余额是多少？ (hint: 应收账款表) | Table2 r6 5年以上 c1/c2 |
| Q42 | 006 [图](files/images/006.jpg) | json_array | 2 项: ["单项计提坏账准备的应收账款","按组合计提坏账准备的应收账款"] | 坏账表中，坏账的分类有哪些？ (hint: 坏账表中) | Table3/Table4 类别列主行r3/r4（r5"其中：信用风险特征组合"为子项、r6合计） |
| Q44 | 006 [图](files/images/006.jpg) | json_array | 4 项: ["新疆蓝海新能源有限公司","新疆海联三邦投资有限公司","昌吉市御足堂康体有限公司","昌吉市金海快捷宾馆"] | 单项计提坏账准备表，所有应收账款的公司有哪些？ (hint: 单项计提坏账准备表) | Table5 c0 r2-r5（r6合计除外） |
| Q50 | 006 [图](files/images/006.jpg) | json_array | 3 项: ["新疆海联三邦投资有限公司","昌吉市御足堂康体有限公司","昌吉市金海快捷宾馆"] | 单项计提坏账准备表，预计无法回收的公司包括？ (hint: 单项计提坏账准备表) | Table5 c4计提理由="预计无法收回"的r3/r4/r5（r2蓝海为"逾期涉诉"） |
| Q60 | 008 [图](files/images/008.jpg) | json_array | 3 项: ["新疆东方环宇投资（集团）有限公司","昌吉环宅世纪城房地产开发有限公司","昌吉市德声房地产经纪有限公司"] | 关联租赁情况表中出租方有哪些？ (hint: 关联租赁情况) | Table2 关联租赁 r2..r4 c0 出租方名称，不含合计行 |
| Q63 | 008 [图](files/images/008.jpg) | json_array | 2 项: [5130725.03,6087088.05] | 关键管理人员薪酬本期发生额和上期发生额分别是多少？ (hint: 关键管理人员薪酬) | Table3 关键管理人员薪酬 r1c1 本期发生额、r1c2 上期发生额 |
| Q82 | 010 [图](files/images/010.png) | json_array | 3 项: ["Day 2","Day 4","Day 5"] | 哪些天包含“评审记录”？ | Table1 r7 晚 19:00\|21:00 行含「评审记录」：c2、c4、c5 |
| Q93 | 010 [图](files/images/010.png) | json_array | 3 项: ["Day 2","Day 4","Day 5"] | 19:00-21:00 时段中，哪些天有“评审记录”产出？ | Table1 r7 行文本含「评审记录」的列 c2/c4/c5 |
| Q98 | 010 [图](files/images/010.png) | json_array | 3 项: ["Day 2","Day 3","Day 5"] | 哪些 Day 的上午 9:30-12:00 时段卡片带有 BP 模块标签？ | Table1 r2 上午行含「BP模块」：c2 Problem、c3 Product、c5 Business |
| Q228 | 023 [图](files/images/023.png) | json_array | 4 项: [2175,3418,34.7,21] | 请按表中顺序列出以下字段的答案：Total Malaria visit non-user、Total Non-malaria visit non-user、Total Malari… | 023 r22c5=2175、r22c6=3418、r22c7=34.7；Area数据行r1–r21共21个 |
| Q239 | 025 [图](files/images/025.png) | json_array | 2 项: [297,300] | 住宅客户与小型商业客户的总样本量分别是多少？ | 025 r2 Sample Size：Residential Total c3=297、Small Commercial Total c6=300 |
| Q242 | 025 [图](files/images/025.png) | json_array | 6 项: [9,7,8,14,17,16] | 提取“Twice times a year”一行的全部数据，并按照“住宅 Inland、住宅 Mild、住宅 Total、商业 Inland、商业 Mild、商业 Total”的顺… | 025 r4"Two times a year"：c1=9、c2="7%"、c3=8、c4=14、c5=17、c6=16 |
| Q243 | 025 [图](files/images/025.png) | json_array | 2 项: ["Once a year or annually","Never"] | 在住宅客户的 Total 列中，哪些频率对应的比例不低于 15%？ | 025 Residential Total列(c3)：15(r5)、33(r9)≥15；其余1/8/10/10/13/2低于15 |
| Q245 | 025 [图](files/images/025.png) | json_array | 2 项: ["Once every two years","Once every three years"] | 在住宅客户 Total 列中，哪些频率选项的比例相同且均为10%？ | 025 c3列r6=10、r7=10 |
| Q258 | 026 [图](files/images/026.png) | json_array | 4 项: [1,51,4,14] | 请按表中顺序列出以下字段的答案：Total 4Q2017、Total YTD、Wrong Patient YTD、Procedure Not Followed YTD。 | 026 r15c6=1、r15c7=51；Wrong Patient r9c7=4；Procedure Not Followed r12c7=14 |
| Q268 | 027 [图](files/images/027.jpg) | json_array | 4 项: [86,93.7,86.1,"GLM-OCR"] | 请按表中顺序列出以下字段的答案：GLM-OCR TEDs_TEST、GLM-OCR Nanonts-KIE、GLM-OCR Handwritten-Forms、突出显示模型。 (h… | 027 GLM-OCR列c1：r10 TEDS_TEST=86.0、r12 Nanonets-KIE=93.7、r13 Handwritten-Forms=86.1；突出显示=蓝绿框住的GLM-OCR |
| Q288 | 029 [图](files/images/029.png) | json_array | 4 项: [0,11,21,"Sosiologi og sosialentr."] | 请按表中顺序列出以下字段的答案：Fransk nivå 3 endelig valg、Spansk 1+2 endelig valg、Tysk 1+2* endelig valg、… | 029 Table2 r16c1=0、r19c1=11、r20c1=21；两表 Antall endelig valg 最大值 61 对应 Sosiologi og sosialentr.（Table1 r10） |
| Q308 | 031 [图](files/images/031.png) | json_array | 4 项: [10,3,10,9.3] | 请按表中顺序列出以下字段的答案：Borboleta Transgênero nota、满分队伍数量、最高分、最低分。 (hint: Grupo Especial Carnaval … | [重复值] 031 r7c1=10；Nota 满分 10 共 3 支（r5/r6/r7）；最高 10，最低 9.3（r2、r4 均 9,3） |
| Q318 | 032 [图](files/images/032.jpg) | json_array | 4 项: [70,"黄小云",82,11] | 请按表中顺序列出以下字段的答案：最低分、最低分姓名、计应10班分数、记录人数。 (hint: Excel测试成绩单) | 032 最低分 min=70（r9c4），姓名 黄小云（r9c1）；计应10班 r8c3→r8c4=82；数据行 r1–r11 共 11 人 |
| Q328 | 033 [图](files/images/033.jpg) | json_array | 4 项: ["46768.6㎡","116.03㎡","2077年08月31日止","纵向"] | 请按表中顺序列出以下字段的答案：共有宗地面积、房屋建筑面积、使用期限、表格方向。 (hint: 不动产权信息表) | 共有宗地/房屋建筑面积拆自 r7c1；使用期限 r8c1；表格方向见其他文字「纵向」 |
| Q348 | 035 [图](files/images/035.png) | json_array | 4 项: ["Third-party","HTML, PDF, TXT","HTML, PDF, ePub","HTML"] | 请按表中顺序列出以下字段的答案：MDX Book/article export、Quarkdown Targets、AsciiDoc Targets、MDX Targets。 (h… | r4c5、r9c1、r9c4、r9c5 |
| Q358 | 036 [图](files/images/036.jpg) | json_array | 4 项: ["是","是","否","是"] | 请按表中顺序列出以下字段的答案：是否横向拍摄、是否含金额列、是否含订单号字段、是否含明细行。 | [重复值] 拍摄方向=横向；金额列=单价/总价币制（值被打码）；无「订单号」字段；含1行商品明细 Table2 r1 |
| Q458 | 047 [图](files/images/047.jpg) | json_array | 4 项: ["专科","三峡大学","1534914xxxx","园林设计师"] | 请按表中顺序列出以下字段的答案：学历、毕业院校、联系电话、求职意向。 | [口径] 047 Table1 学历r2c3、毕业院校r2c5、联系电话r3c1、求职意向r4c1（按表中顺序） |
| Q478 | 049 [图](files/images/049.jpg) | json_array | 4 项: ["冷水机洗","77","95","175-185"] | 请按表中顺序列出以下字段的答案：洗涤建议、尺码 XL 衣长、尺码 M 胸围、XL 适合身高。 | [数字字符串] 049 Table1 r3c1 洗涤建议；Table2 表头 row1 XL=col5/M=col3：衣长 row2×col5=77，胸围 row3×col3=95，适合身高 row4×col5=175-185 |
| Q489 | 052 [图](files/images/052.jpg) | json_array | 2 项: ["注塑机MA3200ⅡS/1700","注塑机MA860/260G"] | 两种机器的名称及型号是什么？ | [口径] 052 Table2 r1c2、r2c2（商品名称及规格型号列，按表内顺序） |
| Q508 | 053 [图](files/images/053.jpg) | json_array | 4 项: ["0mg","6g","4g","0g"] | 请按表中顺序列出以下字段的答案：Sodium、Total Carbohydrate、Sugars、Protein。 (hint: Nutrition Facts) | 053 Table1 r7c1 Sodium、r8c1 Total Carbohydrate、r10c1 Sugars、r11c1 Protein |
| Q518 | 054 [图](files/images/054.jpg) | json_array | 4 项: ["4,4 g","12 g","14 g","0,11 g"] | 请按表中顺序列出以下字段的答案：Carbohydrates 125g、Proteins 100g、Proteins 125g、Salt 100g。 (hint: Voeding /… | 054 Table1 r4c2、r7c1、r7c2、r8c1（Eiwitten=Proteins、Zout=Salt） |
| Q538 | 056 [图](files/images/056.png) | json_array | 4 项: ["是","是","是","22:00"] | 请按表中顺序列出以下字段的答案：是否包含自由调整、是否包含评审记录、是否包含复盘、最后时间段。 (hint: 夏令营日程表) | [重复值] 自由调整 2 处（r2「自由调整 + 午餐」c1 colspan=6、r4「自由调整 + 阶段整理 + 晚餐」）；评审记录 3 处（r5 c2/c4/c5）；复盘 2 处（r6「阶段复盘 + 明确次日目标」、r5c2「复盘并改进产品方案」）；最后时间段 22:00「晚间休息」（r7；21:30 是否独立计时段见_verify/056 第5条） |
| Q548 | 057 [图](files/images/057.jpg) | json_array | 4 项: [3.6,47.7,39.3,5] | 请按表中顺序列出以下字段的答案：台积电人均奖金2025、SK海力士人均奖金2026E、三星电子人均奖金2026E、公司数量。 (hint: 芯片公司薪酬图表) | 台积电人均奖金2025 r10c4=3.6；SK海力士人均奖金2026E r15c4=47.7；三星电子人均奖金2026E r20c4=39.3；公司数量=5（英伟达/阿斯麦/台积电/SK海力士/三星电子） |
| Q569 | 060 [图](files/remaining/060.jpg) | structure | 1×9 / 9 格 | 请恢复 60.pdf 中“Table 9”的表头行结构。 (hint: Table 9-11 Search Q&A 评估) | [结构风险] Table 9 表头仅1行×9列，无列组（Agent Win/RAG Win/Tie 与 Agent%/RAG%/Tie% 均为单层，Difficulty 的合并只在正文）；与草稿一致 |
| Q570 | 060 [图](files/remaining/060.jpg) | json_array | 4 项: [869,536,159,174] | 请从 60.pdf 的“Table 9-11 Search Q&A 评估”中提取：Table 9 Total 行的 #、Agent Win、RAG Win、Tie。 (hint: … | Table 9 Total 行 r5：# c2=869、Agent Win c3=536、RAG Win c4=159、Tie c5=174；脚本草稿[196,321,168,184,869]误把整列#都取走 |
| Q589 | 062 [图](files/images/062.jpg) | structure | 2×14 / 16 格 | 请恢复 62.pdf 中“Table 13 中文创意写作评估”的表头行结构。 (hint: Table 13 中文创意写作评估) | [结构风险] Table 13 表头2行×14列，两个列组：Instruction Following(指令遵循) c2–c7、Writing Quality (写作质量) c8–c13，组内各重复 DS/Gem/Tie/DS%/Gem%/Tie%；与草稿一致 |
| Q619 | 065 [图](files/remaining/065.jpg) | structure | 1×6 / 6 格 | 请恢复 65.pdf 中“盈利预测和财务指标”的表头行结构。 (hint: 盈利预测和财务指标) | [结构风险] 065 Table1 盈利预测和财务指标 表头1行 r0c0-c5，无合并跨度 |
| Q639 | 067 [图](files/remaining/067.jpg) | structure | 1×6 / 6 格 | 请恢复 67.pdf 中“关键财务与估值指标”的表头行结构。 (hint: 财务预测与估值) | [结构风险] 067 Table4 关键财务与估值指标 表头 r0（草稿误用Table1资产负债表表头） |
| Q749 | 078 [图](files/images/078.png) | structure | 2×4 / 5 格 | 请恢复 78.png 中“Amazon consolidated statements of operations”的表头行结构。 (hint: Amazon consolidat… | [结构风险] 078 表头 2 行：(0,0) 空格 rowspan=2、"Year Ended December 31," colspan=3、r1 年度列；与 headersquestion Q749 参考一致 |
| Q759 | 079 [图](files/images/079.png) | structure | 2×4 / 5 格 | 请恢复 79.png 中“Amazon consolidated statements of cash flows”的表头行结构。 (hint: Amazon consolidat… | [结构风险] 079 表头 2 行：(0,0) 空格 rowspan=2、"Year Ended December 31," colspan=3、r1 2015/2016/2017；与 headersquestion Q759 参考一致 |
| Q779 | 081 [图](files/images/081.png) | structure | 2×5 / 6 格 | 请恢复 81.png 中“School board classes table”的表头行结构。 (hint: School board classes table) | [结构风险] 081 Table1 表头 row0-1；SCHOOL/BOARD rowspan=2，CLASSES colspan=3 覆盖 col2-4，二级表头 CLASS/STRENGTH/SPORTS 在 row1；与 _verify/081.md 及 headersquestion Q779 参考一致 |
| Q789 | 082 [图](files/images/082.png) | structure | 2×12 / 13 格 | 请恢复 82.png 中“表1-2 分部分项工程量清单及计价表（号清单）”的表头行结构。 (hint: 表1-2 分部分项工程量清单及计价表（号清单）) | [结构风险] 082 Table1 表头 row0-1；「其中」colspan=3 下辖人工费/机械费/管理费(col8-10)，其余 9 列 rowspan=2；单位在列名括号内无独立单位行 |
| Q799 | 083 [图](files/images/083.png) | structure | 2×7 / 8 格 | 请恢复 83.png 中“The Error Rate on Different Forms”的表头行结构。 (hint: The Error Rate on Different … | [结构风险] 083 Table1 表头 row0-1；Error rate colspan=2 覆盖 col5-6，其下 X/Y 与 %age；标题「The Error Rate on Different Forms」为跨 7 列合并标题不计入表头，与 headersquestion Q799 参考一致 |
| Q809 | 084 [图](files/images/084.png) | structure | 1×12 / 12 格 | 请恢复 84.png 中“Catalog of chemicals”的表头行结构。 (hint: Catalog of chemicals) | [结构风险] 084 Table1：单位行（g/m³ / m²/s / °C / $）并入所属列名、不单独计表头行，故 row_count=1、col_count=12，与 headersquestion Q809 及 _verify/084.md 一致；表下筛选行与左侧勾选框列不计入 |
| Q819 | 085 [图](files/images/085.png) | structure | 1×9 / 9 格 | 请恢复 85.png 中“Production and distribution”的表头行结构。 (hint: Production and distribution) | [结构风险] 085 Table1 表头1行9列；单位行(MT/M$)并入列名不单独计行，与 _verify/085.md 及 headersquestion.md Q819 参考结构逐字一致 |
| Q829 | 086 [图](files/images/086.png) | structure | 1×5 / 5 格 | 请恢复 86.png 中“entry field value table”的表头行结构。 (hint: entry field value table) | [结构风险] 086 Table1 表头1行5列，无合并无单位行（草稿一致） |
| Q839 | 087 [图](files/images/087.png) | structure | 1×13 / 13 格 | 请恢复 87.png 中“Classification Results Heatmap”的表头行结构。 (hint: Classification Results Heatmap) | [结构风险] 087 Table1 热力图 1 行表头 13 列：r0c0 为纵轴标签 Fruit，col1-12 为 12 个横轴指标；无合并无单位行 |
| Q879 | 091 [图](files/images/091.png) | structure | 3×9 / 15 格 | 请恢复 91.png 中“Actual vs Predicted confusion/percent table”的表头行结构。 (hint: Actual vs Predicte… | [结构风险] 表头 3 行裁剪自 091extract.md，row0 col0 rowspan=2 保留；与 headersquestion.md 参考一致 |
| Q905 | 093 [图](files/images/093.jpg) | json_array | 2 项: ["basic structure","local structure perturbations"] | 请从 93.jpg 的“ASCII Summary records table”中提取：中间列的两个 Description。 (hint: ASCII Summary recor… | 中间列 col1 的 r3/r4 两格 |

## 5. P4：格式与高置信抽检

### 5.1 空答案 4 条（均需核对空串/取值口径）

| 题号 | 文档 | 类型 | 当前答案 | 问题 | 空值核对 | 说明 |
|---|---|---|---|---|---|---|
| Q252 | 026 [图](files/images/026.png) | string | (空) | 该表最左侧的表头或字段名是什么？ | 空串 vs "Units"：备注称 r0c0 空白、r0c1="Units" | 026 表头r0c0为空白单元格，最左有字表头为r0c1="Units" |
| Q259 | 027 [图](files/images/027.jpg) | string | (空) | 该文件中主表或主区域的标题是什么？ (hint: OCR benchmark table) | 空串 vs "OCR benchmark table"：备注称图内无标题、hint 为 OCR benchmark table | 027 图内无独立标题文字，主表/主区域标题按hint为OCR benchmark table |
| Q459 | 048 [图](files/images/048.jpg) | string | (空) | 该文件中主表或主区域的标题是什么？ | 空串 vs "资产负债表"：备注按科目性质推定资产负债表 | 048 Table1 图内无caption行，最上方仅表头「项目\|期末余额\|年初余额」；图片顶端y<5有一行被裁切文字残留不可辨读，按报表科目性质推定为资产负债表，gold也可能取「项目」或hint「资产负债表（资产部分）」 |
| Q484 | 051 [图](files/images/051.jpg) | string | (空) | 请提取“是否含二维码/图标”对应的值。 | 空串 vs "Yes"：备注明确写「取含图标=Yes」，当前空串，明显冲突 | 051 左上角有海关徽标图标、未发现二维码（顶部/编号被打码）；「二维码/图标」为复合项，取含图标=Yes |

### 5.2 数值尾零/格式 11 条

TSV 原值是带尾零的字符串，提交时按数值规范化；若判分是数值比较则无碍，若按字符串精确匹配则可能丢分。

| 题号 | 文档 | TSV 原值 | 当前值 | 问题 |
|---|---|---|---|---|
| Q34 | 006 [图](files/images/006.jpg) | 32239502.30 | 32239502.3 | 坏账表中，期末余额中坏账准备总计是多少 (hint: 坏账表中) |
| Q37 | 006 [图](files/images/006.jpg) | 30650191.70 | 30650191.7 | 坏账表中，期初余额中坏账准备总计是多少 (hint: 坏账表中) |
| Q45 | 006 [图](files/images/006.jpg) | 1987509.80 | 1987509.8 | 单项计提坏账准备表，新疆海联三邦投资有限公司的坏账准备是多少? (hint: 单项计提坏账准备表) |
| Q265 | 027 [图](files/images/027.jpg) | 94.0 | 94 | 请提取“GLM-OCR OCRBench (Text)”对应的值。 (hint: OCR benchmark table) |
| Q385 | 039 [图](files/images/039.png) | 0.0170 | 0.017 | 请提取“Gender female coefficient”对应的值。 |
| Q436 | 045 [图](files/images/045.jpg) | 90.10 | 90.1 | 请提取“PubTabNet TabStructNet TEDS”对应的值。 (hint: FinTabNet and PubTabNet results) |
| Q437 | 045 [图](files/images/045.jpg) | 95.10 | 95.1 | 请提取“PubTabNet FLAG-Net TEDS”对应的值。 (hint: FinTabNet and PubTabNet results) |
| Q568 | 059 [图](files/images/059.jpg) | 82.80 | 82.8 | 请计算 BrowseComp (Pass@1) 中 Gemini-3.1-Pro High、K2.6 Thinking、GLM-5.1 Thinking 三者平均分，保留两位小数。… |
| Q584 | 061 [图](files/images/061.jpg) | 40.00 | 40 | 请从 61.pdf 的“Table 12 中文功能写作评估”中提取：Oral Writing 中 Dialogue 的 DS%。 (hint: Table 12 中文功能写作评估) |
| Q664 | 069 [图](files/remaining/069.jpg) | 61.0 | 61 | 请从 69.pdf 的“Table 1 SQA perturbation results”中提取：TAPASBASE inter 的 After ALL。 (hint: Table… |
| Q812 | 084 [图](files/images/084.png) | 250.00 | 250 | 请从 84.png 的“Catalog of chemicals”中提取：Glycol Ether PM 的 Pack size。 (hint: Catalog of chemic… |

另：Q468 / Q681 / Q714 的备注要求保留 `.00` / `0.10`，当前 xlsx 为数值；若 gold 按字符串精确匹配，需要改回字符串。

### 5.3 高置信但备注含备选 5 条

| 题号 | 文档 | 类型 | 当前答案 | 问题 | 备注 |
|---|---|---|---|---|---|
| Q401 | 041 [图](files/images/041.png) | number | 8 | 请给出该表可见主表的列数；如果图片基本为空则填写 0。 | 041 Table1 可见主表列数 8（Subjects+Mask+3 接触面积+3 最大力）；若整幅四指标块合并计 14 列 |
| Q441 | 046 [图](files/images/046.jpg) | number | 6 | 请给出该表可见主表的列数；如果图片基本为空则填写 0。 | 046 Table1 col_count=6（按第0行最细一层：3个字段名+3个取值）；若按第4行4个字段名口径则为4 |
| Q449 | 047 [图](files/images/047.jpg) | number | 4 | 联系电话有几位是加密的？ | 047 Table1 r3c1「1534914xxxx」末4位以x隐去 → 4位；若口径为「几个号码被加密」则为1 |
| Q520 | 055 [图](files/images/055.jpg) | string | 中文为主，夹带英文/型号与单位 | 该表主要使用哪种语言或语言组合？ (hint: 套餐表) | 055 extract 语言项原文「简体中文为主，夹带英文/型号与单位（DDR4、ECC、i7-8750H、P2000、G 等）」；若 gold 为短口径可能写作「中文」或「中英混合」 |
| Q688 | 071 [图](files/remaining/071.jpg) | string | 杂质，不大于 | 请找出该页表头中横跨 Fe、C、N、H、O 的上级栏目名称。 | 第 1 行列组名（r1c18，colspan=7 覆盖 col18–24，其中 Fe C N H O 为 col18–22）；若按 colspan=5 口径其覆盖恰为 Fe…O，答案文本不变 |

### 5.4 Q112 / Q113 疑似无表头幻觉

012 的 Table 1 没有表头行，当前按列语义写成「序号 / 证书要求」；若 gold 取 Table 2/3/4，则可能是「Course of Study / Remarks」。这两条同时出现在 P2/P1，需优先定表。

| 题号 | 文档 | 当前答案 | 问题 | 备注 |
|---|---|---|---|---|
| Q112 | 012 [图](files/images/012.jpg) | 序号 | 请给出该表可见主表的最左侧的表头或字段名是什么？ (hint: Co-Scholastic Achievement) | Table 1 无表头行（表头行数0），最左列仅为序号 1–9，按 extract 列语义写作「序号」；若指 Table 2/3/4 则为「Course of Study」 |
| Q113 | 012 [图](files/images/012.jpg) | 证书要求 | 请给出该表可见主表的最右侧的表头或字段名是什么？ (hint: Co-Scholastic Achievement) | 同上：Table 1 最右列为证书要求（值均为 Attach copy of certificate）；若指 Table 2/3/4 则为「Remarks」 |

### 5.5 高置信 number/string 抽检 30 条

从 006–008、060–077、084–089、092 这些已知高风险文档中，抽 30 条 high 的 number/string；非穷举，用于估算 high 组残余错误率。

| 题号 | 文档 | 类型 | 当前答案 | 问题 | 备注/抽检理由 |
|---|---|---|---|---|---|
| Q28 | 006 [图](files/images/006.jpg) | number | -19920438.75 | 应收账款表，1年以内账款，本期变动是多少？ (hint: 应收账款表) | Table2 r1：160112139.83 − 180032578.58 |
| Q49 | 006 [图](files/images/006.jpg) | number | 2321245.42 | 单项计提坏账准备表，预计无法回收的账款总计多少？ (hint: 单项计提坏账准备表) | Table5 计提理由="预计无法收回"三行r3+r4+r5账面余额合计（=坏账准备合计，100%计提） |
| Q64 | 008 [图](files/images/008.jpg) | number | 956363.02 | 关键管理人员薪酬本期比上期减少多少？ (hint: 关联租赁情况) | Table3 r1：6087088.05 − 5130725.03（hint 标错表，实为关键管理人员薪酬） |
| Q571 | 060 [图](files/remaining/060.jpg) | number | 16.2 | 请从 60.pdf 的“Table 9-11 Search Q&A 评估”中提取：Table 10 V4 Agentic Search 的 Tool Calls。 (hint: T… | Table 10 r1c1 Tool Calls（V4 Agentic Search，表无列组） |
| Q578 | 060 [图](files/remaining/060.jpg) | number | 368 | 请计算 Table 11 中 TOTAL 行 V4 win 和 V3.2 win 合计。 (hint: Table 9-11 Search Q&A 评估) | Table 11 TOTAL r14c3 V4 win 269 + r14c4 V3.2 win 99 = 368，两值同属 Internal Evaluation 列组 |
| Q588 | 061 [图](files/images/061.jpg) | number | 642 | 请计算 Media Writing 的 Subtotal 中 DS win 与 Gem win 的合计。 (hint: Table 12 中文功能写作评估) | Table 12 Media Writing Subtotal r20c3 DS win 386 + r20c4 Gem win 256 = 642（Internal Evaluation 列组） |
| Q598 | 062 [图](files/images/062.jpg) | number | 591 | 请计算 Fan Fiction 的指令遵循 DS win 与写作质量 DS win 之和。 (hint: Table 13 中文创意写作评估) | Table 13 Fan Fiction r4：指令遵循组 DS r4c2 253 + 写作质量组 DS r4c8 338 = 591 |
| Q606 | 063 [图](files/remaining/063.jpg) | number | 2940 | 请计算 Cathedral Peak 2 与 Cathedral Peak 3 的 Mean annual rainfall 之和。 (hint: Table 1 catchmen… | Table 1 r6c4 1436 + r7c4 1504 = 2940（Cathedral Peak 2 与 3 的 Mean annual rainfall） |
| Q614 | 064 [图](files/remaining/064.jpg) | number | 69 | 请从 64.pdf 的“Table 5”中提取：Stewarts Ck 5 的 Published total flow reduction (%)。 (hint: Table 5… | Table 5 Stewarts Ck 5 r8c3 Published total flow reduction (%)=69；Estimated 组 c5=64 不取 |
| Q624 | 065 [图](files/remaining/065.jpg) | number | 8.4 | 请从 65.pdf 的“盈利预测和财务指标”中提取：2023 市盈率（PE）。 (hint: 盈利预测和财务指标) | 065 Table1 r8 市盈率（PE）× c2(2023)=8.4；与067 Table4 P/E r13c2一致 |
| Q642 | 067 [图](files/remaining/067.jpg) | number | 4897 | 请从 67.pdf 的“财务预测与估值”中提取：利润表中 2025E 销售费用。 (hint: 财务预测与估值) | Table2 利润表 销售费用 r4 c4(2025E)=4897；4897/22776=21.5% 与066销售费用率2025E一致 |
| Q650 | 068 [图](files/remaining/068.jpg) | number | 81.6 | 请从 68.pdf 的“第一张表”中提取：TABLEFORMERLARGE inter 在 TABFACT Before Perturb 的 test。 | Table1 TABLEFORMERLARGE inter r11 Before test c2=81.6（After test c6亦81.6，两列同值） |
| Q657 | 068 [图](files/remaining/068.jpg) | string | TABLEFORMERLARGE inter-sqa | 请找出 WTQ 表中 test 最高的模型。 | Table2 WTQ test 列最大值 52.6（r10），高于TAPASLARGE inter-sqa 50.4 |
| Q665 | 069 [图](files/remaining/069.jpg) | string | 0.1% | 请从 69.pdf 的“Table 1 SQA perturbation results”中提取：TABLEFORMERBASE inter 的 VP。 (hint: Table … | Table1 TABLEFORMERBASE inter r11 VP c5=0.1%（r9/r13 亦0.1%） |
| Q673 | 070 [图](files/remaining/070.jpg) | number | 194.8 | 请从 70.pdf 的“Table II real-time stereo matching methods”中提取：ESAW [6] 的 MDE/s。 (hint: Table … | 列组 MDE/s¹（r6c2），行组 ESAW [6] |
| Q683 | 071 [图](files/remaining/071.jpg) | string | Ti-8Al-1Mo-1V | 请从 71.pdf 的“表1 工业纯钛、α型和近α型钛合金牌号和化学成分”中提取：TA11 的名义化学成分。 | 列「名义化学成分」r26c1 |
| Q688 | 071 [图](files/remaining/071.jpg) | string | 杂质，不大于 | 请找出该页表头中横跨 Fe、C、N、H、O 的上级栏目名称。 | [重点: 备注含备选] 第 1 行列组名（r1c18，colspan=7 覆盖 col18–24，其中 Fe C N H O 为 col18–22）；若按 colspan=5 口径其覆盖恰为 Fe…O，答案文本不变 |
| Q692 | 072 [图](files/remaining/072.jpg) | string | 表1（续） | 请从 72.pdf 的“表1（续）和表2 β型和近β型钛合金牌号及化学成分”中提取：第1页左侧竖排表名。 | 第 1 页左侧竖排表名 |
| Q700 | 073 [图](files/remaining/073.jpg) | number | 13 | 请从 73.pdf 的“表2（续）”中一共分析了多少种材料 | 表2（续）数据行 TB5–TB17 共 13 行（row_count 17 − 表头 4 行） |
| Q713 | 074 [图](files/images/074.jpg) | string | John Smith | 请从 74.jpg 的“A complex table invoice”中提取：Customer 姓名。 (hint: A complex table invoice) | row1 c2 colspan=2 合并格「Customer: John Smith 321 Willow Way …」中的姓名 |
| Q722 | 075 [图](files/images/075.jpg) | string | $250000 | 请从 75.jpg 的“Pro Forma Capitalization Table”中提取：Round 1 Raise。 (hint: Pro Forma Capitalizat… | 075 Table2 r2c2="Round 1 Raise" → r2c3=$250000（原图 $250,000） |
| Q731 | 076 [图](files/images/076.jpg) | number | 100 | 请从 76.jpg 的“Simple Income Statement”中提取：Resume/CV Editing and Coaching Revenue。 (hint: Sim… | 076 r3 "(+) Resume/CV Editing and Coaching:" c1=100 |
| Q741 | 077 [图](files/images/077.jpg) | number | 749988 | 请从 77.pdf 的“Monster Beverage consolidated financial statements”中提取：Balance Sheets 中 2020 T… | 077 Table1 r25 Total current liabilities c2(2020)=749988；六项之和勾稽通过 |
| Q748 | 077 [图](files/images/077.jpg) | number | 3894904 | 请计算 2021、2020、2019 三年 NET INCOME 合计。 (hint: Monster Beverage consolidated financial statem… | 077 Table2 r9 NET INCOME：1377475+1409594+1107835=3894904 |
| Q816 | 084 [图](files/images/084.png) | number | 4899.3 | 请计算 Ferric Nitrate 的 Density 与 n-Pentane 的 Density 之和。 (hint: Catalog of chemicals) | 084 Table1 col4 Density：Ferric Nitrate 364.04(row5) + n-Pentane 4535.26(row6) = 4899.30 |
| Q825 | 085 [图](files/images/085.png) | string | Risk | 请从 85.png 的“Production and distribution”中提取：LG Chem. 汇总行 Status。 (hint: Production and dis… | 085 Table1 LG Chem. 汇总行 r10c1 |
| Q834 | 086 [图](files/images/086.png) | string | Nitin | 请从 86.png 的“entry field value table”中提取：entry_id 为 6 的 first_name。 (hint: entry field valu… | 086 Table1 entry_id=6、slug=first_name 行 r12（id 56）→ value r12c4；草稿取 r0c1 为误 |
| Q851 | 088 [图](files/images/088.png) | string | Melbourne | 请从 88.png 的“Games by Continent”中提取：Summer 16 的 City。 (hint: Games by Continent) | 088 Table1 展开子表 r7（Season Summer / Number 16）City = r7c3 |
| Q858 | 088 [图](files/images/088.png) | number | 27 | 请找出 Year 较晚的一行的 Season Number。 (hint: Games by Continent) | 088 Table1 Year 较晚为 r8（2000 Sydney），其 Number = r8c1 = 27（Summer 27） |
| Q891 | 092 [图](files/images/092.jpg) | number | 16000000 | 请从 92.jpg 的“Funnel management plan conversion rates”中提取：2016-17 行 Annual Target。 (hint: Fu… | 2016-17 行 r6c1 ANNUAL TARGET |

### 5.6 判分口径确认清单

- 空值：`""` / `0` / 缺行，gold 用哪一种？重点看 P2 的空占位数组和 4 条空答案。
- 合计：含不含“合计/总计/其中”行？Q7、Q8、Q22、Q35、Q57 等仍有分歧。
- 单位：元 / 万元 / 百万元 / 亿元；百分号还是小数；保留几位小数。
- 格式：中英混排、全角/半角括号、冒号、空格、`Co- Scholastic` 这类 OCR 空格。
- 题型：number 题不要输出字符串；json_array 的元素顺序和类型（数字 vs 数字字符串）要统一。

## 附录 A：20 条已改答案（67.7 与 73.7 都包含，列出供回归核对）

| 题号 | 文档 | 类型 | 修订前 | 当前值 | 依据 |
|---|---|---|---|---|---|
| Q22 | 005 [图](files/output_images/005/embedded01.jpg) | json_array | ["专项储备","未分配利润","少数股东权益"] | ["专项储备","未分配利润","少数股东权益","股东权益合计"] | Table1 r10本年增减变动金额非空列c8/c10/c11；股东权益合计(c12)为合计项未列，是否计入待确认 |
| Q106 | 011 [图](files/images/011.jpg) | string | 生物信息学算法原理 | 生物信息学算法原理/Algorithms in computational biology | Table1 r2c1「中文：生物信息学算法原理」；同字段 r3c1 为英文「Algorithms in computational biology」，答案是否含英文名不确定 |
| Q121 | 013 [图](files/images/013.jpg) | number | 8 | 5 | Table1 JSON col_count=8；实际表头信息行 7 字段、规格区本体最细 5 列（已读 013.jpg 一次核对） |
| Q143 | 015 [图](files/images/015.jpg) | string | (70) or more. | Component & Specification | extract 指定 Q143=Table1 r2c1；取值列无独立表头（备选 Component & Specification r1c0） |
| Q152 | 016 [图](files/images/016.jpg) | string | Socket | Component & Specification | 本页顶部续表 Table1 r0c0；若按主表 Table2 则首个字段名为 The Box r2c0 |
| Q158 | 016 [图](files/images/016.jpg) | json_array | ["set of (9) pieces","11EU/2016 R1 Page 45 of 81","Yes","No"] | ["pieces","11EU/2016 R1 Page 45 of 81","Yes","No"] | Table3 r6c0；页脚经读 016.jpg 一次确认为「11EU/2016 R1 Page 45 of 81」；Photoelectric Item Name 为红色斜体=Yes；全页无图片/示意图=No |
| Q229 | 024 [图](files/images/024.png) | string | Services performed and frequency | Services performed | 024 图内无独立标题行，hint/文档标题即此；表内首格为"Services Performed"(见Q232) |
| Q247 | 025 [图](files/images/025.png) | number | 1194 | 597 | 025 Sample Size行 r2 全部6格求和 236+61+297+235+65+300=1194；若只计两个Total列则为597 |
| Q252 | 026 [图](files/images/026.png) | string | Units | (空) | [空值核对] 空串 vs "Units"：备注称 r0c0 空白、r0c1="Units"；原备注：026 表头r0c0为空白单元格，最左有字表头为r0c1="Units" |
| Q259 | 027 [图](files/images/027.jpg) | string | OCR benchmark table | (空) | [空值核对] 空串 vs "OCR benchmark table"：备注称图内无标题、hint 为 OCR benchmark table；原备注：027 图内无独立标题文字，主表/主区域标题按hint为OCR benchmark table |
| Q269 | 028 [图](files/images/028.jpg) | string | 学期课程表 | 20 -20 学期第 学期课程表 | 028 Table1 名=学期课程表；extract「其他文字」称表框上方标题为「20 -20 学期第 学期课程表」（年份/学期为空格），题干 hint 亦为「学期课程表」，取表名 |
| Q459 | 048 [图](files/images/048.jpg) | string | 资产负债表 | (空) | [空值核对] 空串 vs "资产负债表"：备注按科目性质推定资产负债表；原备注：048 Table1 图内无caption行，最上方仅表头「项目\|期末余额\|年初余额」；图片顶端y<5有一行被裁切文字残留不可辨读，按报表科目性质推定为资产负债表，gold也可能取「项目」或hint「资产负债表（资产部分）」 |
| Q471 | 049 [图](files/images/049.jpg) | number | 4 | 6 | 049 Table1 可见主表列数 4（x≈9/97/325/412/642）；若题目指 Table2 尺码表则为 6，未指定表 |
| Q484 | 051 [图](files/images/051.jpg) | string | Yes | (空) | [空值核对] 空串 vs "Yes"：备注明确写「取含图标=Yes」，当前空串，明显冲突；原备注：051 左上角有海关徽标图标、未发现二维码（顶部/编号被打码）；「二维码/图标」为复合项，取含图标=Yes |
| Q532 | 056 [图](files/images/056.png) | string | 时间段 | Day 1 机会发现 | 056 表头 r0c0 无文字（extract：时间列无文字标题，仅显示 9:30\|12:00 等时间段）；gold 可能为「时间」/「时间段」或改取 r0c1「Day 1 / 机会发现」，见_verify/056 第2条 |
| Q542 | 057 [图](files/images/057.jpg) | string | 公司 | CEO 总薪酬 | 057 表头 r0c0、r0c1 在图中均无文字标题（r0c0 位置为「澎湃·美数课」栏目标识），第 0 列为公司名；gold 可能为「CEO总薪酬」（最左侧有文字的表头）或「澎湃·美数课」，见_verify/057 第1条 |
| Q638 | 066 [图](files/remaining/066.jpg) | number | 8163 | 81.6 | 归母净利润合计 r28 c3/c4/c5 = 2397+2764+3002 = 8163 百万元（=81.6 亿元，题目未给单位） |
| Q703 | 073 [图](files/remaining/073.jpg) | string | 2 | 1 | 列组「主要成分」下子列 Zr（c8）仅两行有值：TB9 3.5~4.5、TB17 0.5~2.5；按区间上限>1.5 计 2 个，按区间下限>1.5（整体大于）计 1 个（仅 TB9）；「—」不计 |
| Q817 | 084 [图](files/images/084.png) | string | Stearalkonium Chloride | Stearalkonium Chloride, Guar Gum | 084 Table1 col3 Resistance index 可见 15 行最大值 0.9658 并列出现两次：Stearalkonium Chloride(row8) 与 Guar Gum(row13)；按表内先后取首行，若 gold 要求全部则应含 Guar Gum |
| Q862 | 089 [图](files/images/089.png) | json_array | [9, 10] | [10] | _verify/089.md 判读：紫色大块 7（r6-9,c0）右侧与其同高的成对小块 r8c1=9、r9c1=10，按 Q866 口径记为紫色区域内黄色小块 → [9,10]；严格像素上 9 为橙(255,192,0)、10 为黄(255,255,0)，若只取纯黄则为 [10] |

## 附录 B：2 条等价确认（Q20 / Q849）

| 题号 | 文档 | 类型 | 修订前 | 当前值 | md 值 | 说明 |
|---|---|---|---|---|---|---|
| Q20 | 003 [图](files/output_images/003/embedded01.jpg) | number | 223689870.83 | 223689870.83 | 223689870.83 <- 人工核查：236222873.52 | 净利润r24c2 236222873.52 − 投资收益r11c2 12533002.69；"投资收入"取投资收益，未考虑税影响 |
| Q849 | 088 [图](files/images/088.png) | structure | {"row_count":2,"col_count":9,"cells":[{"text":"Games by Continent","row":0,"col":0,"rowspan":1,"cols… | {"row_count":2,"col_count":9,"cells":[{"text":"Games by Continent","row":0,"col":0,"rowspan":1,"cols… | {"row_count":2,"col_count":4,"cells":[{"text":"Games by Continent","row":0,"col":0,"rowspan":1,"cols… | 按本轮修正后的 088extract.md（表头2行、像素竖线 x=179/423/727 → Place=Flag/City/Country 即 c2-4、Dates=Year/From/To 即 c5-7、c0-1 空、c8 空）给；注意 headersquestion.md Q849 参考为 3 行（并把 Place 放 c1-3、并把子表头 Seas… |

## 附录 C：与 `files/headersquestion.md` 参考不一致的结构题

`headersquestion.md` 早于本轮重提取；071/072/073/074/075/092 的结构已按两遍复核重建。以下只作交叉核对，不改当前答案。

| 题号 | 文档 | 差异 | 参考 / 当前 |
|---|---|---|---|
| Q679 | 071 [图](files/remaining/071.jpg) | 行列数一致、单元格建模不同 | 参考：`{"row_count":4,"col_count":25,"cells":[{"text":"合金牌号","row":0,"col":0,"rowspan":3,"colspan":1},{"text":"名义化学成分","row":0,"col":1,"rowspan":3,"colspan":1},{"text":"化学成分（质量分数）/%","row":0,"col":23,"rowspan":3,"colspan":1},{"text":"主要成分","row":1,"col":2,"rowspan":1,"colspan":16},{"text":"杂质，不大于","row":1,…`<br>当前：`{"row_count":4,"col_count":25,"cells":[{"text":"合金牌号","row":0,"col":0,"rowspan":4,"colspan":1},{"text":"名义化学成分","row":0,"col":1,"rowspan":4,"colspan":1},{"text":"化学成分（质量分数）/%","row":0,"col":2,"rowspan":1,"colspan":23},{"text":"主要成分","row":1,"col":2,"rowspan":1,"colspan":16},{"text":"杂质，不大于","row":1,…` |
| Q699 | 073 [图](files/remaining/073.jpg) | 行列数一致、单元格建模不同 | 参考：`{"row_count":4,"col_count":20,"cells":[{"text":"合金牌号","row":0,"col":0,"rowspan":3,"colspan":1},{"text":"名义化学成分","row":0,"col":1,"rowspan":3,"colspan":1},{"text":"化学成分（质量分数）/%","row":0,"col":1,"rowspan":3,"colspan":1},{"text":"主要成分","row":1,"col":2,"rowspan":1,"colspan":11},{"text":"杂质，不大于","row":1,"…`<br>当前：`{"row_count":4,"col_count":20,"cells":[{"text":"合金牌号","row":0,"col":0,"rowspan":4,"colspan":1},{"text":"名义化学成分","row":0,"col":1,"rowspan":4,"colspan":1},{"text":"化学成分（质量分数）/%","row":0,"col":2,"rowspan":1,"colspan":18},{"text":"主要成分","row":1,"col":2,"rowspan":1,"colspan":11},{"text":"杂质，不大于","row":1,…` |
| Q709 | 074 [图](files/images/074.jpg) | 行列数一致、单元格建模不同 | 参考：`{"row_count":3,"col_count":4,"cells":[{"text":"Invoice #123456789","row":0,"col":0,"rowspan":1,"colspan":3},{"text":"14 January 2025","row":0,"col":3,"rowspan":1,"colspan":1},{"text":"Pay to:","row":1,"col":0,"rowspan":1,"colspan":2},{"text":"Customer:","row":1,"col":2,"rowspan":1,"colspan":2},{"tex…`<br>当前：`{"row_count":3,"col_count":4,"cells":[{"text":"Invoice #123456789","row":0,"col":0,"rowspan":1,"colspan":3},{"text":"14 January 2025","row":0,"col":3,"rowspan":1,"colspan":1},{"text":"Pay to: Acme Billing Co. 123 Main St. Cityville, NA 12345","row":1,"col":0,"rowspan":1,"colspan":2},{"text":"Custome…` |
| Q719 | 075 [图](files/images/075.jpg) | 行列数一致、单元格建模不同 | 参考：`{"row_count":3,"col_count":13,"cells":[{"text":"Common","row":0,"col":0,"rowspan":3,"colspan":1},{"text":"Common Stock","row":0,"col":1,"rowspan":1,"colspan":4},{"text":"Investor Rounds","row":0,"col":5,"rowspan":1,"colspan":6},{"text":"Exit","row":0,"col":11,"rowspan":1,"colspan":2},{"text":"Founde…`<br>当前：`{"row_count":3,"col_count":13,"cells":[{"text":"Common","row":0,"col":0,"rowspan":3,"colspan":1},{"text":"Common Stock","row":0,"col":1,"rowspan":1,"colspan":4},{"text":"Investor Rounds","row":0,"col":5,"rowspan":1,"colspan":6},{"text":"Exit","row":0,"col":11,"rowspan":1,"colspan":2},{"text":"Founde…` |
| Q849 | 088 [图](files/images/088.png) | 行列数不同（参考 3×9 / 当前 2×9） | 参考：`{"row_count":3,"col_count":9,"cells":[{"text":"Games by Continent","row":0,"col":0,"rowspan":1,"colspan":9},{"text":"","row":1,"col":0,"rowspan":1,"colspan":1},{"text":"Place","row":1,"col":1,"rowspan":1,"colspan":3},{"text":"Dates","row":1,"col":5,"rowspan":1,"colspan":3},{"text":"Season","row":2,"…`<br>当前：`{"row_count":2,"col_count":9,"cells":[{"text":"Games by Continent","row":0,"col":0,"rowspan":1,"colspan":9},{"text":"","row":1,"col":0,"rowspan":1,"colspan":2},{"text":"Place","row":1,"col":2,"rowspan":1,"colspan":3},{"text":"Dates","row":1,"col":5,"rowspan":1,"colspan":3},{"text":"","row":1,"col":8…` |
| Q889 | 092 [图](files/images/092.jpg) | 行列数一致、单元格建模不同 | 参考：`{"row_count":6,"col_count":13,"cells":[{"text":"FUNNEL MANAGEMENT PLAN BASED ON INDIVIDUAL CONVERSION RATES","row":0,"col":0,"rowspan":1,"colspan":13},{"text":"Account Manager","row":1,"col":0,"rowspan":1,"colspan":3},{"text":"Debaljit Mukherjee","row":1,"col":3,"rowspan":1,"colspan":9},{"text":"","…`<br>当前：`{"row_count":6,"col_count":13,"cells":[{"text":"FUNNEL MANAGEMENT PLAN BASED ON INDIVIDUAL CONVERSION RATES","row":0,"col":0,"rowspan":1,"colspan":13},{"text":"Account Manager","row":1,"col":0,"rowspan":1,"colspan":3},{"text":"Debaljit Mukherjee","row":1,"col":3,"rowspan":1,"colspan":10},{"text":"",…` |
| Q899 | 093 [图](files/images/093.jpg) | 行列数一致、单元格建模不同 | 参考：`{"row_count":2,"col_count":3,"cells":[{"text":"XXX","row":0,"col":0,"rowspan":1,"colspan":1},{"text":"Summary","row":0,"col":1,"rowspan":1,"colspan":2},{"text":"Description","row":1,"col":1,"rowspan":1,"colspan":1},{"text":"Variable Names(units)","row":1,"col":2,"rowspan":1,"colspan":1}]}`<br>当前：`{"row_count":2,"col_count":3,"cells":[{"text":"XXX","row":0,"col":0,"rowspan":1,"colspan":1},{"text":"Summary","row":0,"col":1,"rowspan":1,"colspan":2},{"text":"","row":1,"col":0,"rowspan":1,"colspan":1},{"text":"Description","row":1,"col":1,"rowspan":1,"colspan":1},{"text":"Variable Names(units)","…` |

## 附：估算假设与复跑

- 73.7 按每题等权、无部分分折算；若平台加权/给部分分，239 这个总数只是近似。
- “20 条已改全对”是乐观假设；若其中有错，低置信池更大，high 组承担的错误更少。
- “无回归”假设：若当前答案在修正旧题的同时改错了原本正确的题，净 +54 会低估实际修正数，但总错误仍是 239 左右。
- 旧版 `low_confidence.md` 已备份到 `/tmp/low_confidence_before_261127.md`。
- 本文件只读 `submit-answer.xlsx`，未修改提交答案。

