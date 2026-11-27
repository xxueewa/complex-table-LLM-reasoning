# 批次 11：文档 055, 056, 057, 058, 059


## 文档 055（源表见 files/extract_result/055extract.md）
可用表：Table 1: 套餐表 | Table 2: 店长推荐

Q519 [extract/string] hint="套餐表"
  问：该文件中主表或主区域的标题是什么？

Q520 [extract/string] hint="套餐表"
  问：该表主要使用哪种语言或语言组合？

Q521 [extract/number] hint="套餐表"
  问：请给出该表可见主表的列数；如果图片基本为空则填写 0。

Q522 [extract/string] hint="套餐表"
  问：该表最左侧的表头或字段名是什么？

Q523 [extract/string] hint="套餐表"
  问：该表最右侧的表头或字段名是什么？

Q524 [extract/string] hint="套餐表"
  问：请提取“套餐分类之一”对应的值。

Q525 [extract/string] hint="套餐表"
  问：请提取“是否含红色配置文字”对应的值。

Q526 [extract/string] hint="套餐表"
  问：请提取“是否含 DDR4”对应的值。

Q527 [extract/string] hint="套餐表"
  问：请提取“是否含价格列”对应的值。

Q528 [thinking/json_array] hint="套餐表"
  问：请按表中顺序列出以下字段的答案：最低活动价、最高活动价、备注中是否含退换规则、表格下方说明条数。

## 文档 056（源表见 files/extract_result/056extract.md）
可用表：Table 1: 夏令营日程表

Q529 [extract/string] hint="夏令营日程表"
  问：包含蓝色标签的模块一共有多少个？

Q530 [extract/string] hint="夏令营日程表"
  问：该表主要使用哪种语言或语言组合？

Q531 [extract/number] hint="夏令营日程表"
  问：请给出该表可见主表的列数；如果图片基本为空则填写 0。

Q532 [extract/string] hint="夏令营日程表"
  问：该表最左侧的表头或字段名是什么？

Q533 [extract/string] hint="夏令营日程表"
  问：该表最右侧的表头或字段名是什么？

Q534 [extract/number] hint="夏令营日程表"
  问：请提取“天数”对应的值。

Q535 [extract/string] hint="夏令营日程表"
  问：请提取“是否包含上午/中午/下午/晚上分区”对应的值。

Q536 [extract/string] hint="夏令营日程表"
  问：请提取“是否包含项目路演”对应的值。

Q537 [extract/string] hint="夏令营日程表"
  问：请提取“是否包含 MVP”对应的值。

Q538 [thinking/json_array] hint="夏令营日程表"
  问：请按表中顺序列出以下字段的答案：是否包含自由调整、是否包含评审记录、是否包含复盘、最后时间段。

## 文档 057（源表见 files/extract_result/057extract.md）
可用表：Table 1: 芯片公司这么挣钱，员工能拿到多少？

Q539 [extract/string] hint="芯片公司薪酬图表"
  问：该文件中主表或主区域的标题是什么？

Q540 [extract/string] hint="芯片公司薪酬图表"
  问：该表主要使用哪种语言或语言组合？

Q541 [extract/number] hint="芯片公司薪酬图表"
  问：请给出该表可见主表的列数；如果图片基本为空则填写 0。

Q542 [extract/string] hint="芯片公司薪酬图表"
  问：该表最左侧的表头或字段名是什么？

Q543 [extract/string] hint="芯片公司薪酬图表"
  问：该表最右侧的表头或字段名是什么？

Q544 [extract/string] hint="芯片公司薪酬图表"
  问：请提取“单位”对应的值。

Q545 [extract/number] hint="芯片公司薪酬图表"
  问：请提取“英伟达人均工资2025”对应的值。

Q546 [extract/number] hint="芯片公司薪酬图表"
  问：请提取“英伟达CEO总薪酬2025”对应的值。

Q547 [extract/number] hint="芯片公司薪酬图表"
  问：请提取“阿斯麦人均奖金2025”对应的值。

Q548 [thinking/json_array] hint="芯片公司薪酬图表"
  问：请按表中顺序列出以下字段的答案：台积电人均奖金2025、SK海力士人均奖金2026E、三星电子人均奖金2026E、公司数量。

## 文档 058（源表见 files/extract_result/058extract.md）
可用表：Table 1: Table 1 DeepSeek 基座模型对比

Q549 [structure/json] hint="Table 1 DeepSeek 基座模型对比"
  问：请恢复 58.pdf 中“Table 1 DeepSeek 基座模型对比”的表头行结构。
  脚本草稿（仅供参考，可能错）：{"row_count":1,"col_count":6,"cells":[{"text":"","row":0,"col":0,"rowspan":1,"colspan":1},{"text":"Benchmark (Metric)","row":0,"col":1,"rowspan":1,"colspan":1},{"text":"# Shots","row":0,"col":2,"rowsp  (表头 1 行)

Q550 [extract/json_array] hint="Table 1 DeepSeek 基座模型对比"
  问：请从 58.pdf 的“Table 1 DeepSeek 基座模型对比”中提取：Architecture 行三个模型的值。

Q551 [extract/string] hint="Table 1 DeepSeek 基座模型对比"
  问：请从 58.pdf 的“Table 1 DeepSeek 基座模型对比”中提取：DeepSeek-V4-Pro Base 的 # Total Params。
  脚本草稿（仅供参考，可能错）：DeepSeek-V4-Pro Base  (r0c5)

Q552 [extract/json_array] hint="Table 1 DeepSeek 基座模型对比"
  问：请从 58.pdf 的“Table 1 DeepSeek 基座模型对比”中提取：AGIEval (EM) 的三列分数。

Q553 [extract/number] hint="Table 1 DeepSeek 基座模型对比"
  问：请从 58.pdf 的“Table 1 DeepSeek 基座模型对比”中提取：MMLU-Pro (EM) 中 DeepSeek-V4-Pro Base 的分数。

Q554 [extract/json_array] hint="Table 1 DeepSeek 基座模型对比"
  问：请从 58.pdf 的“Table 1 DeepSeek 基座模型对比”中提取：HumanEval (Pass@1) 的三列分数。

Q555 [extract/number] hint="Table 1 DeepSeek 基座模型对比"
  问：请从 58.pdf 的“Table 1 DeepSeek 基座模型对比”中提取：LongBench-V2 (EM) 中 DeepSeek-V4-Flash Base 的分数。

Q556 [thinking/number] hint="Table 1 DeepSeek 基座模型对比"
  问：请计算 MMLU-Pro (EM) 中 DeepSeek-V4-Pro Base 比 DeepSeek-V3.2 Base 高多少分。

Q557 [thinking/string] hint="Table 1 DeepSeek 基座模型对比"
  问：请判断 AGIEval (EM) 三个模型中分数最高的模型名称。

Q558 [thinking/number] hint="Table 1 DeepSeek 基座模型对比"
  问：请计算 World Knowl. 下 C-Eval 与 CMMLU 两项中 DeepSeek-V4-Pro Base 分数之和。

## 文档 059（源表见 files/extract_result/059extract.md）
可用表：Table 1: Table 6 DeepSeek-V4-Pro-Max 与其他模型对比

Q559 [structure/json] hint="Table 6 DeepSeek-V4-Pro-Max 与其他模型对比"
  问：请恢复 59.pdf 中“Table 6 DeepSeek-V4-Pro-Max 与其他模型对比”的表头行结构。
  脚本草稿（仅供参考，可能错）：{"row_count":1,"col_count":8,"cells":[{"text":"","row":0,"col":0,"rowspan":1,"colspan":1},{"text":"Benchmark (Metric)","row":0,"col":1,"rowspan":1,"colspan":1},{"text":"Opus-4.6 Max","row":0,"col":2,"  (表头 1 行)

Q560 [extract/json_array] hint="Table 6 DeepSeek-V4-Pro-Max 与其他模型对比"
  问：请从 59.pdf 的“Table 6 DeepSeek-V4-Pro-Max 与其他模型对比”中提取：SimpleQA-Verified (Pass@1) 六个模型分数。

Q561 [extract/number] hint="Table 6 DeepSeek-V4-Pro-Max 与其他模型对比"
  问：请从 59.pdf 的“Table 6 DeepSeek-V4-Pro-Max 与其他模型对比”中提取：Codeforces (Rating) 中 DS-V4-Pro Max 的值。

Q562 [extract/number] hint="Table 6 DeepSeek-V4-Pro-Max 与其他模型对比"
  问：请从 59.pdf 的“Table 6 DeepSeek-V4-Pro-Max 与其他模型对比”中提取：Apex Shortlist (Pass@1) 中 DS-V4-Pro Max 的值。

Q563 [extract/number] hint="Table 6 DeepSeek-V4-Pro-Max 与其他模型对比"
  问：请从 59.pdf 的“Table 6 DeepSeek-V4-Pro-Max 与其他模型对比”中提取：Terminal Bench 2.0 (Acc) 中 GPT-5.4 xHigh 的值。

Q564 [extract/number] hint="Table 6 DeepSeek-V4-Pro-Max 与其他模型对比"
  问：请从 59.pdf 的“Table 6 DeepSeek-V4-Pro-Max 与其他模型对比”中提取：GDPval-AA (Elo) 中 Opus-4.6 Max 的值。

Q565 [extract/number] hint="Table 6 DeepSeek-V4-Pro-Max 与其他模型对比"
  问：请从 59.pdf 的“Table 6 DeepSeek-V4-Pro-Max 与其他模型对比”中提取：Toolathlon (Pass@1) 中 GLM-5.1 Thinking 的值。

Q566 [thinking/number] hint="Table 6 DeepSeek-V4-Pro-Max 与其他模型对比"
  问：请计算 GPQA Diamond 中 Gemini-3.1-Pro High 与 DS-V4-Pro Max 的分差。

Q567 [thinking/number] hint="Table 6 DeepSeek-V4-Pro-Max 与其他模型对比"
  问：请找出 Apex (Pass@1) 六个模型中的最高分。

Q568 [thinking/number] hint="Table 6 DeepSeek-V4-Pro-Max 与其他模型对比"
  问：请计算 BrowseComp (Pass@1) 中 Gemini-3.1-Pro High、K2.6 Thinking、GLM-5.1 Thinking 三者平均分，保留两位小数。
