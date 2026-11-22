# 048 - 合并资产负债表（资产类节选：项目 / 期末余额 / 年初余额）

## Tables

### Table 1: 资产负债表（资产部分）
- 来源: files/images/048.jpg
- 表头行数: 1（第 0 行 项目 / 期末余额 / 年初余额）。第 1 行「流动资产：」与第 22 行「非流动资产：」为分类小标题行：图中该行只在 x≈263 处有一条竖向分隔线（x≈427 处无），故建模为「小标题(1 列) + 空白合并单元格(2 列)」。
- 可见主表列数: 3（Q461）；最左侧表头: 项目（Q462）；最右侧表头: 年初余额（Q463）
- 说明: 所有金额已去掉千分位逗号；图中空白的金额单元格按规则填 ""。8 个项目名（衍生金融资产、买入返售金融资产、划分为持有待售的资产、一年内到期的非流动资产、其他流动资产、可供出售金融资产、投资性房地产、固定资产）末尾带一个极小的上标脚注标记，字迹无法辨认具体符号，故未录入文本。

```json
{"row_count": 31, "col_count": 3, "cells": [
{"text": "项目", "row": 0, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "期末余额", "row": 0, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "年初余额", "row": 0, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "流动资产：", "row": 1, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "", "row": 1, "col": 1, "rowspan": 1, "colspan": 2},
{"text": "货币资金", "row": 2, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "5288011738.39", "row": 2, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "2629981089.49", "row": 2, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "结算备付金", "row": 3, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "", "row": 3, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "", "row": 3, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "拆出资金", "row": 4, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "", "row": 4, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "", "row": 4, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "以公允价值计量且其变动计入当期损益的金融资产", "row": 5, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "3226301.37", "row": 5, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "6830273.97", "row": 5, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "衍生金融资产", "row": 6, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "", "row": 6, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "", "row": 6, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "应收票据", "row": 7, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "1010636.94", "row": 7, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "888800.00", "row": 7, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "应收账款", "row": 8, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "389409537.65", "row": 8, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "290733812.62", "row": 8, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "预付款项", "row": 9, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "474301533.93", "row": 9, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "509510514.92", "row": 9, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "应收保费", "row": 10, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "", "row": 10, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "", "row": 10, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "应收分保账款", "row": 11, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "", "row": 11, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "", "row": 11, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "应收分保合同准备金", "row": 12, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "", "row": 12, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "", "row": 12, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "应收利息", "row": 13, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "8746899.35", "row": 13, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "1645890.39", "row": 13, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "应收股利", "row": 14, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "", "row": 14, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "", "row": 14, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "其他应收款", "row": 15, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "291499926.83", "row": 15, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "364426205.02", "row": 15, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "买入返售金融资产", "row": 16, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "", "row": 16, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "", "row": 16, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "存货", "row": 17, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "69558687.59", "row": 17, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "79651862.50", "row": 17, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "划分为持有待售的资产", "row": 18, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "", "row": 18, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "", "row": 18, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "一年内到期的非流动资产", "row": 19, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "", "row": 19, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "", "row": 19, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "其他流动资产", "row": 20, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "533938653.95", "row": 20, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "545184036.20", "row": 20, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "流动资产合计", "row": 21, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "7059703916.00", "row": 21, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "4428852485.11", "row": 21, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "非流动资产：", "row": 22, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "", "row": 22, "col": 1, "rowspan": 1, "colspan": 2},
{"text": "发放贷款和垫款", "row": 23, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "", "row": 23, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "", "row": 23, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "可供出售金融资产", "row": 24, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "981477845.00", "row": 24, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "42732350.00", "row": 24, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "持有至到期投资", "row": 25, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "", "row": 25, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "", "row": 25, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "长期应收款", "row": 26, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "", "row": 26, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "", "row": 26, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "长期股权投资", "row": 27, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "478328423.92", "row": 27, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "482914333.17", "row": 27, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "投资性房地产", "row": 28, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "", "row": 28, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "", "row": 28, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "固定资产", "row": 29, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "11211345599.37", "row": 29, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "11517509788.66", "row": 29, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "在建工程", "row": 30, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "344034065.45", "row": 30, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "558797792.68", "row": 30, "col": 2, "rowspan": 1, "colspan": 1}
]}
```

## 其他文字
- 语言：全中文（科目名称）+ 阿拉伯数字金额（Q460）。
- 图片中未出现表标题行/caption，主表最上方的表头行为「项目 | 期末余额 | 年初余额」；若按「主表或主区域的标题」理解，可见的最左字段名为「项目」（Q459）。
- 图片最顶端（y<5）有一行被裁切掉的文字残留，无法辨读，未计入表格。
- 图片底部在「在建工程」处被裁切，非流动资产部分（在建工程之后）未显示。
- 金额单位为元（图中未出现「单位：元」字样）。
- 分类小标题：流动资产：、非流动资产：。
