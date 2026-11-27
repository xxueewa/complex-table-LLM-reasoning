# 批次 8：文档 038, 039, 040, 041, 043


## 文档 038（源表见 files/extract_result/038extract.md）
可用表：Table 1: 主表——试验因素与水平表（Factor / Levels） | Table 2: Table 1 的扁平化（带行号、表头拆行）呈现版本 | Table 3: HCM 吸附剂比表面积、孔容与粒径表 | Table 4: Table 3 的扁平化（带行号）呈现版本

Q369 [extract/string]
  问：x3对应的因子名称是什么？

Q370 [extract/string]
  问：该表主要使用哪种语言或语言组合？

Q371 [extract/number]
  问：请给出该表可见主表的列数；如果图片基本为空则填写 0。

Q372 [extract/string]
  问：该表最左侧的表头或字段名是什么？

Q373 [extract/string]
  问：该表最右侧的表头或字段名是什么？

Q374 [extract/string]
  问：请提取“Temperature levels”对应的值。

Q375 [extract/string]
  问：请提取“pH levels”对应的值。

Q376 [extract/string]
  问：请提取“Initial dye concentration levels”对应的值。

Q377 [extract/string]
  问：请提取“Mesh size levels”对应的值。

Q378 [thinking/json_array]
  问：请按表中顺序列出以下字段的答案：HCMRM total pore volume、HCMRM average particle size、编码列名、设计因素数量。

## 文档 039（源表见 files/extract_result/039extract.md）
可用表：Table 1: 变量对「EQ-5D health utility score self-assessed current health state」与「Utility decrement associated with moderate AD health state」的系数与 Bootstrap 标准误

Q379 [extract/string]
  问：随着收入从 $20-40K 增加到 $80K+，其对“自我评估当前健康状况”的正面影响（系数）呈现持续下降的趋势，是否正确

Q380 [extract/string]
  问：该表主要使用哪种语言或语言组合？

Q381 [extract/number]
  问：请给出该表可见主表的列数；如果图片基本为空则填写 0。

Q382 [extract/string]
  问：该表最左侧的表头或字段名是什么？

Q383 [extract/string]
  问：该表最右侧的表头或字段名是什么？

Q384 [extract/string]
  问：请提取“Age utility coefficient”对应的值。

Q385 [extract/number]
  问：请提取“Gender female coefficient”对应的值。

Q386 [extract/number]
  问：请提取“Income $60K to $80K coefficient”对应的值。

Q387 [extract/string]
  问：“自我评估当前健康状况”的正面系数最高的收入群体是？

Q388 [thinking/json_array]
  问：请按表中顺序列出以下字段的答案：Multiple R-squared、Adjusted R-squared。

## 文档 040（源表见 files/extract_result/040extract.md）
可用表：Table 1: 分类变量比较（人数与百分比） | Table 2: 连续变量比较（均值与标准差）

Q389 [extract/number]
  问：current smoker 的 control n 对应的值是什么？

Q390 [extract/string]
  问：该表主要使用哪种语言或语言组合？

Q391 [extract/number]
  问：请给出该表可见主表的列数；如果图片基本为空则填写 0。

Q392 [extract/string]
  问：该表最左侧的表头或字段名是什么？

Q393 [extract/string]
  问：该表最右侧的表头或字段名是什么？

Q394 [extract/number]
  问：请提取“Control N”对应的值。

Q395 [extract/number]
  问：请提取“Case N”对应的值。

Q396 [extract/number]
  问：请提取“Women control count”对应的值。

Q397 [extract/number]
  问：请提取“Women case count”对应的值。

Q398 [thinking/json_array]
  问：请按表中顺序列出以下字段的答案：Current smoker control percent、Current smoker case percent、Age mean control、Age mean case。

## 文档 041（源表见 files/extract_result/041extract.md）
可用表：Table 1: Contact area (cm²) 与 Maximum force (N)（图上半部分） | Table 2: Peak pressure (kPa) 与 Maximum mean pressure (kPa)（图下半部分）

Q399 [extract/string]
  问：年轻人的 total contact area，A，B, C 哪组最大？

Q400 [extract/string]
  问：该表主要使用哪种语言或语言组合？

Q401 [extract/number]
  问：请给出该表可见主表的列数；如果图片基本为空则填写 0。

Q402 [extract/string]
  问：该表最左侧的表头或字段名是什么？

Q403 [extract/string]
  问：该表最右侧的表头或字段名是什么？

Q404 [extract/string]
  问：请提取“Young total contact area A”对应的值。

Q405 [extract/string]
  问：请提取“Young total contact area B”对应的值。

Q406 [extract/string]
  问：请提取“Elderly total maximum force A”对应的值。

Q407 [extract/string]
  问：请提取“Young total peak pressure A”对应的值。

Q408 [thinking/json_array]
  问：请按表中顺序列出以下字段的答案：Elderly total peak pressure C、分组数量、面罩类别数量、指标区块数量。

## 文档 043（源表见 files/extract_result/043extract.md）
可用表：Table 1: 能力分类表

Q409 [extract/json_array] hint="能力分类表"
  问：应用能力包括哪几种？

Q410 [extract/string] hint="能力分类表"
  问：该表主要使用哪种语言或语言组合？

Q411 [extract/number] hint="能力分类表"
  问：请给出该表可见主表的列数；如果图片基本为空则填写 0。

Q412 [extract/string] hint="能力分类表"
  问：该表最左侧的表头或字段名是什么？

Q413 [extract/string] hint="能力分类表"
  问：该表最右侧的表头或字段名是什么？

Q414 [extract/number] hint="能力分类表"
  问：请提取“一级分类数量”对应的值。

Q415 [extract/string] hint="能力分类表"
  问：请提取“产品能力下一级”对应的值。

Q416 [extract/string] hint="能力分类表"
  问：请提取“应用能力下一级之一”对应的值。

Q417 [extract/string] hint="能力分类表"
  问：请提取“生态能力下一级”对应的值。

Q418 [thinking/json_array] hint="能力分类表"
  问：请按表中顺序列出以下字段的答案：工具平台能力二级之一、开发性二级说明之二、应用广度二级说明。
