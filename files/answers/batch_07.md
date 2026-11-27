# 批次 7：文档 033, 034, 035, 036, 037


## 文档 033（源表见 files/extract_result/033extract.md）
可用表：Table 1: 不动产权信息表

Q319 [extract/number] hint="不动产权信息表"
  问：房产面积是多少？

Q320 [extract/string] hint="不动产权信息表"
  问：该表主要使用哪种语言或语言组合？

Q321 [extract/number] hint="不动产权信息表"
  问：请给出该表可见主表的列数；如果图片基本为空则填写 0。

Q322 [extract/string] hint="不动产权信息表"
  问：该表最左侧的表头或字段名是什么？

Q323 [extract/string] hint="不动产权信息表"
  问：该表最下侧的表头或字段名是什么？

Q324 [extract/string] hint="不动产权信息表"
  问：请提取“共有情况”对应的值。

Q325 [extract/string] hint="不动产权信息表"
  问：请提取“权利类型”对应的值。

Q326 [extract/string] hint="不动产权信息表"
  问：请提取“权利性质”对应的值。

Q327 [extract/string] hint="不动产权信息表"
  问：请提取“用途”对应的值。

Q328 [thinking/json_array] hint="不动产权信息表"
  问：请按表中顺序列出以下字段的答案：共有宗地面积、房屋建筑面积、使用期限、表格方向。

## 文档 034（源表见 files/extract_result/034extract.md）
可用表：Table 1: 员工基本信息（顶部主表） | Table 2: 联系方式 | Table 3: 家庭成员 | Table 4: 任职信息 | Table 5: 任职记录

Q329 [extract/string] hint="员工工作信息表"
  问：该文件中主表或主区域的标题是什么？

Q330 [extract/string] hint="员工工作信息表"
  问：该表主要使用哪种语言或语言组合？

Q331 [extract/number] hint="员工工作信息表"
  问：请给出该表可见主表的列数；如果图片基本为空则填写 0。

Q332 [extract/string] hint="员工工作信息表"
  问：该表最左侧的表头或字段名是什么？

Q333 [extract/string] hint="员工工作信息表"
  问：该表最右侧的表头或字段名是什么？

Q334 [extract/string] hint="员工工作信息表"
  问：请提取“姓名”对应的值。

Q335 [extract/string] hint="员工工作信息表"
  问：请提取“姓名拼音”对应的值。

Q336 [extract/string] hint="员工工作信息表"
  问：请提取“性别”对应的值。

Q337 [extract/string] hint="员工工作信息表"
  问：请提取“出生日期”对应的值。

Q338 [thinking/json_array] hint="员工工作信息表"
  问：请按表中顺序列出以下字段的答案：手机、电子邮件、入职公司、职级。

## 文档 035（源表见 files/extract_result/035extract.md）
可用表：Table 1: Markup format comparison

Q339 [thinking/string] hint="Markup format comparison"
  问：那种工具的功能最多？

Q340 [extract/string] hint="Markup format comparison"
  问：该表主要使用哪种语言或语言组合？

Q341 [extract/number] hint="Markup format comparison"
  问：请给出该表可见主表的列数；如果图片基本为空则填写 0。

Q342 [extract/string] hint="Markup format comparison"
  问：该表最左侧的表头或字段名是什么？

Q343 [extract/string] hint="Markup format comparison"
  问：该表最右侧的表头或字段名是什么？

Q344 [extract/number] hint="Markup format comparison"
  问：请提取“Concise and readable 支持数”对应的值。

Q345 [extract/string] hint="Markup format comparison"
  问：请提取“Full document control 不支持工具”对应的值。

Q346 [extract/string] hint="Markup format comparison"
  问：请提取“LaTeX Scripting”对应的值。

Q347 [extract/string] hint="Markup format comparison"
  问：请提取“Typst Static site export”对应的值。

Q348 [thinking/json_array] hint="Markup format comparison"
  问：请按表中顺序列出以下字段的答案：MDX Book/article export、Quarkdown Targets、AsciiDoc Targets、MDX Targets。

## 文档 036（源表见 files/extract_result/036extract.md）
可用表：Table 1: 报关单表头信息区 | Table 2: 商品明细表（项号 / 商品编号 / …） | Table 3: 报关人员 / 申明区（表格底部一行）

Q349 [extract/string]
  问：出关的城市是哪个？

Q350 [extract/string]
  问：该表主要使用哪种语言或语言组合？

Q351 [extract/number]
  问：请给出该表可见主表的列数；如果图片基本为空则填写 0。

Q352 [extract/string]
  问：该表最左侧的表头或字段名是什么？

Q353 [extract/string]
  问：该表最右侧的表头或字段名是什么？

Q354 [extract/number]
  问：手写批注的值是什么？

Q355 [extract/string]
  问：请提取“是否含手写批注”对应的值。

Q356 [extract/string]
  问：请提取“是否含多级表头”对应的值。

Q357 [extract/string]
  问：商品编号是什么？

Q358 [thinking/json_array]
  问：请按表中顺序列出以下字段的答案：是否横向拍摄、是否含金额列、是否含订单号字段、是否含明细行。

## 文档 037（源表见 files/extract_result/037extract.md）
可用表：Table 1: 课程表

Q359 [extract/string] hint="课程表"
  问：该文件中主表或主区域的标题是什么？

Q360 [extract/string] hint="课程表"
  问：该表主要使用哪种语言或语言组合？

Q361 [extract/number] hint="课程表"
  问：请给出该表可见主表的列数；如果图片基本为空则填写 0。

Q362 [extract/string] hint="课程表"
  问：该表最左侧的表头或字段名是什么？

Q363 [extract/string] hint="课程表"
  问：该表最右侧的表头或字段名是什么？

Q364 [extract/string] hint="课程表"
  问：请提取“周一第一节”对应的值。

Q365 [extract/string] hint="课程表"
  问：请提取“周二第一节”对应的值。

Q366 [extract/string] hint="课程表"
  问：请提取“周五第一节”对应的值。

Q367 [extract/string] hint="课程表"
  问：请提取“周一第三节”对应的值。

Q368 [thinking/json_array] hint="课程表"
  问：请按表中顺序列出以下字段的答案：周三第三节、周四第六节、上午节数、下午节数。
