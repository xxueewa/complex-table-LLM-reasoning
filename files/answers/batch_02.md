# 批次 2：文档 007, 008, 010, 011, 012


## 文档 007（源表见 files/extract_result/007extract.md）
可用表：Table 1: 投资性房地产（注释11） | Table 2: 固定资产（注释12 汇总表） | Table 3: 固定资产情况（注释12（一）1. 固定资产情况）

Q51 [structure/json] hint="固定资产情况表"
  问：恢复固定资产情况表的第一行，第一列表结构。
  脚本草稿（仅供参考，可能错）：{"row_count":1,"col_count":1,"cells":[{"text":"项目","row":0,"col":0,"rowspan":1,"colspan":1}]}  (行列裁剪 rows=1 cols=1)

Q52 [thinking/number] hint="固定资产情况表"
  问：固定资产期初账面价值合计比期末账面价值合计多多少？

Q53 [thinking/number] hint="固定资产情况表"
  问：固定资产中房屋及建筑物和机器设备的期末账面价值合计是多少？

Q54 [thinking/string] hint="固定资产情况表"
  问：固定资产期末账面价值最高的资产类别是什么？

Q55 [thinking/number] hint="固定资产情况表"
  问：固定资产累计折旧本期计提合计是多少？

Q56 [thinking/number] hint="固定资产情况表"
  问：固定资产情况表中有几个资产类别？不含“合计”

Q57 [extract/json_array] hint="固定资产情况表"
  问：固定资产情况表中账面原值期末余额按资产类别列出。

Q58 [extract/json_array] hint="固定资产情况表"
  问：固定资产情况表本期购置的各分类资产金额是多少？

Q59 [extract/json_array] hint="固定资产情况表"
  问：固定资产情况表本期购置的房屋及建筑，官网设备，运输工具分别是多少？

## 文档 008（源表见 files/extract_result/008extract.md）
可用表：Table 1: 关联交易情况（表头缺失的续表片段） | Table 2: 关联租赁情况（4. 关联租赁情况） | Table 3: 关键管理人员薪酬（5. 关键管理人员薪酬） | Table 4: 本公司应收关联方款项（6. 关联方应收应付款项（1））

Q60 [extract/json_array] hint="关联租赁情况"
  问：关联租赁情况表中出租方有哪些？

Q61 [extract/json_array] hint="关联租赁情况"
  问：关联租赁情况表中租赁资产种类是什么？

Q62 [extract/number] hint="关联租赁情况"
  问：关联租赁情况表合计行中，承担的租赁负债利息支出本期发生额是多少？

Q63 [extract/json_array] hint="关键管理人员薪酬"
  问：关键管理人员薪酬本期发生额和上期发生额分别是多少？

Q64 [thinking/number] hint="关联租赁情况"
  问：关键管理人员薪酬本期比上期减少多少？

Q65 [thinking/number] hint="关联租赁情况"
  问：关联租赁情况表中有多少个出租方？

Q66 [thinking/string] hint="关键管理人员薪酬"
  问：本期支付租金最高的出租方是哪一个？

Q67 [extract/number] hint="本公司应收关联方款项"
  问：应收账款中昌吉高新明德燃气有限责任公司的期末账面余额是多少？

Q68 [extract/number] hint="本公司应收关联方款项"
  问：应收账款中昌吉高新明德燃气有限责任公司的期末坏账准备是多少？

Q69 [thinking/number] hint="本公司应收关联方款项"
  问：本公司应收关联方款项表中出现了几类项目名称？

Q70 [thinking/number] hint="本公司应收关联方款项"
  问：其他应收款中两家关联方的期末账面余额合计是多少？

## 文档 010（源表见 files/extract_result/010extract.md）
可用表：Table 1: 营期日程表（Day 1–Day 6 全周期时间安排）

Q71 [thinking/string]
  问：此营最后一个活动是什么？

Q72 [extract/string]
  问：Day 1 的主题是什么？

Q73 [extract/string]
  问：Day 4 上午 9:30-12:00 的任务是什么？

Q74 [thinking/number]
  问：复盘的持续时间是多少分钟？

Q75 [extract/json_array]
  问：Day 6 下午 14:00-17:30 包含哪些事项？

Q76 [extract/string]
  问：Day 3 晚上 19:00-21:00 的产出是什么？

Q77 [extract/string]
  问：哪一天有“项目路演”？

Q78 [thinking/number]
  问：“自由调整 + 午餐”持续多少分钟

Q79 [thinking/number]
  问：“阶段复盘 + 明确次日目标”持续多少小时？

Q80 [thinking/string]
  问：每天晚上 22:00 后安排的事项是什么？

Q81 [thinking/number]
  问：Day 2 有几个正式学习/项目任务卡片？不含午餐、晚餐、复盘、休息。

Q82 [thinking/json_array]
  问：哪些天包含“评审记录”？

Q83 [thinking/json_array]
  问：哪些天包含绿色“成果”标签？

Q84 [thinking/number]
  问：这张营期日程表一共包含几天？

Q85 [extract/string]
  问：Day 5 的主题是什么？

Q86 [extract/string]
  问：Day 6 的主题是什么？

Q87 [extract/string]
  问：Day 2 上午 9:30-12:00 的任务是什么？

Q88 [extract/string]
  问：Day 5 上午 9:30-12:00 的 BP 模块是什么？

Q89 [extract/json_array]
  问：Day 4 下午 14:00-17:30 包含哪两个任务？

Q90 [extract/json_array]
  问：Day 6 下午 14:00-17:30 包含哪两个事项？

Q91 [thinking/number]
  问：从 12:00 到 14:00 的“自由调整 + 午餐”持续多少分钟？

Q92 [thinking/number]
  问：从 17:30 到 19:00 的“自由调整 + 阶段整理 + 晚餐”持续多少分钟？

Q93 [thinking/json_array]
  问：19:00-21:00 时段中，哪些天有“评审记录”产出？

Q94 [thinking/json_array]
  问：14:00-17:30 时段中，哪些天的卡片带有绿色“成果”标签？

Q95 [extract/string]
  问：Day 3 下午的开发实战卡片产出标签是什么？

Q96 [extract/string]
  问：Day 4 上午 9:30-12:00 的成果标签是什么？

Q97 [thinking/number]
  问：Day 2 一天内包含几个正式任务卡片？不含午餐、晚餐、复盘和休息。

Q98 [thinking/json_array]
  问：哪些 Day 的上午 9:30-12:00 时段卡片带有 BP 模块标签？

## 文档 011（源表见 files/extract_result/011extract.md）
可用表：Table 1: Course Outline

Q99 [extract/string] hint="Course Outline"
  问：该文件中主表或主区域的标题是什么？

Q100 [extract/string] hint="Course Outline"
  问：该表主要使用哪种语言或语言组合？

Q101 [thinking/number] hint="Course Outline"
  问：请给出该表可见主表的列数；如果图片基本为空则填写 0。

Q102 [extract/string] hint="Course Outline"
  问：该表最左侧的表头或字段名是什么？

Q103 [extract/string] hint="Course Outline"
  问：该表最右侧的表头或字段名是什么？

Q104 [extract/string] hint="Course Outline"
  问：请提取“课程代码/Course Code”对应的值。

Q105 [extract/number] hint="Course Outline"
  问：请提取“学分/Credits”对应的值。

Q106 [extract/string] hint="Course Outline"
  问：请提取“课程名称/Course Name”对应的值。

Q107 [extract/string] hint="Course Outline"
  问：请提取“课程类型/Course Type”对应的值。

Q108 [thinking/json_array] hint="Course Outline"
  问：请按表中顺序列出以下字段的答案：授课语言/Language of Instruction、开课院系/School、先修课程/Prerequisite、授课教师/Teacher。

## 文档 012（源表见 files/extract_result/012extract.md）
可用表：Table 1: Co-Scholastic Achievement | Table 2: A. Only for TGT (Mathematics) | Table 3: B. Only for TGT (Science) | Table 4: C. Only for TGT (Social Studies)

Q109 [extract/string] hint="Co-Scholastic Achievement"
  问：该文件中主表或主区域的标题是什么？

Q110 [extract/string] hint="Co-Scholastic Achievement"
  问：该表主要使用哪种语言或语言组合？

Q111 [thinking/number] hint="Co-Scholastic Achievement"
  问：请给出该表可见主表的列数；如果图片基本为空则填写 0。

Q112 [extract/string] hint="Co-Scholastic Achievement"
  问：请给出该表可见主表的最左侧的表头或字段名是什么？

Q113 [extract/string] hint="Co-Scholastic Achievement"
  问：请给出该表可见主表的最右侧的表头或字段名是什么？

Q114 [extract/string] hint="Co-Scholastic Achievement"
  问：请提取“第一个体育项目”对应的值。

Q115 [extract/string] hint="Co-Scholastic Achievement"
  问：请提取“证书要求”对应的值。

Q116 [extract/string] hint="Co-Scholastic Achievement"
  问：请提取“NCC 项目”对应的值。

Q117 [extract/string] hint="Co-Scholastic Achievement"
  问：请提取“包含的文化活动”对应的值。

Q118 [thinking/json_array] hint="Co-Scholastic Achievement"
  问：请按表中顺序列出以下字段的答案：数学表的阶段数、科学表包含科目、社会科学表包含科目、是否多级表头。
