# 021 - Material composition limits（材料化学成分 C% / Si% 限值与实测值对照表）

## Tables

### Table 1: Material composition limits
- 来源: files/images/021.jpg
- 表头行数: 1（Material / C% / Si% 三列各占一格，无二级合并；共 3 列）

```json
{"row_count": 13, "col_count": 3, "cells": [
{"text": "Material", "row": 0, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "C%", "row": 0, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "Si%", "row": 0, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "ASTM A216-16 WCB", "row": 1, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "≤0.3", "row": 1, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "≤0.6", "row": 1, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "WCB", "row": 2, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "0.200", "row": 2, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "0.420", "row": 2, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "WCB", "row": 3, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "0.203", "row": 3, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "0.425", "row": 3, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "WCB", "row": 4, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "0.208", "row": 4, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "0.425", "row": 4, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "WCB", "row": 5, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "0.211", "row": 5, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "0.419", "row": 5, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "ASTM A182-16 F316", "row": 6, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "≤0.08", "row": 6, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "≤1.0", "row": 6, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "F316", "row": 7, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "0.019", "row": 7, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "0.370", "row": 7, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "F316", "row": 8, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "0.023", "row": 8, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "0.550", "row": 8, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "ASTM A193-16 B7M", "row": 9, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "0.38-0.48", "row": 9, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "0.15-0.35", "row": 9, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "B7M", "row": 10, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "0.410", "row": 10, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "0.220", "row": 10, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "ASTM A194-16 2HM", "row": 11, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "≥0.40", "row": 11, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "≤0.40", "row": 11, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "2HM", "row": 12, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "0.450", "row": 12, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "0.260", "row": 12, "col": 2, "rowspan": 1, "colspan": 1}
]}
```

## 其他文字
- 表标题（hint 对应）：Material composition limits；图内表头第一格为 `Material`，无独立的中文/英文标题文字行
- 语言：英文 + 数字/化学符号（English，含 ASTM 标准牌号与 ≤ / ≥ 数学符号）
- 配色约定（像素级已核验）：
  - 表头行：Material 格为黄色底，C% / Si% 两格为蓝色底 → 蓝色表头单元 2 个
  - 限值行（第 1、6、9、11 行，即 ASTM A216-16 WCB / A182-16 F316 / A193-16 B7M / A194-16 2HM）：C%、Si% 两列为红色底 → 红色限制单元共 8 个
  - 实测值行（第 2、3、4、5、7、8、10、12 行）：C%、Si% 两列为绿色底 → 绿色数值单元共 16 个
  - Material 列全部 13 格均为黄色底
- 数值格式：保留三位小数（如 0.200、0.420）；限值行用 ≤/≥ 或区间（0.38-0.48、0.15-0.35）表示
- 无脚注、无注1/注2、无资料来源说明
- 主表列数：3（Material、C%、Si%）；行数 13（1 表头 + 12 数据）
