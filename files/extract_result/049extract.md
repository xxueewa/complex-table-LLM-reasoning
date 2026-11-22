# 049 - NIKE SB COACHES 樱花粉 男女教练夹克（商品信息 + 商品数据）

## Tables

### Table 1: 商品信息区（商品名称 / 商品品牌 / 面料 / 洗涤建议 / 商品介绍）
- 来源: files/images/049.jpg
- 表头行数: 0（该区块为「字段名 | 取值 | 字段名 | 取值」的表单结构，第 0 行「商品名称」为最左字段名）。第 0 行取值跨 3 列，第 4 行「商品介绍」的说明文字跨 3 列。
- 可见主表列数: 4（本区块最细一层为 4 列：x≈9/97/325/412/642）；最左侧表头: 商品名称（Q472）；最右侧表头: 注意事项（本区块第 3 行最右字段名；第 1、2 行最右字段名为 产地 1 / 产地 2）
- 说明: 本区块与下方「商品数据」区块的竖向分隔线不重合（4 列 vs 6 列），因此拆成两张表建模。

```json
{"row_count": 5, "col_count": 4, "cells": [
{"text": "商品名称", "row": 0, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "NIKE SB COACHES 樱花粉 男女教练夹克", "row": 0, "col": 1, "rowspan": 1, "colspan": 3},
{"text": "商品品牌", "row": 1, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "耐克", "row": 1, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "产地 1", "row": 1, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "中国 829510 -678", "row": 1, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "面料", "row": 2, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "聚酯纤维", "row": 2, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "产地 2", "row": 2, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "印尼 829509 -678", "row": 2, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "洗涤建议", "row": 3, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "冷水机洗", "row": 3, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "注意事项", "row": 3, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "不可高温烘干", "row": 3, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "商品介绍", "row": 4, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "Nike SB Shield Coaches 男子夹克采用透气的抗水设计，让你畅享干爽舒适的训练体验。抗水 Nike Shield 面料有效提升气候适应性,令你无惧天气变化，勇敢征战街头; 透气设计,网眼布内层舒适透气，助你保持适宜温度; 可调式贴合感,下摆抽绳设计打造专属贴合感，助你发挥出色表现; 按扣式设计，方便穿脱,垂坠式后身下摆，提升包覆效果;", "row": 4, "col": 1, "rowspan": 1, "colspan": 3}
]}
```

### Table 2: 商品数据区（尺码表 + 单位注）
- 来源: files/images/049.jpg
- 表头行数: 2（第 0 行为整行标题「商品数据」跨 6 列；第 1 行为列名 尺码 / XS / S / M / L / XL）。最后一行为整行「单位：厘米…」注记，跨 6 列。
- 可见主表列数: 6（本区块最细一层：x≈9/97/206/315/424/533/642）

```json
{"row_count": 6, "col_count": 6, "cells": [
{"text": "商品数据", "row": 0, "col": 0, "rowspan": 1, "colspan": 6},
{"text": "尺码", "row": 1, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "XS", "row": 1, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "S", "row": 1, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "M", "row": 1, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "L", "row": 1, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "XL", "row": 1, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "衣长", "row": 2, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "73", "row": 2, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "74", "row": 2, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "75", "row": 2, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "76", "row": 2, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "77", "row": 2, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "胸围", "row": 3, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "85", "row": 3, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "90", "row": 3, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "95", "row": 3, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "100", "row": 3, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "105", "row": 3, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "穿着建议 适合身高", "row": 4, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "155-165", "row": 4, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "160-170", "row": 4, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "165-175", "row": 4, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "170-180", "row": 4, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "175-185", "row": 4, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "单位：厘米。注：衣长数据为肩膀最高处垂直到下摆长度。所有数据为手工测量有 1~5 厘米误差。资料仅供参考，请以收到的实物为准。", "row": 5, "col": 0, "rowspan": 1, "colspan": 6}
]}
```

## 其他文字
- 语言：中文为主，商品名称与介绍中含英文品牌/技术名（NIKE SB COACHES、Nike SB Shield Coaches）（Q470）。
- 表第一行标题：商品名称（Q469），其取值为「NIKE SB COACHES 樱花粉 男女教练夹克」。
- 单位说明/脚注（Table 2 最后一行，图中位于表格底部双横线之下）：「单位：厘米。注：衣长数据为肩膀最高处垂直到下摆长度。所有数据为手工测量有 1~5 厘米误差。资料仅供参考，请以收到的实物为准。」
- 字段取值对照（供 Q474-Q478）：商品品牌 = 耐克；面料 = 聚酯纤维；产地1 = 中国 829510 -678；产地2 = 印尼 829509 -678；洗涤建议 = 冷水机洗；尺码 XL 的衣长 = 77；尺码 M 的胸围 = 95；XL 适合身高 = 175-185。
