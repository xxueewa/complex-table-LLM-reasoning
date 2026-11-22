# 056 - 夏令营日程表（6 天 × 时间段）

## Tables

### Table 1: 夏令营日程表
- 来源: files/images/056.png
- 表头行数: 1（第 0 行为表头：最左为空白的时间列头，其后 Day 1 - Day 6 六个日期列，每个 Day 单元格内含「Day N + 彩色主题标签」两行，无二级合并）
- 第 1 列（col 0）为时间段（如 9:30 | 12:00），故主表共 7 列 = 1 个时间列 + 6 个 Day 列。
- 跨列合并：第 2、4、6、7 行的内容行整行跨 6 个 Day 列（colspan=6）。
- 同一 Day 列在同一时间段内若含上下两个模块（14:00-17:30 行），两个模块文本以 " / " 连接在同一单元格内。

```json
{"row_count": 8, "col_count": 7, "cells": [
{"text": "", "row": 0, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "Day 1 / 机会发现", "row": 0, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "Day 2 / 问题验证", "row": 0, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "Day 3 / 产品设计", "row": 0, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "Day 4 / 产品构建", "row": 0, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "Day 5 / 迭代与表达", "row": 0, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "Day 6 / 路演与成果", "row": 0, "col": 6, "rowspan": 1, "colspan": 1},
{"text": "9:30 | 12:00", "row": 1, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "(抵达营地 / 入营交接)", "row": 1, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "AI应用商业探索 / PBI+实地走访获取真实用户反馈 / BP模块：Problem", "row": 1, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "产品结构设计 / 输出产品框架 / BP模块：Product", "row": 1, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "产品开发推进 / 完成可运行版本 / 成果：产品原型v2.0", "row": 1, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "项目商业闭环构建 / 搭建表达逻辑 / BP模块：Business", "row": 1, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "项目路演 / 完成展示与答辩 / 成果：Pitch路演全记录", "row": 1, "col": 6, "rowspan": 1, "colspan": 1},
{"text": "12:00 | 14:00", "row": 2, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "自由调整 + 午餐", "row": 2, "col": 1, "rowspan": 1, "colspan": 6},
{"text": "14:00 | 17:30", "row": 3, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "营地集结与入场 / 进行科学团队破冰与角色赋能 / 成果启动：项目立项", "row": 3, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "用户与问题拆解 / 明确核心问题 / BP模块：Problem ‖ 产品方案设计 / 形成产品方案思维导图 / BP模块：Solution", "row": 3, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "功能与流程设计 / 明确产品逻辑 / 成果：产品逻辑图 ‖ MVP AI开发实战 / 探究Vibe Coding工作流开发路径 / 开发方案+技术路径", "row": 3, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "用户验证实验 / 验证有效性并收集数据反馈 / 成果：测试数据 ‖ 基于数据分析 / 完成产品迭代 / 成果：原型v3.0", "row": 3, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "基于价值分析 / 完成产品终版调优 / 成果：原型v4.0 ‖ 构建展示材料 / 整理核心逻辑与PPT / Story | Pitch Deck", "row": 3, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "发布成果与成长 / 颁发证书与荣誉奖项 / 结营证书+项目档案 ‖ 家长结营交接 / 有序返程", "row": 3, "col": 6, "rowspan": 1, "colspan": 1},
{"text": "17:30 | 19:00", "row": 4, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "自由调整 + 阶段整理 + 晚餐", "row": 4, "col": 1, "rowspan": 1, "colspan": 6},
{"text": "19:00 | 21:00", "row": 5, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "AI趋势与案例解析 / 建立项目判断标准 / AI商业认知建立", "row": 5, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "导师评审项目方向 / 复盘并改进产品方案 / 评审记录", "row": 5, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "MVP开发推进 / 完成核心功能 / 产品原型v1.0", "row": 5, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "产品评审 / 明确优化方向 / 评审记录", "row": 5, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "路演演练 / 完成表达版本 / 评审记录", "row": 5, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "(营地结束)", "row": 5, "col": 6, "rowspan": 1, "colspan": 1},
{"text": "21:30", "row": 6, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "阶段复盘 + 明确次日目标", "row": 6, "col": 1, "rowspan": 1, "colspan": 6},
{"text": "22:00", "row": 7, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "晚间休息", "row": 7, "col": 1, "rowspan": 1, "colspan": 6}
]}
```

## 其他文字
- 天数：6（Day 1 - Day 6）。
- 时间段划分（左侧时间轴）：9:30 | 12:00、12:00 | 14:00、14:00 | 17:30、17:30 | 19:00、19:00 | 21:00、21:30、22:00；最后时间段为 22:00「晚间休息」。
- 分区含上午/中午/下午/傍晚/晚间（对应上述时间轴），并有「自由调整 + 午餐」「自由调整 + 阶段整理 + 晚餐」「阶段复盘 + 明确次日目标」「晚间休息」等整行跨列条目。
- 彩色标签及颜色（用于计数）：
  - 蓝色标签：Day 1「机会发现」、Day 6「路演与成果」、BP模块：Problem（Day 2 上午）、BP模块：Product（Day 3 上午）、BP模块：Business（Day 5 上午）、BP模块：Problem（Day 2 下午）、BP模块：Solution（Day 2 下午）、Story | Pitch Deck（Day 5 下午）——共 8 个（若只统计正文模块内的蓝色标签为 6 个，不含 Day 1/Day 6 表头标签）。
  - 绿色标签：成果：产品原型v2.0、成果：Pitch路演全记录、成果启动：项目立项、成果：产品逻辑图、成果：测试数据、成果：原型v4.0、成果：原型v3.0、结营证书+项目档案、AI商业认知建立、产品原型v1.0、迭代与表达（Day 5 表头）。
  - 橙色/黄色标签：评审记录 ×3（Day 2 / Day 4 / Day 5 晚）、产品构建（Day 4 表头）。
  - 紫色标签：问题验证（Day 2 表头）、开发方案+技术路径。
  - 粉色标签：产品设计（Day 3 表头）。
- 语言：简体中文为主，夹带英文术语（AI、PBI、BP模块、MVP、Vibe Coding、Pitch Deck、Story、MVP）。
- 表头最左侧字段：时间列（无文字标题，仅显示时间段）；最右侧字段：Day 6 / 路演与成果。
- 含「项目路演」：是（Day 6 上午「项目路演 / 完成展示与答辩」，Day 5 晚「路演演练」）。含「MVP」：是（MVP AI开发实战、MVP开发推进）。含「自由调整」：是（2 处）。含「评审记录」：是（3 处）。含「复盘」：是（阶段复盘 + 明确次日目标；复盘并改进产品方案）。
