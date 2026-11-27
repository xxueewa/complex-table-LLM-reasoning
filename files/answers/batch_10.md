# 批次 10：文档 049, 051, 052, 053, 054


## 文档 049（源表见 files/extract_result/049extract.md）
可用表：Table 1: 商品信息区（商品名称 / 商品品牌 / 面料 / 洗涤建议 / 商品介绍） | Table 2: 商品数据区（尺码表 + 单位注）

Q469 [extract/string]
  问：该表第一行的标题是什么？

Q470 [extract/string]
  问：该表主要使用哪种语言或语言组合？

Q471 [extract/number]
  问：请给出该表可见主表的列数；如果图片基本为空则填写 0。

Q472 [extract/string]
  问：该表最左侧的表头或字段名是什么？

Q473 [extract/string]
  问：该表最右侧的表头或字段名是什么？

Q474 [extract/string]
  问：请提取“商品品牌”对应的值。

Q475 [extract/string]
  问：请提取“面料”对应的值。

Q476 [extract/string]
  问：请提取“产地1”对应的值。

Q477 [extract/string]
  问：请提取“产地2”对应的值。

Q478 [thinking/json_array]
  问：请按表中顺序列出以下字段的答案：洗涤建议、尺码 XL 衣长、尺码 M 胸围、XL 适合身高。

## 文档 051（源表见 files/extract_result/051extract.md）
可用表：Table 1: 报关单表头（上部表单区） | Table 2: 出口商品明细表 | Table 3: 底部确认栏与申报单位/海关批注栏

Q479 [extract/string]
  问：最后一个表格的表头是什么？

Q480 [extract/string]
  问：该表主要使用哪种语言或语言组合？

Q481 [extract/number]
  问：请给出该表可见主表的列数；如果图片基本为空则填写 0。

Q482 [extract/string]
  问：该表最左侧的表头或字段名是什么？

Q483 [extract/string]
  问：该表最右侧的表头或字段名是什么？

Q484 [extract/string]
  问：请提取“是否含二维码/图标”对应的值。

Q485 [extract/string]
  问：请提取“是否含明细行”对应的值。

Q486 [extract/string]
  问：请提取“是否含合计区”对应的值。

Q487 [extract/string]
  问：请提取“是否横向拍摄”对应的值。

Q488 [thinking/json_array]
  问：请按表中顺序列出以下字段的答案：是否含税率列、是否含日期字段、是否含签章栏。

## 文档 052（源表见 files/extract_result/052extract.md）
可用表：Table 1: 报关单表头信息栏 | Table 2: 商品明细表（可见主表，9 列） | Table 3: 报关人员申报与海关批注栏

Q489 [extract/json_array]
  问：两种机器的名称及型号是什么？

Q490 [extract/string]
  问：该表主要使用哪种语言或语言组合？

Q491 [extract/number]
  问：请给出该表可见主表的列数；如果图片基本为空则填写 0。

Q492 [extract/string]
  问：该表最左侧的表头或字段名是什么？

Q493 [extract/string]
  问：该表最右侧的表头或字段名是什么？

Q494 [extract/string]
  问：请提取“是否含审核/签字栏”对应的值。

Q495 [extract/string]
  问：请提取“是否含物料编码”对应的值。

Q496 [extract/string]
  问：请提取“是否含规格型号”对应的值。

Q497 [extract/string]
  问：请提取“是否含数量列”对应的值。

Q498 [thinking/json_array]
  问：请按表中顺序列出以下字段的答案：是否含单价列、是否含金额列、是否含多行明细、是否横向拍摄。

## 文档 053（源表见 files/extract_result/053extract.md）
可用表：Table 1: Nutrition Facts

Q499 [extract/string] hint="Nutrition Facts"
  问：该文件中主表或主区域的标题是什么？

Q500 [extract/string] hint="Nutrition Facts"
  问：该表主要使用哪种语言或语言组合？

Q501 [extract/number] hint="Nutrition Facts"
  问：请给出该表可见主表的列数；如果图片基本为空则填写 0。

Q502 [extract/string] hint="Nutrition Facts"
  问：该表最左侧的表头或字段名是什么？

Q503 [extract/string] hint="Nutrition Facts"
  问：该表最右侧的表头或字段名是什么？

Q504 [extract/string] hint="Nutrition Facts"
  问：请提取“Serving Size”对应的值。

Q505 [extract/string] hint="Nutrition Facts"
  问：请提取“Servings Per Container”对应的值。

Q506 [extract/number] hint="Nutrition Facts"
  问：请提取“Calories”对应的值。

Q507 [extract/string] hint="Nutrition Facts"
  问：请提取“Total Fat”对应的值。

Q508 [thinking/json_array] hint="Nutrition Facts"
  问：请按表中顺序列出以下字段的答案：Sodium、Total Carbohydrate、Sugars、Protein。

## 文档 054（源表见 files/extract_result/054extract.md）
可用表：Table 1: Voeding / Nutrition

Q509 [extract/string] hint="Voeding / Nutrition"
  问：该文件中主表或主区域的标题是什么？

Q510 [extract/string] hint="Voeding / Nutrition"
  问：该表主要使用哪种语言或语言组合？

Q511 [extract/number] hint="Voeding / Nutrition"
  问：请给出该表可见主表的列数；如果图片基本为空则填写 0。

Q512 [extract/string] hint="Voeding / Nutrition"
  问：该表最左侧的表头或字段名是什么？

Q513 [extract/string] hint="Voeding / Nutrition"
  问：该表最右侧的表头或字段名是什么？

Q514 [extract/string] hint="Voeding / Nutrition"
  问：请提取“Energy 100g”对应的值。

Q515 [extract/string] hint="Voeding / Nutrition"
  问：请提取“Energy 125g”对应的值。

Q516 [extract/string] hint="Voeding / Nutrition"
  问：请提取“Fat 100g”对应的值。

Q517 [extract/string] hint="Voeding / Nutrition"
  问：请提取“Carbohydrates 100g”对应的值。

Q518 [thinking/json_array] hint="Voeding / Nutrition"
  问：请按表中顺序列出以下字段的答案：Carbohydrates 125g、Proteins 100g、Proteins 125g、Salt 100g。
