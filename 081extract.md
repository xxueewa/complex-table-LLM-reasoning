# Q779 - School board classes table

## Source: 081.png

## Table Structure

**Header (2 rows with merged cells):**

Row 0: "SCHOOL", "BOARD", "CLASSES" (colspan=3)
Row 1: "CLASS", "STRENGTH", "SPORTS" (colspan=2)

**JSON Schema:**
```json
{
  "row_count": 2,
  "col_count": 5,
  "cells": [
    {"text": "SCHOOL", "row": 0, "col": 0, "rowspan": 2, "colspan": 1},
    {"text": "BOARD", "row": 0, "col": 1, "rowspan": 2, "colspan": 1},
    {"text": "CLASSES", "row": 0, "col": 2, "rowspan": 1, "colspan": 3},
    {"text": "CLASS", "row": 1, "col": 2, "rowspan": 1, "colspan": 1},
    {"text": "STRENGTH", "row": 1, "col": 3, "rowspan": 1, "colspan": 1},
    {"text": "SPORTS", "row": 1, "col": 4, "rowspan": 1, "colspan": 1}
  ]
}
```
