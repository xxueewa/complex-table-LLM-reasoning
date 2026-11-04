# Q869 - merged-cell spreadsheet example

## Source: 090.png

## Table Structure

This is a complex spreadsheet with many merged cells. The header structure is:

**Header (2 rows with merged cells):**

Row 0: "" (empty), "B", "C", "D", "E", "F"
Row 1: "Row 1", (green merged cell colspan=2), "ColumnSpan='2'" (colspan=2), "ColumnSpan='2'" (colspan=2)

**JSON Schema:**
```json
{
  "row_count": 2,
  "col_count": 6,
  "cells": [
    {"text": "", "row": 0, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "B", "row": 0, "col": 1, "rowspan": 1, "colspan": 1},
    {"text": "C", "row": 0, "col": 2, "rowspan": 1, "colspan": 1},
    {"text": "D", "row": 0, "col": 3, "rowspan": 1, "colspan": 1},
    {"text": "E", "row": 0, "col": 4, "rowspan": 1, "colspan": 1},
    {"text": "F", "row": 0, "col": 5, "rowspan": 1, "colspan": 1},
    {"text": "Row 1", "row": 1, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "", "row": 1, "col": 1, "rowspan": 1, "colspan": 2},
    {"text": "ColumnSpan=\"2\"", "row": 1, "col": 3, "rowspan": 1, "colspan": 2},
    {"text": "ColumnSpan=\"2\"", "row": 1, "col": 5, "rowspan": 1, "colspan": 2}
  ]
}
```
