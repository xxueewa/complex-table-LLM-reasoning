1. Understand the table structure, especially the header, and output its representation strictly
using the following json schema

|Attribute|Is Mandatary|Notes|
|---|----|----|
row_count|Yes|表格逻辑行数|
col_count|Yes|表格逻辑列数|
cells|Yes|单元格列表|
text|Yes|单元格文本|
row|Yes|单元格左上角所在行，从 0 开始|
col|Yes|单元格左上角所在列，从 0 开始|
rowspan|Yes|单元格纵向占用的行数|
colspan|Yes|单元格横向占用的列数|

Example:

```
{
  "row_count": 4,
  "col_count": 3,
  "cells": [
    {
      "text": "项目",
      "row": 0,
      "col": 0,
      "rowspan": 2,
      "colspan": 1
    },
    {
      "text": "金额",
      "row": 0,
      "col": 1,
      "rowspan": 1,
      "colspan": 2
    },
    {
      "text": "销售额",
      "row": 2,
      "col": 0,
      "rowspan": 1,
      "colspan": 1
    }
  ]
}
```

Special Requests: 
1. 数字答案去除千分位逗号，例如填写 125000，不要填写 125,000。
2. 如果某些值在表格中为空，该值填写空字符串。