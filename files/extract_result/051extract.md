# 051 - 中华人民共和国海关出口货物报关单（扫描件，标题与部分数值被打码模糊）

## Tables

### Table 1: 报关单表头（上部表单区）
- 来源: files/images/051.jpg
- 表头行数: 0（该区块为报关单表头表单，每个单元格内是「字段名（粗体）+ 其下方取值」的版式，无独立表头行）。最细一层结构出现在「包装种类/件数/毛重/净重/成交方式/运费/保费/杂费」一行，共 8 列。
- 可见主表列数: 8（按本区块最细一行计；若按下方商品明细表计则为 9，见 Table 2）
- 最左侧字段名: 境外收货人（本区块第 1 行最左，第 0、2 行最左单元格为空白）（Q482）；最右侧字段名: 杂费（Q483）
- 说明: 原图为斜向扫描/拍摄（版面有轻微倾斜），竖向分隔线不完全对齐，上方各行的 colspan 按最接近的 8 列网格取整；被遮挡或空白的取值单元格填 ""。

```json
{"row_count": 7, "col_count": 8, "cells": [
{"text": "", "row": 0, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "出境关别", "row": 0, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "出口日期", "row": 0, "col": 2, "rowspan": 1, "colspan": 2},
{"text": "申报日期", "row": 0, "col": 4, "rowspan": 1, "colspan": 2},
{"text": "备案号", "row": 0, "col": 6, "rowspan": 1, "colspan": 2},
{"text": "境外收货人", "row": 1, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "运输方式", "row": 1, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "运输工具名称及航次号", "row": 1, "col": 2, "rowspan": 1, "colspan": 2},
{"text": "提运单号", "row": 1, "col": 4, "rowspan": 1, "colspan": 4},
{"text": "", "row": 2, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "监管方式 一般贸易", "row": 2, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "征免性质 一般征税", "row": 2, "col": 2, "rowspan": 1, "colspan": 2},
{"text": "许可证号", "row": 2, "col": 4, "rowspan": 1, "colspan": 4},
{"text": "合同协议号", "row": 3, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "贸易国（地区） 俄罗斯", "row": 3, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "运抵国（地区） 俄罗斯", "row": 3, "col": 2, "rowspan": 1, "colspan": 2},
{"text": "指运港 符拉迪沃斯托克/海参葳（俄罗斯）", "row": 3, "col": 4, "rowspan": 1, "colspan": 4},
{"text": "包装种类 纸箱", "row": 4, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "件数", "row": 4, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "毛重", "row": 4, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "净重（千克）", "row": 4, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "成交方式 FOB", "row": 4, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "运费", "row": 4, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "保费", "row": 4, "col": 6, "rowspan": 1, "colspan": 1},
{"text": "杂费", "row": 4, "col": 7, "rowspan": 1, "colspan": 1},
{"text": "", "row": 5, "col": 0, "rowspan": 1, "colspan": 8},
{"text": "标记唛码及备注", "row": 6, "col": 0, "rowspan": 1, "colspan": 8}
]}
```

### Table 2: 出口商品明细表
- 来源: files/images/051.jpg
- 表头行数: 1（第 0 行：项号 / 商品编号 / 商品名称及规格型号 / 数量及单位 / 单价/总价/币制 / 原产国（地区） / 最终目的国（地区） / 境内货源地 / 征免，共 9 列，即本表最细一层列数）
- 说明: 每项商品占两行——第一行为各项取值，第二行为规格说明（跨第 2-9 列）。第 3、4、5 项为空行（仅有序号）。单价/总价/币制列与境内货源地列的数值在原件上被打码模糊，无法辨读，填 ""；数量列中「套」「个」前的数字被打码，仅单位可辨。

```json
{"row_count": 8, "col_count": 9, "cells": [
{"text": "项号", "row": 0, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "商品编号", "row": 0, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "商品名称及规格型号", "row": 0, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "数量及单位", "row": 0, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "单价/总价/币制", "row": 0, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "原产国（地区）", "row": 0, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "最终目的国（地区）", "row": 0, "col": 6, "rowspan": 1, "colspan": 1},
{"text": "境内货源地", "row": 0, "col": 7, "rowspan": 1, "colspan": 1},
{"text": "征免", "row": 0, "col": 8, "rowspan": 1, "colspan": 1},
{"text": "1", "row": 1, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "84818090.00", "row": 1, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "水龙头", "row": 1, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "套", "row": 1, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "", "row": 1, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "中国", "row": 1, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "俄罗斯", "row": 1, "col": 6, "rowspan": 1, "colspan": 1},
{"text": "", "row": 1, "col": 7, "rowspan": 1, "colspan": 1},
{"text": "", "row": 1, "col": 8, "rowspan": 1, "colspan": 1},
{"text": "", "row": 2, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "(用途：厨房浴室用，品牌：ROSSINKA 品牌，规格：1/2\"，单位：套)", "row": 2, "col": 1, "rowspan": 1, "colspan": 8},
{"text": "2", "row": 3, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "84819090.00", "row": 3, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "水龙头配件", "row": 3, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "个", "row": 3, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "", "row": 3, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "中国", "row": 3, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "俄罗斯", "row": 3, "col": 6, "rowspan": 1, "colspan": 1},
{"text": "", "row": 3, "col": 7, "rowspan": 1, "colspan": 1},
{"text": "", "row": 3, "col": 8, "rowspan": 1, "colspan": 1},
{"text": "", "row": 4, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "(用途：厨房浴室用，品牌：ROSSINKA 品牌，规格：1/2\"，单位：个)", "row": 4, "col": 1, "rowspan": 1, "colspan": 8},
{"text": "3", "row": 5, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "", "row": 5, "col": 1, "rowspan": 1, "colspan": 8},
{"text": "4", "row": 6, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "", "row": 6, "col": 1, "rowspan": 1, "colspan": 8},
{"text": "5", "row": 7, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "", "row": 7, "col": 1, "rowspan": 1, "colspan": 8}
]}
```

### Table 3: 底部确认栏与申报单位/海关批注栏
- 来源: files/images/051.jpg
- 表头行数: 1（第 0 行为四项确认字段：特殊关系确认 / 价格影响确认 / 支付特许权使用费确认 / 自报自缴）。第 1 行「海关批注及签章」单元格向下合并 2 行。
- 说明: 该区块列边界与上方两张表不一致，按 5 列建模（近似取整）。

```json
{"row_count": 3, "col_count": 5, "cells": [
{"text": "特殊关系确认：否", "row": 0, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "价格影响确认：否", "row": 0, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "支付特许权使用费确认：否", "row": 0, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "自报自缴：", "row": 0, "col": 3, "rowspan": 1, "colspan": 2},
{"text": "申报人员", "row": 1, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "申报人员证号", "row": 1, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "电话", "row": 1, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "兹申明以上内容承担如实申报、依法纳税之法律责任", "row": 1, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "海关批注及签章", "row": 1, "col": 4, "rowspan": 2, "colspan": 1},
{"text": "申报单位", "row": 2, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "申报单位（签章）", "row": 2, "col": 1, "rowspan": 1, "colspan": 3}
]}
```

## 其他文字
- 语言：简体中文为主，含英文/数字（FOB、ROSSINKA、84818090.00、1/2"）（Q480）。
- 页面左上角为海关徽标图案（图标），页面顶部标题文字与右上角编号区均被打码（马赛克）遮挡，无法辨读；未发现二维码（Q484：含图标、不含二维码）。
- 表头区上方另有两处打码短条（预录入编号、海关编号位置）。
- 明细表中「单价/总价/币制」「境内货源地」以及数量前的数字被打码模糊，原件不可辨读。
- 该表含明细行（项号 1-5）（Q485：是）；未见合计/总计行（Q486：否）；未见税率列（只有「征免」列）（Q488 之一：否）；含日期字段（出口日期、申报日期）（Q488 之二：是）；含签章栏（申报单位（签章）、海关批注及签章）（Q488 之三：是）；图片为横向（landscape，2048×1448）扫描/拍摄（Q487：是）。
