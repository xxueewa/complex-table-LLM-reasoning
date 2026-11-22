# 034 - 员工信息表（打印日期：2024-09-18）

## Tables

### Table 1: 员工基本信息（顶部主表）
- 来源: files/images/034.png 顶部（y≈99–338）
- 表头行数: 0（该表为「字段名 / 字段值」交替的登记式表格，字段名分布在 col 0 与 col 2，无独立表头行）
- 规模: row_count=8, col_count=5
- 说明: 列边界 x = 50 / 164 / 352 / 433 / 516 / 691，故最细一层为 5 列；col 4 为 3D 头像照片单元格，跨 row 0–5（rowspan=6），照片内无文字，text 记为空字符串。row 3–5 的值横跨 col 1–3（colspan=3）；row 6–7 的第二个值横跨 col 3–4（colspan=2）。

```json
{"row_count": 8, "col_count": 5, "cells": [{"text": "姓名", "row": 0, "col": 0, "rowspan": 1, "colspan": 1}, {"text": "王嵩", "row": 0, "col": 1, "rowspan": 1, "colspan": 1}, {"text": "姓名拼音", "row": 0, "col": 2, "rowspan": 1, "colspan": 1}, {"text": "WS WANG SONG", "row": 0, "col": 3, "rowspan": 1, "colspan": 1}, {"text": "", "row": 0, "col": 4, "rowspan": 6, "colspan": 1}, {"text": "身份证号", "row": 1, "col": 0, "rowspan": 1, "colspan": 1}, {"text": "", "row": 1, "col": 1, "rowspan": 1, "colspan": 1}, {"text": "性别", "row": 1, "col": 2, "rowspan": 1, "colspan": 1}, {"text": "男", "row": 1, "col": 3, "rowspan": 1, "colspan": 1}, {"text": "国籍", "row": 2, "col": 0, "rowspan": 1, "colspan": 1}, {"text": "中华人民共和国", "row": 2, "col": 1, "rowspan": 1, "colspan": 1}, {"text": "民族", "row": 2, "col": 2, "rowspan": 1, "colspan": 1}, {"text": "汉族", "row": 2, "col": 3, "rowspan": 1, "colspan": 1}, {"text": "籍贯", "row": 3, "col": 0, "rowspan": 1, "colspan": 1}, {"text": "上海市 市辖区 徐汇区", "row": 3, "col": 1, "rowspan": 1, "colspan": 3}, {"text": "现居住地址", "row": 4, "col": 0, "rowspan": 1, "colspan": 1}, {"text": "杭州市萧山区创客空间大厦1幢310", "row": 4, "col": 1, "rowspan": 1, "colspan": 3}, {"text": "家乡地址", "row": 5, "col": 0, "rowspan": 1, "colspan": 1}, {"text": "湖南省长沙市", "row": 5, "col": 1, "rowspan": 1, "colspan": 3}, {"text": "政治面貌", "row": 6, "col": 0, "rowspan": 1, "colspan": 1}, {"text": "群众", "row": 6, "col": 1, "rowspan": 1, "colspan": 1}, {"text": "出生日期", "row": 6, "col": 2, "rowspan": 1, "colspan": 1}, {"text": "2000-04-03", "row": 6, "col": 3, "rowspan": 1, "colspan": 2}, {"text": "婚姻状况", "row": 7, "col": 0, "rowspan": 1, "colspan": 1}, {"text": "未婚", "row": 7, "col": 1, "rowspan": 1, "colspan": 1}, {"text": "", "row": 7, "col": 2, "rowspan": 1, "colspan": 1}, {"text": "", "row": 7, "col": 3, "rowspan": 1, "colspan": 2}]}
```

网格自检：8×5=40 个位置全部覆盖，无重叠无空洞（头像单元格占 col4 的 row0–5 共 6 格；row3–5 的 colspan=3 各占 3 格；row6–7 的 colspan=2 各占 2 格）。

### Table 2: 联系方式
- 来源: files/images/034.png（y≈376–466），区块标题「联系方式」
- 表头行数: 0（字段名在 col 0 与 col 2，值为 col 1 与 col 3；列边界 x = 50 / 164 / 352 / 433 / 690，共 4 列）
- 规模: row_count=3, col_count=4

```json
{"row_count": 3, "col_count": 4, "cells": [{"text": "手机", "row": 0, "col": 0, "rowspan": 1, "colspan": 1}, {"text": "13902167523", "row": 0, "col": 1, "rowspan": 1, "colspan": 1}, {"text": "电子邮件", "row": 0, "col": 2, "rowspan": 1, "colspan": 1}, {"text": "wangsong@wuyuan.com", "row": 0, "col": 3, "rowspan": 1, "colspan": 1}, {"text": "紧急联系人", "row": 1, "col": 0, "rowspan": 1, "colspan": 1}, {"text": "毛志清", "row": 1, "col": 1, "rowspan": 1, "colspan": 1}, {"text": "紧急联系电话", "row": 1, "col": 2, "rowspan": 1, "colspan": 1}, {"text": "15359329203", "row": 1, "col": 3, "rowspan": 1, "colspan": 1}, {"text": "固定电话", "row": 2, "col": 0, "rowspan": 1, "colspan": 1}, {"text": "021-78910120", "row": 2, "col": 1, "rowspan": 1, "colspan": 1}, {"text": "微信", "row": 2, "col": 2, "rowspan": 1, "colspan": 1}, {"text": "adrew_wang", "row": 2, "col": 3, "rowspan": 1, "colspan": 1}]}
```

网格自检：3×4=12 格，全部为 1×1 单元格，无重叠无空洞。

### Table 3: 家庭成员
- 来源: files/images/034.png（y≈496–587），区块标题「家庭成员」
- 表头行数: 1（前 1 行为表头；无二级合并；列边界 x = 50 / 125 / 200 / 313 / 501 / 690，共 5 列）
- 规模: row_count=3, col_count=5

```json
{"row_count": 3, "col_count": 5, "cells": [{"text": "姓名", "row": 0, "col": 0, "rowspan": 1, "colspan": 1}, {"text": "关系", "row": 0, "col": 1, "rowspan": 1, "colspan": 1}, {"text": "联系方式", "row": 0, "col": 2, "rowspan": 1, "colspan": 1}, {"text": "任职单位", "row": 0, "col": 3, "rowspan": 1, "colspan": 1}, {"text": "从事职业", "row": 0, "col": 4, "rowspan": 1, "colspan": 1}, {"text": "李祥", "row": 1, "col": 0, "rowspan": 1, "colspan": 1}, {"text": "父亲", "row": 1, "col": 1, "rowspan": 1, "colspan": 1}, {"text": "13184342557", "row": 1, "col": 2, "rowspan": 1, "colspan": 1}, {"text": "", "row": 1, "col": 3, "rowspan": 1, "colspan": 1}, {"text": "", "row": 1, "col": 4, "rowspan": 1, "colspan": 1}, {"text": "王乐英", "row": 2, "col": 0, "rowspan": 1, "colspan": 1}, {"text": "母亲", "row": 2, "col": 1, "rowspan": 1, "colspan": 1}, {"text": "18299834567", "row": 2, "col": 2, "rowspan": 1, "colspan": 1}, {"text": "", "row": 2, "col": 3, "rowspan": 1, "colspan": 1}, {"text": "", "row": 2, "col": 4, "rowspan": 1, "colspan": 1}]}
```

网格自检：3×5=15 格，全部为 1×1 单元格，无重叠无空洞。

### Table 4: 任职信息
- 来源: files/images/034.png（y≈627–865），区块标题「任职信息」
- 表头行数: 0（字段名在 col 0 与 col 2；列边界 x = 50 / 164 / 352 / 433 / 690，共 4 列）
- 规模: row_count=8, col_count=4
- 说明: 最后两行「薪酬方案」「社保和公积金方案」的值单元格横跨 col 1–3（colspan=3）且为空。

```json
{"row_count": 8, "col_count": 4, "cells": [{"text": "工号", "row": 0, "col": 0, "rowspan": 1, "colspan": 1}, {"text": "1", "row": 0, "col": 1, "rowspan": 1, "colspan": 1}, {"text": "入职公司", "row": 0, "col": 2, "rowspan": 1, "colspan": 1}, {"text": "重庆因瀚信息技术有限公司", "row": 0, "col": 3, "rowspan": 1, "colspan": 1}, {"text": "入职日期", "row": 1, "col": 0, "rowspan": 1, "colspan": 1}, {"text": "2016-05-18", "row": 1, "col": 1, "rowspan": 1, "colspan": 1}, {"text": "试用期", "row": 1, "col": 2, "rowspan": 1, "colspan": 1}, {"text": "", "row": 1, "col": 3, "rowspan": 1, "colspan": 1}, {"text": "预期转正日期", "row": 2, "col": 0, "rowspan": 1, "colspan": 1}, {"text": "", "row": 2, "col": 1, "rowspan": 1, "colspan": 1}, {"text": "实际转正日期", "row": 2, "col": 2, "rowspan": 1, "colspan": 1}, {"text": "", "row": 2, "col": 3, "rowspan": 1, "colspan": 1}, {"text": "工作城市", "row": 3, "col": 0, "rowspan": 1, "colspan": 1}, {"text": "重庆", "row": 3, "col": 1, "rowspan": 1, "colspan": 1}, {"text": "工作状态", "row": 3, "col": 2, "rowspan": 1, "colspan": 1}, {"text": "在职", "row": 3, "col": 3, "rowspan": 1, "colspan": 1}, {"text": "所在部门", "row": 4, "col": 0, "rowspan": 1, "colspan": 1}, {"text": "总经理办公室", "row": 4, "col": 1, "rowspan": 1, "colspan": 1}, {"text": "主管", "row": 4, "col": 2, "rowspan": 1, "colspan": 1}, {"text": "", "row": 4, "col": 3, "rowspan": 1, "colspan": 1}, {"text": "职位", "row": 5, "col": 0, "rowspan": 1, "colspan": 1}, {"text": "总经理", "row": 5, "col": 1, "rowspan": 1, "colspan": 1}, {"text": "职级", "row": 5, "col": 2, "rowspan": 1, "colspan": 1}, {"text": "5", "row": 5, "col": 3, "rowspan": 1, "colspan": 1}, {"text": "薪酬方案", "row": 6, "col": 0, "rowspan": 1, "colspan": 1}, {"text": "", "row": 6, "col": 1, "rowspan": 1, "colspan": 3}, {"text": "社保和公积金方案", "row": 7, "col": 0, "rowspan": 1, "colspan": 1}, {"text": "", "row": 7, "col": 1, "rowspan": 1, "colspan": 3}]}
```

网格自检：8×4=32 格，row0–5 每行 4 个 1×1 单元格（24 格），row6–7 各为 1 + colspan3（8 格），合计 32，无重叠无空洞。

### Table 5: 任职记录
- 来源: files/images/034.png（y≈904–1004），区块标题「任职记录」
- 表头行数: 1（前 1 行为表头；无二级合并；列边界 x = 50 / 123 / 196 / 277 / 317 / 426 / 534 / 589 / 690，共 8 列）
- 规模: row_count=3, col_count=8

```json
{"row_count": 3, "col_count": 8, "cells": [{"text": "起始日期", "row": 0, "col": 0, "rowspan": 1, "colspan": 1}, {"text": "结束日期", "row": 0, "col": 1, "rowspan": 1, "colspan": 1}, {"text": "职位", "row": 0, "col": 2, "rowspan": 1, "colspan": 1}, {"text": "职级", "row": 0, "col": 3, "rowspan": 1, "colspan": 1}, {"text": "所在部门", "row": 0, "col": 4, "rowspan": 1, "colspan": 1}, {"text": "所属公司", "row": 0, "col": 5, "rowspan": 1, "colspan": 1}, {"text": "时任主管", "row": 0, "col": 6, "rowspan": 1, "colspan": 1}, {"text": "备注", "row": 0, "col": 7, "rowspan": 1, "colspan": 1}, {"text": "2023-04-02", "row": 1, "col": 0, "rowspan": 1, "colspan": 1}, {"text": "2023-04-02", "row": 1, "col": 1, "rowspan": 1, "colspan": 1}, {"text": "JAVA 工程师", "row": 1, "col": 2, "rowspan": 1, "colspan": 1}, {"text": "5", "row": 1, "col": 3, "rowspan": 1, "colspan": 1}, {"text": "平台技术", "row": 1, "col": 4, "rowspan": 1, "colspan": 1}, {"text": "北京无远文化传媒有限公司", "row": 1, "col": 5, "rowspan": 1, "colspan": 1}, {"text": "马经赋 5", "row": 1, "col": 6, "rowspan": 1, "colspan": 1}, {"text": "", "row": 1, "col": 7, "rowspan": 1, "colspan": 1}, {"text": "2023-04-02", "row": 2, "col": 0, "rowspan": 1, "colspan": 1}, {"text": "2023-04-02", "row": 2, "col": 1, "rowspan": 1, "colspan": 1}, {"text": "前端工程师", "row": 2, "col": 2, "rowspan": 1, "colspan": 1}, {"text": "5", "row": 2, "col": 3, "rowspan": 1, "colspan": 1}, {"text": "预算组", "row": 2, "col": 4, "rowspan": 1, "colspan": 1}, {"text": "重庆因瀚信息技术有限公司", "row": 2, "col": 5, "rowspan": 1, "colspan": 1}, {"text": "虞俊语 365", "row": 2, "col": 6, "rowspan": 1, "colspan": 1}, {"text": "", "row": 2, "col": 7, "rowspan": 1, "colspan": 1}]}
```

网格自检：3×8=24 格，全部为 1×1 单元格，无重叠无空洞。

## 其他文字

- 文档标题（页面顶部居中）：「员工信息表」（前有表单图标）
- 页面右上角：「打印日期：2024-09-18」
- 区块标题（各自独占一行、横跨整行宽度，不计入上表单元格）：「联系方式」（Table 2 上方）、「家庭成员」（Table 3 上方）、「任职信息」（Table 4 上方）、「任职记录」（Table 5 上方）
- Table 1 的 col 4 为一张 3D 卡通男性头像照片（无文字），跨 row 0–5
- 语言：简体中文为主，夹带英文/拼音（如「WS WANG SONG」「wangsong@wuyuan.com」「adrew_wang」「JAVA 工程师」）与阿拉伯数字
- 空白字段（图中确实无内容，按规则填 ""）：身份证号、试用期、预期转正日期、实际转正日期、主管、薪酬方案、社保和公积金方案、家庭成员的任职单位与从事职业、任职记录的备注
- tests.md 的 hint 写作「员工工作信息表」，图中标题实际为「员工信息表」
