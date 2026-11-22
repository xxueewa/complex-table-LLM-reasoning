# 090 - merged-cell spreadsheet example

## Tables

### Table 1: merged-cell spreadsheet example
- 来源: files/images/090.png
- 表头行数: 1（第 0 行为电子表格列标 A-F，6 个独立单元格；第 1 行为全空行；第 2-9 行为数据区，A 列为行标签 "Row 1"-"Row 8"。合并关系：C2:D2、E2:F2 各跨 2 列；C3:D5 跨 3 行 2 列；E3:F7 跨 5 行 2 列；B5:B9 跨 5 行；C6:D6、C7:D7、D8:E8、D9:E9 各跨 2 列）

```json
{
  "row_count": 10,
  "col_count": 6,
  "cells": [
    {"text": "A", "row": 0, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "B", "row": 0, "col": 1, "rowspan": 1, "colspan": 1},
    {"text": "C", "row": 0, "col": 2, "rowspan": 1, "colspan": 1},
    {"text": "D", "row": 0, "col": 3, "rowspan": 1, "colspan": 1},
    {"text": "E", "row": 0, "col": 4, "rowspan": 1, "colspan": 1},
    {"text": "F", "row": 0, "col": 5, "rowspan": 1, "colspan": 1},

    {"text": "", "row": 1, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "", "row": 1, "col": 1, "rowspan": 1, "colspan": 1},
    {"text": "", "row": 1, "col": 2, "rowspan": 1, "colspan": 1},
    {"text": "", "row": 1, "col": 3, "rowspan": 1, "colspan": 1},
    {"text": "", "row": 1, "col": 4, "rowspan": 1, "colspan": 1},
    {"text": "", "row": 1, "col": 5, "rowspan": 1, "colspan": 1},

    {"text": "Row 1", "row": 2, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "", "row": 2, "col": 1, "rowspan": 1, "colspan": 1},
    {"text": "ColumnSpan=\"2\"", "row": 2, "col": 2, "rowspan": 1, "colspan": 2},
    {"text": "ColumnSpan=\"2\"", "row": 2, "col": 4, "rowspan": 1, "colspan": 2},

    {"text": "Row 2", "row": 3, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "", "row": 3, "col": 1, "rowspan": 1, "colspan": 1},
    {"text": "RowSpan=\"3\" ColumnSpan=\"2\"", "row": 3, "col": 2, "rowspan": 3, "colspan": 2},
    {"text": "RowSpan=\"5\" ColumnSpan=\"2\"", "row": 3, "col": 4, "rowspan": 5, "colspan": 2},

    {"text": "Row 3", "row": 4, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "", "row": 4, "col": 1, "rowspan": 1, "colspan": 1},

    {"text": "Row 4", "row": 5, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "RowSpan=\"5\"", "row": 5, "col": 1, "rowspan": 5, "colspan": 1},

    {"text": "Row 5", "row": 6, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "ColumnSpan=\"2\"", "row": 6, "col": 2, "rowspan": 1, "colspan": 2},

    {"text": "Row 6", "row": 7, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "ColumnSpan=\"2\"", "row": 7, "col": 2, "rowspan": 1, "colspan": 2},

    {"text": "Row 7", "row": 8, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "", "row": 8, "col": 2, "rowspan": 1, "colspan": 1},
    {"text": "ColumnSpan=\"2\"", "row": 8, "col": 3, "rowspan": 1, "colspan": 2},
    {"text": "", "row": 8, "col": 5, "rowspan": 1, "colspan": 1},

    {"text": "Row 8", "row": 9, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "", "row": 9, "col": 2, "rowspan": 1, "colspan": 1},
    {"text": "ColumnSpan=\"2\"", "row": 9, "col": 3, "rowspan": 1, "colspan": 2},
    {"text": "", "row": 9, "col": 5, "rowspan": 1, "colspan": 1}
  ]
}
```

## 其他文字
- 截图为电子表格界面：左侧行号列 1-9（自上而下），顶部列标 A-F，左上角为全选三角形，无表标题、表号、脚注、单位说明、资料来源等正文文字
- 图片底部可见第 10 行的极窄残留（无内容），未纳入 JSON
- 单元格内的 `RowSpan="n"` / `ColumnSpan="n"` 是表格中真实可见的文字标注，用于说明该合并区域的跨行数/跨列数

## 验证片段
见 files/extract_result/_verify/090.md
