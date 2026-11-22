# 052 - 中华人民共和国海关出口货物报关单（含商品明细表）

## Tables

### Table 1: 报关单表头信息栏
- 来源: files/images/052.jpg
- 表头行数: 0（本表为表单式网格，每个单元格内为「字段名 + 值」同格书写，无独立表头行）
- 列数按最细一层（第 4 行：包装种类/件数/毛重/净重/成交方式/运费/保费/杂费）计为 8；其余行按宽度折算为 colspan。

```json
{"row_count": 7, "col_count": 8, "cells": [
{"text": "境内发货人", "row": 0, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "出境关别", "row": 0, "col": 1, "rowspan": 1, "colspan": 2},
{"text": "出口日期", "row": 0, "col": 3, "rowspan": 1, "colspan": 2},
{"text": "", "row": 0, "col": 5, "rowspan": 1, "colspan": 3},
{"text": "境外收货人", "row": 1, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "运输方式 江海", "row": 1, "col": 1, "rowspan": 1, "colspan": 2},
{"text": "运输工具名称及航次号", "row": 1, "col": 3, "rowspan": 1, "colspan": 2},
{"text": "提运单号 A", "row": 1, "col": 5, "rowspan": 1, "colspan": 3},
{"text": "生产销售单位", "row": 2, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "监管方式 一般贸易", "row": 2, "col": 1, "rowspan": 1, "colspan": 2},
{"text": "征免性质 一般征免", "row": 2, "col": 3, "rowspan": 1, "colspan": 2},
{"text": "许可证号", "row": 2, "col": 5, "rowspan": 1, "colspan": 3},
{"text": "合同协议号", "row": 3, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "贸易国（地区） 香港", "row": 3, "col": 1, "rowspan": 1, "colspan": 2},
{"text": "运抵国（地区） 菲律宾", "row": 3, "col": 3, "rowspan": 1, "colspan": 2},
{"text": "指运港 SOUTH MANILA, PHILIPPINES", "row": 3, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "离境口岸 NINGBO,CHINA", "row": 3, "col": 6, "rowspan": 1, "colspan": 2},
{"text": "包装种类 PALLETS", "row": 4, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "件数 -", "row": 4, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "毛重（千克）", "row": 4, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "净重（千克）", "row": 4, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "成交方式 CIF", "row": 4, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "运费(USD) 50", "row": 4, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "保费(USD) 82.06", "row": 4, "col": 6, "rowspan": 1, "colspan": 1},
{"text": "杂费", "row": 4, "col": 7, "rowspan": 1, "colspan": 1},
{"text": "随附单证及编号", "row": 5, "col": 0, "rowspan": 1, "colspan": 8},
{"text": "标记唛码及备注", "row": 6, "col": 0, "rowspan": 1, "colspan": 8}
]}
```

### Table 2: 商品明细表（可见主表，9 列）
- 来源: files/images/052.jpg
- 表头行数: 1（第 0 行为表头：项号/商品编号/商品名称及规格型号/数量及单位/单价/总价/币制/原产国(地区)/最终目的国(地区)/境内货源地/征免；无二级合并，各列 colspan=1）
- 「单价/总价/币制」「境内货源地」「征免」的数据值在图中被打码模糊，无法辨认，按空字符串填写。
- 表头下方除 2 行明细外另有 4 行空白预留行，一并计入网格。

```json
{"row_count": 7, "col_count": 9, "cells": [
{"text": "项号", "row": 0, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "商品编号", "row": 0, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "商品名称及规格型号", "row": 0, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "数量及单位", "row": 0, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "单价/总价/币制", "row": 0, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "原产国(地区)", "row": 0, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "最终目的国(地区)", "row": 0, "col": 6, "rowspan": 1, "colspan": 1},
{"text": "境内货源地", "row": 0, "col": 7, "rowspan": 1, "colspan": 1},
{"text": "征免", "row": 0, "col": 8, "rowspan": 1, "colspan": 1},
{"text": "1", "row": 1, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "8477101090", "row": 1, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "注塑机MA3200ⅡS/1700", "row": 1, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "1 台", "row": 1, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "", "row": 1, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "中国", "row": 1, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "菲律宾", "row": 1, "col": 6, "rowspan": 1, "colspan": 1},
{"text": "", "row": 1, "col": 7, "rowspan": 1, "colspan": 1},
{"text": "", "row": 1, "col": 8, "rowspan": 1, "colspan": 1},
{"text": "2", "row": 2, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "8477101090", "row": 2, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "注塑机MA860/260G", "row": 2, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "1 台", "row": 2, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "", "row": 2, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "中国", "row": 2, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "菲律宾", "row": 2, "col": 6, "rowspan": 1, "colspan": 1},
{"text": "", "row": 2, "col": 7, "rowspan": 1, "colspan": 1},
{"text": "", "row": 2, "col": 8, "rowspan": 1, "colspan": 1},
{"text": "", "row": 3, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "", "row": 3, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "", "row": 3, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "", "row": 3, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "", "row": 3, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "", "row": 3, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "", "row": 3, "col": 6, "rowspan": 1, "colspan": 1},
{"text": "", "row": 3, "col": 7, "rowspan": 1, "colspan": 1},
{"text": "", "row": 3, "col": 8, "rowspan": 1, "colspan": 1},
{"text": "", "row": 4, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "", "row": 4, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "", "row": 4, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "", "row": 4, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "", "row": 4, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "", "row": 4, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "", "row": 4, "col": 6, "rowspan": 1, "colspan": 1},
{"text": "", "row": 4, "col": 7, "rowspan": 1, "colspan": 1},
{"text": "", "row": 4, "col": 8, "rowspan": 1, "colspan": 1},
{"text": "", "row": 5, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "", "row": 5, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "", "row": 5, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "", "row": 5, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "", "row": 5, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "", "row": 5, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "", "row": 5, "col": 6, "rowspan": 1, "colspan": 1},
{"text": "", "row": 5, "col": 7, "rowspan": 1, "colspan": 1},
{"text": "", "row": 5, "col": 8, "rowspan": 1, "colspan": 1},
{"text": "", "row": 6, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "", "row": 6, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "", "row": 6, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "", "row": 6, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "", "row": 6, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "", "row": 6, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "", "row": 6, "col": 6, "rowspan": 1, "colspan": 1},
{"text": "", "row": 6, "col": 7, "rowspan": 1, "colspan": 1},
{"text": "", "row": 6, "col": 8, "rowspan": 1, "colspan": 1}
]}
```

### Table 3: 报关人员申报与海关批注栏
- 来源: files/images/052.jpg
- 表头行数: 1（第 0 行为字段名；第 1 行为对应填写值，图中被打码/空白，记为 ""）

```json
{"row_count": 2, "col_count": 5, "cells": [
{"text": "报关人员", "row": 0, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "报关人员证号", "row": 0, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "电话", "row": 0, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "兹申明对以上内容承担如实申报、依法纳税之法律责任", "row": 0, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "海关批注及盖章", "row": 0, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "", "row": 1, "col": 0, "rowspan": 1, "colspan": 3},
{"text": "", "row": 1, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "", "row": 1, "col": 4, "rowspan": 1, "colspan": 1}
]}
```

## 其他文字
- 页面顶部标题被打码，无法辨认；标题下方左右各有一处被打码的小字段（无法辨认）。
- 表头信息栏含字段：境内发货人、出境关别、出口日期、境外收货人、运输方式（江海）、运输工具名称及航次号、提运单号（手写「A」）、生产销售单位、监管方式（一般贸易）、征免性质（一般征免）、许可证号、合同协议号、贸易国（地区）（香港）、运抵国（地区）（菲律宾）、指运港（SOUTH MANILA, PHILIPPINES）、离境口岸（NINGBO,CHINA）、包装种类（PALLETS）、件数（-）、毛重（千克）、净重（千克）、成交方式（CIF）、运费(USD)（50）、保费(USD)（82.06）、杂费、随附单证及编号、标记唛码及备注。
- 商品明细表表头：项号、商品编号、商品名称及规格型号、数量及单位、单价/总价/币制、原产国(地区)、最终目的国(地区)、境内货源地、征免。
- 明细行 1：1｜8477101090｜注塑机MA3200ⅡS/1700｜1 台｜（打码）｜中国｜菲律宾｜（打码）｜（打码）
- 明细行 2：2｜8477101090｜注塑机MA860/260G｜1 台｜（打码）｜中国｜菲律宾｜（打码）｜（打码）
- 底部字段：报关人员、报关人员证号、电话、兹申明对以上内容承担如实申报、依法纳税之法律责任、海关批注及盖章（对应值行被打码/留空）。
- 语言：以简体中文为主，夹带英文与数字（SOUTH MANILA, PHILIPPINES / NINGBO,CHINA / PALLETS / CIF / USD）。
- 是否含审核/签字栏：是（报关人员、报关人员证号、电话、海关批注及盖章）。
- 是否含物料编码：否（仅有海关商品编号/HS 编码 8477101090，无企业内部物料编码）。
- 是否含规格型号：是（商品名称及规格型号列）。
- 是否含数量列：是（数量及单位列，值为「1 台」）。
- 是否含单价列：是（单价/总价/币制列，值被打码）。
- 是否含金额列：是（总价列，另表头区有运费(USD) 50、保费(USD) 82.06；值被打码）。
- 是否含多行明细：是（2 行明细 + 4 行空白预留行）。
- 拍摄方向：纵向（竖版）页面，非横向拍摄。
