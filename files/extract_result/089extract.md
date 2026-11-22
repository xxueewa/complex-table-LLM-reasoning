# 089 - colored merged-cell layout

## Tables

### Table 1: colored merged-cell layout
- 来源: files/images/089.png
- 表头行数: 0（该图无表头，是由 19 行 x 7 列基础网格、59 个不同颜色的合并块组成的布局图；其中 18 个块内标有数字 1-18，其余 41 个块为空白）

```json
{
  "row_count": 19,
  "col_count": 7,
  "cells": [
    {"text": "1", "row": 0, "col": 0, "rowspan": 3, "colspan": 1},
    {"text": "", "row": 0, "col": 1, "rowspan": 2, "colspan": 1},
    {"text": "", "row": 0, "col": 2, "rowspan": 1, "colspan": 2},
    {"text": "", "row": 0, "col": 4, "rowspan": 3, "colspan": 1},
    {"text": "", "row": 0, "col": 5, "rowspan": 1, "colspan": 2},
    {"text": "2", "row": 1, "col": 2, "rowspan": 1, "colspan": 1},
    {"text": "", "row": 1, "col": 3, "rowspan": 1, "colspan": 1},
    {"text": "", "row": 1, "col": 5, "rowspan": 1, "colspan": 1},
    {"text": "", "row": 1, "col": 6, "rowspan": 1, "colspan": 1},
    {"text": "3", "row": 2, "col": 1, "rowspan": 1, "colspan": 2},
    {"text": "", "row": 2, "col": 3, "rowspan": 1, "colspan": 1},
    {"text": "", "row": 2, "col": 5, "rowspan": 1, "colspan": 1},
    {"text": "", "row": 2, "col": 6, "rowspan": 3, "colspan": 1},
    {"text": "4", "row": 3, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "", "row": 3, "col": 1, "rowspan": 1, "colspan": 2},
    {"text": "", "row": 3, "col": 3, "rowspan": 1, "colspan": 3},
    {"text": "5", "row": 4, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "", "row": 4, "col": 1, "rowspan": 1, "colspan": 2},
    {"text": "", "row": 4, "col": 3, "rowspan": 2, "colspan": 1},
    {"text": "", "row": 4, "col": 4, "rowspan": 1, "colspan": 2},
    {"text": "6", "row": 5, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "", "row": 5, "col": 1, "rowspan": 1, "colspan": 2},
    {"text": "", "row": 5, "col": 4, "rowspan": 1, "colspan": 3},
    {"text": "7", "row": 6, "col": 0, "rowspan": 4, "colspan": 1},
    {"text": "", "row": 6, "col": 1, "rowspan": 2, "colspan": 2},
    {"text": "", "row": 6, "col": 3, "rowspan": 1, "colspan": 1},
    {"text": "", "row": 6, "col": 4, "rowspan": 1, "colspan": 3},
    {"text": "8", "row": 7, "col": 3, "rowspan": 3, "colspan": 1},
    {"text": "", "row": 7, "col": 4, "rowspan": 3, "colspan": 3},
    {"text": "9", "row": 8, "col": 1, "rowspan": 1, "colspan": 1},
    {"text": "", "row": 8, "col": 2, "rowspan": 1, "colspan": 1},
    {"text": "10", "row": 9, "col": 1, "rowspan": 1, "colspan": 1},
    {"text": "", "row": 9, "col": 2, "rowspan": 1, "colspan": 1},
    {"text": "11", "row": 10, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "", "row": 10, "col": 1, "rowspan": 1, "colspan": 4},
    {"text": "", "row": 10, "col": 5, "rowspan": 1, "colspan": 1},
    {"text": "", "row": 10, "col": 6, "rowspan": 2, "colspan": 1},
    {"text": "12", "row": 11, "col": 0, "rowspan": 1, "colspan": 3},
    {"text": "", "row": 11, "col": 3, "rowspan": 1, "colspan": 1},
    {"text": "", "row": 11, "col": 4, "rowspan": 2, "colspan": 1},
    {"text": "", "row": 11, "col": 5, "rowspan": 2, "colspan": 1},
    {"text": "13", "row": 12, "col": 0, "rowspan": 5, "colspan": 3},
    {"text": "", "row": 12, "col": 3, "rowspan": 1, "colspan": 1},
    {"text": "", "row": 12, "col": 6, "rowspan": 1, "colspan": 1},
    {"text": "14", "row": 13, "col": 3, "rowspan": 1, "colspan": 1},
    {"text": "", "row": 13, "col": 4, "rowspan": 1, "colspan": 1},
    {"text": "", "row": 13, "col": 5, "rowspan": 1, "colspan": 1},
    {"text": "", "row": 13, "col": 6, "rowspan": 1, "colspan": 1},
    {"text": "15", "row": 14, "col": 3, "rowspan": 1, "colspan": 1},
    {"text": "", "row": 14, "col": 4, "rowspan": 1, "colspan": 1},
    {"text": "", "row": 14, "col": 5, "rowspan": 2, "colspan": 2},
    {"text": "16", "row": 15, "col": 3, "rowspan": 3, "colspan": 1},
    {"text": "", "row": 15, "col": 4, "rowspan": 3, "colspan": 1},
    {"text": "", "row": 16, "col": 5, "rowspan": 1, "colspan": 2},
    {"text": "17", "row": 17, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "", "row": 17, "col": 1, "rowspan": 1, "colspan": 2},
    {"text": "", "row": 17, "col": 5, "rowspan": 1, "colspan": 2},
    {"text": "18", "row": 18, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "", "row": 18, "col": 1, "rowspan": 1, "colspan": 6}
  ]
}
```

## 颜色补充说明（schema 无法编码，仅供回答颜色类题目）
基础网格 19 行 x 7 列，像素列边界 x≈2/67/132/197/262/327/392/454，行边界 y≈2/25/48/71/94/117/140/163/186/209/232/255/278/301/324/347/370/393/416。全部 59 个块的填充色：

- 红色（255,0,0）共 10 块：编号 1（r0-2,c0）、编号 8（r7-9,c3）、编号 15（r14,c3）；空白块 (r0-1,c1)、(r0,c2-3)、(r0-2,c4)、(r0,c5-6)、(r7-9,c4-6)、(r14,c4)、(r14-15,c5-6)
- 橙色（255,192,0）：编号 2（r1,c2）、编号 9（r8,c1）、编号 16（r15-17,c3）；空白 (r1,c3)、(r1,c5)、(r1,c6)、(r8,c2)、(r15-17,c4)、(r16,c5-6)
- 黄色（255,255,0）：编号 3（r2,c1-2）、编号 10（r9,c1）、编号 17（r17,c0）；空白 (r2,c3)、(r2,c5)、(r2-4,c6)、(r9,c2)、(r17,c1-2)、(r17,c5-6)
- 绿色（0,176,80）：编号 4（r3,c0）、编号 11（r10,c0）、编号 18（r18,c0）；空白 (r3,c1-2)、(r3,c3-5)、(r10,c1-4)、(r10,c5)、(r10-11,c6)、(r18,c1-6)
- 浅蓝（0,176,240）：编号 5（r4,c0）、编号 12（r11,c0-2）；空白 (r4,c1-2)、(r4-5,c3)、(r4,c4-5)、(r11,c3)、(r11-12,c4)、(r11-12,c5)
- 深蓝（0,112,192）：编号 6（r5,c0）、编号 13（r12-16,c0-2）；空白 (r5,c1-2)、(r5,c4-6)、(r12,c3)、(r12,c6)
- 紫色（112,48,160）：编号 7（r6-9,c0）、编号 14（r13,c3）；空白 (r6-7,c1-2)、(r6,c3)、(r6,c4-6)、(r13,c4)、(r13,c5)、(r13,c6)

## 其他文字
- 图内除数字 1-18 外无任何标题文字、表号、脚注、单位说明或资料来源
- 所有块均有黑色边框线，块内文字为居中黑色数字（仅 18 个块有数字）

## 验证片段
见 files/extract_result/_verify/089.md
