# 010 - 训练营营期日程表（Day 1–Day 6 × 时间段）

## Tables

### Table 1: 营期日程表（Day 1–Day 6 全周期时间安排）
- 来源: files/images/010.png
- 表头行数: 2（第 0 行为 Day 1–Day 6 列名，第 1 行为每日主题徽标；左上角时间段列表头为空，纵向合并占第 0–1 行，rowspan=2。共 7 列 = 1 列时间段 + 6 列 Day）
- 合并说明：
  - `12:00 | 14:00`、`17:30 | 19:00`、`21:30`、`22:00` 四行的内容格为横跨全部 6 个 Day 列的整行合并单元（colspan=6）
  - `14:00 | 17:30` 时段在视觉上被拆成上下两张卡片（中间有虚线分隔），故按最细一层拆为第 4、5 两行；该时段的时间标签与 Day 1 的单张卡片均纵向合并 rowspan=2
  - 单元格内多段文字（卡片标题 / 说明 / 彩色标签）用中文分号 `；` 连接，标签文字保留原样

```json
{"row_count": 10, "col_count": 7, "cells": [
{"text": "", "row": 0, "col": 0, "rowspan": 2, "colspan": 1},
{"text": "Day 1", "row": 0, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "Day 2", "row": 0, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "Day 3", "row": 0, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "Day 4", "row": 0, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "Day 5", "row": 0, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "Day 6", "row": 0, "col": 6, "rowspan": 1, "colspan": 1},
{"text": "机会发现", "row": 1, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "问题验证", "row": 1, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "产品设计", "row": 1, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "产品构建", "row": 1, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "迭代与表达", "row": 1, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "路演与成果", "row": 1, "col": 6, "rowspan": 1, "colspan": 1},
{"text": "9:30 | 12:00", "row": 2, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "(抵达营地 / 入营交接)", "row": 2, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "AI应用商业探索；PBI+实地走访获取真实用户反馈；BP模块：Problem", "row": 2, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "产品结构设计；输出产品框架；BP模块：Product", "row": 2, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "产品开发推进；完成可运行版本；成果：产品原型v2.0", "row": 2, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "项目商业闭环构建；搭建表达逻辑；BP模块：Business", "row": 2, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "项目路演；完成展示与答辩；成果：Pitch路演全记录", "row": 2, "col": 6, "rowspan": 1, "colspan": 1},
{"text": "12:00 | 14:00", "row": 3, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "自由调整 + 午餐", "row": 3, "col": 1, "rowspan": 1, "colspan": 6},
{"text": "14:00 | 17:30", "row": 4, "col": 0, "rowspan": 2, "colspan": 1},
{"text": "营地集结与入场；进行科学团队破冰与角色赋能；成果启动：项目立项", "row": 4, "col": 1, "rowspan": 2, "colspan": 1},
{"text": "用户与问题拆解；明确核心问题；BP模块：Problem", "row": 4, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "功能与流程设计；明确产品逻辑；成果：产品逻辑图", "row": 4, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "用户验证实验；验证有效性并收集数据反馈；成果：测试数据", "row": 4, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "基于价值分析；完成产品终版调优；成果：原型v4.0", "row": 4, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "发布成果与成长；颁发证书与荣誉奖项；结营证书+项目档案", "row": 4, "col": 6, "rowspan": 1, "colspan": 1},
{"text": "产品方案设计；形成产品方案思维导图；BP模块：Solution", "row": 5, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "MVP AI开发实战；探究Vibe Coding工作流开发路径；开发方案+技术路径", "row": 5, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "基于数据分析；完成产品迭代；成果：原型v3.0", "row": 5, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "构建展示材料；整理核心逻辑与PPT；Story | Pitch Deck", "row": 5, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "家长结营交接；有序返程", "row": 5, "col": 6, "rowspan": 1, "colspan": 1},
{"text": "17:30 | 19:00", "row": 6, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "自由调整 + 阶段整理 + 晚餐", "row": 6, "col": 1, "rowspan": 1, "colspan": 6},
{"text": "19:00 | 21:00", "row": 7, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "AI趋势与案例解析；建立项目判断标准；AI商业认知建立", "row": 7, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "导师评审项目方向；复盘并改进产品方案；评审记录", "row": 7, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "MVP开发推进；完成核心功能；产品原型v1.0", "row": 7, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "产品评审；明确优化方向；评审记录", "row": 7, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "路演演练；完成表达版本；评审记录", "row": 7, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "(营地结束)", "row": 7, "col": 6, "rowspan": 1, "colspan": 1},
{"text": "21:30", "row": 8, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "阶段复盘 + 明确次日目标", "row": 8, "col": 1, "rowspan": 1, "colspan": 6},
{"text": "22:00", "row": 9, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "晚间休息", "row": 9, "col": 1, "rowspan": 1, "colspan": 6}
]}
```

## 其他文字
- 图片无独立正文段落、无标题文字、无脚注、无单位说明；全部内容均在上述日程网格内。
- 顶部 Day 1–Day 6 六个列头各带一条彩色顶边（蓝 / 紫 / 粉 / 橙 / 绿 / 蓝），主题徽标文字分别为：机会发现、问题验证、产品设计、产品构建、迭代与表达、路演与成果。
- 整行合并的四个时段在图中为虚线边框条带，并各带一个装饰图标（餐叉、咖啡杯、靶心、月亮），图标不属于文字，未写入 cells：
  - `12:00 | 14:00` → 自由调整 + 午餐
  - `17:30 | 19:00` → 自由调整 + 阶段整理 + 晚餐
  - `21:30` → 阶段复盘 + 明确次日目标
  - `22:00` → 晚间休息
- 卡片内彩色标签的配色（两遍读图一致，供颜色类题目参考）：
  - 蓝色标签（BP 模块 / Story）：BP模块：Problem（Day2 上午）、BP模块：Product（Day3 上午）、BP模块：Business（Day5 上午）、BP模块：Problem（Day2 下午上卡）、BP模块：Solution（Day2 下午下卡）、Story | Pitch Deck（Day5 下午下卡）
  - 绿色标签（成果类）：成果：产品原型v2.0（Day4 上午）、成果：Pitch路演全记录（Day6 上午）、成果启动：项目立项（Day1 下午）、成果：产品逻辑图（Day3 下午上卡）、成果：测试数据（Day4 下午上卡）、成果：原型v4.0（Day5 下午上卡）、结营证书+项目档案（Day6 下午上卡）、AI商业认知建立（Day1 晚）、产品原型v1.0（Day3 晚）
  - 橙色标签（评审记录）：评审记录（Day2 晚 导师评审项目方向）、评审记录（Day4 晚 产品评审）、评审记录（Day5 晚 路演演练）
  - 紫色标签：开发方案+技术路径（Day3 下午 MVP AI开发实战）
  - Day6 下午下卡「家长结营交接；有序返程」无标签
- 灰色斜体括注（非任务卡片）：Day1 上午「(抵达营地 / 入营交接)」、Day6 晚上「(营地结束)」
- 时间列共 7 个时段标签：9:30|12:00、12:00|14:00、14:00|17:30、17:30|19:00、19:00|21:00、21:30、22:00；营期共 6 天。
