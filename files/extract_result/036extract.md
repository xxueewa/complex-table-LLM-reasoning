# 036 - 出口货物报关单（打码扫描件，横向拍摄）

## Tables

### Table 1: 报关单表头信息区
- 来源: files/images/036.jpg 上部（y≈20–570）
- 表头行数: 0（该区域为「字段名 + 字段值」同格登记的表单网格，无独立表头行；共 7 行）
- 规模: row_count=7, col_count=8
- 说明: 竖线边界 x = 26 / 532 / 697 / 903 / 1080 / 1368 / 1703 / 1839 / 1935，最细一层（「包装种类」行）为 8 列，故 col_count=8。多数单元格同时含打印字段名与打印值，本文按「字段名 值」顺序合并在同一 cell 的 text 中。第 5、6 行（随附单证及编号、标记唛码及备注）为整行合并单元格（colspan=8）。

```json
{"row_count": 7, "col_count": 8, "cells": [{"text": "境内发货人", "row": 0, "col": 0, "rowspan": 1, "colspan": 1}, {"text": "出境关别 NINGBO", "row": 0, "col": 1, "rowspan": 1, "colspan": 2}, {"text": "出口日期", "row": 0, "col": 3, "rowspan": 1, "colspan": 2}, {"text": "申报日期", "row": 0, "col": 5, "rowspan": 1, "colspan": 1}, {"text": "备案号", "row": 0, "col": 6, "rowspan": 1, "colspan": 2}, {"text": "境外收货人", "row": 1, "col": 0, "rowspan": 1, "colspan": 1}, {"text": "运输方式 BY SEA", "row": 1, "col": 1, "rowspan": 1, "colspan": 2}, {"text": "运输工具名称及航次号", "row": 1, "col": 3, "rowspan": 1, "colspan": 2}, {"text": "", "row": 1, "col": 5, "rowspan": 1, "colspan": 3}, {"text": "生产销售单位", "row": 2, "col": 0, "rowspan": 1, "colspan": 1}, {"text": "监管方式 一般贸易", "row": 2, "col": 1, "rowspan": 1, "colspan": 2}, {"text": "征免性质", "row": 2, "col": 3, "rowspan": 1, "colspan": 2}, {"text": "许可证号", "row": 2, "col": 5, "rowspan": 1, "colspan": 3}, {"text": "合同协议号", "row": 3, "col": 0, "rowspan": 1, "colspan": 1}, {"text": "贸易国（地区） 香港特别行政区", "row": 3, "col": 1, "rowspan": 1, "colspan": 2}, {"text": "运抵国（地区） THAILAND", "row": 3, "col": 3, "rowspan": 1, "colspan": 2}, {"text": "指运港 LEAM CHABANG, THAILAND", "row": 3, "col": 5, "rowspan": 1, "colspan": 1}, {"text": "离境口岸 NINGBO", "row": 3, "col": 6, "rowspan": 1, "colspan": 2}, {"text": "包装种类 木托盘", "row": 4, "col": 0, "rowspan": 1, "colspan": 1}, {"text": "件数", "row": 4, "col": 1, "rowspan": 1, "colspan": 1}, {"text": "毛重（千克）", "row": 4, "col": 2, "rowspan": 1, "colspan": 1}, {"text": "净重（千克）", "row": 4, "col": 3, "rowspan": 1, "colspan": 1}, {"text": "成交方式 FOB", "row": 4, "col": 4, "rowspan": 1, "colspan": 1}, {"text": "运费", "row": 4, "col": 5, "rowspan": 1, "colspan": 1}, {"text": "保费", "row": 4, "col": 6, "rowspan": 1, "colspan": 1}, {"text": "杂费", "row": 4, "col": 7, "rowspan": 1, "colspan": 1}, {"text": "随附单证及编号", "row": 5, "col": 0, "rowspan": 1, "colspan": 8}, {"text": "标记唛码及备注", "row": 6, "col": 0, "rowspan": 1, "colspan": 8}]}
```

网格自检：7×8=56 个位置。row0=1+2+2+1+2=8；row1=1+2+2+3=8；row2=1+2+2+3=8；row3=1+2+2+1+2=8；row4=8 个 1×1；row5、row6 各 colspan=8。合计 56，无重叠无空洞。

### Table 2: 商品明细表（项号 / 商品编号 / …）
- 来源: files/images/036.jpg 中部（y≈585–880）
- 表头行数: 1（前 1 行为表头；无二级合并，10 列；表头下方为虚线分隔，表头与数据行内部均无竖向分隔线，列按文字位置对齐）
- 规模: row_count=2, col_count=10

```json
{"row_count": 2, "col_count": 10, "cells": [{"text": "项号", "row": 0, "col": 0, "rowspan": 1, "colspan": 1}, {"text": "商品编号", "row": 0, "col": 1, "rowspan": 1, "colspan": 1}, {"text": "商品名称、规格型号", "row": 0, "col": 2, "rowspan": 1, "colspan": 1}, {"text": "数量及单位", "row": 0, "col": 3, "rowspan": 1, "colspan": 1}, {"text": "单价", "row": 0, "col": 4, "rowspan": 1, "colspan": 1}, {"text": "总价/币制", "row": 0, "col": 5, "rowspan": 1, "colspan": 1}, {"text": "原产国（地区）", "row": 0, "col": 6, "rowspan": 1, "colspan": 1}, {"text": "最终目的国（地区）", "row": 0, "col": 7, "rowspan": 1, "colspan": 1}, {"text": "境内货源地", "row": 0, "col": 8, "rowspan": 1, "colspan": 1}, {"text": "征免", "row": 0, "col": 9, "rowspan": 1, "colspan": 1}, {"text": "1", "row": 1, "col": 0, "rowspan": 1, "colspan": 1}, {"text": "8539500000", "row": 1, "col": 1, "rowspan": 1, "colspan": 1}, {"text": "LED LAMP LED灯泡", "row": 1, "col": 2, "rowspan": 1, "colspan": 1}, {"text": "只", "row": 1, "col": 3, "rowspan": 1, "colspan": 1}, {"text": "", "row": 1, "col": 4, "rowspan": 1, "colspan": 1}, {"text": "", "row": 1, "col": 5, "rowspan": 1, "colspan": 1}, {"text": "中国", "row": 1, "col": 6, "rowspan": 1, "colspan": 1}, {"text": "THAILAND", "row": 1, "col": 7, "rowspan": 1, "colspan": 1}, {"text": "", "row": 1, "col": 8, "rowspan": 1, "colspan": 1}, {"text": "", "row": 1, "col": 9, "rowspan": 1, "colspan": 1}]}
```

网格自检：2×10=20 格，全部为 1×1 单元格，无重叠无空洞。

### Table 3: 报关人员 / 申明区（表格底部一行）
- 来源: files/images/036.jpg 底部（y≈890–1035）
- 表头行数: 1（该行即字段名行，无独立表头；5 个字段横向并列，内部无竖向分隔线）
- 规模: row_count=1, col_count=5

```json
{"row_count": 1, "col_count": 5, "cells": [{"text": "报关人员", "row": 0, "col": 0, "rowspan": 1, "colspan": 1}, {"text": "报关人员证号", "row": 0, "col": 1, "rowspan": 1, "colspan": 1}, {"text": "电话", "row": 0, "col": 2, "rowspan": 1, "colspan": 1}, {"text": "兹申明对以上内容承担如实申报、依法纳税之法律责任", "row": 0, "col": 3, "rowspan": 1, "colspan": 1}, {"text": "海关批注及签章", "row": 0, "col": 4, "rowspan": 1, "colspan": 1}]}
```

网格自检：1×5=5 格，全部为 1×1 单元格，无重叠无空洞。

## 其他文字

- 手写批注（黑色墨水，位于商品明细区下方，y≈700–880）：三段，以两条竖线分隔，读作「19CT」「121.75」「1.2」
- 页面顶部边框之上另有一处手写笔迹（y≈0–25，位于「出口日期」栏上方），被图片上边缘裁切，无法辨认
- 语言：简体中文为主，并夹带英文/拼音（NINGBO、BY SEA、THAILAND、LEAM CHABANG, THAILAND、FOB、LED LAMP、LED灯泡）
- 拍摄方向：横向（landscape），整页宽大于高（1957×1035）
- 打码/污损区域：境外收货人值、生产销售单位值、合同协议号值、申报日期值、备案号值、许可证号值、运输工具名称及航次号值、明细行的数量数字、单价、总价/币制、境内货源地——均不可辨认，按规则填 ""
- 金额/数值列：明细表含「单价」「总价/币制」两列（金额类字段），但其数值被打码；表头区含「毛重（千克）」「净重（千克）」「件数」等数量字段，值为空
- 多级表头：无——三个表的表头均只有 1 行，不存在纵向跨层的二级表头
- 订单号字段：无「订单号」字段；与之最接近的是「合同协议号」（值被打码）
