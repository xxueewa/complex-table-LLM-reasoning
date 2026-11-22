# 054 - Voeding / Nutrition（营养成分表，荷兰语/法语双语）

## Tables

### Table 1: Voeding / Nutrition
- 来源: files/images/054.jpg
- 表头行数: 1（第 0 行为表头：项目列 + 100 g + 125 g + % RI* % AR**；无二级合并，各列 colspan=1）
- 数值使用逗号作小数点（如 3,5 g），按原样保留，未作千分位处理。

```json
{"row_count": 9, "col_count": 4, "cells": [
{"text": "Gemiddelde waarden per: Valeurs moyennes pour :", "row": 0, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "100 g", "row": 0, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "125 g", "row": 0, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "% RI* % AR**", "row": 0, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "Energie", "row": 1, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "255 kJ 60 kcal", "row": 1, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "319 kJ 75 kcal", "row": 1, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "4%", "row": 1, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "Vetten / Matières grasses", "row": 2, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "0 g", "row": 2, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "0 g", "row": 2, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "0%", "row": 2, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "waarvan verzadigde vetzuren / dont acides gras saturés", "row": 3, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "0 g", "row": 3, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "0 g", "row": 3, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "0%", "row": 3, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "Koolhydraten / Glucides", "row": 4, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "3,5 g", "row": 4, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "4,4 g", "row": 4, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "2%", "row": 4, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "waarvan suikers / dont sucres", "row": 5, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "3,5 g", "row": 5, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "4,4 g", "row": 5, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "5%", "row": 5, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "Voedzels / Fibres alimentaires", "row": 6, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "0 g", "row": 6, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "0 g", "row": 6, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "", "row": 6, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "Eiwitten / Protéines", "row": 7, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "12 g", "row": 7, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "14 g", "row": 7, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "28%", "row": 7, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "Zout / Sel", "row": 8, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "0,11 g", "row": 8, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "0,14 g", "row": 8, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "2%", "row": 8, "col": 3, "rowspan": 1, "colspan": 1}
]}
```

## 其他文字
- 标题：Voeding / Nutrition（左上角带一个蓝色人形图标）
- 表头右上角的 % RI* / % AR** 带星号脚注标记，脚注正文不在图内（图片右侧被裁切，无法辨认）。
- 语言：荷兰语与法语双语并列（Voeding / Nutrition、Vetten / Matières grasses、Eiwitten / Protéines、Zout / Sel 等）。
- 主表列数：4 列（项目 / 100 g / 125 g / % RI* % AR**）；最左侧字段名为「Gemiddelde waarden per: Valeurs moyennes pour :」，最右侧字段名为「% RI* % AR**」。
- 关键取值：Energy 100g = 255 kJ 60 kcal；Energy 125g = 319 kJ 75 kcal；Fat 100g = 0 g；Carbohydrates 100g = 3,5 g；Carbohydrates 125g = 4,4 g；Proteins 100g = 12 g；Proteins 125g = 14 g；Salt 100g = 0,11 g。
- Voedzels / Fibres alimentaires 行的 % 列为空（图中该格无数字）。
