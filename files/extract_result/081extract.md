# 081 - School board classes table（学校 / 委员会 / 班级情况表）

## Tables

### Table 1: School board classes table
- 来源: files/images/081.png
- 表头行数: 2（第 0 行 "SCHOOL"、"BOARD" 各 rowspan=2；"CLASSES" colspan=3 覆盖 col2-col4；第 1 行是 CLASSES 下的二级合并表头 "CLASS"/"STRENGTH"/"SPORTS"。原图为嵌套表：每所学校单元格内又各自重复一次 "CLASS/STRENGTH/SPORTS" 子表头，展平后统一并入第 1 行表头，数据行只保留班级明细）

```json
{
  "row_count": 7,
  "col_count": 5,
  "cells": [
    {"text": "SCHOOL", "row": 0, "col": 0, "rowspan": 2, "colspan": 1},
    {"text": "BOARD", "row": 0, "col": 1, "rowspan": 2, "colspan": 1},
    {"text": "CLASSES", "row": 0, "col": 2, "rowspan": 1, "colspan": 3},
    {"text": "CLASS", "row": 1, "col": 2, "rowspan": 1, "colspan": 1},
    {"text": "STRENGTH", "row": 1, "col": 3, "rowspan": 1, "colspan": 1},
    {"text": "SPORTS", "row": 1, "col": 4, "rowspan": 1, "colspan": 1},
    {"text": "ABC Public School", "row": 2, "col": 0, "rowspan": 2, "colspan": 1},
    {"text": "CBSE", "row": 2, "col": 1, "rowspan": 2, "colspan": 1},
    {"text": "XI", "row": 2, "col": 2, "rowspan": 1, "colspan": 1},
    {"text": "65", "row": 2, "col": 3, "rowspan": 1, "colspan": 1},
    {"text": "Sports facility is not available for this class", "row": 2, "col": 4, "rowspan": 1, "colspan": 1},
    {"text": "XII", "row": 3, "col": 2, "rowspan": 1, "colspan": 1},
    {"text": "40", "row": 3, "col": 3, "rowspan": 1, "colspan": 1},
    {"text": "Sports facility is not available for this class", "row": 3, "col": 4, "rowspan": 1, "colspan": 1},
    {"text": "XYZ Public School", "row": 4, "col": 0, "rowspan": 3, "colspan": 1},
    {"text": "CBSE", "row": 4, "col": 1, "rowspan": 3, "colspan": 1},
    {"text": "X", "row": 4, "col": 2, "rowspan": 1, "colspan": 1},
    {"text": "45", "row": 4, "col": 3, "rowspan": 1, "colspan": 1},
    {"text": "Sports facility is available for this class", "row": 4, "col": 4, "rowspan": 1, "colspan": 1},
    {"text": "XI", "row": 5, "col": 2, "rowspan": 1, "colspan": 1},
    {"text": "38", "row": 5, "col": 3, "rowspan": 1, "colspan": 1},
    {"text": "Sports facility is available for this class", "row": 5, "col": 4, "rowspan": 1, "colspan": 1},
    {"text": "XII", "row": 6, "col": 2, "rowspan": 1, "colspan": 1},
    {"text": "82", "row": 6, "col": 3, "rowspan": 1, "colspan": 1},
    {"text": "Sports facility is available for this class", "row": 6, "col": 4, "rowspan": 1, "colspan": 1}
  ]
}
```

网格自检：7×5 = 35 格。row0: col0+col1 由 rowspan=2 覆盖至 row1，col2-col4 由 "CLASSES" colspan=3 覆盖；row1: col0/col1 被上方 rowspan 占用，col2/col3/col4 各 1 格；row2-3: col0/col1 被 ABC 的 rowspan=2 占用，col2-4 各 2 格；row4-6: col0/col1 被 XYZ 的 rowspan=3 占用，col2-4 各 3 格。无重叠无空洞。

## 其他文字
- 学校名单元格在图中为两行换行显示（"ABC Public / School"、"XYZ Public / School"），实为同一单元格文本，已合并为单行文本。
- SPORTS 列文本在图中两行换行（"Sports facility is not available for / this class"），实为同一单元格文本。
- 嵌套结构说明：外层表为 SCHOOL / BOARD / CLASSES 三列；CLASSES 列内每所学校各嵌一张子表，子表自带 "CLASS / STRENGTH / SPORTS" 表头（ABC 一份、XYZ 一份），因此图中 "CLASS/STRENGTH/SPORTS" 字样出现两次。
- 除上述外无正文、脚注或资料来源文字。
