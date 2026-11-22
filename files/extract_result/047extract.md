# 047 - 个人简历表（雅资 / 园林设计师，中文表单式简历）

## Tables

### Table 1: 基本信息（主表，第 1-5 行）
- 来源: files/images/047.jpg
- 表头行数: 0（该表无独立表头行，为「字段名 | 取值」交替的表单结构；奇数列 0/2/4/6 为字段名，偶数列 1/3/5/7 为取值）
- 可见主表列数: 9（Q451，按最细一层：姓名/雅资/性别/男/民族/汉/出生日期/1992.5 + 最右侧一列空白照片栏）
- 最左侧表头: 姓名（Q452）；最右侧表头: 出生日期（Q453；其右侧为取值列 1992.5，再右侧 x≈562-658 为一列无任何文字的空白照片栏，rowspan=4）
- 说明: 第 3 行「1534914xxxx」跨 3 个最细列，「wenyaword@qq.com」跨 3 个最细列；第 4 行「园林设计师」跨 8 列。

```json
{"row_count": 5, "col_count": 9, "cells": [
{"text": "姓名", "row": 0, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "雅资", "row": 0, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "性别", "row": 0, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "男", "row": 0, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "民族", "row": 0, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "汉", "row": 0, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "出生日期", "row": 0, "col": 6, "rowspan": 1, "colspan": 1},
{"text": "1992.5", "row": 0, "col": 7, "rowspan": 1, "colspan": 1},
{"text": "", "row": 0, "col": 8, "rowspan": 4, "colspan": 1},
{"text": "身高", "row": 1, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "175cm", "row": 1, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "体重", "row": 1, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "62kg", "row": 1, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "籍贯", "row": 1, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "湖北", "row": 1, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "健康状况", "row": 1, "col": 6, "rowspan": 1, "colspan": 1},
{"text": "良好", "row": 1, "col": 7, "rowspan": 1, "colspan": 1},
{"text": "专业", "row": 2, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "环艺设计", "row": 2, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "学历", "row": 2, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "专科", "row": 2, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "毕业院校", "row": 2, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "三峡大学", "row": 2, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "政治面貌", "row": 2, "col": 6, "rowspan": 1, "colspan": 1},
{"text": "团员", "row": 2, "col": 7, "rowspan": 1, "colspan": 1},
{"text": "联系电话", "row": 3, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "1534914xxxx", "row": 3, "col": 1, "rowspan": 1, "colspan": 3},
{"text": "E-mail", "row": 3, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "wenyaword@qq.com", "row": 3, "col": 5, "rowspan": 1, "colspan": 3},
{"text": "求职意向", "row": 4, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "园林设计师", "row": 4, "col": 1, "rowspan": 1, "colspan": 8}
]}
```

### Table 2: (一)基本技能
- 来源: files/images/047.jpg
- 表头行数: 0（第 0 行为绿色底纹的小节标题，跨全部 4 列；正文为「字段名 | 取值 | 字段名 | 取值」结构）

```json
{"row_count": 5, "col_count": 4, "cells": [
{"text": "(一)基本技能", "row": 0, "col": 0, "rowspan": 1, "colspan": 4},
{"text": "普通话", "row": 1, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "二级甲等", "row": 1, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "英语", "row": 1, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "四级", "row": 1, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "计算机水平", "row": 2, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "二级", "row": 2, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "是否有驾照", "row": 2, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "有", "row": 2, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "其他技能", "row": 3, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "PS、CAD 软件", "row": 3, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "特长、爱好", "row": 3, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "游泳", "row": 3, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "获得证书", "row": 4, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "Adobe 中国认证设计师", "row": 4, "col": 1, "rowspan": 1, "colspan": 3}
]}
```

### Table 3: (二)教育情况
- 来源: files/images/047.jpg
- 表头行数: 2（第 0 行为小节标题跨 3 列；第 1 行为列名 起止时间 / 学校全称 / 所学专业）；第 4 行为整行空白行

```json
{"row_count": 5, "col_count": 3, "cells": [
{"text": "(二)教育情况", "row": 0, "col": 0, "rowspan": 1, "colspan": 3},
{"text": "起止时间", "row": 1, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "学校全称", "row": 1, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "所学专业", "row": 1, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "2012-2016", "row": 2, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "三峡大学", "row": 2, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "环境与艺术设计", "row": 2, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "2009-2012", "row": 3, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "长阳一中", "row": 3, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "", "row": 3, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "", "row": 4, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "", "row": 4, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "", "row": 4, "col": 2, "rowspan": 1, "colspan": 1}
]}
```

### Table 4: (三)实习经历
- 来源: files/images/047.jpg
- 表头行数: 2（第 0 行为小节标题跨 4 列；第 1 行为列名 起止时间 / 工作单位 / 职务 / 主要职责）；第 4 行为整行空白行

```json
{"row_count": 5, "col_count": 4, "cells": [
{"text": "(三)实习经历", "row": 0, "col": 0, "rowspan": 1, "colspan": 4},
{"text": "起止时间", "row": 1, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "工作单位", "row": 1, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "职务", "row": 1, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "主要职责", "row": 1, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "2014.04-2015.06", "row": 2, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "杭州科技有限公司", "row": 2, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "售前经理", "row": 2, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "负责公司线上资源的销售工作", "row": 2, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "2012.3-2012.10", "row": 3, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "武汉金地建设公司", "row": 3, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "测绘实习", "row": 3, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "对古建筑进行测绘，了解构造结构", "row": 3, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "", "row": 4, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "", "row": 4, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "", "row": 4, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "", "row": 4, "col": 3, "rowspan": 1, "colspan": 1}
]}
```

### Table 5: (四)其他
- 来源: files/images/047.jpg
- 表头行数: 1（第 0 行为小节标题跨 2 列；正文为「字段名 | 内容」两列）

```json
{"row_count": 3, "col_count": 2, "cells": [
{"text": "(四)其他", "row": 0, "col": 0, "rowspan": 1, "colspan": 2},
{"text": "获奖情况", "row": 1, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "院三等奖学金、学校十大歌手第三名", "row": 1, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "自我评价", "row": 2, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "本人性格开朗，兴趣广泛，适应能力强，在工作实践中吃苦耐劳，上手快。", "row": 2, "col": 1, "rowspan": 1, "colspan": 1}
]}
```

## 其他文字
- 语言：中文为主，夹杂英文与数字（E-mail、PS、CAD、Adobe、2012-2016 等）（Q450）。
- 全文由 5 个小节组成，小节标题依次为 (一)基本技能、(二)教育情况、(三)实习经历、(四)其他，均为绿色底纹整行。
- 字段取值对照（供 Q454-Q458）：姓名 = 雅资；性别 = 男；出生日期 = 1992.5；籍贯 = 湖北；学历 = 专科；毕业院校 = 三峡大学；联系电话 = 1534914xxxx；求职意向 = 园林设计师。
- Q449（联系电话有几位是加密的）：Table 1 第 3 行「1534914xxxx」末尾 4 个字符为 x，即 4 位被隐去 → 4。
