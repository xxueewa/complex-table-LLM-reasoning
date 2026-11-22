# 045 - FinTabNet and PubTabNet results（表名取自 tests.md hint；图片本身未包含标题行，仅含表格主体）

## Tables

### Table 1: FinTabNet and PubTabNet results
- 来源: files/images/045.jpg
- 表头行数: 2（第 0 行是分组标题行 FinTabNet，横跨全部 4 列；第 1 行为列名 Methods / Training Dataset / S-TEDS / TEDS，其中 "Training Dataset" 在图中折成两行但属同一单元格）。第 7 行是第二个分组标题行 PubTabNet，同样横跨 4 列，其后不再有列名行。
- 可见主表列数: 4（Q431）；最左侧表头: Methods（Q432）；最右侧表头: TEDS（Q433）
- 说明: 单元格中的 "-" 为原文所印占位符；TabStructNet [31] 的 S-TEDS 单元格为空白（图中无 "-"），按规则填 ""。

```json
{"row_count": 21, "col_count": 4, "cells": [
{"text": "FinTabNet", "row": 0, "col": 0, "rowspan": 1, "colspan": 4},
{"text": "Methods", "row": 1, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "Training Dataset", "row": 1, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "S-TEDS", "row": 1, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "TEDS", "row": 1, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "Det-Base [46]", "row": 2, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "PTN", "row": 2, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "41.57", "row": 2, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "-", "row": 2, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "GTE [46]", "row": 3, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "PTN + FTN", "row": 3, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "91.02", "row": 3, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "-", "row": 3, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "EDD [47]", "row": 4, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "PTN", "row": 4, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "90.60", "row": 4, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "-", "row": 4, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "TableFormer [25]", "row": 5, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "FTN", "row": 5, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "96.80", "row": 5, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "-", "row": 5, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "VAST", "row": 6, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "FTN", "row": 6, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "98.63", "row": 6, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "98.21", "row": 6, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "PubTabNet", "row": 7, "col": 0, "rowspan": 1, "colspan": 4},
{"text": "TabStructNet [31]", "row": 8, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "SciTSR", "row": 8, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "", "row": 8, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "90.10", "row": 8, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "FLAG-Net [20]", "row": 9, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "SciTSR", "row": 9, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "-", "row": 9, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "95.10", "row": 9, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "NCGM [19]", "row": 10, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "SciTSR", "row": 10, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "-", "row": 10, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "95.40", "row": 10, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "GTE [46]", "row": 11, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "PTN", "row": 11, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "93.01", "row": 11, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "-", "row": 11, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "RobustTabNet [24]", "row": 12, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "PTN", "row": 12, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "97.00", "row": 12, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "-", "row": 12, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "LGPMA [30]", "row": 13, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "PTN", "row": 13, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "96.70", "row": 13, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "94.60", "row": 13, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "SEM [45]", "row": 14, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "PTN", "row": 14, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "-", "row": 14, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "93.70", "row": 14, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "EDD [47]", "row": 15, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "PTN", "row": 15, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "89.90", "row": 15, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "88.30", "row": 15, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "TableMaster [44]", "row": 16, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "PTN", "row": 16, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "96.04", "row": 16, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "96.16", "row": 16, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "TableFramer [25]", "row": 17, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "PTN", "row": 17, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "96.75", "row": 17, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "93.60", "row": 17, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "TSRFormer [18]", "row": 18, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "PTN", "row": 18, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "97.50", "row": 18, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "-", "row": 18, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "TRUST [9]", "row": 19, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "PTN", "row": 19, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "97.10", "row": 19, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "96.20", "row": 19, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "VAST", "row": 20, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "PTN", "row": 20, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "97.23", "row": 20, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "96.31", "row": 20, "col": 3, "rowspan": 1, "colspan": 1}
]}
```

## 其他文字
- 图中无独立表题（caption）行；tests.md hint 给出的表名为 "FinTabNet and PubTabNet results"（Q429）。
- 表内两个分组标题：FinTabNet（第 0 行）、PubTabNet（第 7 行）→ 表中分组数量 = 2（Q438）。
- 语言：全表为英文（方法名、列名、数据集缩写），数字为阿拉伯数字；无中文（Q430）。
- Methods 列中的 [9]、[18]、[19]、[20]、[24]、[25]、[30]、[31]、[44]、[45]、[46]、[47] 为绿色印刷的参考文献编号，已并入对应单元格文本。
- 加粗行：FinTabNet 的 VAST（98.63 / 98.21）、PubTabNet 的 TSRFormer S-TEDS（97.50）与 VAST TEDS（96.31）为加粗字体。
- 训练数据集类型共出现三种取值：PTN、FTN、SciTSR（Q438「训练数据集类型之一」可取 PTN）。
