# 088 - Games by Continent

## Tables

### Table 1: Games by Continent
- 来源: files/images/088.png
- 表头行数: 2（第 0 行为总标题 "Games by Continent"，跨全部 9 列；第 1 行为分组表头：第 0-1 列合并为空白格、第 2-4 列合并为 "Place"、第 5-7 列合并为 "Dates"、第 8 列为空白格）
- 其余行：第 2/3/4/5/9 行分别是大洲折叠行 Asia、Europe、North America、Oceania、South America，每行均为跨 9 列的单个单元格；第 5 行 Oceania 处于展开状态（行首为向下双箭头），其余大洲行首为向上一箭头（收起）
- 第 6 行为展开的 Oceania 子表头 Season/Number/Flag/City/Country/Year/From/To/Status（9 个独立单元格，即本表的详细列表头，只在展开块内出现一次）；第 7、8 行为该子表的两条数据行；Flag 列只有国旗图片、无文字，故填 ""

```json
{
  "row_count": 10,
  "col_count": 9,
  "cells": [
    {"text": "Games by Continent", "row": 0, "col": 0, "rowspan": 1, "colspan": 9},
    {"text": "", "row": 1, "col": 0, "rowspan": 1, "colspan": 2},
    {"text": "Place", "row": 1, "col": 2, "rowspan": 1, "colspan": 3},
    {"text": "Dates", "row": 1, "col": 5, "rowspan": 1, "colspan": 3},
    {"text": "", "row": 1, "col": 8, "rowspan": 1, "colspan": 1},
    {"text": "Asia", "row": 2, "col": 0, "rowspan": 1, "colspan": 9},
    {"text": "Europe", "row": 3, "col": 0, "rowspan": 1, "colspan": 9},
    {"text": "North America", "row": 4, "col": 0, "rowspan": 1, "colspan": 9},
    {"text": "Oceania", "row": 5, "col": 0, "rowspan": 1, "colspan": 9},
    {"text": "Season", "row": 6, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "Number", "row": 6, "col": 1, "rowspan": 1, "colspan": 1},
    {"text": "Flag", "row": 6, "col": 2, "rowspan": 1, "colspan": 1},
    {"text": "City", "row": 6, "col": 3, "rowspan": 1, "colspan": 1},
    {"text": "Country", "row": 6, "col": 4, "rowspan": 1, "colspan": 1},
    {"text": "Year", "row": 6, "col": 5, "rowspan": 1, "colspan": 1},
    {"text": "From", "row": 6, "col": 6, "rowspan": 1, "colspan": 1},
    {"text": "To", "row": 6, "col": 7, "rowspan": 1, "colspan": 1},
    {"text": "Status", "row": 6, "col": 8, "rowspan": 1, "colspan": 1},
    {"text": "Summer", "row": 7, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "16", "row": 7, "col": 1, "rowspan": 1, "colspan": 1},
    {"text": "", "row": 7, "col": 2, "rowspan": 1, "colspan": 1},
    {"text": "Melbourne", "row": 7, "col": 3, "rowspan": 1, "colspan": 1},
    {"text": "Australia", "row": 7, "col": 4, "rowspan": 1, "colspan": 1},
    {"text": "1956", "row": 7, "col": 5, "rowspan": 1, "colspan": 1},
    {"text": "22 November", "row": 7, "col": 6, "rowspan": 1, "colspan": 1},
    {"text": "8 December", "row": 7, "col": 7, "rowspan": 1, "colspan": 1},
    {"text": "", "row": 7, "col": 8, "rowspan": 1, "colspan": 1},
    {"text": "Summer", "row": 8, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "27", "row": 8, "col": 1, "rowspan": 1, "colspan": 1},
    {"text": "", "row": 8, "col": 2, "rowspan": 1, "colspan": 1},
    {"text": "Sydney", "row": 8, "col": 3, "rowspan": 1, "colspan": 1},
    {"text": "Australia", "row": 8, "col": 4, "rowspan": 1, "colspan": 1},
    {"text": "2000", "row": 8, "col": 5, "rowspan": 1, "colspan": 1},
    {"text": "15 September", "row": 8, "col": 6, "rowspan": 1, "colspan": 1},
    {"text": "1 October", "row": 8, "col": 7, "rowspan": 1, "colspan": 1},
    {"text": "", "row": 8, "col": 8, "rowspan": 1, "colspan": 1},
    {"text": "^ South America", "row": 9, "col": 0, "rowspan": 1, "colspan": 9}
  ]
}
```

## 其他文字
- 表格总标题（首行合并单元格内）: "Games by Continent"
- 折叠箭头符号: Asia / Europe / North America / South America 前为向上箭头（收起），Oceania 前为向下箭头（展开）
- 图中无表号、脚注、单位说明、资料来源等其他文字

## 验证片段
见 files/extract_result/_verify/088.md
