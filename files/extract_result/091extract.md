# 091 - Actual vs Predicted confusion/percent table

## Tables

### Table 1: Actual vs Predicted confusion/percent table
- 来源: files/images/091.png
- 表头行数: 3（第 0 行：第 0 列为空白单元格并纵向占 2 行，第 1-8 列合并为总表头 "Predicted"；第 1 行：第 1-2 列合并 "Count"、第 3-4 列合并 "Overall Percent"、第 5-6 列合并 "Row Percent"、第 7-8 列合并 "Column Percent"；第 2 行：第 0 列 "Actual"，其后按 4 个分组依次为斜体 "Fail"/"Pass"；第 3-4 行为数据行，行首分别为斜体 "Fail"、"Pass"）

```json
{
  "row_count": 5,
  "col_count": 9,
  "cells": [
    {"text": "", "row": 0, "col": 0, "rowspan": 2, "colspan": 1},
    {"text": "Predicted", "row": 0, "col": 1, "rowspan": 1, "colspan": 8},

    {"text": "Count", "row": 1, "col": 1, "rowspan": 1, "colspan": 2},
    {"text": "Overall Percent", "row": 1, "col": 3, "rowspan": 1, "colspan": 2},
    {"text": "Row Percent", "row": 1, "col": 5, "rowspan": 1, "colspan": 2},
    {"text": "Column Percent", "row": 1, "col": 7, "rowspan": 1, "colspan": 2},

    {"text": "Actual", "row": 2, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "Fail", "row": 2, "col": 1, "rowspan": 1, "colspan": 1},
    {"text": "Pass", "row": 2, "col": 2, "rowspan": 1, "colspan": 1},
    {"text": "Fail", "row": 2, "col": 3, "rowspan": 1, "colspan": 1},
    {"text": "Pass", "row": 2, "col": 4, "rowspan": 1, "colspan": 1},
    {"text": "Fail", "row": 2, "col": 5, "rowspan": 1, "colspan": 1},
    {"text": "Pass", "row": 2, "col": 6, "rowspan": 1, "colspan": 1},
    {"text": "Fail", "row": 2, "col": 7, "rowspan": 1, "colspan": 1},
    {"text": "Pass", "row": 2, "col": 8, "rowspan": 1, "colspan": 1},

    {"text": "Fail", "row": 3, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "34", "row": 3, "col": 1, "rowspan": 1, "colspan": 1},
    {"text": "9", "row": 3, "col": 2, "rowspan": 1, "colspan": 1},
    {"text": "40.5%", "row": 3, "col": 3, "rowspan": 1, "colspan": 1},
    {"text": "10.7%", "row": 3, "col": 4, "rowspan": 1, "colspan": 1},
    {"text": "79.1%", "row": 3, "col": 5, "rowspan": 1, "colspan": 1},
    {"text": "20.9%", "row": 3, "col": 6, "rowspan": 1, "colspan": 1},
    {"text": "85.0%", "row": 3, "col": 7, "rowspan": 1, "colspan": 1},
    {"text": "20.5%", "row": 3, "col": 8, "rowspan": 1, "colspan": 1},

    {"text": "Pass", "row": 4, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "6", "row": 4, "col": 1, "rowspan": 1, "colspan": 1},
    {"text": "35", "row": 4, "col": 2, "rowspan": 1, "colspan": 1},
    {"text": "7.1%", "row": 4, "col": 3, "rowspan": 1, "colspan": 1},
    {"text": "41.7%", "row": 4, "col": 4, "rowspan": 1, "colspan": 1},
    {"text": "14.6%", "row": 4, "col": 5, "rowspan": 1, "colspan": 1},
    {"text": "85.4%", "row": 4, "col": 6, "rowspan": 1, "colspan": 1},
    {"text": "15.0%", "row": 4, "col": 7, "rowspan": 1, "colspan": 1},
    {"text": "79.5%", "row": 4, "col": 8, "rowspan": 1, "colspan": 1}
  ]
}
```

## 其他文字
- 图片中只有该表格本身，无表标题、表号、脚注、单位说明、资料来源等表外正文
- 表内文字样式：总表头 "Predicted"、分组表头 "Count"/"Overall Percent"/"Row Percent"/"Column Percent"、行列表头 "Actual" 为粗体；最内层 "Fail"/"Pass"（第 2 行）以及数据行行首 "Fail"/"Pass" 为斜体
- 百分比均保留图中可见的 "%" 号；Count 为整数计数，无千分位逗号

## 验证片段
见 files/extract_result/_verify/091.md
