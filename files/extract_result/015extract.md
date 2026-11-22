# 015 - Circular Coil / Conical Conductor / Electric Fan（EU/2016 组件与规格表）

## Tables

### Table 1: Item No 1.1 — Circular Coil（Component & Specification）
- 来源: files/images/015.jpg
- 表头行数: 2（第 0 行为 Item No / Item Name 带，第 1 行为跨列小标题「Component & Specification」；其下为「字段名 | 取值」两列结构）
- 主表列数: 2（Q141）；最左字段名: No. Of Turns（Q142，正文首个字段）；最右为取值列，无独立表头名称，首行取值为 (70) or more.（Q143）

```json
{"row_count": 9, "col_count": 2, "cells": [
{"text": "Item No:  1.1        Item Name:  Circular Coil", "row": 0, "col": 0, "rowspan": 1, "colspan": 2},
{"text": "Component & Specification", "row": 1, "col": 0, "rowspan": 1, "colspan": 2},
{"text": "No. Of Turns", "row": 2, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "(70) or more.", "row": 2, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "Turns Material.", "row": 3, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "Copper.", "row": 3, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "Coil Dia.", "row": 4, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "from (15-20) cm.", "row": 4, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "Base", "row": 5, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "Isolated two plates, one as a base second as a sheet passing through the center of the coil", "row": 5, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "Wire Dia.", "row": 6, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "( 0.5)mm approx.", "row": 6, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "Sockets", "row": 7, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "Pair of (4)mm.", "row": 7, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "Input", "row": 8, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "Up to 12 volts", "row": 8, "col": 1, "rowspan": 1, "colspan": 1}
]}
```

### Table 2: Item No 1.2 — Conical Conductor（Component & Specification）
- 来源: files/images/015.jpg
- 表头行数: 2（第 0 行 Item No/Item Name 带，第 1 行「Component & Specification」）
- 最细一层为 3 列：字段名 / 子限定（long、Dia.）/ 取值；Shape、Material、Base、Rod 行的字段名跨前 2 列

```json
{"row_count": 8, "col_count": 3, "cells": [
{"text": "Item No:  1.2        Item Name:  Conical Conductor", "row": 0, "col": 0, "rowspan": 1, "colspan": 3},
{"text": "Component & Specification", "row": 1, "col": 0, "rowspan": 1, "colspan": 3},
{"text": "Shape", "row": 2, "col": 0, "rowspan": 1, "colspan": 2},
{"text": "Hollow cone.", "row": 2, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "Material", "row": 3, "col": 0, "rowspan": 1, "colspan": 2},
{"text": "Nickel plated brass, or Aluminum.", "row": 3, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "Dimensions", "row": 4, "col": 0, "rowspan": 2, "colspan": 1},
{"text": "long", "row": 4, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "(10)cm", "row": 4, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "s", "row": 5, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "(5)cm", "row": 5, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "Base", "row": 6, "col": 0, "rowspan": 1, "colspan": 2},
{"text": "Insutrialg stable durable.", "row": 6, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "Rod", "row": 7, "col": 0, "rowspan": 1, "colspan": 2},
{"text": "Insulating.", "row": 7, "col": 2, "rowspan": 1, "colspan": 1}
]}
```

### Table 3: Item No 1.3 — Electric Fan（Component & Specification）
- 来源: files/images/015.jpg
- 表头行数: 2（第 0 行 Item No/Item Name 带，第 1 行「Component & Specification」）
- 本页仅出现 1 个正文字段行（Dimensions），其余明细不在本页

```json
{"row_count": 3, "col_count": 2, "cells": [
{"text": "Item No:  1.3        Item Name:  Electric Fan", "row": 0, "col": 0, "rowspan": 1, "colspan": 2},
{"text": "Component & Specification", "row": 1, "col": 0, "rowspan": 1, "colspan": 2},
{"text": "Dimensions", "row": 2, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "(20) cm dia. approx.", "row": 2, "col": 1, "rowspan": 1, "colspan": 1}
]}
```

## 其他文字
- 页面左下角: EU/2016
- 页脚: Page 37 of 81
- 三个子表均置于同一外层大框内，外层框内每个 Item 由「Item No / Item Name」带 + 内嵌「Component & Specification」小表组成
- 语言: 英语（Q140）

## 题目取值对照
- Q144 第一个物品名称 = Circular Coil（Table 1 第 0 行）
- Q145 第二个物品名称 = Conical Conductor（Table 2 第 0 行）
- Q146 Circular Coil 最高可承受电压 = 12（Table 1「Input」行 «Up to 12 volts»）
- Q147 Circular Coil 含铝？= 否，Table 1「Turns Material.」= Copper.；铝（Aluminum）出现在 Table 2 Conical Conductor 的 Material 行
- Q148 依序: 电风扇颜色（图中未给出，见 _verify/015.md）/ 页码 37（Page 37 of 81）/ 圆形线圈表含规格区 = 是（Component & Specification）/ 电风扇表含 Specifications 区 = 是（Component & Specification）
