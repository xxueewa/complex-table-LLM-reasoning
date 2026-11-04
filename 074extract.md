# Q709 - A complex table invoice

## Source: 074.jpg

## Table Structure

**Header (6 rows with merged cells):**

Row 0: "Invoice #123456789" (colspan=2), "14 January 2025" (colspan=2)
Row 1-3: "Pay to:" (colspan=2, rowspan=3), "Customer:" (colspan=2, rowspan=3)
Row 4: "Name / Description", "Qty.", "@", "Cost"

**JSON Schema:**
```json
{
  "row_count": 6,
  "col_count": 4,
  "cells": [
    {"text": "Invoice #123456789", "row": 0, "col": 0, "rowspan": 1, "colspan": 2},
    {"text": "14 January 2025", "row": 0, "col": 2, "rowspan": 1, "colspan": 2},
    {"text": "Pay to:", "row": 1, "col": 0, "rowspan": 3, "colspan": 2},
    {"text": "Customer:", "row": 1, "col": 2, "rowspan": 3, "colspan": 2},
    {"text": "Name / Description", "row": 4, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "Qty.", "row": 4, "col": 1, "rowspan": 1, "colspan": 1},
    {"text": "@", "row": 4, "col": 2, "rowspan": 1, "colspan": 1},
    {"text": "Cost", "row": 4, "col": 3, "rowspan": 1, "colspan": 1}
  ]
}
```
