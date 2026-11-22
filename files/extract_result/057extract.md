# 057 - 芯片公司薪酬图表（CEO总薪酬 / 人均工资 / 人均奖金）

## Tables

### Table 1: 芯片公司这么挣钱，员工能拿到多少？
- 来源: files/images/057.jpg
- 表头行数: 1（第 0 行为表头：第 0、1 列无文字标题（分别为公司名一列与年份一列，图中第 0 列位置放的是「澎湃·美数课」栏目标识），第 2-4 列为 CEO总薪酬 / 人均工资 / 人均奖金）
- 每个公司为一个块：公司名单元格纵向合并（英伟达/阿斯麦/台积电 rowspan=3；SK海力士/三星电子 rowspan=4）。
- 各公司块下方的说明文字框按整行 colspan=5 作为独立注记行录入。
- 缺失数据（如英伟达人均奖金、SK海力士与三星电子的 CEO总薪酬、三星电子 2026E 人均工资）在图中无数值，填 ""。

```json
{"row_count": 22, "col_count": 5, "cells": [
{"text": "", "row": 0, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "", "row": 0, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "CEO总薪酬", "row": 0, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "人均工资", "row": 0, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "人均奖金", "row": 0, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "英伟达", "row": 1, "col": 0, "rowspan": 3, "colspan": 1},
{"text": "2023", "row": 1, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "2135.7", "row": 1, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "22.8", "row": 1, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "", "row": 1, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "2024", "row": 2, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "3416.8", "row": 2, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "26.7", "row": 2, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "单位：万美元", "row": 2, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "2025", "row": 3, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "4986.6", "row": 3, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "30.1", "row": 3, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "", "row": 3, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "阿斯麦", "row": 4, "col": 0, "rowspan": 3, "colspan": 1},
{"text": "2023", "row": 4, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "288.6", "row": 4, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "11.3", "row": 4, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "1.5", "row": 4, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "2024", "row": 5, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "445.4", "row": 5, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "11.9", "row": 5, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "1.6", "row": 5, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "2025", "row": 6, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "575.7", "row": 6, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "12.6", "row": 6, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "1.8", "row": 6, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "普通员工的年度奖金平均为基本工资17%", "row": 7, "col": 0, "rowspan": 1, "colspan": 5},
{"text": "台积电", "row": 8, "col": 0, "rowspan": 3, "colspan": 1},
{"text": "2023", "row": 8, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "1724.9", "row": 8, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "9.1", "row": 8, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "2.3", "row": 8, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "2024", "row": 9, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "1121.8", "row": 9, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "9.7", "row": 9, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "3.0", "row": 9, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "2025", "row": 10, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "488.5", "row": 10, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "8.4", "row": 10, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "3.6", "row": 10, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "2025年调整，不超过0.3%的利润作为董事酬劳；不低于1%的利润作为员工分红，其中不低于 30%分配给基层。", "row": 11, "col": 0, "rowspan": 1, "colspan": 5},
{"text": "SK海力士", "row": 12, "col": 0, "rowspan": 4, "colspan": 1},
{"text": "2023", "row": 12, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "", "row": 12, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "8.2", "row": 12, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "", "row": 12, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "2024", "row": 13, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "", "row": 13, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "7.9", "row": 13, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "4.7", "row": 13, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "2025", "row": 14, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "", "row": 14, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "12.6", "row": 14, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "9.5", "row": 14, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "2026E", "row": 15, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "", "row": 15, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "", "row": 15, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "47.7", "row": 15, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "2025年9月，废除“利润分享金不超过基本工资10倍”上限，将年营业利润的10%纳入奖金池。", "row": 16, "col": 0, "rowspan": 1, "colspan": 5},
{"text": "三星电子", "row": 17, "col": 0, "rowspan": 4, "colspan": 1},
{"text": "2023", "row": 17, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "", "row": 17, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "8.1", "row": 17, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "", "row": 17, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "2024", "row": 18, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "", "row": 18, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "8.3", "row": 18, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "", "row": 18, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "2025", "row": 19, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "", "row": 19, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "10.7", "row": 19, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "", "row": 19, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "2026E", "row": 20, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "", "row": 20, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "", "row": 20, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "39.3", "row": 20, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "奖金上限为基本工资50%", "row": 21, "col": 0, "rowspan": 1, "colspan": 5}
]}
```

## 其他文字
- 大标题：芯片公司这么挣钱，员工能拿到多少？
- 栏目标识：澎湃·美数课（THE PAPER），位于表头行最左侧。
- 列标题（彩色标签形式）：CEO总薪酬（蓝紫色）、人均工资（青蓝色）、人均奖金（绿色）。
- 单位：万美元（写在英伟达块右侧，覆盖全部数值列）。
- 公司数量：5 家（英伟达、阿斯麦、台积电、SK海力士、三星电子）。
- 年份口径：英伟达/阿斯麦/台积电为 2023、2024、2025；SK海力士与三星电子为 2023、2024、2025、2026E。
- 注：1、除官方发布美元单位外，按统一汇率换算，1美元 ≈ 32 新台币≈ 1,474 韩元 ≈ 0.82 欧元；2、阿斯麦人均奖金按“短期激励-其他员工奖金/全球员工总数”得出；3、台积电人均奖金（分红）按“员工分红总额/员工人数“得出。
- 数据来源：英伟达、阿斯麦、台积电、SK海力士、三星财报、Wind、The Chosun Daily、The Korea Herald、Finance.BigGo
- 水印：知乎 @猫哥
- 语言：简体中文为主，夹带英文/外文（CEO、SK、Wind、The Chosun Daily、The Korea Herald、Finance.BigGo、THE PAPER）。
- 关键取值：英伟达人均工资2025 = 30.1；英伟达CEO总薪酬2025 = 4986.6；阿斯麦人均奖金2025 = 1.8；台积电人均奖金2025 = 3.6；SK海力士人均奖金2026E = 47.7；三星电子人均奖金2026E = 39.3。
