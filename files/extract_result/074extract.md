# 074 - A complex table invoice

## Tables

### Table 1: A complex table invoice（原图标题「A complex table」）
- 来源: files/images/074.jpg
- 表头行数: 3（第 0 行：「Invoice #123456789」colspan=3 与「14 January 2025」colspan=1；第 1 行：Pay to 地址块 colspan=2 与 Customer 地址块 colspan=2；第 2 行：「Name / Description」「Qty.」「@」「Cost」四个列名。第 3 行起为数据行。）
- 列边界（像素实测，files/images/074.jpg 表格外框 x=62..675）：col0 62-249、col1 249-302、col2 302-383、col3 383-675。第 0/5/7 行内部竖线在 x=383（即 colspan=3 + colspan=1），第 1 行竖线在 x=302（colspan=2 + colspan=2），第 6 行竖线在 x=302 与 x=383（colspan=2 + 1 + 1）。
- 全表 row_count=8，col_count=4。

```json
{"row_count": 8, "col_count": 4, "cells": [{"text": "Invoice #123456789", "row": 0, "col": 0, "rowspan": 1, "colspan": 3}, {"text": "14 January 2025", "row": 0, "col": 3, "rowspan": 1, "colspan": 1}, {"text": "Pay to: Acme Billing Co. 123 Main St. Cityville, NA 12345", "row": 1, "col": 0, "rowspan": 1, "colspan": 2}, {"text": "Customer: John Smith 321 Willow Way Southeast Northwesternshire, MA 54321", "row": 1, "col": 2, "rowspan": 1, "colspan": 2}, {"text": "Name / Description", "row": 2, "col": 0, "rowspan": 1, "colspan": 1}, {"text": "Qty.", "row": 2, "col": 1, "rowspan": 1, "colspan": 1}, {"text": "@", "row": 2, "col": 2, "rowspan": 1, "colspan": 1}, {"text": "Cost", "row": 2, "col": 3, "rowspan": 1, "colspan": 1}, {"text": "Paperclips", "row": 3, "col": 0, "rowspan": 1, "colspan": 1}, {"text": "1000", "row": 3, "col": 1, "rowspan": 1, "colspan": 1}, {"text": "0.01", "row": 3, "col": 2, "rowspan": 1, "colspan": 1}, {"text": "10.00", "row": 3, "col": 3, "rowspan": 1, "colspan": 1}, {"text": "Staples (box)", "row": 4, "col": 0, "rowspan": 1, "colspan": 1}, {"text": "100", "row": 4, "col": 1, "rowspan": 1, "colspan": 1}, {"text": "1.00", "row": 4, "col": 2, "rowspan": 1, "colspan": 1}, {"text": "100.00", "row": 4, "col": 3, "rowspan": 1, "colspan": 1}, {"text": "Subtotal", "row": 5, "col": 0, "rowspan": 1, "colspan": 3}, {"text": "110.00", "row": 5, "col": 3, "rowspan": 1, "colspan": 1}, {"text": "Tax", "row": 6, "col": 0, "rowspan": 1, "colspan": 2}, {"text": "8%", "row": 6, "col": 2, "rowspan": 1, "colspan": 1}, {"text": "8.80", "row": 6, "col": 3, "rowspan": 1, "colspan": 1}, {"text": "Grand Total", "row": 7, "col": 0, "rowspan": 1, "colspan": 3}, {"text": "$ 118.80", "row": 7, "col": 3, "rowspan": 1, "colspan": 1}]}
```

## 其他文字
- 页面顶部提示语: Build the html code to have the following exact output
- 表标题: A complex table
