# 087 - Classification Results Heatmap

## Tables

### Table 1: Classification Results Heatmap
- 来源: files/images/087.png
- 表头行数: 1（第 0 行为表头：左上角为纵轴标签「Fruit」，其后 12 列为横轴指标名 Data1-Precision … Data2-Exp4-F1；无二级合并、无单位行。热力图本体为 5 行 × 12 列数值标注，逐格写入 JSON）
- 数据行: 5 行（Apple、Banana、Grapes、Mango、Orange）；逻辑网格 6 行 × 13 列

```json
{
  "row_count": 6,
  "col_count": 13,
  "cells": [
    {"text": "Fruit", "row": 0, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "Data1-Precision", "row": 0, "col": 1, "rowspan": 1, "colspan": 1},
    {"text": "Data1-Recall", "row": 0, "col": 2, "rowspan": 1, "colspan": 1},
    {"text": "Data1-F1", "row": 0, "col": 3, "rowspan": 1, "colspan": 1},
    {"text": "Data2-Orig-Precision", "row": 0, "col": 4, "rowspan": 1, "colspan": 1},
    {"text": "Data2-Orig-Recall", "row": 0, "col": 5, "rowspan": 1, "colspan": 1},
    {"text": "Data2-Orig-F1", "row": 0, "col": 6, "rowspan": 1, "colspan": 1},
    {"text": "Data2-Exp3-Precision", "row": 0, "col": 7, "rowspan": 1, "colspan": 1},
    {"text": "Data2-Exp3-Recall", "row": 0, "col": 8, "rowspan": 1, "colspan": 1},
    {"text": "Data2-Exp3-F1", "row": 0, "col": 9, "rowspan": 1, "colspan": 1},
    {"text": "Data2-Exp4-Precision", "row": 0, "col": 10, "rowspan": 1, "colspan": 1},
    {"text": "Data2-Exp4-Recall", "row": 0, "col": 11, "rowspan": 1, "colspan": 1},
    {"text": "Data2-Exp4-F1", "row": 0, "col": 12, "rowspan": 1, "colspan": 1},

    {"text": "Apple", "row": 1, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "0.61", "row": 1, "col": 1, "rowspan": 1, "colspan": 1},
    {"text": "0.91", "row": 1, "col": 2, "rowspan": 1, "colspan": 1},
    {"text": "0.71", "row": 1, "col": 3, "rowspan": 1, "colspan": 1},
    {"text": "0.61", "row": 1, "col": 4, "rowspan": 1, "colspan": 1},
    {"text": "0.72", "row": 1, "col": 5, "rowspan": 1, "colspan": 1},
    {"text": "0.91", "row": 1, "col": 6, "rowspan": 1, "colspan": 1},
    {"text": "0.83", "row": 1, "col": 7, "rowspan": 1, "colspan": 1},
    {"text": "0.62", "row": 1, "col": 8, "rowspan": 1, "colspan": 1},
    {"text": "0.71", "row": 1, "col": 9, "rowspan": 1, "colspan": 1},
    {"text": "0.62", "row": 1, "col": 10, "rowspan": 1, "colspan": 1},
    {"text": "0.54", "row": 1, "col": 11, "rowspan": 1, "colspan": 1},
    {"text": "0.87", "row": 1, "col": 12, "rowspan": 1, "colspan": 1},

    {"text": "Banana", "row": 2, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "0.90", "row": 2, "col": 1, "rowspan": 1, "colspan": 1},
    {"text": "0.32", "row": 2, "col": 2, "rowspan": 1, "colspan": 1},
    {"text": "0.36", "row": 2, "col": 3, "rowspan": 1, "colspan": 1},
    {"text": "0.86", "row": 2, "col": 4, "rowspan": 1, "colspan": 1},
    {"text": "0.81", "row": 2, "col": 5, "rowspan": 1, "colspan": 1},
    {"text": "0.53", "row": 2, "col": 6, "rowspan": 1, "colspan": 1},
    {"text": "0.61", "row": 2, "col": 7, "rowspan": 1, "colspan": 1},
    {"text": "0.69", "row": 2, "col": 8, "rowspan": 1, "colspan": 1},
    {"text": "0.68", "row": 2, "col": 9, "rowspan": 1, "colspan": 1},
    {"text": "0.72", "row": 2, "col": 10, "rowspan": 1, "colspan": 1},
    {"text": "0.56", "row": 2, "col": 11, "rowspan": 1, "colspan": 1},
    {"text": "0.57", "row": 2, "col": 12, "rowspan": 1, "colspan": 1},

    {"text": "Grapes", "row": 3, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "0.81", "row": 3, "col": 1, "rowspan": 1, "colspan": 1},
    {"text": "0.70", "row": 3, "col": 2, "rowspan": 1, "colspan": 1},
    {"text": "0.76", "row": 3, "col": 3, "rowspan": 1, "colspan": 1},
    {"text": "0.67", "row": 3, "col": 4, "rowspan": 1, "colspan": 1},
    {"text": "0.47", "row": 3, "col": 5, "rowspan": 1, "colspan": 1},
    {"text": "0.54", "row": 3, "col": 6, "rowspan": 1, "colspan": 1},
    {"text": "0.85", "row": 3, "col": 7, "rowspan": 1, "colspan": 1},
    {"text": "0.28", "row": 3, "col": 8, "rowspan": 1, "colspan": 1},
    {"text": "0.42", "row": 3, "col": 9, "rowspan": 1, "colspan": 1},
    {"text": "0.38", "row": 3, "col": 10, "rowspan": 1, "colspan": 1},
    {"text": "0.66", "row": 3, "col": 11, "rowspan": 1, "colspan": 1},
    {"text": "0.48", "row": 3, "col": 12, "rowspan": 1, "colspan": 1},

    {"text": "Mango", "row": 4, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "0.31", "row": 4, "col": 1, "rowspan": 1, "colspan": 1},
    {"text": "0.23", "row": 4, "col": 2, "rowspan": 1, "colspan": 1},
    {"text": "0.45", "row": 4, "col": 3, "rowspan": 1, "colspan": 1},
    {"text": "0.87", "row": 4, "col": 4, "rowspan": 1, "colspan": 1},
    {"text": "0.54", "row": 4, "col": 5, "rowspan": 1, "colspan": 1},
    {"text": "0.73", "row": 4, "col": 6, "rowspan": 1, "colspan": 1},
    {"text": "0.63", "row": 4, "col": 7, "rowspan": 1, "colspan": 1},
    {"text": "0.57", "row": 4, "col": 8, "rowspan": 1, "colspan": 1},
    {"text": "0.63", "row": 4, "col": 9, "rowspan": 1, "colspan": 1},
    {"text": "0.75", "row": 4, "col": 10, "rowspan": 1, "colspan": 1},
    {"text": "0.29", "row": 4, "col": 11, "rowspan": 1, "colspan": 1},
    {"text": "0.34", "row": 4, "col": 12, "rowspan": 1, "colspan": 1},

    {"text": "Orange", "row": 5, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "0.23", "row": 5, "col": 1, "rowspan": 1, "colspan": 1},
    {"text": "0.35", "row": 5, "col": 2, "rowspan": 1, "colspan": 1},
    {"text": "0.18", "row": 5, "col": 3, "rowspan": 1, "colspan": 1},
    {"text": "0.56", "row": 5, "col": 4, "rowspan": 1, "colspan": 1},
    {"text": "0.56", "row": 5, "col": 5, "rowspan": 1, "colspan": 1},
    {"text": "0.56", "row": 5, "col": 6, "rowspan": 1, "colspan": 1},
    {"text": "0.54", "row": 5, "col": 7, "rowspan": 1, "colspan": 1},
    {"text": "0.55", "row": 5, "col": 8, "rowspan": 1, "colspan": 1},
    {"text": "0.55", "row": 5, "col": 9, "rowspan": 1, "colspan": 1},
    {"text": "0.55", "row": 5, "col": 10, "rowspan": 1, "colspan": 1},
    {"text": "0.57", "row": 5, "col": 11, "rowspan": 1, "colspan": 1},
    {"text": "0.63", "row": 5, "col": 12, "rowspan": 1, "colspan": 1}
  ]
}
```

## 其他文字

- 图标题（表外，顶部居中）：「Classification Results Heatmap」。
- 纵轴标题（旋转 90°）：「Fruit」；纵轴刻度自上而下：Apple、Banana、Grapes、Mango、Orange。
- 横轴刻度标签（旋转 90°，自左至右共 12 个）：Data1-Precision、Data1-Recall、Data1-F1、Data2-Orig-Precision、Data2-Orig-Recall、Data2-Orig-F1、Data2-Exp3-Precision、Data2-Exp3-Recall、Data2-Exp3-F1、Data2-Exp4-Precision、Data2-Exp4-Recall、Data2-Exp4-F1。
- 右侧颜色条：标题（旋转 90°）「Score」，刻度 0.2、0.3、0.4、0.5、0.6、0.7、0.8、0.9，配色为 viridis（低值黄绿、高值深蓝）。
- 每个单元格中心标注数值（两位小数）；深色格文字为白色、浅色格文字为深色。
- 截图为 matplotlib 图像，无表格边框线，单元格之间为细白线分隔。

## 验证记录

- Pass 1（整图）与 Pass 2（按 5 个行带 1-2 倍放大逐格复核 + 横轴标签分 4 段放大复核）在 6 行 × 13 列全部文本与数值上一致，无分歧。
- 表头为 1 行 13 列（左上角「Fruit」为纵轴标签占位），与旧版 087extract.md 的表头结构一致；旧版缺 5 行数据，本次已补全。
- 覆盖性检查：Q840-Q848 所需数值（Apple Data1-Recall 0.91、Banana Data2-Orig-Precision 0.86、Grapes Data2-Exp3-Recall 0.28、Mango Data2-Orig-Precision 0.87、Orange Data1-F1 0.18、Apple Data2-Exp4-F1 0.87、Apple Data1-Precision 0.61、Banana Data2-Orig 三项 0.86/0.81/0.53）均可从 JSON 直接取到。
