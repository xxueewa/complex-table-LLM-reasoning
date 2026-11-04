# Q719 - Pro Forma Capitalization Table

## Source: 075.jpg

## Table Structure

**Header (3 rows with merged cells):**

Row 0: "Common" (rowspan=3), "Common Stock" (colspan=4), "Investor Rounds" (colspan=6), "Exit" (colspan=2)
Row 1: "Founders' Shares" (colspan=2), "Stock Options" (colspan=2), "Round 1" (colspan=3), "Round 2" (colspan=3), "$20,000,000" (rowspan=2), "Multiple" (rowspan=2)
Row 2: "Shares", "%", "Shares", "%", "$", "Shares", "%", "$", "Shares", "%"

**JSON Schema:**
```json
{
  "row_count": 3,
  "col_count": 11,
  "cells": [
    {"text": "Common", "row": 0, "col": 0, "rowspan": 3, "colspan": 1},
    {"text": "Common Stock", "row": 0, "col": 1, "rowspan": 1, "colspan": 4},
    {"text": "Investor Rounds", "row": 0, "col": 5, "rowspan": 1, "colspan": 6},
    {"text": "Exit", "row": 0, "col": 9, "rowspan": 1, "colspan": 2},
    {"text": "Founders' Shares", "row": 1, "col": 1, "rowspan": 1, "colspan": 2},
    {"text": "Stock Options", "row": 1, "col": 3, "rowspan": 1, "colspan": 2},
    {"text": "Round 1", "row": 1, "col": 5, "rowspan": 1, "colspan": 3},
    {"text": "Round 2", "row": 1, "col": 8, "rowspan": 1, "colspan": 3},
    {"text": "$20,000,000", "row": 1, "col": 9, "rowspan": 2, "colspan": 1},
    {"text": "Multiple", "row": 1, "col": 10, "rowspan": 2, "colspan": 1},
    {"text": "Shares", "row": 2, "col": 1, "rowspan": 1, "colspan": 1},
    {"text": "%", "row": 2, "col": 2, "rowspan": 1, "colspan": 1},
    {"text": "Shares", "row": 2, "col": 3, "rowspan": 1, "colspan": 1},
    {"text": "%", "row": 2, "col": 4, "rowspan": 1, "colspan": 1},
    {"text": "$", "row": 2, "col": 5, "rowspan": 1, "colspan": 1},
    {"text": "Shares", "row": 2, "col": 6, "rowspan": 1, "colspan": 1},
    {"text": "%", "row": 2, "col": 7, "rowspan": 1, "colspan": 1},
    {"text": "$", "row": 2, "col": 8, "rowspan": 1, "colspan": 1},
    {"text": "Shares", "row": 2, "col": 9, "rowspan": 1, "colspan": 1},
    {"text": "%", "row": 2, "col": 10, "rowspan": 1, "colspan": 1}
  ]
}
```
