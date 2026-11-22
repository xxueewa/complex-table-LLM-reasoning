# 033 - 不动产权信息表（不动产权证书内页）

## Tables

### Table 1: 不动产权信息表
- 来源: files/images/033.jpg
- 表头行数: 0（该表为「左列字段名 + 右列字段值」的两列登记式表格，每一行左侧单元格即字段名，无独立表头行；共 10 行，字段名列在 row 0-9 的 col 0）
- 规模: row_count=10, col_count=2
- 说明: 「权利人」「坐落」「不动产单元号」「权利其他状况」四行的右侧值在原图中被打码模糊处理，无法辨认，按规则填空字符串。字段名原文含字间空格（如「权 利 人」「坐 落」「用 途」「面 积」），此处按连续词记录。

```json
{"row_count": 10, "col_count": 2, "cells": [{"text": "权利人", "row": 0, "col": 0, "rowspan": 1, "colspan": 1}, {"text": "", "row": 0, "col": 1, "rowspan": 1, "colspan": 1}, {"text": "共有情况", "row": 1, "col": 0, "rowspan": 1, "colspan": 1}, {"text": "共同共有", "row": 1, "col": 1, "rowspan": 1, "colspan": 1}, {"text": "坐落", "row": 2, "col": 0, "rowspan": 1, "colspan": 1}, {"text": "", "row": 2, "col": 1, "rowspan": 1, "colspan": 1}, {"text": "不动产单元号", "row": 3, "col": 0, "rowspan": 1, "colspan": 1}, {"text": "", "row": 3, "col": 1, "rowspan": 1, "colspan": 1}, {"text": "权利类型", "row": 4, "col": 0, "rowspan": 1, "colspan": 1}, {"text": "国有建设用地使用权/房屋所有权", "row": 4, "col": 1, "rowspan": 1, "colspan": 1}, {"text": "权利性质", "row": 5, "col": 0, "rowspan": 1, "colspan": 1}, {"text": "出让/商品房", "row": 5, "col": 1, "rowspan": 1, "colspan": 1}, {"text": "用途", "row": 6, "col": 0, "rowspan": 1, "colspan": 1}, {"text": "城镇住宅用地/成套住宅", "row": 6, "col": 1, "rowspan": 1, "colspan": 1}, {"text": "面积", "row": 7, "col": 0, "rowspan": 1, "colspan": 1}, {"text": "共有宗地面积46768.6㎡/房屋建筑面积116.03㎡", "row": 7, "col": 1, "rowspan": 1, "colspan": 1}, {"text": "使用期限", "row": 8, "col": 0, "rowspan": 1, "colspan": 1}, {"text": "2077年08月31日止", "row": 8, "col": 1, "rowspan": 1, "colspan": 1}, {"text": "权利其他状况", "row": 9, "col": 0, "rowspan": 1, "colspan": 1}, {"text": "", "row": 9, "col": 1, "rowspan": 1, "colspan": 1}]}
```

网格自检：10 行 × 2 列 = 20 个 (row,col) 位置，全部由 20 个 rowspan=colspan=1 的单元格覆盖，无重叠、无空洞；最大 row=9 → row_count=10，最大 col=1 → col_count=2。

## 其他文字

- 图片中未出现表格总标题文字（画面从「权利人」行开始，「不动产权证书 / 中华人民共和国不动产权证书」等标题不在本图范围内）；tests.md 的 hint 为「不动产权信息表」
- 「权利其他状况」行的右侧值为多行文字（约 5 行），原图整体模糊，仅可辨认片段：第 1 行「分摊土地面积：4…㎡」；第 2 行「房屋结构：…结构」；第 3 行「专有建筑面积：…㎡，分摊建筑面积：1…9㎡」；第 4 行「房屋…层数：11层，…层：11层」；第 5 行「房屋竣工时间：20…年」——均不足以可靠转录，故 JSON 中记为空字符串
- 「权利人」行右侧为两个被打码的姓名，仅末字隐约似「…平」，不可辨认
- 「坐落」行右侧被打码，末尾隐约可见「(1)01」字样，不可辨认
- 「不动产单元号」行右侧被打码，不可辨认
- 面积单位：宗地面积与建筑面积均以「㎡」计
- 语言：简体中文（数字与「㎡」为单位符号）
- 表格方向：纵向（竖排两列，左列字段名、右列字段值）
