# Q589 - Table 13 中文创意写作评估

## Source: 062.jpg

## Table Structure

**Header (2 rows with merged cells):**

Row 0:
- "Subcategory (文体)" (rowspan=2, colspan=1)
- "#" (rowspan=2, colspan=1)
- "Instruction Following(指令遵循)" (rowspan=1, colspan=6)
- "Writing Quality (写作质量)" (rowspan=1, colspan=6)

Row 1:
- "DS", "Gem", "Tie", "DS%", "Gem%", "Tie%" (under Instruction Following)
- "DS", "Gem", "Tie", "DS%", "Gem%", "Tie%" (under Writing Quality)

**JSON Schema:**
```json
{
  "row_count": 2,
  "col_count": 14,
  "cells": [
    {"text": "Subcategory (文体)", "row": 0, "col": 0, "rowspan": 2, "colspan": 1},
    {"text": "#", "row": 0, "col": 1, "rowspan": 2, "colspan": 1},
    {"text": "Instruction Following(指令遵循)", "row": 0, "col": 2, "rowspan": 1, "colspan": 6},
    {"text": "Writing Quality (写作质量)", "row": 0, "col": 8, "rowspan": 1, "colspan": 6},
    {"text": "DS", "row": 1, "col": 2, "rowspan": 1, "colspan": 1},
    {"text": "Gem", "row": 1, "col": 3, "rowspan": 1, "colspan": 1},
    {"text": "Tie", "row": 1, "col": 4, "rowspan": 1, "colspan": 1},
    {"text": "DS%", "row": 1, "col": 5, "rowspan": 1, "colspan": 1},
    {"text": "Gem%", "row": 1, "col": 6, "rowspan": 1, "colspan": 1},
    {"text": "Tie%", "row": 1, "col": 7, "rowspan": 1, "colspan": 1},
    {"text": "DS", "row": 1, "col": 8, "rowspan": 1, "colspan": 1},
    {"text": "Gem", "row": 1, "col": 9, "rowspan": 1, "colspan": 1},
    {"text": "Tie", "row": 1, "col": 10, "rowspan": 1, "colspan": 1},
    {"text": "DS%", "row": 1, "col": 11, "rowspan": 1, "colspan": 1},
    {"text": "Gem%", "row": 1, "col": 12, "rowspan": 1, "colspan": 1},
    {"text": "Tie%", "row": 1, "col": 13, "rowspan": 1, "colspan": 1}
  ]
}
```
