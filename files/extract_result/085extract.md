# 085 - Production and distribution

## Tables

### Table 1: Production and distribution
- 来源: files/images/085.png
- 表头行数: 1（图中表头占两个视觉行：第 1 行为列名，第 2 行为单位 MT / M$。独立判断结论：单位行**不单独计为表头行**，并入所属列名，故逻辑表头为 1 行 9 列，与 files/headersquestion.md 中 Q819 参考结构「Planned MT」「Sold, Europe M$」等一致）
- 数据行: 16 行（3 个生产商汇总行 DowDuPont / Formosa / LG Chem.、1 个嵌套分组行 EDTA Plant、12 个化学品明细行）；逻辑网格 17 行 × 9 列

```json
{
  "row_count": 17,
  "col_count": 9,
  "cells": [
    {"text": "Chemicals by producer", "row": 0, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "Status", "row": 0, "col": 1, "rowspan": 1, "colspan": 1},
    {"text": "Planned MT", "row": 0, "col": 2, "rowspan": 1, "colspan": 1},
    {"text": "Produced MT", "row": 0, "col": 3, "rowspan": 1, "colspan": 1},
    {"text": "Ordered MT", "row": 0, "col": 4, "rowspan": 1, "colspan": 1},
    {"text": "Sold, Europe M$", "row": 0, "col": 5, "rowspan": 1, "colspan": 1},
    {"text": "Sold, Asia M$", "row": 0, "col": 6, "rowspan": 1, "colspan": 1},
    {"text": "Sold, Americas M$", "row": 0, "col": 7, "rowspan": 1, "colspan": 1},
    {"text": "Sold, Total M$", "row": 0, "col": 8, "rowspan": 1, "colspan": 1},

    {"text": "DowDuPont", "row": 1, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "Warning", "row": 1, "col": 1, "rowspan": 1, "colspan": 1},
    {"text": "244.97", "row": 1, "col": 2, "rowspan": 1, "colspan": 1},
    {"text": "281.46", "row": 1, "col": 3, "rowspan": 1, "colspan": 1},
    {"text": "158.83", "row": 1, "col": 4, "rowspan": 1, "colspan": 1},
    {"text": "21902.77", "row": 1, "col": 5, "rowspan": 1, "colspan": 1},
    {"text": "36910.93", "row": 1, "col": 6, "rowspan": 1, "colspan": 1},
    {"text": "23525.92", "row": 1, "col": 7, "rowspan": 1, "colspan": 1},
    {"text": "14283.99", "row": 1, "col": 8, "rowspan": 1, "colspan": 1},

    {"text": "Ammonium Persulfate", "row": 2, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "Normal", "row": 2, "col": 1, "rowspan": 1, "colspan": 1},
    {"text": "38.48", "row": 2, "col": 2, "rowspan": 1, "colspan": 1},
    {"text": "61.67", "row": 2, "col": 3, "rowspan": 1, "colspan": 1},
    {"text": "60.63", "row": 2, "col": 4, "rowspan": 1, "colspan": 1},
    {"text": "2286.29", "row": 2, "col": 5, "rowspan": 1, "colspan": 1},
    {"text": "8749.54", "row": 2, "col": 6, "rowspan": 1, "colspan": 1},
    {"text": "3219.66", "row": 2, "col": 7, "rowspan": 1, "colspan": 1},
    {"text": "1738.33", "row": 2, "col": 8, "rowspan": 1, "colspan": 1},

    {"text": "Caustic Potash", "row": 3, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "Warning", "row": 3, "col": 1, "rowspan": 1, "colspan": 1},
    {"text": "89.97", "row": 3, "col": 2, "rowspan": 1, "colspan": 1},
    {"text": "37.14", "row": 3, "col": 3, "rowspan": 1, "colspan": 1},
    {"text": "72.12", "row": 3, "col": 4, "rowspan": 1, "colspan": 1},
    {"text": "264.07", "row": 3, "col": 5, "rowspan": 1, "colspan": 1},
    {"text": "6440.31", "row": 3, "col": 6, "rowspan": 1, "colspan": 1},
    {"text": "6926.42", "row": 3, "col": 7, "rowspan": 1, "colspan": 1},
    {"text": "58.68", "row": 3, "col": 8, "rowspan": 1, "colspan": 1},

    {"text": "Polyaluminum Chloride", "row": 4, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "Warning", "row": 4, "col": 1, "rowspan": 1, "colspan": 1},
    {"text": "75.13", "row": 4, "col": 2, "rowspan": 1, "colspan": 1},
    {"text": "62.20", "row": 4, "col": 3, "rowspan": 1, "colspan": 1},
    {"text": "19.33", "row": 4, "col": 4, "rowspan": 1, "colspan": 1},
    {"text": "6272.34", "row": 4, "col": 5, "rowspan": 1, "colspan": 1},
    {"text": "—", "row": 4, "col": 6, "rowspan": 1, "colspan": 1},
    {"text": "1255.87", "row": 4, "col": 7, "rowspan": 1, "colspan": 1},
    {"text": "9338.23", "row": 4, "col": 8, "rowspan": 1, "colspan": 1},

    {"text": "Mono Ammonium Phosphate", "row": 5, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "Normal", "row": 5, "col": 1, "rowspan": 1, "colspan": 1},
    {"text": "84.91", "row": 5, "col": 2, "rowspan": 1, "colspan": 1},
    {"text": "16.43", "row": 5, "col": 3, "rowspan": 1, "colspan": 1},
    {"text": "14.90", "row": 5, "col": 4, "rowspan": 1, "colspan": 1},
    {"text": "—", "row": 5, "col": 5, "rowspan": 1, "colspan": 1},
    {"text": "4386.35", "row": 5, "col": 6, "rowspan": 1, "colspan": 1},
    {"text": "4154.33", "row": 5, "col": 7, "rowspan": 1, "colspan": 1},
    {"text": "3172.15", "row": 5, "col": 8, "rowspan": 1, "colspan": 1},

    {"text": "Formosa", "row": 6, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "Normal", "row": 6, "col": 1, "rowspan": 1, "colspan": 1},
    {"text": "191.89", "row": 6, "col": 2, "rowspan": 1, "colspan": 1},
    {"text": "194.80", "row": 6, "col": 3, "rowspan": 1, "colspan": 1},
    {"text": "120.73", "row": 6, "col": 4, "rowspan": 1, "colspan": 1},
    {"text": "15712.75", "row": 6, "col": 5, "rowspan": 1, "colspan": 1},
    {"text": "18048.81", "row": 6, "col": 6, "rowspan": 1, "colspan": 1},
    {"text": "17552.43", "row": 6, "col": 7, "rowspan": 1, "colspan": 1},
    {"text": "11026.43", "row": 6, "col": 8, "rowspan": 1, "colspan": 1},

    {"text": "Ferric Nitrate", "row": 7, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "Normal", "row": 7, "col": 1, "rowspan": 1, "colspan": 1},
    {"text": "28.90", "row": 7, "col": 2, "rowspan": 1, "colspan": 1},
    {"text": "33.14", "row": 7, "col": 3, "rowspan": 1, "colspan": 1},
    {"text": "94.48", "row": 7, "col": 4, "rowspan": 1, "colspan": 1},
    {"text": "3613.21", "row": 7, "col": 5, "rowspan": 1, "colspan": 1},
    {"text": "9251.36", "row": 7, "col": 6, "rowspan": 1, "colspan": 1},
    {"text": "8243.12", "row": 7, "col": 7, "rowspan": 1, "colspan": 1},
    {"text": "7333.12", "row": 7, "col": 8, "rowspan": 1, "colspan": 1},

    {"text": "n-Pentane", "row": 8, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "Normal", "row": 8, "col": 1, "rowspan": 1, "colspan": 1},
    {"text": "58.93", "row": 8, "col": 2, "rowspan": 1, "colspan": 1},
    {"text": "14.56", "row": 8, "col": 3, "rowspan": 1, "colspan": 1},
    {"text": "91.85", "row": 8, "col": 4, "rowspan": 1, "colspan": 1},
    {"text": "7616.08", "row": 8, "col": 5, "rowspan": 1, "colspan": 1},
    {"text": "590.26", "row": 8, "col": 6, "rowspan": 1, "colspan": 1},
    {"text": "2564.94", "row": 8, "col": 7, "rowspan": 1, "colspan": 1},
    {"text": "1495.20", "row": 8, "col": 8, "rowspan": 1, "colspan": 1},

    {"text": "Glycol Ether PM", "row": 9, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "Normal", "row": 9, "col": 1, "rowspan": 1, "colspan": 1},
    {"text": "46.17", "row": 9, "col": 2, "rowspan": 1, "colspan": 1},
    {"text": "49.40", "row": 9, "col": 3, "rowspan": 1, "colspan": 1},
    {"text": "97.73", "row": 9, "col": 4, "rowspan": 1, "colspan": 1},
    {"text": "2397.22", "row": 9, "col": 5, "rowspan": 1, "colspan": 1},
    {"text": "994.77", "row": 9, "col": 6, "rowspan": 1, "colspan": 1},
    {"text": "5964.61", "row": 9, "col": 7, "rowspan": 1, "colspan": 1},
    {"text": "—", "row": 9, "col": 8, "rowspan": 1, "colspan": 1},

    {"text": "LG Chem.", "row": 10, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "Risk", "row": 10, "col": 1, "rowspan": 1, "colspan": 1},
    {"text": "212.62", "row": 10, "col": 2, "rowspan": 1, "colspan": 1},
    {"text": "224.14", "row": 10, "col": 3, "rowspan": 1, "colspan": 1},
    {"text": "166.76", "row": 10, "col": 4, "rowspan": 1, "colspan": 1},
    {"text": "129406.7", "row": 10, "col": 5, "rowspan": 1, "colspan": 1},
    {"text": "12400.14", "row": 10, "col": 6, "rowspan": 1, "colspan": 1},
    {"text": "9618.93", "row": 10, "col": 7, "rowspan": 1, "colspan": 1},
    {"text": "12586.24", "row": 10, "col": 8, "rowspan": 1, "colspan": 1},

    {"text": "Paraformaldehyde", "row": 11, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "Normal", "row": 11, "col": 1, "rowspan": 1, "colspan": 1},
    {"text": "30.13", "row": 11, "col": 2, "rowspan": 1, "colspan": 1},
    {"text": "33.75", "row": 11, "col": 3, "rowspan": 1, "colspan": 1},
    {"text": "49.02", "row": 11, "col": 4, "rowspan": 1, "colspan": 1},
    {"text": "9792.02", "row": 11, "col": 5, "rowspan": 1, "colspan": 1},
    {"text": "3764.96", "row": 11, "col": 6, "rowspan": 1, "colspan": 1},
    {"text": "1597.65", "row": 11, "col": 7, "rowspan": 1, "colspan": 1},
    {"text": "364.04", "row": 11, "col": 8, "rowspan": 1, "colspan": 1},

    {"text": "Propyl Hydroxybenzoate", "row": 12, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "Risk", "row": 12, "col": 1, "rowspan": 1, "colspan": 1},
    {"text": "71.21", "row": 12, "col": 2, "rowspan": 1, "colspan": 1},
    {"text": "23.12", "row": 12, "col": 3, "rowspan": 1, "colspan": 1},
    {"text": "70.04", "row": 12, "col": 4, "rowspan": 1, "colspan": 1},
    {"text": "3198.20", "row": 12, "col": 5, "rowspan": 1, "colspan": 1},
    {"text": "9645.60", "row": 12, "col": 6, "rowspan": 1, "colspan": 1},
    {"text": "322.24", "row": 12, "col": 7, "rowspan": 1, "colspan": 1},
    {"text": "6259.93", "row": 12, "col": 8, "rowspan": 1, "colspan": 1},

    {"text": "EDTA Plant", "row": 13, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "Risk", "row": 13, "col": 1, "rowspan": 1, "colspan": 1},
    {"text": "76.51", "row": 13, "col": 2, "rowspan": 1, "colspan": 1},
    {"text": "99.05", "row": 13, "col": 3, "rowspan": 1, "colspan": 1},
    {"text": "86.46", "row": 13, "col": 4, "rowspan": 1, "colspan": 1},
    {"text": "6709.44", "row": 13, "col": 5, "rowspan": 1, "colspan": 1},
    {"text": "—", "row": 13, "col": 6, "rowspan": 1, "colspan": 1},
    {"text": "7180.46", "row": 13, "col": 7, "rowspan": 1, "colspan": 1},
    {"text": "1116.08", "row": 13, "col": 8, "rowspan": 1, "colspan": 1},

    {"text": "EDTA-Ca-10", "row": 14, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "Warning", "row": 14, "col": 1, "rowspan": 1, "colspan": 1},
    {"text": "97.44", "row": 14, "col": 2, "rowspan": 1, "colspan": 1},
    {"text": "35.92", "row": 14, "col": 3, "rowspan": 1, "colspan": 1},
    {"text": "18.43", "row": 14, "col": 4, "rowspan": 1, "colspan": 1},
    {"text": "3381.76", "row": 14, "col": 5, "rowspan": 1, "colspan": 1},
    {"text": "8127.34", "row": 14, "col": 6, "rowspan": 1, "colspan": 1},
    {"text": "5214.00", "row": 14, "col": 7, "rowspan": 1, "colspan": 1},
    {"text": "7625.79", "row": 14, "col": 8, "rowspan": 1, "colspan": 1},

    {"text": "EDTA-Na2.2H2O", "row": 15, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "Normal", "row": 15, "col": 1, "rowspan": 1, "colspan": 1},
    {"text": "48.22", "row": 15, "col": 2, "rowspan": 1, "colspan": 1},
    {"text": "54.21", "row": 15, "col": 3, "rowspan": 1, "colspan": 1},
    {"text": "60.72", "row": 15, "col": 4, "rowspan": 1, "colspan": 1},
    {"text": "7401.14", "row": 15, "col": 5, "rowspan": 1, "colspan": 1},
    {"text": "1925.11", "row": 15, "col": 6, "rowspan": 1, "colspan": 1},
    {"text": "8751.90", "row": 15, "col": 7, "rowspan": 1, "colspan": 1},
    {"text": "1527.20", "row": 15, "col": 8, "rowspan": 1, "colspan": 1},

    {"text": "EDTA-Zn-15", "row": 16, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "Normal", "row": 16, "col": 1, "rowspan": 1, "colspan": 1},
    {"text": "31.50", "row": 16, "col": 2, "rowspan": 1, "colspan": 1},
    {"text": "20.65", "row": 16, "col": 3, "rowspan": 1, "colspan": 1},
    {"text": "45.33", "row": 16, "col": 4, "rowspan": 1, "colspan": 1},
    {"text": "—", "row": 16, "col": 5, "rowspan": 1, "colspan": 1},
    {"text": "5867.93", "row": 16, "col": 6, "rowspan": 1, "colspan": 1},
    {"text": "2842.57", "row": 16, "col": 7, "rowspan": 1, "colspan": 1},
    {"text": "4717.74", "row": 16, "col": 8, "rowspan": 1, "colspan": 1}
  ]
}
```

## 其他文字

- 页面标题（表外，等宽字体）：「Production and distribution」。
- 页面底部（表外，品红色文字）：「Read-only table」。
- 单位行（表头第 2 视觉行）内容：Planned / Produced / Ordered 下为「MT」，Sold, Europe / Sold, Asia / Sold, Americas / Sold, Total 下为「M$」；Status 与首列无单位。
- 树形层级（首列缩进 + 折叠三角 ▼）：DowDuPont、Formosa、LG Chem. 为加粗生产商汇总行（带 ▼）；LG Chem. 之下另有二级分组行「EDTA Plant」（带 ▼），其下缩进三行 EDTA-Ca-10、EDTA-Na2.2H2O、EDTA-Zn-15。缩进仅为层级显示，单元格未做 colspan 合并。
- 空值以长破折号「—」显示（Polyaluminum Chloride 的 Sold, Asia；Mono Ammonium Phosphate 的 Sold, Europe；Glycol Ether PM 的 Sold, Total；EDTA Plant 的 Sold, Asia；EDTA-Zn-15 的 Sold, Europe），本产物按图中原文保留「—」。
- 表格右侧有纵向滚动条（灰，位于 Sold, Total 列右缘），底部有横向滚动条；当前截图已完整显示全部 9 列与 16 行。

## 验证记录

- Pass 1（整图）与 Pass 2（分块 2-6 倍放大逐格复核）在 17 行 × 9 列全部文本与数值上一致，无分歧。
- 单位行并入列名（表头 = 1 行），与 headersquestion.md 中 Q819 参考结构一致；旧版 085extract.md 为 row_count=2（单位单列成行），本次已改写。
- LG Chem. 汇总行 Sold, Europe = 「129406.7」为全表唯一一位小数的数值（其余均为两位小数），放大 5-6 倍后仍只读到该 8 字符，未见被列宽裁切的痕迹，按原样记录（见 _verify/085.md）。
