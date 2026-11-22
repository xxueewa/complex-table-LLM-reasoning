# 043 - 能力分类表（分类 / 一级 / 二级）

## Tables

### Table 1: 能力分类表
- 来源: files/images/043.jpg
- 表头行数: 1（第 0 行为蓝绿色底纹表头：分类 | 一级 | 二级，无合并；按最细一层计 3 列）
- 数据行数: 11（第 1–7 行属于「产品能力」，第 8–9 行属于「应用能力」，第 10–11 行属于「生态能力」）
- 合并关系：「产品能力」纵向跨 7 行；「模型能力」跨 2 行、「工具平台能力」跨 3 行、「开放性」跨 2 行、「应用能力」跨 2 行、「生态能力」跨 2 行、「应用生态」跨 2 行；「应用广度」「应用深度」为单行

```json
{"row_count": 12, "col_count": 3, "cells": [
{"text": "分类", "row": 0, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "一级", "row": 0, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "二级", "row": 0, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "产品能力", "row": 1, "col": 0, "rowspan": 7, "colspan": 1},
{"text": "模型能力", "row": 1, "col": 1, "rowspan": 2, "colspan": 1},
{"text": "模型丰富度", "row": 1, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "模型性能", "row": 2, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "工具平台能力", "row": 3, "col": 1, "rowspan": 3, "colspan": 1},
{"text": "功能丰富度", "row": 3, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "平台成熟度", "row": 4, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "易上手程度", "row": 5, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "开放性", "row": 6, "col": 1, "rowspan": 2, "colspan": 1},
{"text": "开放可体验的能力数", "row": 6, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "对用户数据隐私保护、数据安全措施", "row": 7, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "应用能力", "row": 8, "col": 0, "rowspan": 2, "colspan": 1},
{"text": "应用广度", "row": 8, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "已覆盖的行业数", "row": 8, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "应用深度", "row": 9, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "客户业务流程关键环节渗透度", "row": 9, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "生态能力", "row": 10, "col": 0, "rowspan": 2, "colspan": 1},
{"text": "应用生态", "row": 10, "col": 1, "rowspan": 2, "colspan": 1},
{"text": "基于大模型进行产品开发的开发者数", "row": 10, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "基于大模型工具与平台开发者创建的模型或应用数", "row": 11, "col": 2, "rowspan": 1, "colspan": 1}
]}
```

## 其他文字
- 图片只包含这一张表，无表标题、表号、脚注、注1/注2、资料来源或单位说明；表头行有蓝绿渐变底纹，正文单元格为浅灰底纹，「分类」列文字为蓝色。
- 文档语言：中文（简体），无英文。
- 「分类」列共 3 项：产品能力、应用能力、生态能力。
- 「一级」列去重后共 6 项：模型能力、工具平台能力、开放性、应用广度、应用深度、应用生态。
- 「二级」列共 11 个取值（其中「对用户数据隐私保护、数据安全措施」使用顿号「、」连接两项内容）。
