# 038 - 试验设计与 HCM 吸附剂表征（Experimental design factors and levels / HCM characterization）

## Tables

### Table 1: 主表——试验因素与水平表（Factor / Levels）
- 来源: files/images/038.png
- 表头行数: 2（第 0 行「Factor」跨 2 列、「Levels」跨 4 列；第 1 行为最细一层表头 Complete name | Coded name | Range | −1 | 0 | 1，共 6 列）
- 数据行数: 4（Temperature、pH、Initial dye concentration、Mesh size，即 4 个设计因素，编码列名为 x1–x4，图中以下标形式渲染为 x₁–x₄）
- 最左侧表头: Factor（第 0 行第 0 列，跨 2 列）；第 1 行最左侧字段名: Complete name
- 最右侧表头: Levels（第 0 行第 2 列，跨 4 列）；第 1 行最右侧字段名: 1

```json
{"row_count": 6, "col_count": 6, "cells": [
{"text": "Factor", "row": 0, "col": 0, "rowspan": 1, "colspan": 2},
{"text": "Levels", "row": 0, "col": 2, "rowspan": 1, "colspan": 4},
{"text": "Complete name", "row": 1, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "Coded name", "row": 1, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "Range", "row": 1, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "-1", "row": 1, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "0", "row": 1, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "1", "row": 1, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "Temperature (°C)", "row": 2, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "x1", "row": 2, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "25–35", "row": 2, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "25", "row": 2, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "30", "row": 2, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "35", "row": 2, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "pH", "row": 3, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "x2", "row": 3, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "4–8", "row": 3, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "4", "row": 3, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "6", "row": 3, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "8", "row": 3, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "Initial dye concentration (mg L⁻¹)", "row": 4, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "x3", "row": 4, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "4–8", "row": 4, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "4", "row": 4, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "6", "row": 4, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "8", "row": 4, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "Mesh size", "row": 5, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "x4", "row": 5, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "50–150", "row": 5, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "50", "row": 5, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "100", "row": 5, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "150", "row": 5, "col": 5, "rowspan": 1, "colspan": 1}
]}
```

### Table 2: Table 1 的扁平化（带行号、表头拆行）呈现版本
- 来源: files/images/038.png
- 表头行数: 1（单行表头，单元格内含两行文字：「Factor / Complete name」「Factor / Coded name」「Levels / Range」「Levels / −1」「Levels / 0」「Levels / 1」；另有最左侧一列行号 0–3，表头为空）
- 与 Table 1 内容一致，仅结构展开为 7 列

```json
{"row_count": 5, "col_count": 7, "cells": [
{"text": "", "row": 0, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "Factor Complete name", "row": 0, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "Factor Coded name", "row": 0, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "Levels Range", "row": 0, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "Levels -1", "row": 0, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "Levels 0", "row": 0, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "Levels 1", "row": 0, "col": 6, "rowspan": 1, "colspan": 1},
{"text": "0", "row": 1, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "Temperature (°C)", "row": 1, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "x1", "row": 1, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "25–35", "row": 1, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "25", "row": 1, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "30", "row": 1, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "35", "row": 1, "col": 6, "rowspan": 1, "colspan": 1},
{"text": "1", "row": 2, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "pH", "row": 2, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "x2", "row": 2, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "4–8", "row": 2, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "4", "row": 2, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "6", "row": 2, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "8", "row": 2, "col": 6, "rowspan": 1, "colspan": 1},
{"text": "2", "row": 3, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "Initial dye concentration (mg L⁻¹)", "row": 3, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "x3", "row": 3, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "4–8", "row": 3, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "4", "row": 3, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "6", "row": 3, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "8", "row": 3, "col": 6, "rowspan": 1, "colspan": 1},
{"text": "3", "row": 4, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "Mesh size", "row": 4, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "x4", "row": 4, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "50–150", "row": 4, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "50", "row": 4, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "100", "row": 4, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "150", "row": 4, "col": 6, "rowspan": 1, "colspan": 1}
]}
```

### Table 3: HCM 吸附剂比表面积、孔容与粒径表
- 来源: files/images/038.png
- 表头行数: 1（无合并单元格；「Specific surface area」「Total pore volume」「Average particle size」表头在图中折行为两行，仍属同一单元格）
- 图中吸附剂编码为「HCMM」（题目 Q378 写作「HCMRM」，疑为题目笔误）

```json
{"row_count": 2, "col_count": 4, "cells": [
{"text": "Adsorbent", "row": 0, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "Specific surface area (m² g⁻¹)", "row": 0, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "Total pore volume (cm³ g⁻¹)", "row": 0, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "Average particle size (nm)", "row": 0, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "HCMM", "row": 1, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "25.147", "row": 1, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "8.635", "row": 1, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "84.172", "row": 1, "col": 3, "rowspan": 1, "colspan": 1}
]}
```

### Table 4: Table 3 的扁平化（带行号）呈现版本
- 来源: files/images/038.png
- 表头行数: 1（最左侧多一列行号，表头为空；数据行行号为 0）

```json
{"row_count": 2, "col_count": 5, "cells": [
{"text": "", "row": 0, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "Adsorbent", "row": 0, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "Specific surface area (m² g⁻¹)", "row": 0, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "Total pore volume (cm³ g⁻¹)", "row": 0, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "Average particle size (nm)", "row": 0, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "0", "row": 1, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "HCMM", "row": 1, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "25.147", "row": 1, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "8.635", "row": 1, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "84.172", "row": 1, "col": 4, "rowspan": 1, "colspan": 1}
]}
```

## 其他文字
- 图中除上述 4 个表格外无正文、标题、表号、脚注、注1/注2、资料来源或独立的单位说明文字；单位均写在表头单元格内（°C、mg L⁻¹、m² g⁻¹、cm³ g⁻¹、nm）。
- 文档语言：英文（Table 1–4 全部为英文，无中文）。
- 表头单元格内的两级结构说明：第 0 行「Factor」覆盖「Complete name + Coded name」两列，「Levels」覆盖「Range + −1 + 0 + 1」四列；按最细一层计为 6 列。
- 因素编码在图中以下标形式渲染（x₁、x₂、x₃、x₄），本产物按 x1–x4 记录；共 4 个设计因素。
- 吸附剂名称在图中为「HCMM」（Table 3 与 Table 4 一致），题目 Q378 写作「HCMRM」。
