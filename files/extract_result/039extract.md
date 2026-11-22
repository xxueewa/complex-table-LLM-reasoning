# 039 - 回归系数表：EQ-5D 健康效用值与中度 AD 健康状态效用减值的 Bootstrap 回归结果

## Tables

### Table 1: 变量对「EQ-5D health utility score self-assessed current health state」与「Utility decrement associated with moderate AD health state」的系数与 Bootstrap 标准误
- 来源: files/images/039.png
- 表头行数: 2（第 0 行：Variable、Category 各纵向跨 2 行；「EQ-5D health utility score self-assessed current health state」横向跨 2 列、「Utility decrement associated with moderate AD health state」横向跨 2 列。第 1 行：Coefficient | Bootstrap SE* | Coefficient | Bootstrap SE*。按最细一层计 6 列）
- 数据行数: 13（Intercept、Age、Gender、Some college、Some university、4 个收入档、Know someone with AD、ADKT score、Multiple R-squared、Adjusted R-squared）
- 末两行（Multiple R-squared / Adjusted R-squared）在图中为跨列排版：标签横跨 Variable+Category 两列，两个数值分别横跨各自模型块的两列，故以 colspan=2 建模
- 图中「—」（长破折号）表示该格无对应估计值，按原样保留为「—」

```json
{"row_count": 15, "col_count": 6, "cells": [
{"text": "Variable", "row": 0, "col": 0, "rowspan": 2, "colspan": 1},
{"text": "Category", "row": 0, "col": 1, "rowspan": 2, "colspan": 1},
{"text": "EQ-5D health utility score self-assessed current health state", "row": 0, "col": 2, "rowspan": 1, "colspan": 2},
{"text": "Utility decrement associated with moderate AD health state", "row": 0, "col": 4, "rowspan": 1, "colspan": 2},
{"text": "Coefficient", "row": 1, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "Bootstrap SE*", "row": 1, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "Coefficient", "row": 1, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "Bootstrap SE*", "row": 1, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "Intercept", "row": 2, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "—", "row": 2, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "0.8308", "row": 2, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "0.0349", "row": 2, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "0.2650", "row": 2, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "0.0580", "row": 2, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "Age", "row": 3, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "Years", "row": 3, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "-0.0014", "row": 3, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "0.0004", "row": 3, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "-0.0035", "row": 3, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "0.0007", "row": 3, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "Gender", "row": 4, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "Female versus male", "row": 4, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "0.0170", "row": 4, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "0.0131", "row": 4, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "0.0480", "row": 4, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "0.0218", "row": 4, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "Some college", "row": 5, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "Versus high school or less", "row": 5, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "-0.0030", "row": 5, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "0.0201", "row": 5, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "0.0441", "row": 5, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "0.0297", "row": 5, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "Some university", "row": 6, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "Versus high school or less", "row": 6, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "0.0329", "row": 6, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "0.0194", "row": 6, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "0.0784", "row": 6, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "0.0256", "row": 6, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "Income: $20 to 40 K", "row": 7, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "Versus less than $20 K", "row": 7, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "0.1019", "row": 7, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "0.0256", "row": 7, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "0.0254", "row": 7, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "0.0349", "row": 7, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "Income: $40 to 60 K", "row": 8, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "Versus less than $20 K", "row": 8, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "0.0841", "row": 8, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "0.0258", "row": 8, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "-0.0062", "row": 8, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "0.0361", "row": 8, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "Income: $60 to 80 K", "row": 9, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "Versus less than $20 K", "row": 9, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "0.0999", "row": 9, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "0.0267", "row": 9, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "0.0504", "row": 9, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "0.0368", "row": 9, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "Income: $80 K and +", "row": 10, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "Versus less than $20 K", "row": 10, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "0.1065", "row": 10, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "0.0279", "row": 10, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "0.0479", "row": 10, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "0.0333", "row": 10, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "Know someone with AD", "row": 11, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "Versus not knowing", "row": 11, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "—", "row": 11, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "—", "row": 11, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "0.0032", "row": 11, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "0.0215", "row": 11, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "ADKT score", "row": 12, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "—", "row": 12, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "—", "row": 12, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "—", "row": 12, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "0.0107", "row": 12, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "0.0099", "row": 12, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "Multiple R-squared", "row": 13, "col": 0, "rowspan": 1, "colspan": 2},
{"text": "0.1028", "row": 13, "col": 2, "rowspan": 1, "colspan": 2},
{"text": "0.1415", "row": 13, "col": 4, "rowspan": 1, "colspan": 2},
{"text": "Adjusted R-squared", "row": 14, "col": 0, "rowspan": 1, "colspan": 2},
{"text": "0.0877", "row": 14, "col": 2, "rowspan": 1, "colspan": 2},
{"text": "0.1208", "row": 14, "col": 4, "rowspan": 1, "colspan": 2}
]}
```

## 其他文字
- 脚注（表底线下方，原文）：*Bold indicates statistical significance (i.e., P<.05).
- 表头中的「Bootstrap SE*」带星号，指向上述脚注；表中未出现其他正文、标题或资料来源。
- 文档语言：英文。
- 加粗（统计显著）的单元格：Intercept 行 4 个数值；Age 行 4 个数值；Gender 行的 0.0480 与 0.0218；Some university 行的 0.0784 与 0.0256；四个 Income 行的 EQ-5D 系数与其标准误（0.1019/0.0256、0.0841/0.0258、0.0999/0.0267、0.1065/0.0279）。其余数值为常规字重。
- 收入档 EQ-5D 系数按表内顺序：$20 to 40 K = 0.1019、$40 to 60 K = 0.0841、$60 to 80 K = 0.0999、$80 K and + = 0.1065（非单调下降；其中最高值为 $80 K and + 档 0.1065）。
