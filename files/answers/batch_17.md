# 批次 17：文档 085, 086, 087, 088, 089


## 文档 085（源表见 files/extract_result/085extract.md）
可用表：Table 1: Production and distribution

Q819 [structure/json] hint="Production and distribution"
  问：请恢复 85.png 中“Production and distribution”的表头行结构。
  脚本草稿（仅供参考，可能错）：{"row_count":1,"col_count":9,"cells":[{"text":"Chemicals by producer","row":0,"col":0,"rowspan":1,"colspan":1},{"text":"Status","row":0,"col":1,"rowspan":1,"colspan":1},{"text":"Planned MT","row":0,"c  (表头 1 行)

Q820 [extract/string] hint="Production and distribution"
  问：请从 85.png 的“Production and distribution”中提取：DowDuPont 汇总行 Status。
  脚本草稿（仅供参考，可能错）：Warning  (r1c1)

Q821 [extract/number] hint="Production and distribution"
  问：请从 85.png 的“Production and distribution”中提取：DowDuPont 汇总行 Planned。
  脚本草稿（仅供参考，可能错）：244.97  (r1c2)

Q822 [extract/number] hint="Production and distribution"
  问：请从 85.png 的“Production and distribution”中提取：Ammonium Persulfate 的 Produced。
  脚本草稿（仅供参考，可能错）：61.67  (r2c3)

Q823 [extract/string] hint="Production and distribution"
  问：请从 85.png 的“Production and distribution”中提取：Caustic Potash 的 Status。
  脚本草稿（仅供参考，可能错）：Warning  (r3c1)

Q824 [extract/number] hint="Production and distribution"
  问：请从 85.png 的“Production and distribution”中提取：Formosa 汇总行 Sold Total。
  脚本草稿（仅供参考，可能错）：11026.43  (r6c8)

Q825 [extract/string] hint="Production and distribution"
  问：请从 85.png 的“Production and distribution”中提取：LG Chem. 汇总行 Status。
  脚本草稿（仅供参考，可能错）：Risk  (r10c1)

Q826 [thinking/number] hint="Production and distribution"
  问：请计算 DowDuPont 汇总行 Produced 减 Planned。

Q827 [thinking/number] hint="Production and distribution"
  问：请计算 Formosa 汇总行 Sold Europe 与 Sold Asia 合计。

Q828 [thinking/string] hint="Production and distribution"
  问：请找出可见汇总行中 Planned 最大的生产商。

## 文档 086（源表见 files/extract_result/086extract.md）
可用表：Table 1: entry field value table

Q829 [structure/json] hint="entry field value table"
  问：请恢复 86.png 中“entry field value table”的表头行结构。
  脚本草稿（仅供参考，可能错）：{"row_count":1,"col_count":5,"cells":[{"text":"id","row":0,"col":0,"rowspan":1,"colspan":1},{"text":"entry_id","row":0,"col":1,"rowspan":1,"colspan":1},{"text":"field_id","row":0,"col":2,"rowspan":1,"  (表头 1 行)

Q830 [extract/string] hint="entry field value table"
  问：请从 86.png 的“entry field value table”中提取：第45行 first_name 的 value。

Q831 [extract/string] hint="entry field value table"
  问：请从 86.png 的“entry field value table”中提取：第46行 last_name 的 value。

Q832 [extract/string] hint="entry field value table"
  问：请从 86.png 的“entry field value table”中提取：entry_id 为 5 的 email_id。
  脚本草稿（仅供参考，可能错）：entry_id  (r0c1)

Q833 [extract/string] hint="entry field value table"
  问：请从 86.png 的“entry field value table”中提取：entry_id 为 5 的 country。
  脚本草稿（仅供参考，可能错）：entry_id  (r0c1)

Q834 [extract/string] hint="entry field value table"
  问：请从 86.png 的“entry field value table”中提取：entry_id 为 6 的 first_name。
  脚本草稿（仅供参考，可能错）：entry_id  (r0c1)

Q835 [extract/string] hint="entry field value table"
  问：请从 86.png 的“entry field value table”中提取：entry_id 为 6 的 phone_number。
  脚本草稿（仅供参考，可能错）：entry_id  (r0c1)

Q836 [thinking/string] hint="entry field value table"
  问：请把 entry_id=5 的 first_name 和 last_name 拼成全名。

Q837 [thinking/number] hint="entry field value table"
  问：请计算截图中 entry_id=5 可见记录行数。

Q838 [thinking/string] hint="entry field value table"
  问：请找出 entry_id=6 可见的 email_id。

## 文档 087（源表见 files/extract_result/087extract.md）
可用表：Table 1: Classification Results Heatmap

Q839 [structure/json] hint="Classification Results Heatmap"
  问：请恢复 87.png 中“Classification Results Heatmap”的表头行结构。
  脚本草稿（仅供参考，可能错）：{"row_count":1,"col_count":13,"cells":[{"text":"Fruit","row":0,"col":0,"rowspan":1,"colspan":1},{"text":"Data1-Precision","row":0,"col":1,"rowspan":1,"colspan":1},{"text":"Data1-Recall","row":0,"col":  (表头 1 行)

Q840 [extract/number] hint="Classification Results Heatmap"
  问：请从 87.png 的“Classification Results Heatmap”中提取：Apple 在 Data1-Recall 的值。

Q841 [extract/number] hint="Classification Results Heatmap"
  问：请从 87.png 的“Classification Results Heatmap”中提取：Banana 在 Data2-Orig-Precision 的值。

Q842 [extract/number] hint="Classification Results Heatmap"
  问：请从 87.png 的“Classification Results Heatmap”中提取：Grapes 在 Data2-Exp3-Recall 的值。

Q843 [extract/number] hint="Classification Results Heatmap"
  问：请从 87.png 的“Classification Results Heatmap”中提取：Mango 在 Data2-Orig-Precision 的值。

Q844 [extract/number] hint="Classification Results Heatmap"
  问：请从 87.png 的“Classification Results Heatmap”中提取：Orange 在 Data1-F1 的值。

Q845 [extract/number] hint="Classification Results Heatmap"
  问：请从 87.png 的“Classification Results Heatmap”中提取：Apple 在 Data2-Exp4-F1 的值。

Q846 [thinking/number] hint="Classification Results Heatmap"
  问：请计算 Apple 的 Data1-Precision 与 Data1-Recall 的平均值。

Q847 [thinking/string] hint="Classification Results Heatmap"
  问：请找出 Data1-F1 最低的水果。

Q848 [thinking/number] hint="Classification Results Heatmap"
  问：请计算 Banana 在前三个 Data2-Orig 指标的平均值，保留两位小数。

## 文档 088（源表见 files/extract_result/088extract.md）
可用表：Table 1: Games by Continent

Q849 [structure/json] hint="Games by Continent"
  问：请恢复 88.png 中“Games by Continent”的表头行结构。
  脚本草稿（仅供参考，可能错）：{"row_count":2,"col_count":9,"cells":[{"text":"Games by Continent","row":0,"col":0,"rowspan":1,"colspan":9},{"text":"","row":1,"col":0,"rowspan":1,"colspan":2},{"text":"Place","row":1,"col":2,"rowspan  (表头 2 行)

Q850 [extract/string] hint="Games by Continent"
  问：请从 88.png 的“Games by Continent”中提取：展开的大洲。

Q851 [extract/string] hint="Games by Continent"
  问：请从 88.png 的“Games by Continent”中提取：Summer 16 的 City。

Q852 [extract/string] hint="Games by Continent"
  问：请从 88.png 的“Games by Continent”中提取：Summer 16 的 Country。

Q853 [extract/string] hint="Games by Continent"
  问：请从 88.png 的“Games by Continent”中提取：Summer 16 的 From 日期。

Q854 [extract/string] hint="Games by Continent"
  问：请从 88.png 的“Games by Continent”中提取：Summer 27 的 City。

Q855 [extract/string] hint="Games by Continent"
  问：请从 88.png 的“Games by Continent”中提取：Summer 27 的 To 日期。

Q856 [thinking/number] hint="Games by Continent"
  问：请计算可见的 Oceania 奥运记录数量。

Q857 [thinking/number] hint="Games by Continent"
  问：请计算 Sydney 年份减 Melbourne 年份。

Q858 [thinking/number] hint="Games by Continent"
  问：请找出 Year 较晚的一行的 Season Number。

## 文档 089（源表见 files/extract_result/089extract.md）
可用表：Table 1: colored merged-cell layout

Q859 [thinking/json] hint="colored merged-cell layout"
  问：请恢复 89.png 中红色的方块一共有多少个？

Q860 [extract/number] hint="colored merged-cell layout"
  问：请从 89.png 的“colored merged-cell layout”中提取：最上方左侧红色合并块编号。

Q861 [extract/number] hint="colored merged-cell layout"
  问：请从 89.png 的“colored merged-cell layout”中提取：黄色小块中位于上方的编号。

Q862 [extract/json_array] hint="colored merged-cell layout"
  问：请从 89.png 的“colored merged-cell layout”中提取：紫色大块内黄色小块编号。

Q863 [extract/number] hint="colored merged-cell layout"
  问：请从 89.png 的“colored merged-cell layout”中提取：底部绿色横条编号。

Q864 [extract/number] hint="colored merged-cell layout"
  问：请从 89.png 的“colored merged-cell layout”中提取：中部红色大块编号。

Q865 [extract/number] hint="colored merged-cell layout"
  问：请从 89.png 的“colored merged-cell layout”中提取：蓝色大块编号。

Q866 [thinking/number] hint="colored merged-cell layout"
  问：请计算紫色区域内黄色编号 9 和 10 的和。

Q867 [thinking/number] hint="colored merged-cell layout"
  问：请计算所有绿色块编号 4、11、18 的和。

Q868 [thinking/json_array] hint="colored merged-cell layout"
  问：请按从上到下列出最左列可见编号。
