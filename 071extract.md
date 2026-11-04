# Q679 - 表1 工业纯钛、α型和近α型钛合金牌号和化学成分

## Source: 071.jpg

## Table Structure

**Header (2 rows with merged cells):**

Row 0:
- "合金牌号" (rowspan=2, colspan=1)
- "名义化学成分" (rowspan=2, colspan=1)
- "主要成分" (rowspan=1, colspan=14) - covers Ti, Al, Si, V, Mn, Fe, Cu, Zr, Nb, Mo, Ru, Pd, Sn, Ta, Nd
- "杂质，不大于" (rowspan=1, colspan=7) - covers Fe, C, N, H, O, 其他元素(单一, 总和)

Row 1:
- "Ti", "Al", "Si", "V", "Mn", "Fe", "Cu", "Zr", "Nb", "Mo", "Ru", "Pd", "Sn", "Ta", "Nd" (under 主要成分)
- "Fe", "C", "N", "H", "O", "其他元素-单一", "其他元素-总和" (under 杂质)

**JSON Schema:**
```json
{
  "row_count": 2,
  "col_count": 22,
  "cells": [
    {"text": "合金牌号", "row": 0, "col": 0, "rowspan": 2, "colspan": 1},
    {"text": "名义化学成分", "row": 0, "col": 1, "rowspan": 2, "colspan": 1},
    {"text": "主要成分", "row": 0, "col": 2, "rowspan": 1, "colspan": 15},
    {"text": "杂质，不大于", "row": 0, "col": 17, "rowspan": 1, "colspan": 7},
    {"text": "Ti", "row": 1, "col": 2, "rowspan": 1, "colspan": 1},
    {"text": "Al", "row": 1, "col": 3, "rowspan": 1, "colspan": 1},
    {"text": "Si", "row": 1, "col": 4, "rowspan": 1, "colspan": 1},
    {"text": "V", "row": 1, "col": 5, "rowspan": 1, "colspan": 1},
    {"text": "Mn", "row": 1, "col": 6, "rowspan": 1, "colspan": 1},
    {"text": "Fe", "row": 1, "col": 7, "rowspan": 1, "colspan": 1},
    {"text": "Cu", "row": 1, "col": 8, "rowspan": 1, "colspan": 1},
    {"text": "Zr", "row": 1, "col": 9, "rowspan": 1, "colspan": 1},
    {"text": "Nb", "row": 1, "col": 10, "rowspan": 1, "colspan": 1},
    {"text": "Mo", "row": 1, "col": 11, "rowspan": 1, "colspan": 1},
    {"text": "Ru", "row": 1, "col": 12, "rowspan": 1, "colspan": 1},
    {"text": "Pd", "row": 1, "col": 13, "rowspan": 1, "colspan": 1},
    {"text": "Sn", "row": 1, "col": 14, "rowspan": 1, "colspan": 1},
    {"text": "Ta", "row": 1, "col": 15, "rowspan": 1, "colspan": 1},
    {"text": "Nd", "row": 1, "col": 16, "rowspan": 1, "colspan": 1},
    {"text": "Fe", "row": 1, "col": 17, "rowspan": 1, "colspan": 1},
    {"text": "C", "row": 1, "col": 18, "rowspan": 1, "colspan": 1},
    {"text": "N", "row": 1, "col": 19, "rowspan": 1, "colspan": 1},
    {"text": "H", "row": 1, "col": 20, "rowspan": 1, "colspan": 1},
    {"text": "O", "row": 1, "col": 21, "rowspan": 1, "colspan": 1},
    {"text": "其他元素-单一", "row": 1, "col": 22, "rowspan": 1, "colspan": 1},
    {"text": "其他元素-总和", "row": 1, "col": 23, "rowspan": 1, "colspan": 1}
  ]
}
```
