# Q899 - ASCII Summary records table

## Source: 093.jpg

## Table Structure

This is an ASCII art table with merged cells:

**Header (4 rows with merged cells):**

Row 0: "XXX" (colspan=2), "Summary" (colspan=2)
Row 1: "Description", "Variable Names(units)"
Row 2: "Note: The following records relate to first pass" (colspan=4)
Row 3: "RECORDS" (rowspan=2), "basic structure", "NNN, NNN1, NNN2, NNNNNN2, XYZDDD, SOURCE, TARGET"
Row 4: "local structure perturbations", "REDS, XXX, NNN, LLL, LLLL"

**JSON Schema:**
```json
{
  "row_count": 5,
  "col_count": 4,
  "cells": [
    {"text": "XXX", "row": 0, "col": 0, "rowspan": 1, "colspan": 2},
    {"text": "Summary", "row": 0, "col": 2, "rowspan": 1, "colspan": 2},
    {"text": "Description", "row": 1, "col": 0, "rowspan": 1, "colspan": 2},
    {"text": "Variable Names(units)", "row": 1, "col": 2, "rowspan": 1, "colspan": 2},
    {"text": "Note: The following records relate to first pass", "row": 2, "col": 0, "rowspan": 1, "colspan": 4},
    {"text": "RECORDS", "row": 3, "col": 0, "rowspan": 2, "colspan": 1},
    {"text": "basic structure", "row": 3, "col": 1, "rowspan": 1, "colspan": 1},
    {"text": "NNN, NNN1, NNN2, NNNNNN2, XYZDDD, SOURCE, TARGET", "row": 3, "col": 2, "rowspan": 1, "colspan": 2},
    {"text": "local structure perturbations", "row": 4, "col": 1, "rowspan": 1, "colspan": 1},
    {"text": "REDS, XXX, NNN, LLL, LLLL", "row": 4, "col": 2, "rowspan": 1, "colspan": 2}
  ]
}
```
