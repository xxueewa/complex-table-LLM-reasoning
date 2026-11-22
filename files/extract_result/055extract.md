# 055 - 套餐表（笔记本/移动工作站配置套餐）

## Tables

### Table 1: 套餐表
- 来源: files/images/055.jpg
- 表头行数: 1（第 0 行为表头：套餐/处理器/内存/固态硬盘1/固态硬盘2/机械盘1/机械盘2/系统/屏幕/显卡/显存/价格/活动价，共 13 列，无二级合并）
- 数据区合并：系统「家庭版」跨第 1-7 行、屏幕「FHD」跨第 1-7 行；显卡「P2000」/显存「4G」跨第 1-4 行；显卡「P3200」/显存「6G」跨第 5-7 行；系统「专业版」/屏幕「4K」跨第 8-9 行。
- 第 10-13 行（加内存/加机械硬盘）中间配置列合并为一格（估算跨第 1-10 列，colspan=10，图中该区域无竖线）；第 14 行整行跨 13 列。

```json
{"row_count": 15, "col_count": 13, "cells": [
{"text": "套餐", "row": 0, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "处理器", "row": 0, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "内存", "row": 0, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "固态硬盘1", "row": 0, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "固态硬盘2", "row": 0, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "机械盘1", "row": 0, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "机械盘2", "row": 0, "col": 6, "rowspan": 1, "colspan": 1},
{"text": "系统", "row": 0, "col": 7, "rowspan": 1, "colspan": 1},
{"text": "屏幕", "row": 0, "col": 8, "rowspan": 1, "colspan": 1},
{"text": "显卡", "row": 0, "col": 9, "rowspan": 1, "colspan": 1},
{"text": "显存", "row": 0, "col": 10, "rowspan": 1, "colspan": 1},
{"text": "价格", "row": 0, "col": 11, "rowspan": 1, "colspan": 1},
{"text": "活动价", "row": 0, "col": 12, "rowspan": 1, "colspan": 1},
{"text": "官方标配(原封)", "row": 1, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "酷睿i7-8750H", "row": 1, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "8G DDR4", "row": 1, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "", "row": 1, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "", "row": 1, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "1000G", "row": 1, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "", "row": 1, "col": 6, "rowspan": 1, "colspan": 1},
{"text": "家庭版", "row": 1, "col": 7, "rowspan": 7, "colspan": 1},
{"text": "FHD", "row": 1, "col": 8, "rowspan": 7, "colspan": 1},
{"text": "P2000", "row": 1, "col": 9, "rowspan": 4, "colspan": 1},
{"text": "4G", "row": 1, "col": 10, "rowspan": 4, "colspan": 1},
{"text": "21999", "row": 1, "col": 11, "rowspan": 1, "colspan": 1},
{"text": "20999", "row": 1, "col": 12, "rowspan": 1, "colspan": 1},
{"text": "套餐A(定制)", "row": 2, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "酷睿i7-8750H", "row": 2, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "8G DDR4", "row": 2, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "256G", "row": 2, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "", "row": 2, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "1000G", "row": 2, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "", "row": 2, "col": 6, "rowspan": 1, "colspan": 1},
{"text": "22999", "row": 2, "col": 11, "rowspan": 1, "colspan": 1},
{"text": "20699", "row": 2, "col": 12, "rowspan": 1, "colspan": 1},
{"text": "套餐B(定制)", "row": 3, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "酷睿i7-8750H", "row": 3, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "8G DDR4", "row": 3, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "512G", "row": 3, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "", "row": 3, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "1000G", "row": 3, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "", "row": 3, "col": 6, "rowspan": 1, "colspan": 1},
{"text": "23999", "row": 3, "col": 11, "rowspan": 1, "colspan": 1},
{"text": "21099", "row": 3, "col": 12, "rowspan": 1, "colspan": 1},
{"text": "套餐C(定制)", "row": 4, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "酷睿i7-8750H", "row": 4, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "8G DDR4", "row": 4, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "512G", "row": 4, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "512G", "row": 4, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "1000G", "row": 4, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "", "row": 4, "col": 6, "rowspan": 1, "colspan": 1},
{"text": "24999", "row": 4, "col": 11, "rowspan": 1, "colspan": 1},
{"text": "21899", "row": 4, "col": 12, "rowspan": 1, "colspan": 1},
{"text": "套餐D(原封)", "row": 5, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "酷睿i7-8850H", "row": 5, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "16G DDR4", "row": 5, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "256G", "row": 5, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "", "row": 5, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "1000G", "row": 5, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "", "row": 5, "col": 6, "rowspan": 1, "colspan": 1},
{"text": "P3200", "row": 5, "col": 9, "rowspan": 3, "colspan": 1},
{"text": "6G", "row": 5, "col": 10, "rowspan": 3, "colspan": 1},
{"text": "31999", "row": 5, "col": 11, "rowspan": 1, "colspan": 1},
{"text": "26999", "row": 5, "col": 12, "rowspan": 1, "colspan": 1},
{"text": "套餐E(定制)", "row": 6, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "酷睿i7-8850H", "row": 6, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "16G DDR4", "row": 6, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "256G", "row": 6, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "256G", "row": 6, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "1000G", "row": 6, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "", "row": 6, "col": 6, "rowspan": 1, "colspan": 1},
{"text": "32999", "row": 6, "col": 11, "rowspan": 1, "colspan": 1},
{"text": "30099", "row": 6, "col": 12, "rowspan": 1, "colspan": 1},
{"text": "套餐F(定制)", "row": 7, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "酷睿i7-8850H", "row": 7, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "16G DDR4", "row": 7, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "256G", "row": 7, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "512G", "row": 7, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "1000G", "row": 7, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "", "row": 7, "col": 6, "rowspan": 1, "colspan": 1},
{"text": "33999", "row": 7, "col": 11, "rowspan": 1, "colspan": 1},
{"text": "30499", "row": 7, "col": 12, "rowspan": 1, "colspan": 1},
{"text": "套餐G(原封)", "row": 8, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "至强E-2176M", "row": 8, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "16G ECC", "row": 8, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "512G", "row": 8, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "", "row": 8, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "1000G", "row": 8, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "", "row": 8, "col": 6, "rowspan": 1, "colspan": 1},
{"text": "专业版", "row": 8, "col": 7, "rowspan": 2, "colspan": 1},
{"text": "4K", "row": 8, "col": 8, "rowspan": 2, "colspan": 1},
{"text": "P4200", "row": 8, "col": 9, "rowspan": 1, "colspan": 1},
{"text": "8G", "row": 8, "col": 10, "rowspan": 1, "colspan": 1},
{"text": "59999", "row": 8, "col": 11, "rowspan": 1, "colspan": 1},
{"text": "59999", "row": 8, "col": 12, "rowspan": 1, "colspan": 1},
{"text": "套餐H(原封)", "row": 9, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "至强E-2186M", "row": 9, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "16G ECC", "row": 9, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "512G", "row": 9, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "", "row": 9, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "1000G", "row": 9, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "", "row": 9, "col": 6, "rowspan": 1, "colspan": 1},
{"text": "P5200", "row": 9, "col": 9, "rowspan": 1, "colspan": 1},
{"text": "16G", "row": 9, "col": 10, "rowspan": 1, "colspan": 1},
{"text": "79999", "row": 9, "col": 11, "rowspan": 1, "colspan": 1},
{"text": "79999", "row": 9, "col": 12, "rowspan": 1, "colspan": 1},
{"text": "加内存(定制)", "row": 10, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "加一根8G内存(总共可以加3根,仅限DDR4)", "row": 10, "col": 1, "rowspan": 1, "colspan": 10},
{"text": "499", "row": 10, "col": 11, "rowspan": 1, "colspan": 1},
{"text": "499", "row": 10, "col": 12, "rowspan": 1, "colspan": 1},
{"text": "加内存(定制)", "row": 11, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "加一根16G内存(总共可以加3根,仅限DDR4)", "row": 11, "col": 1, "rowspan": 1, "colspan": 10},
{"text": "1199", "row": 11, "col": 11, "rowspan": 1, "colspan": 1},
{"text": "1199", "row": 11, "col": 12, "rowspan": 1, "colspan": 1},
{"text": "加机械硬盘(定制)", "row": 12, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "加1000G机械硬盘", "row": 12, "col": 1, "rowspan": 1, "colspan": 10},
{"text": "199", "row": 12, "col": 11, "rowspan": 1, "colspan": 1},
{"text": "399", "row": 12, "col": 12, "rowspan": 1, "colspan": 1},
{"text": "加机械硬盘(定制)", "row": 13, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "加2000G机械硬盘", "row": 13, "col": 1, "rowspan": 1, "colspan": 10},
{"text": "599", "row": 13, "col": 11, "rowspan": 1, "colspan": 1},
{"text": "599", "row": 13, "col": 12, "rowspan": 1, "colspan": 1},
{"text": "如果您想要的配置,不在套餐表中,请联系客服进行定制", "row": 14, "col": 0, "rowspan": 1, "colspan": 13}
]}
```

### Table 2: 店长推荐
- 来源: files/images/055.jpg
- 表头行数: 0（左侧为栏名「店长推荐」，右侧为推荐内容）

```json
{"row_count": 1, "col_count": 2, "cells": [
{"text": "店长推荐", "row": 0, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "固态硬盘4大优势 1.速度比机械硬盘快4倍 2.0噪音 3.低发热 4.数据安全", "row": 0, "col": 1, "rowspan": 1, "colspan": 1}
]}
```

## 其他文字
- 标题：套餐表（页面顶部居中，黑色大字）
- 表头行整行为红底白字。
- 红色文字（表示本店定制）：套餐A(定制)、套餐B(定制)、套餐C(定制)、套餐E(定制)、套餐F(定制)、加内存(定制)、加机械硬盘(定制)，以及固态硬盘1/固态硬盘2 列中的部分容量值（256G、512G）。
- 表内说明行：如果您想要的配置,不在套餐表中,请联系客服进行定制
- 注1:红色表示本店定制,
- 注2:本店定制的硬件,3年内非人为原因质量问题硬件免费换新,
- 注3:整机全国联保3年,送1年有限上门服务,送1年店铺延保服务,
- 语言：简体中文为主，夹带英文/型号与单位（DDR4、ECC、i7-8750H、P2000、G 等）。
- 主表列数：13；最左侧表头：套餐；最右侧表头：活动价。
- 含价格列：是（价格、活动价两列）。含 DDR4：是（8G DDR4、16G DDR4，备注「仅限DDR4」）。
- 价格区间：最低活动价 399（加1000G机械硬盘行），最高活动价 79999（套餐H）。
- 表格下方说明条数：3 条（注1、注2、注3）。
