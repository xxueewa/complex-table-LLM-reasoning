# Q879 - Actual vs Predicted confusion/percent table

## Source: 091.png

## Table Structure

**Header (3 rows with merged cells):**

Row 0: "" (empty), "Predicted" (colspan=8)
Row 1: "" (empty), "Count" (colspan=2), "Overall Percent" (colspan=2), "Row Percent" (colspan=2), "Column Percent" (colspan=2)
Row 2: "Actual", "Fail", "Pass", "Fail", "Pass", "Fail", "Pass", "Fail", "Pass"

**JSON Schema:**
```json
{
  "row_count": 3,
  "col_count": 9,
  "cells": [
    {"text": "", "row": 0, "col": 0, "rowspan": 2, "colspan": 1},
    {"text": "Predicted", "row": 0, "col": 1, "rowspan": 1, "colspan": 8},
    {"text": "Count", "row": 1, "col": 1, "rowspan": 1, "colspan": 2},
    {"text": "Overall Percent", "row": 1, "col": 3, "rowspan": 1, "colspan": 2},
    {"text": "Row Percent", "row": 1, "col": 5, "rowspan": 1, "colspan": 2},
    {"text": "Column Percent", "row": 1, "col": 7, "rowspan": 1, "colspan": 2},
    {"text": "Actual", "row": 2, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "Fail", "row": 2, "col": 1, "rowspan": 1, "colspan": 1},
    {"text": "Pass", "row": 2, "col": 2, "rowspan": 1, "colspan": 1},
    {"text": "Fail", "row": 2, "col": 3, "rowspan": 1, "colspan": 1},
    {"text": "Pass", "row": 2, "col": 4, "rowspan": 1, "colspan": 1},
    {"text": "Fail", "row": 2, "col": 5, "rowspan": 1, "colspan": 1},
    {"text": "Pass", "row": 2, "col": 6, "rowspan": 1, "colspan": 1},
    {"text": "Fail", "row": 2, "col": 7, "rowspan": 1, "colspan": 1},
    {"text": "Pass", "row": 2, "col": 8, "rowspan": 1, "colspan": 1}
  ]
}
```
