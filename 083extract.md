# Q799 - The Error Rate on Different Forms

## Source: 083.png

## Table Structure

**Header (2 rows with merged cells):**

Row 0: "Form name", "A", "B", "Total fields (X = A × B)", "Fields with errors (Y)", "Error rate* (Y/X) × 100 (%)" (colspan=2)
Row 1: "X/Y", "%age"

**JSON Schema:**
```json
{
  "row_count": 2,
  "col_count": 7,
  "cells": [
    {"text": "Form name", "row": 0, "col": 0, "rowspan": 2, "colspan": 1},
    {"text": "A", "row": 0, "col": 1, "rowspan": 2, "colspan": 1},
    {"text": "B", "row": 0, "col": 2, "rowspan": 2, "colspan": 1},
    {"text": "Total fields (X = A × B)", "row": 0, "col": 3, "rowspan": 2, "colspan": 1},
    {"text": "Fields with errors (Y)", "row": 0, "col": 4, "rowspan": 2, "colspan": 1},
    {"text": "Error rate* (Y/X) × 100 (%)", "row": 0, "col": 5, "rowspan": 1, "colspan": 2},
    {"text": "X/Y", "row": 1, "col": 5, "rowspan": 1, "colspan": 1},
    {"text": "%age", "row": 1, "col": 6, "rowspan": 1, "colspan": 1}
  ]
}
```
