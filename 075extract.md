# Q719 - Pro Forma Capitalization Table

## Source: 075.jpg

## Table Structure

**Header (3 rows with merged cells):**

Row 0:
- "Common" (rowspan=3, colspan=1) - col 0
- "Common Stock" (colspan=4) - col 1-4
- "Investor Rounds" (colspan=6) - col 5-10
- "Exit" (colspan=2) - col 11-12

Row 1:
- "Founders' Shares" (colspan=2) - col 1-2, under Common Stock
- "Stock Options" (colspan=2) - col 3-4, under Common Stock
- "Round 1" (colspan=3) - col 5-7, under Investor Rounds
- "Round 2" (colspan=3) - col 8-10, under Investor Rounds
- "$20,000,000 Multiple" (rowspan=2, colspan=2) - col 11-12, under Exit

Row 2:
- "Shares" (col 1), "%" (col 2) - under Founders' Shares
- "Shares" (col 3), "%" (col 4) - under Stock Options
- "$" (col 5), "Shares" (col 6), "%" (col 7) - under Round 1
- "$" (col 8), "Shares" (col 9), "%" (col 10) - under Round 2

**Total columns: 13**
- Common: 1 col (col 0)
- Founders' Shares: 2 cols (col 1-2)
- Stock Options: 2 cols (col 3-4)
- Round 1: 3 cols (col 5-7)
- Round 2: 3 cols (col 8-10)
- Exit: 2 cols (col 11-12, merged as "$20,000,000 Multiple")

**JSON Schema:**
```json
{
  "row_count": 3,
  "col_count": 13,
  "cells": [
    {"text": "Common", "row": 0, "col": 0, "rowspan": 3, "colspan": 1},
    {"text": "Common Stock", "row": 0, "col": 1, "rowspan": 1, "colspan": 4},
    {"text": "Investor Rounds", "row": 0, "col": 5, "rowspan": 1, "colspan": 6},
    {"text": "Exit", "row": 0, "col": 11, "rowspan": 1, "colspan": 2},
    {"text": "Founders' Shares", "row": 1, "col": 1, "rowspan": 1, "colspan": 2},
    {"text": "Stock Options", "row": 1, "col": 3, "rowspan": 1, "colspan": 2},
    {"text": "Round 1", "row": 1, "col": 5, "rowspan": 1, "colspan": 3},
    {"text": "Round 2", "row": 1, "col": 8, "rowspan": 1, "colspan": 3},
    {"text": "$20,000,000 Multiple", "row": 1, "col": 11, "rowspan": 2, "colspan": 2},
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
