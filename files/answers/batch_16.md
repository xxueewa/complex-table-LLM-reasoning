# 批次 16：文档 080, 081, 082, 083, 084


## 文档 080（源表见 files/extract_result/080extract.md）
可用表：Table 1: Historical Results financial statements

Q769 [thinking/number] hint="Historical Results financial statements"
  问：请恢复 80.png 中 Balance 表的 Cash 行，对应在 CashFlow 表的哪一行？

Q770 [extract/number] hint="Historical Results financial statements"
  问：请从 80.png 的“Historical Results financial statements”中提取：2013 Closing Cash Balance。

Q771 [extract/number] hint="Historical Results financial statements"
  问：请从 80.png 的“Historical Results financial statements”中提取：2017 Revenue。

Q772 [extract/number] hint="Historical Results financial statements"
  问：请从 80.png 的“Historical Results financial statements”中提取：2012 Net Earnings。

Q773 [extract/number] hint="Historical Results financial statements"
  问：请从 80.png 的“Historical Results financial statements”中提取：2016 Total Assets。

Q774 [extract/number] hint="Historical Results financial statements"
  问：请从 80.png 的“Historical Results financial statements”中提取：2014 Cash from Operations。

Q775 [extract/number] hint="Historical Results financial statements"
  问：请从 80.png 的“Historical Results financial statements”中提取：2017 Shareholder’s Equity。

Q776 [thinking/number] hint="Historical Results financial statements"
  问：请计算 2017 Revenue 减 2017 COGS。

Q777 [thinking/number] hint="Historical Results financial statements"
  问：请计算 2013 Closing Cash Balance 与 2012 Closing Cash Balance 的差值。

Q778 [thinking/string] hint="Historical Results financial statements"
  问：请找出 2012-2017 年 Net Earnings 最高的年份。

## 文档 081（源表见 files/extract_result/081extract.md）
可用表：Table 1: School board classes table

Q779 [structure/json] hint="School board classes table"
  问：请恢复 81.png 中“School board classes table”的表头行结构。
  脚本草稿（仅供参考，可能错）：{"row_count":2,"col_count":5,"cells":[{"text":"SCHOOL","row":0,"col":0,"rowspan":2,"colspan":1},{"text":"BOARD","row":0,"col":1,"rowspan":2,"colspan":1},{"text":"CLASSES","row":0,"col":2,"rowspan":1,"  (表头 2 行)

Q780 [extract/string] hint="School board classes table"
  问：请从 81.png 的“School board classes table”中提取：ABC Public School 的 Board。
  脚本草稿（仅供参考，可能错）：CBSE  (r2c1)

Q781 [extract/number] hint="School board classes table"
  问：请从 81.png 的“School board classes table”中提取：ABC Public School XI 的 Strength。
  脚本草稿（仅供参考，可能错）：65  (r2c3)

Q782 [extract/string] hint="School board classes table"
  问：请从 81.png 的“School board classes table”中提取：ABC Public School XII 的 Sports。
  脚本草稿（仅供参考，可能错）：Sports facility is not available for this class  (r2c4)

Q783 [extract/number] hint="School board classes table"
  问：请从 81.png 的“School board classes table”中提取：XYZ Public School X 的 Strength。
  脚本草稿（仅供参考，可能错）：45  (r4c3)

Q784 [extract/number] hint="School board classes table"
  问：请从 81.png 的“School board classes table”中提取：XYZ Public School XII 的 Strength。
  脚本草稿（仅供参考，可能错）：45  (r4c3)

Q785 [extract/string] hint="School board classes table"
  问：请从 81.png 的“School board classes table”中提取：XYZ Public School XI 的 Sports。
  脚本草稿（仅供参考，可能错）：Sports facility is available for this class  (r4c4)

Q786 [thinking/number] hint="School board classes table"
  问：请计算 ABC Public School 两个班级的 Strength 合计。

Q787 [thinking/number] hint="School board classes table"
  问：请计算 XYZ Public School 三个班级的 Strength 合计。

Q788 [thinking/string] hint="School board classes table"
  问：请找出 Strength 最大的学校和班级。

## 文档 082（源表见 files/extract_result/082extract.md）
可用表：Table 1: 表1-2 分部分项工程量清单及计价表（ 号清单）

Q789 [structure/json] hint="表1-2 分部分项工程量清单及计价表（号清单）"
  问：请恢复 82.png 中“表1-2 分部分项工程量清单及计价表（号清单）”的表头行结构。
  脚本草稿（仅供参考，可能错）：{"row_count":2,"col_count":12,"cells":[{"text":"序号","row":0,"col":0,"rowspan":2,"colspan":1},{"text":"项目编码","row":0,"col":1,"rowspan":2,"colspan":1},{"text":"项目名称","row":0,"col":2,"rowspan":2,"colspan  (表头 2 行)

Q790 [extract/string] hint="表1-2 分部分项工程量清单及计价表（号清单）"
  问：请从 82.png 的“表1-2 分部分项工程量清单及计价表（号清单）”中提取：表格标题。

Q791 [extract/string] hint="表1-2 分部分项工程量清单及计价表（号清单）"
  问：请从 82.png 的“表1-2 分部分项工程量清单及计价表（号清单）”中提取：页码标识。

Q792 [extract/string] hint="表1-2 分部分项工程量清单及计价表（号清单）"
  问：请从 82.png 的“表1-2 分部分项工程量清单及计价表（号清单）”中提取：序号24的项目名称。
  脚本草稿（仅供参考，可能错）：项目名称  (r0c2)

Q793 [extract/number] hint="表1-2 分部分项工程量清单及计价表（号清单）"
  问：请从 82.png 的“表1-2 分部分项工程量清单及计价表（号清单）”中提取：序号24的工程量。
  脚本草稿（仅供参考，可能错）：工程量  (r0c5)

Q794 [extract/string] hint="表1-2 分部分项工程量清单及计价表（号清单）"
  问：请从 82.png 的“表1-2 分部分项工程量清单及计价表（号清单）”中提取：序号28的项目名称。
  脚本草稿（仅供参考，可能错）：项目名称  (r0c2)

Q795 [extract/number] hint="表1-2 分部分项工程量清单及计价表（号清单）"
  问：请从 82.png 的“表1-2 分部分项工程量清单及计价表（号清单）”中提取：污水小计行的合价。
  脚本草稿（仅供参考，可能错）：82809  (r6c7)

Q796 [thinking/number] hint="表1-2 分部分项工程量清单及计价表（号清单）"
  问：请计算序号24、25、26、27 四行合价合计。

Q797 [thinking/number] hint="表1-2 分部分项工程量清单及计价表（号清单）"
  问：请计算污水小计行人工费与机械费之和。

Q798 [thinking/string] hint="表1-2 分部分项工程量清单及计价表（号清单）"
  问：请找出显示在名称列中作为分组小计的类别名称。

## 文档 083（源表见 files/extract_result/083extract.md）
可用表：Table 1: The Error Rate on Different Forms

Q799 [structure/json] hint="The Error Rate on Different Forms"
  问：请恢复 83.png 中“The Error Rate on Different Forms”的表头行结构。
  脚本草稿（仅供参考，可能错）：{"row_count":2,"col_count":7,"cells":[{"text":"Form name","row":0,"col":0,"rowspan":2,"colspan":1},{"text":"A","row":0,"col":1,"rowspan":2,"colspan":1},{"text":"B","row":0,"col":2,"rowspan":2,"colspan  (表头 2 行)

Q800 [extract/number] hint="The Error Rate on Different Forms"
  问：请从 83.png 的“The Error Rate on Different Forms”中提取：Breast pathology 的 Total fields。
  脚本草稿（仅供参考，可能错）：35184  (r3c3)

Q801 [extract/number] hint="The Error Rate on Different Forms"
  问：请从 83.png 的“The Error Rate on Different Forms”中提取：Clinical follow-up 的 Fields with errors。
  脚本草稿（仅供参考，可能错）：2  (r4c4)

Q802 [extract/number] hint="The Error Rate on Different Forms"
  问：请从 83.png 的“The Error Rate on Different Forms”中提取：Patient consent 的 %age。

Q803 [extract/number] hint="The Error Rate on Different Forms"
  问：请从 83.png 的“The Error Rate on Different Forms”中提取：Demographics 的 A。

Q804 [extract/number] hint="The Error Rate on Different Forms"
  问：请从 83.png 的“The Error Rate on Different Forms”中提取：Specimen accession 的 Fields with errors。
  脚本草稿（仅供参考，可能错）：63  (r8c4)

Q805 [extract/number] hint="The Error Rate on Different Forms"
  问：请从 83.png 的“The Error Rate on Different Forms”中提取：Total 行的 Total fields。
  脚本草稿（仅供参考，可能错）：81714  (r9c3)

Q806 [thinking/number] hint="The Error Rate on Different Forms"
  问：请计算 High Risk Errors 三个子项的 Fields with errors 合计。

Q807 [thinking/number] hint="The Error Rate on Different Forms"
  问：请计算 Low Risk Errors 两个子项的 Total fields 合计。

Q808 [thinking/string] hint="The Error Rate on Different Forms"
  问：请找出 %age 最高的表单名称。

## 文档 084（源表见 files/extract_result/084extract.md）
可用表：Table 1: Catalog of chemicals

Q809 [structure/json] hint="Catalog of chemicals"
  问：请恢复 84.png 中“Catalog of chemicals”的表头行结构。
  脚本草稿（仅供参考，可能错）：{"row_count":1,"col_count":12,"cells":[{"text":"Chemical name","row":0,"col":0,"rowspan":1,"colspan":1},{"text":"International number","row":0,"col":1,"rowspan":1,"colspan":1},{"text":"Vendor","row":0  (表头 1 行)

Q810 [extract/string] hint="Catalog of chemicals"
  问：请从 84.png 的“Catalog of chemicals”中提取：Ferric Nitrate 的 Vendor。
  脚本草稿（仅供参考，可能错）：Formosa  (r5c2)

Q811 [extract/number] hint="Catalog of chemicals"
  问：请从 84.png 的“Catalog of chemicals”中提取：n-Pentane 的 Density。
  脚本草稿（仅供参考，可能错）：4535.26  (r6c4)

Q812 [extract/number] hint="Catalog of chemicals"
  问：请从 84.png 的“Catalog of chemicals”中提取：Glycol Ether PM 的 Pack size。
  脚本草稿（仅供参考，可能错）：250  (r7c8)

Q813 [extract/string] hint="Catalog of chemicals"
  问：请从 84.png 的“Catalog of chemicals”中提取：Zinc Oxide USP 的 Vendor。
  脚本草稿（仅供参考，可能错）：LG Chem.  (r9c2)

Q814 [extract/number] hint="Catalog of chemicals"
  问：请从 84.png 的“Catalog of chemicals”中提取：Ortho-Dichlorobenzene 的 Viscosity。
  脚本草稿（仅供参考，可能错）：95.91  (r10c5)

Q815 [extract/string] hint="Catalog of chemicals"
  问：请从 84.png 的“Catalog of chemicals”中提取：Phosphoric Acid 85% 的 Last update。
  脚本草稿（仅供参考，可能错）：April 25, 2017  (r14c11)

Q816 [thinking/number] hint="Catalog of chemicals"
  问：请计算 Ferric Nitrate 的 Density 与 n-Pentane 的 Density 之和。

Q817 [thinking/string] hint="Catalog of chemicals"
  问：请找出可见行中 Resistance index 最高的化学品。

Q818 [thinking/number] hint="Catalog of chemicals"
  问：请计算 Ortho-Dichlorobenzene 的 Pack size 与 Ethoxylated Fatty Acid 的 Pack size 合计。
