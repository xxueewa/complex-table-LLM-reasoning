# 013 - Air conditioner specification（空调设备规格表 / 阿拉伯语+英语）

## Tables

### Table 1: Air conditioner specification（Item No 2.1 — Air condition 2 ton）
- 来源: files/images/013.jpg
- 表头行数: 1（第 0 行为表头信息行 `Item No | 2.1 | Item Name | Air condition 2 ton | Qty | (空) | Each`，共 7 个字段；第 1 行 `Component & Specification | Notes` 为规格区的双列总表头。按最细一层（表头行 7 字段 + 规格区子列）统一建模为 8 列）
- 合并说明：
  - 实测列边界（像素）：表头信息行 x = 77 / 154 / 191 / 262 / 454 / 646 / 710 / 784 / 831；规格区 x = 77 / 186 / 262 / 454 / 646 / 831（本体最细一层为 5 列）。两者对齐后取 8 列网格：col0+col1 ≈ 规格区标签列，col2 ≈ 子项列，col3/col4 ≈ 两个取值列，col5+col6+col7 = Notes 列
  - 第 0 行：`Air condition 2 ton` 跨 col3–col4（colspan=2）
  - 第 1 行：`Component & Specification` colspan=5；`Notes` colspan=3
  - 规格区标签列（col0 colspan=2）中 `CAPACITY ( BTU/ h )`、`Operating temperature`、`Timer`、`Noise level` 存在纵向合并（rowspan 分别为 2、3、2、2）——已用像素验证：x=85–180 区间内不存在 y=177、207、222、283、329 处的横线
  - `Notes` 列自第 2 行至第 22 行是一个完全空白的合并大格（colspan=3, rowspan=21）；第 23 行（Warranty）另有一个空的 Notes 格
  - `Rotary`、`(3) & Auto`、`Available`、`On/ Off (24) Hours.`、`Daily program.`、`AC≥ (220)V/(50)Hz`、`≥ (5)m.` 等均横跨 col2–col4（colspan=3）
  - `Wireless Remote control (LCD.`、`Corrosion resistance outer casing.`、`Adjustable thermostat.`、排管/电缆/安装说明等整行文字横跨 col0–col4（colspan=5），Notes 列仍属那个空白大合并格

```json
{"row_count": 24, "col_count": 8, "cells": [
{"text": "Item No", "row": 0, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "2.1", "row": 0, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "Item Name", "row": 0, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "Air condition 2 ton", "row": 0, "col": 3, "rowspan": 1, "colspan": 2},
{"text": "Qty", "row": 0, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "", "row": 0, "col": 6, "rowspan": 1, "colspan": 1},
{"text": "Each", "row": 0, "col": 7, "rowspan": 1, "colspan": 1},
{"text": "Component & Specification", "row": 1, "col": 0, "rowspan": 1, "colspan": 5},
{"text": "Notes", "row": 1, "col": 5, "rowspan": 1, "colspan": 3},
{"text": "CAPACITY ( BTU/ h )", "row": 2, "col": 0, "rowspan": 2, "colspan": 2},
{"text": "Cooling", "row": 2, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "≥ (24000)", "row": 2, "col": 3, "rowspan": 1, "colspan": 2},
{"text": "", "row": 2, "col": 5, "rowspan": 21, "colspan": 3},
{"text": "Heating", "row": 3, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "≥ (24000)", "row": 3, "col": 3, "rowspan": 1, "colspan": 2},
{"text": "Operating temperature", "row": 4, "col": 0, "rowspan": 3, "colspan": 2},
{"text": "mode", "row": 4, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "trialng", "row": 4, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "Heating", "row": 4, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "Indoor unit", "row": 5, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "(18)C°-(30)C°", "row": 5, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "(18)C°- (30)C°", "row": 5, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "Outdoor unit", "row": 6, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "(18)C°- (55)C°", "row": 6, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "(-7)C°- (30)C°", "row": 6, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "Compressor type", "row": 7, "col": 0, "rowspan": 1, "colspan": 2},
{"text": "Rotary", "row": 7, "col": 2, "rowspan": 1, "colspan": 3},
{"text": "Fan speed", "row": 8, "col": 0, "rowspan": 1, "colspan": 2},
{"text": "(3) & Auto", "row": 8, "col": 2, "rowspan": 1, "colspan": 3},
{"text": "Timer", "row": 9, "col": 0, "rowspan": 2, "colspan": 2},
{"text": "On/ Off (24) Hours.", "row": 9, "col": 2, "rowspan": 1, "colspan": 3},
{"text": "Daily program.", "row": 10, "col": 2, "rowspan": 1, "colspan": 3},
{"text": "Filter", "row": 11, "col": 0, "rowspan": 1, "colspan": 2},
{"text": "Available", "row": 11, "col": 2, "rowspan": 1, "colspan": 3},
{"text": "Noise level", "row": 12, "col": 0, "rowspan": 2, "colspan": 2},
{"text": "≥ (45) db(A) ( Indoor unit )", "row": 12, "col": 2, "rowspan": 1, "colspan": 3},
{"text": "≥ (60) db(A) (Outdoor unit)", "row": 13, "col": 2, "rowspan": 1, "colspan": 3},
{"text": "Wireless Remote control (LCD.", "row": 14, "col": 0, "rowspan": 1, "colspan": 5},
{"text": "Corrosion resistance outer casing.", "row": 15, "col": 0, "rowspan": 1, "colspan": 5},
{"text": "Adjustable thermostat.", "row": 16, "col": 0, "rowspan": 1, "colspan": 5},
{"text": "Rated voltage", "row": 17, "col": 0, "rowspan": 1, "colspan": 2},
{"text": "AC≥ (220)V/(50)Hz", "row": 17, "col": 2, "rowspan": 1, "colspan": 3},
{"text": "The copper pipe", "row": 18, "col": 0, "rowspan": 1, "colspan": 2},
{"text": "≥ (5)m.", "row": 18, "col": 2, "rowspan": 1, "colspan": 3},
{"text": "The height of drain hose is (25) cm from the ground & must be suitable fixed at the wall.", "row": 19, "col": 0, "rowspan": 1, "colspan": 5},
{"text": "All of electrical connections from the main electrical source to the inner Outer unit must be a (3x2.5) mm flexible round cable in a PVC trunk at inner Pipe for the outer installation with a thermal magnetic circuit breaker (25) amp.  On the electrical panel &installation another thermal magnetic circuit breaker (20) amp.  Near the inner unit", "row": 20, "col": 0, "rowspan": 1, "colspan": 5},
{"text": "Installation & commissioning at sites as decided by MoE", "row": 21, "col": 0, "rowspan": 1, "colspan": 5},
{"text": "The outer unit of conditioner must be suitable for all different area (dry, hot, moisture, dust).", "row": 22, "col": 0, "rowspan": 1, "colspan": 5},
{"text": "Warranty", "row": 23, "col": 0, "rowspan": 1, "colspan": 2},
{"text": "Compressor", "row": 23, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "(5) Year.  Other parts: ≥ (2) Year", "row": 23, "col": 3, "rowspan": 1, "colspan": 2},
{"text": "", "row": 23, "col": 5, "rowspan": 1, "colspan": 3}
]}
```

## 其他文字
- 表格上方的阿拉伯语标题（右起书写，逐字保留）：`المواصفات المجموعة الثانية:`（意为「第二组规格：」）。表内没有英文单词形式的总标题；hint「Air conditioner specification」对应的是这份空调规格表本身，表内与「名称」对应的字段值为 `Air condition 2 ton`。
- 语言组合：英文为主 + 阿拉伯语标题（表格内部全部为英文、数字与符号）。
- 列数说明：表头信息行含 7 个字段（Item No、2.1、Item Name、Air condition 2 ton、Qty、空白值、Each）；规格区本体最细一层为 5 列（标签列 | 子项列 | 取值列1 | 取值列2 | Notes）。本 JSON 为兼容两者取 8 列网格。
- 最左侧字段名：`Item No`（规格区最左列表头为 `Component & Specification`）；最右侧字段名：`Each`（规格区最右列表头为 `Notes`）。
- 字段值一览（供题目直接取用）：Item No = 2.1；Item Name（设备名称）= Air condition 2 ton；Qty = 空；数量单位 = Each；Compressor type（压缩机类型）= Rotary；Rated voltage（电源）= AC≥ (220)V/(50)Hz；Filter（过滤网）= Available；Warranty（保修）= Compressor (5) Year. Other parts: ≥ (2) Year。
- 运行温度（Operating temperature）：mode 行标注 `trialng` / `Heating`；Indoor unit 制冷 (18)C°-(30)C°、制热 (18)C°- (30)C°；Outdoor unit 制冷 (18)C°- (55)C°、制热 (-7)C°- (30)C°。→ 室外机允许环境温度区间为 18C°~55C°，17C° 不在该范围内。
- 表内未出现「室内机颜色 / Indoor unit color」相关字段或取值。
- 数字格式：24000、220、50、45、60、5、25、3x2.5、20 等均为原样整数/小数，图中未使用千分位逗号。
- 表内拼写按原文保留：`trialng`（疑为 trialing 的笔误）、`Ilnd`类拼写无、`Air condition 2 ton`（非 Air conditioner）、`Wireless Remote control (LCD.`（右括号缺失）、`&installation`（& 后无空格）、`inner Outer unit`（大小写混用）。
- 页面底部无脚注、无资料来源说明；Notes 整列为空白。
