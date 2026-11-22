# 011 - Course Outline（课程基本信息表 / 中英文双语课程大纲表单）

## Tables

### Table 1: Course Outline
- 来源: files/images/011.jpg
- 表头行数: 1（第 0 行「课程基本信息（Course Information）」为横跨全部 6 列的表头行；其余为「字段名 + 字段值」表单行，字段名列固定在 col 0。按最细一层算共 6 列）
- 合并说明：
  - 列边界（按像素实测）：x = 90 / 222 / 282 / 358 / 420 / 502 / 562 → col 0 字段名、col 1 trial、col 2 学时、col 3 48、col 4 学分、col 5 3
  - 第 0 行 colspan=6；第 12 行（脚注行）colspan=6
  - 第 2 行「课程名称（Course Name）」字段名 rowspan=2，其右侧中文行 / 英文行各为 colspan=5
  - 第 3–8 行、第 10–11 行的值格均为 colspan=5
  - 第 9 行为唯一的四段行：授课教师（col 0）｜韦朝春（col 1–2，colspan=2）｜课程网址（col 3）｜空值（col 4–5，colspan=2）
  - 第 10、11 行的「*课程简介（Description）」字段名是两格独立单元（y=470 处横线贯穿字段名列，非 rowspan 合并）

```json
{"row_count": 13, "col_count": 6, "cells": [
{"text": "课程基本信息（Course Information）", "row": 0, "col": 0, "rowspan": 1, "colspan": 6},
{"text": "课程代码（Course Code）", "row": 1, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "trial", "row": 1, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "学时（Credit Hours）", "row": 1, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "48", "row": 1, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "学分（Credits）", "row": 1, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "3", "row": 1, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "课程名称（Course Name）", "row": 2, "col": 0, "rowspan": 2, "colspan": 1},
{"text": "中文：生物信息学算法原理", "row": 2, "col": 1, "rowspan": 1, "colspan": 5},
{"text": "英文：Algorithms in computational biology", "row": 3, "col": 1, "rowspan": 1, "colspan": 5},
{"text": "课程性质（Course Type）", "row": 4, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "培养计划课程", "row": 4, "col": 1, "rowspan": 1, "colspan": 5},
{"text": "授课对象（Target Audience）", "row": 5, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "", "row": 5, "col": 1, "rowspan": 1, "colspan": 5},
{"text": "授课语言（Language of Instruction）", "row": 6, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "双语/全英文（Chinese or English）", "row": 6, "col": 1, "rowspan": 1, "colspan": 5},
{"text": "开课院系（School）", "row": 7, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "生命科学技术学院（School of Life Sciences and Biotechnology）", "row": 7, "col": 1, "rowspan": 1, "colspan": 5},
{"text": "先修课程（Prerequisite）", "row": 8, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "概率统计（Probability and Statistics）", "row": 8, "col": 1, "rowspan": 1, "colspan": 5},
{"text": "授课教师（Teacher）", "row": 9, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "韦朝春", "row": 9, "col": 1, "rowspan": 1, "colspan": 2},
{"text": "课程网址（Course Webpage）", "row": 9, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "", "row": 9, "col": 4, "rowspan": 1, "colspan": 2},
{"text": "*课程简介（Description）", "row": 10, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "本课程主要介绍生物学数据处理分析中的各种算法原理包括动态规划隐马尔可夫模型等各方面的内容通过学习上述较为成熟的模式识别和统计模型培养在生命科学研究中的理性思维的习惯和定量分析的能力开阔视野在一个较高的层面上提升科学素养和解决实际问题的能力。中文版（需概括描述课程目标）", "row": 10, "col": 1, "rowspan": 1, "colspan": 5},
{"text": "*课程简介（Description）", "row": 11, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "This course will give a systematic introduction about algorithms in computational biology, including dynamic programming, Hidden markov models and other algorithms. It is our objective that students who take this course will be able to analyze and model biological problems using mathematical knowledge and various machine learning tools.（所有课程必须填写英文版内容含概括描述的课程目标）", "row": 11, "col": 1, "rowspan": 1, "colspan": 5},
{"text": "课程教学大纲（Course syllabus）以下内容根据所选语言显示需必填表格不同：如为中文授课，对应英文框为非必填项；如为外文授课，必填中文英文相对应的两部分内容；小语种课程可选填对应语言；系统开发时会有中英文对应的两部分内容）", "row": 12, "col": 0, "rowspan": 1, "colspan": 6}
]}
```

## 其他文字
- 页面主标题（hint 对应，位于表格上方居中）：`Course Outline`；其上方另有一行中文标题，因字体缺字全部渲染为方框（tofu），无法辨认。
- 语言组合：中文 + 英文双语对照（每个字段名均为「中文（English）」形式，字段值亦中英文并列）。
- 主表可见列数：6。最左侧字段名依次为 课程代码 / 课程名称 / 课程性质 / 授课对象 / 授课语言 / 开课院系 / 先修课程 / 授课教师 / *课程简介 / 课程教学大纲；最右侧字段名为 学分（Credits）。
- 字段值一览（供题目直接取用）：课程代码 = trial；学时 = 48；学分 = 3；课程名称 = 生物信息学算法原理 / Algorithms in computational biology；课程性质（课程类型）= 培养计划课程；授课对象 = 空；授课语言 = 双语/全英文（Chinese or English）；开课院系 = 生命科学技术学院（School of Life Sciences and Biotechnology）；先修课程 = 概率统计（Probability and Statistics）；授课教师 = 韦朝春；课程网址 = 空。
- 脚注：表格最后一行（第 12 行）为「课程教学大纲（Course syllabus）……」说明性文字，横跨整表；带 `*` 前缀的「*课程简介（Description）」表示必填项。
- 数字格式：学时 48、学分 3 均为整数，无千分位逗号。
- 该表为「字段名—字段值」型表单，无多级表头（仅第 0 行为跨列总标题）。
