# 093 - ASCII Summary records table

## Tables

### Table 1: ASCII Summary records table
- 来源: files/images/093.jpg
- 表头行数: 2
  - 第 0 层（row 0）：左格 `XXX` 独占逻辑列 0；右格 `Summary` 横跨逻辑列 1 与列 2（colspan=2），因为该行的顶边框只在列 0/列 1 边界处有一个 `+`，列 1/列 2 边界处没有断点。
  - 第 1 层（row 1）：列 0 为空（该层左块不再细分，只保留空白格），列 1 = `Description`，列 2 = `Variable Names(units)`；该行的上下边框在列 0/1 与列 1/2 两个位置都有 `+`，说明此处是表头最细一层，共 3 个逻辑列。
  - row 2 是横跨全部 3 列的说明行（`Note: ...`），不属于表头列名层，但保留在 JSON 中。
  - 单元格内换行不另计行：`basic structure` 的变量名在图中折成两行（`NNN,NNN1,NNN2,NNNNNN2,` / `XYZDDD,SOURCE, TARGET`），`local structure perturbations` 折成两行（`local structure` / `perturbations`），均为同一单元格文本；`RECORDS` 单元格内无横线打断列 0，故 rowspan=2。

```json
{"row_count": 5, "col_count": 3, "cells": [{"text": "XXX", "row": 0, "col": 0, "rowspan": 1, "colspan": 1}, {"text": "Summary", "row": 0, "col": 1, "rowspan": 1, "colspan": 2}, {"text": "", "row": 1, "col": 0, "rowspan": 1, "colspan": 1}, {"text": "Description", "row": 1, "col": 1, "rowspan": 1, "colspan": 1}, {"text": "Variable Names(units)", "row": 1, "col": 2, "rowspan": 1, "colspan": 1}, {"text": "Note: The following records relate to first pass", "row": 2, "col": 0, "rowspan": 1, "colspan": 3}, {"text": "RECORDS", "row": 3, "col": 0, "rowspan": 2, "colspan": 1}, {"text": "basic structure", "row": 3, "col": 1, "rowspan": 1, "colspan": 1}, {"text": "NNN,NNN1,NNN2,NNNNNN2,XYZDDD,SOURCE,TARGET", "row": 3, "col": 2, "rowspan": 1, "colspan": 1}, {"text": "local structure perturbations", "row": 4, "col": 1, "rowspan": 1, "colspan": 1}, {"text": "REDS,XXX,NNN,LLL,LLLL", "row": 4, "col": 2, "rowspan": 1, "colspan": 1}]}
```

## 其他文字

- 表标题（左上角）：`XXX`
- 表标题（右上角）：`Summary`
- 列名：`Description`、`Variable Names(units)`
- 说明行（横跨整表）：`Note: The following records relate to first pass`
- 行分组标签（纵向合并两行）：`RECORDS`
- 数据行 1：`basic structure` → `NNN,NNN1,NNN2,NNNNNN2,` / `XYZDDD,SOURCE, TARGET`（原图在单元格内折成两行，合并为一个单元格文本）
- 数据行 2：`local structure` / `perturbations`（原图折两行） → `REDS,XXX,NNN,LLL,LLLL`
- 线框风格：全部使用 ASCII 字符画线（`+` `-` `|`，说明行下方为 `=` 双横线分隔），没有普通表格边框。
- 资料来源：图中未出现。

## 验证片段

见 files/extract_result/_verify/093.md
