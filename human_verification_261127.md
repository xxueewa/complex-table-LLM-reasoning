# 人工复核记录（11 题，已核验）

- 生成时间：2026-11-27 20:09:33（本地时间）
- 最终核验：2026-12-06
- 生成脚本：`node files/scripts/build_human_verification_261127.js`
- 来源：`human_verification.md` 的 184 条复核结果
- 复核结论：**11/11 已按核验后的 extract 逐题确认，当前答案全部保持不变**
  - 003/024/025/052/055/056/062 的 extract 内容正确
  - 036extract 修正手写批注 `19CT` → `1PCT`（Q354 数值段仍为 121.75）
  - 080extract 修正 2016 年 Net Increase in Cash `26490` → `28480`（Q769 行对应仍为 45）
- 答案列：`submit-answer.xlsx` 当前实际提交值；原因列保留原不确定点与本次核验依据
- 图片：沿用 `human_verification.md` 的缩略图，可点击查看原图

| 题号 | 图片 | 问题 | 答案 | 原不确定原因与核验依据 |
|---|---|---|---|---|
| Q19 | <a href="files/output_images/003/embedded01.jpg" target="_blank"><img src="files/output_images/003/embedded01.jpg" width="120" alt="embedded01.jpg" loading="lazy"></a> | 营业总收入由那些项组成？ | ["主营业务收入","其他业务收入"] | 003合并利润表r1营业总收入下无子项拆分，注释36明细未抽取，按标准口径推测 【复核未采纳 md 值】md 拟改为：["营业成本","税金及附加","销售费用","管理费用","研发费用","财务费用","其他收益","投资收益","净敞口套期收益","公允价值变动收益","信用减值损失","资产减值损失","资产处置收益"]；保留依据：13 项是营业利润以下项目；营业总收入标准构成为主营业务收入+其他业务收入 |
| Q238 | <a href="files/images/024.png" target="_blank"><img src="files/images/024.png" width="140" alt="024.png" loading="lazy"></a> | 请按表中顺序列出以下字段的答案：Never serviced residential inland、Don’t know/refused residential total、Frequency once every two years residential inland、表格主分区数量。 (hint: Services performed and frequency) | [20,2,10,2] | 024 r6"Have never had equipment serviced" Inland=20；024无Don't know/refused与"once every two years"行，按同族025 Table1 r10c3=2、r6c1=10推得；主分区数=2 【复核未采纳 md 值】md 拟改为：[20,2,10,42]；保留依据：同题原因与 024extract 均写「主分区数量=2」 |
| Q248 | <a href="files/images/025.png" target="_blank"><img src="files/images/025.png" width="140" alt="025.png" loading="lazy"></a> | 在小型商业客户 Total 列中，找出比例低于10%的所有频率选项。 | ["Once every two years","Once every three years","Once every four years or less frequently","Don’t know/Refused"] | 025 Small Commercial Total列(c6)：6、2、5、4<10；Sample Size(300)与Installed Central AC(n/a)排除；"Don't know/Refused"作是否计入需推断 【复核未采纳 md 值】md 拟改为：["Two times a year","Once a year or annually","Once every two years","Once every three years","Once every four years or less frequently","Never","Don’t know/Refused"]；保留依据：16%/23%/25% 不低于 10%；同题原因只列 6/2/5/4 四项 |
| Q354 | <a href="files/images/036.jpg" target="_blank"><img src="files/images/036.jpg" width="140" alt="036.jpg" loading="lazy"></a> | 手写批注的值是什么？ | 121.75 | 手写批注三段 1PCT/121.75/1.2，题型为 number 故取其中的数值段 121.75；若口径要三段需改为字符串 【复核未采纳 md 值】md 拟改为：1 pct,121.75,1.2；保留依据：该题为 extract/number，同题原因明确取数值段 121.75 |
| Q491 | <a href="files/images/052.jpg" target="_blank"><img src="files/images/052.jpg" width="140" alt="052.jpg" loading="lazy"></a> | 请给出该表可见主表的列数；如果图片基本为空则填写 0。 | 9 | 052 Table2 标注「可见主表，9 列」；若按 Table1 表头信息栏最细一行为 8，题目未指定表 【复核未采纳 md 值】md 拟改为：8；保留依据：052extract 标注商品明细表为「可见主表，9 列」 |
| Q492 | <a href="files/images/052.jpg" target="_blank"><img src="files/images/052.jpg" width="140" alt="052.jpg" loading="lazy"></a> | 该表最左侧的表头或字段名是什么？ | 项号 | 052 Table2 r0c0；若指 Table1 表单区则最左字段为 境内发货人 【复核未采纳 md 值】md 拟改为：境内发货人；保留依据：052 可见主表 Table2 r0c0=项号 |
| Q493 | <a href="files/images/052.jpg" target="_blank"><img src="files/images/052.jpg" width="140" alt="052.jpg" loading="lazy"></a> | 该表最右侧的表头或字段名是什么？ | 征免 | 052 Table2 r0c8；若指 Table1 最细一行则最右字段为 杂费 【复核未采纳 md 值】md 拟改为：""；保留依据：052 可见主表 Table2 r0c8=征免 |
| Q528 | <a href="files/images/055.jpg" target="_blank"><img src="files/images/055.jpg" width="140" alt="055.jpg" loading="lazy"></a> | 请按表中顺序列出以下字段的答案：最低活动价、最高活动价、备注中是否含退换规则、表格下方说明条数。 (hint: 套餐表) | [399,79999,"是",3] | 最低活动价=399（r12 加1000G机械硬盘 活动价列；若只统计套餐行则最低为 20699，见_verify/055 第5条口径分歧）；最高活动价=79999（r9 套餐H c12）；注2「3年内非人为原因质量问题硬件免费换新」属换货规则（无退货条款，按“退换”记 是）；表格下方说明 3 条（注1/注2/注3） 【复核未采纳 md 值】md 拟改为：[20299,79999,"是",3]；保留依据：055 表内无 20299；最低活动价 399（加装行），套餐最低 20699 |
| Q531 | <a href="files/images/056.png" target="_blank"><img src="files/images/056.png" width="140" alt="056.png" loading="lazy"></a> | 请给出该表可见主表的列数；如果图片基本为空则填写 0。 (hint: 夏令营日程表) | 7 | 056 Table1 col_count=7（1 个时间列 + Day1-Day6）；若不计时序列 6 列，见_verify/056 第3条口径待确认 【复核未采纳 md 值】md 拟改为：6；保留依据：056extract 主表 7 列（1 时间列 + 6 Day 列） |
| Q595 | <a href="files/images/062.jpg" target="_blank"><img src="files/images/062.jpg" width="120" alt="062.jpg" loading="lazy"></a> | 请从 62.pdf 的“Table 13 中文创意写作评估”中提取：Creative Writing (创意写作) 的写作质量 DS/Gem/Tie。 (hint: Table 13 中文创意写作评估) | [4,2,0] | Table 13 Creative Writing r17c8/c9/c10 = 写作质量组 DS/Gem/Tie 三值（勿取指令遵循组 r17c2/c3/c4=2,4,0）；脚本草稿[4,2,0,66.67,33.33,0]多带百分比，个数口径待定（备选[4,2,0,66.67,33.33,0.00]） 【复核未采纳 md 值】md 拟改为：[2,4,0]；保留依据：062 图 Writing Quality 组 DS/Gem/Tie=4/2/0；md 的 2/4/0 是指令遵循组 |
| Q769 | <a href="files/images/080.png" target="_blank"><img src="files/images/080.png" width="120" alt="080.png" loading="lazy"></a> | 请恢复 80.png 中 Balance 表的 Cash 行，对应在 CashFlow 表的哪一行？ (hint: Historical Results financial statements) | 45 | 080 Table1（46 行单表）：Balance 段 Cash=row16，六值 167971/181210/183715/211069/239550/272530 与 Cash Flow 段 Closing Cash Balance=row45 逐格相同。题型 number，故给 0 基行号 45（行标签为 Closing Cash Balance；若按 1 基则为 46） 【复核未采纳 md 值】md 拟改为：15；保留依据：080 同题原因明确给 0 基行号 45；md 的 15 为笔误 |

## 附：本次已处理（173 条）

- 改答案 20 条：Q22、Q106、Q121、Q143、Q152、Q158、Q229、Q247、Q252、Q259、Q269、Q459、Q471、Q484、Q532、Q542、Q638、Q703、Q817、Q862
- 确认等价 2 条：Q20、Q849（Q20 仅批注、Q849 col_count 4→9）
- 保持原值 151 条（含 Q899）；完整复核记录见 `human_verification.md`

> 说明：`files/answers/*.tsv` 的 confidence 仍保留低置信标记；本文件只反映人工复核后的待办口径，未改动流水线元数据。
> 若要完全按 md 拟改值覆盖这 11 条，执行 `APPLY_ALL=1 node files/scripts/apply_human_revisions.js submit-answer.xlsx submit-answer.xlsx`。
