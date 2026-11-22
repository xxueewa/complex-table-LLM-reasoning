# 053 - Nutrition Facts（营养成分表）

## Tables

### Table 1: Nutrition Facts
- 来源: files/images/053.jpg
- 表头行数: 0（该标签为「营养素名 | 含量」两列清单式表格；Nutrition Facts / Amount Per Serving / % Daily Value 为整行跨列的分节标题行，不是多列复合表头）
- 主体为 2 列；底部维生素/矿物质区为同一 2 列网格内的两列并排写法（Vitamin A 10% | Vitamin C 0%）。

```json
{"row_count": 16, "col_count": 2, "cells": [
{"text": "Nutrition Facts", "row": 0, "col": 0, "rowspan": 1, "colspan": 2},
{"text": "Serving Size", "row": 1, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "About 1/4 cup (7g)", "row": 1, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "Servings Per Container", "row": 2, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "About 4", "row": 2, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "Amount Per Serving", "row": 3, "col": 0, "rowspan": 1, "colspan": 2},
{"text": "Calories", "row": 4, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "25", "row": 4, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "Total Fat", "row": 5, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "0g", "row": 5, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "Trans Fat", "row": 6, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "0g", "row": 6, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "Sodium", "row": 7, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "0mg", "row": 7, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "Total Carbohydrate", "row": 8, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "6g", "row": 8, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "Dietary Fiber", "row": 9, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "less than 1g", "row": 9, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "Sugars", "row": 10, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "4g", "row": 10, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "Protein", "row": 11, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "0g", "row": 11, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "% Daily Value", "row": 12, "col": 0, "rowspan": 1, "colspan": 2},
{"text": "Protein not a significant source of protein", "row": 13, "col": 0, "rowspan": 1, "colspan": 2},
{"text": "Vitamin A 10%", "row": 14, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "Vitamin C 0%", "row": 14, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "Calcium 2%", "row": 15, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "Iron 2%", "row": 15, "col": 1, "rowspan": 1, "colspan": 1}
]}
```

## 其他文字
- 标题：Nutrition Facts
- 分节行：Amount Per Serving；% Daily Value
- 说明行：Protein not a significant source of protein
- 表下方被裁切的正文：INGREDIENTS: APPLES…（配料表起始行，后续内容不在图内，无法辨认）
- 语言：英文（纯英文标签）。
- Serving Size 值：About 1/4 cup (7g)；Servings Per Container 值：About 4；Calories 值：25；Total Fat 值：0g。
- 主表列数：2 列（营养素名 + 含量）；最左侧字段名为 Serving Size / Total Fat 等营养素名一列，最右侧为含量一列（含 Vitamin A 10%、Vitamin C 0%、Calcium 2%、Iron 2%）。
