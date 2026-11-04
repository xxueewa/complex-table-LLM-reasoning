# Q809 - Catalog of chemicals

## Source: 084.png

## Table Structure

**Header (2 rows with merged cells):**

Row 0: "Chemical name", "International number", "Vendor", "Resistance index", "Density", "Viscosity", "Freezing point", "Packaging", "Pack size", "Unit", "Price", "Last update"
Row 1: "g/m³", "m²/s", "°C", "$"

**JSON Schema:**
```json
{
  "row_count": 2,
  "col_count": 12,
  "cells": [
    {"text": "Chemical name", "row": 0, "col": 0, "rowspan": 2, "colspan": 1},
    {"text": "International number", "row": 0, "col": 1, "rowspan": 2, "colspan": 1},
    {"text": "Vendor", "row": 0, "col": 2, "rowspan": 2, "colspan": 1},
    {"text": "Resistance index", "row": 0, "col": 3, "rowspan": 2, "colspan": 1},
    {"text": "Density", "row": 0, "col": 4, "rowspan": 1, "colspan": 1},
    {"text": "Viscosity", "row": 0, "col": 5, "rowspan": 1, "colspan": 1},
    {"text": "Freezing point", "row": 0, "col": 6, "rowspan": 1, "colspan": 1},
    {"text": "Packaging", "row": 0, "col": 7, "rowspan": 2, "colspan": 1},
    {"text": "Pack size", "row": 0, "col": 8, "rowspan": 2, "colspan": 1},
    {"text": "Unit", "row": 0, "col": 9, "rowspan": 2, "colspan": 1},
    {"text": "Price", "row": 0, "col": 10, "rowspan": 1, "colspan": 1},
    {"text": "Last update", "row": 0, "col": 11, "rowspan": 2, "colspan": 1},
    {"text": "g/m³", "row": 1, "col": 4, "rowspan": 1, "colspan": 1},
    {"text": "m²/s", "row": 1, "col": 5, "rowspan": 1, "colspan": 1},
    {"text": "°C", "row": 1, "col": 6, "rowspan": 1, "colspan": 1},
    {"text": "$", "row": 1, "col": 10, "rowspan": 1, "colspan": 1}
  ]
}
```
