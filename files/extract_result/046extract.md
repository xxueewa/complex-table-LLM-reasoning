# 046 - 用车申请/派车单（Vehicle department 用车信息表，中英双语表单）

## Tables

### Table 1: 用车信息表（主表）
- 来源: files/images/046.jpg
- 表头行数: 无独立表头行——该表为「字段名 | 取值」交替的表单式表格。第 0 行（Vehicle department / Transport time / Number of passengers）与第 4 行（License plate number / Driver's name / contact number / Pick-Up Locations）为灰底字段名行。
- 可见主表列数: 6（Q441，按第 0 行的最细一层结构：3 个字段名 + 3 个取值）；最左侧表头: Vehicle department 用车部门（Q442）；最右侧表头: Number of passengers 乘车人数（Q443，第 0 行最右的字段名；其右侧一列为取值 14人）
- 说明: 第 4、5 行在图中属同一个无横向分隔线的单元格块（字段名在上、取值在下），按逻辑结构拆成两行；该行实际竖向分隔线位置（x≈219/439/660）与 6 列网格（x≈154/355/463/606/748）不完全对齐，colspan 取最接近的 1-2-2-1。

```json
{"row_count": 7, "col_count": 6, "cells": [
{"text": "Vehicle department 用车部门", "row": 0, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "合合信息", "row": 0, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "Transport time 用车时间", "row": 0, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "2020年5月20日", "row": 0, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "Number of passengers 乘车人数", "row": 0, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "14人", "row": 0, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "Destination 目的地", "row": 1, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "上海静安区市北 · 云立方A座", "row": 1, "col": 1, "rowspan": 1, "colspan": 5},
{"text": "Contact 联系人", "row": 2, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "合小合", "row": 2, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "contact number 联系电话", "row": 2, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "18888888888", "row": 2, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "Driver drive safely and on time 司机驾车安全、准时性", "row": 2, "col": 4, "rowspan": 1, "colspan": 2},
{"text": "Car reason(用车事由): 公务出行", "row": 3, "col": 0, "rowspan": 1, "colspan": 4},
{"text": "☑drive safely安全驾驶 ☑pick-up on time接送准时 (Check after the car is finished by the rider.由乘车人用车结束后勾选)", "row": 3, "col": 4, "rowspan": 1, "colspan": 2},
{"text": "License plate number 车牌号", "row": 4, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "Driver's name 司机姓名", "row": 4, "col": 1, "rowspan": 1, "colspan": 2},
{"text": "contact number联系电话", "row": 4, "col": 3, "rowspan": 1, "colspan": 2},
{"text": "Pick-Up Locations 接送地点", "row": 4, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "沪M888888", "row": 5, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "合小安", "row": 5, "col": 1, "rowspan": 1, "colspan": 2},
{"text": "021-88888888", "row": 5, "col": 3, "rowspan": 1, "colspan": 2},
{"text": "上海工业园区88号", "row": 5, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "Person in charge audit 用车部门负责人", "row": 6, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "刘扬", "row": 6, "col": 1, "rowspan": 1, "colspan": 2},
{"text": "Administrative manager 行政部门负责人", "row": 6, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "杨周", "row": 6, "col": 4, "rowspan": 1, "colspan": 2}
]}
```

## 其他文字
- 语言：中英双语混排（英文字段名 + 中文对照），数字含日期与电话（Q440）。
- 勾选框原文为「☑drive safely安全驾驶」「☑pick-up on time接送准时」，并附说明「(Check after the car is finished by the rider.由乘车人用车结束后勾选)」。
- 接送地点（Q439）：Pick-Up Locations 接送地点 = 上海工业园区88号。
- 字段取值对照（供 Q444-Q448）：Vehicle department = 合合信息；Transport time = 2020年5月20日；Number of passengers = 14人；Destination = 上海静安区市北 · 云立方A座；Driver contact number = 18888888888（司机联系电话，第 2 行；第 5 行的 021-88888888 为公司总机 contact number）；Car reason = 公务出行；License plate number = 沪M888888；Driver name = 合小安。
