# Q679 - 表1 工业纯钛、α型和近α型钛合金牌号和化学成分

## Source: 071.jpg

## Table Structure

**Header (4 rows with merged cells):**

Row 0:
- "合金牌号" (rowspan=3, colspan=1)
- "名义化学成分" (rowspan=3, colspan=1)
- "主要成分" (rowspan=1, colspan=16) - covers Ti, Al, Si, V, Mn, Fe, Ni, Cu, Zr, Nb, Mo, Ru, Pd, Sn, Ta, Nd
- "杂质，不大于" (rowspan=1, colspan=7) - covers Fe, C, N, H, O, 其他元素(单一, 总和)
- "化学成分（质量分数）/%" (rowspan=3, colspan=1)

Row 1-2: Element names under 主要成分 and 杂质
Row 3: "单一", "总和" under 其他元素

**JSON Schema:**
```json
{
  "row_count": 4,
  "col_count": 25,
  "cells": [
    {"text": "合金牌号", "row": 0, "col": 0, "rowspan": 3, "colspan": 1},
    {"text": "名义化学成分", "row": 0, "col": 1, "rowspan": 3, "colspan": 1},
    {"text": "化学成分（质量分数）/%", "row": 0, "col": 23, "rowspan": 3, "colspan": 1},
    {"text": "主要成分", "row": 1, "col": 2, "rowspan": 1, "colspan": 16},
    {"text": "杂质，不大于", "row": 1, "col": 18, "rowspan": 1, "colspan": 7},
    {"text": "Ti", "row": 2, "col": 2, "rowspan": 2, "colspan": 1},
    {"text": "Al", "row": 2, "col": 3, "rowspan": 2, "colspan": 1},
    {"text": "Si", "row": 2, "col": 4, "rowspan": 2, "colspan": 1},
    {"text": "V", "row": 2, "col": 5, "rowspan": 2, "colspan": 1},
    {"text": "Mn", "row": 2, "col": 6, "rowspan": 2, "colspan": 1},
    {"text": "Fe", "row": 2, "col": 7, "rowspan": 2, "colspan": 1},
    {"text": "Ni", "row": 2, "col": 8, "rowspan": 2, "colspan": 1},
    {"text": "Cu", "row": 2, "col": 9, "rowspan": 2, "colspan": 1},
    {"text": "Zr", "row": 2, "col": 10, "rowspan": 2, "colspan": 1},
    {"text": "Nb", "row": 2, "col": 11, "rowspan": 2, "colspan": 1},
    {"text": "Mo", "row": 2, "col": 12, "rowspan": 2, "colspan": 1},
    {"text": "Ru", "row": 2, "col": 13, "rowspan": 2, "colspan": 1},
    {"text": "Pd", "row": 2, "col": 14, "rowspan": 2, "colspan": 1},
    {"text": "Sn", "row": 2, "col": 15, "rowspan": 2, "colspan": 1},
    {"text": "Ta", "row": 2, "col": 16, "rowspan": 2, "colspan": 1},
    {"text": "Nd", "row": 2, "col": 17, "rowspan": 2, "colspan": 1},
    {"text": "Fe", "row": 2, "col": 18, "rowspan": 2, "colspan": 1},
    {"text": "C", "row": 2, "col": 19, "rowspan": 2, "colspan": 1},
    {"text": "N", "row": 2, "col": 20, "rowspan": 2, "colspan": 1},
    {"text": "H", "row": 2, "col": 21, "rowspan": 2, "colspan": 1},
    {"text": "O", "row": 2, "col": 22, "rowspan": 2, "colspan": 1},
    {"text": "其他元素", "row": 1, "col": 23, "rowspan": 2, "colspan": 2},
    {"text": "单一", "row": 3, "col": 23, "rowspan": 1, "colspan": 1},
    {"text": "总和", "row": 3, "col": 24, "rowspan": 1, "colspan": 1}
  ]
}
```
