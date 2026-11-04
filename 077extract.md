# Q739 - Monster Beverage consolidated financial statements

## Source: 077.jpg

## Table Structure

This image contains multiple financial statements (Balance Sheets, Income Statement, Cash Flows). The question asks about the header structure of the entire page.

**Header (1 row, no merged cells for each table):**

Balance Sheets header: "ASSETS", "December 31, 2021", "December 31, 2020"
Income Statement header: "", "2021", "2020", "2019"
Cash Flows header: "", "2021", "2020", "2019"

**JSON Schema (for Income Statement as main table):**
```json
{
  "row_count": 1,
  "col_count": 4,
  "cells": [
    {"text": "", "row": 0, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "2021", "row": 0, "col": 1, "rowspan": 1, "colspan": 1},
    {"text": "2020", "row": 0, "col": 2, "rowspan": 1, "colspan": 1},
    {"text": "2019", "row": 0, "col": 3, "rowspan": 1, "colspan": 1}
  ]
}
```
