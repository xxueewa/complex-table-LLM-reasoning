# Q849 - Games by Continent

## Source: 088.png

## Table Structure

**Header (3 rows with merged cells):**

Row 0: "Games by Continent" (colspan=9)
Row 1: "" (empty), "Place" (colspan=4), "Dates" (colspan=4)
Row 2: "Season", "Number", "Flag", "City", "Country", "Year", "From", "To", "Status"

**JSON Schema:**
```json
{
  "row_count": 3,
  "col_count": 9,
  "cells": [
    {"text": "Games by Continent", "row": 0, "col": 0, "rowspan": 1, "colspan": 9},
    {"text": "", "row": 1, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "Place", "row": 1, "col": 1, "rowspan": 1, "colspan": 4},
    {"text": "Dates", "row": 1, "col": 5, "rowspan": 1, "colspan": 4},
    {"text": "Season", "row": 2, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "Number", "row": 2, "col": 1, "rowspan": 1, "colspan": 1},
    {"text": "Flag", "row": 2, "col": 2, "rowspan": 1, "colspan": 1},
    {"text": "City", "row": 2, "col": 3, "rowspan": 1, "colspan": 1},
    {"text": "Country", "row": 2, "col": 4, "rowspan": 1, "colspan": 1},
    {"text": "Year", "row": 2, "col": 5, "rowspan": 1, "colspan": 1},
    {"text": "From", "row": 2, "col": 6, "rowspan": 1, "colspan": 1},
    {"text": "To", "row": 2, "col": 7, "rowspan": 1, "colspan": 1},
    {"text": "Status", "row": 2, "col": 8, "rowspan": 1, "colspan": 1}
  ]
}
```
