# 批次 18：文档 090, 091, 092, 093


## 文档 090（源表见 files/extract_result/090extract.md）
可用表：Table 1: merged-cell spreadsheet example

Q869 [structure/json] hint="merged-cell spreadsheet example"
  问：请恢复 90.png 中的整个表格。
  脚本草稿（仅供参考，可能错）：{"row_count":1,"col_count":6,"cells":[{"text":"A","row":0,"col":0,"rowspan":1,"colspan":1},{"text":"B","row":0,"col":1,"rowspan":1,"colspan":1},{"text":"C","row":0,"col":2,"rowspan":1,"colspan":1},{"t  (表头 1 行)

Q870 [extract/string] hint="merged-cell spreadsheet example"
  问：请从 90.png 的“merged-cell spreadsheet example”中提取：Row 1 中绿色区域显示的文本。

Q871 [extract/string] hint="merged-cell spreadsheet example"
  问：请从 90.png 的“merged-cell spreadsheet example”中提取：Row 3-5 中黄色纵向合并区域显示的文本。

Q872 [extract/string] hint="merged-cell spreadsheet example"
  问：请从 90.png 的“merged-cell spreadsheet example”中提取：Row 6-8 左侧黄色纵向合并区域显示的文本。

Q873 [extract/string] hint="merged-cell spreadsheet example"
  问：请从 90.png 的“merged-cell spreadsheet example”中提取：Row 7 蓝色区域显示的文本。

Q874 [extract/string] hint="merged-cell spreadsheet example"
  问：请从 90.png 的“merged-cell spreadsheet example”中提取：Row 8 灰色区域显示的文本。

Q875 [extract/number] hint="merged-cell spreadsheet example"
  问：请从 90.png 的“merged-cell spreadsheet example”中提取：可见总行数。

Q876 [thinking/number] hint="merged-cell spreadsheet example"
  问：请计算包含 RowSpan="3" 的两个合并区域覆盖的行数合计。

Q877 [thinking/string] hint="merged-cell spreadsheet example"
  问：请判断是否存在同时跨行和跨列的合并单元格。

Q878 [thinking/number] hint="merged-cell spreadsheet example"
  问：请计算 Row 1、Row 7、Row 8 中标注 ColumnSpan="2" 的区域数量。

## 文档 091（源表见 files/extract_result/091extract.md）
可用表：Table 1: Actual vs Predicted confusion/percent table

Q879 [structure/json] hint="Actual vs Predicted confusion/percent table"
  问：请恢复 91.png 中“Actual vs Predicted confusion/percent table”的表头行结构。
  脚本草稿（仅供参考，可能错）：{"row_count":3,"col_count":9,"cells":[{"text":"","row":0,"col":0,"rowspan":2,"colspan":1},{"text":"Predicted","row":0,"col":1,"rowspan":1,"colspan":8},{"text":"Count","row":1,"col":1,"rowspan":1,"cols  (表头 3 行)

Q880 [extract/number] hint="Actual vs Predicted confusion/percent table"
  问：请从 91.png 的“Actual vs Predicted confusion/percent table”中提取：Actual Fail 且 Predicted Fail 的 Count。
  脚本草稿（仅供参考，可能错）：Actual  (r0c0)

Q881 [extract/number] hint="Actual vs Predicted confusion/percent table"
  问：请从 91.png 的“Actual vs Predicted confusion/percent table”中提取：Actual Fail 且 Predicted Pass 的 Count。
  脚本草稿（仅供参考，可能错）：Actual  (r0c0)

Q882 [extract/number] hint="Actual vs Predicted confusion/percent table"
  问：请从 91.png 的“Actual vs Predicted confusion/percent table”中提取：Actual Pass 且 Predicted Fail 的 Count。
  脚本草稿（仅供参考，可能错）：Actual  (r0c0)

Q883 [extract/number] hint="Actual vs Predicted confusion/percent table"
  问：请从 91.png 的“Actual vs Predicted confusion/percent table”中提取：Actual Pass 且 Predicted Pass 的 Count。
  脚本草稿（仅供参考，可能错）：Actual  (r0c0)

Q884 [extract/number] hint="Actual vs Predicted confusion/percent table"
  问：请从 91.png 的“Actual vs Predicted confusion/percent table”中提取：Actual Pass 行的 Row Pass。
  脚本草稿（仅供参考，可能错）：Pass  (r2c6)

Q885 [extract/number] hint="Actual vs Predicted confusion/percent table"
  问：请从 91.png 的“Actual vs Predicted confusion/percent table”中提取：Actual Fail 行的 Column Fail。
  脚本草稿（仅供参考，可能错）：Fail  (r2c7)

Q886 [thinking/number] hint="Actual vs Predicted confusion/percent table"
  问：请计算 Count 四个单元格总和。

Q887 [thinking/number] hint="Actual vs Predicted confusion/percent table"
  问：请计算预测正确的 Count 合计。

Q888 [thinking/string] hint="Actual vs Predicted confusion/percent table"
  问：请计算 Actual Fail 行 Count 的 Pass 占该行总数的百分比，保留一位小数。

## 文档 092（源表见 files/extract_result/092extract.md）
可用表：Table 1: Funnel management plan conversion rates

Q889 [structure/json] hint="Funnel management plan conversion rates"
  问：请恢复 92.jpg 中“Funnel management plan conversion rates”的表头行结构。
  脚本草稿（仅供参考，可能错）：{"row_count":6,"col_count":13,"cells":[{"text":"FUNNEL MANAGEMENT PLAN BASED ON INDIVIDUAL CONVERSION RATES","row":0,"col":0,"rowspan":1,"colspan":13},{"text":"Account Manager","row":1,"col":0,"rowspa  (表头 6 行)

Q890 [extract/string] hint="Funnel management plan conversion rates"
  问：请从 92.jpg 的“Funnel management plan conversion rates”中提取：Account Manager。

Q891 [extract/number] hint="Funnel management plan conversion rates"
  问：请从 92.jpg 的“Funnel management plan conversion rates”中提取：2016-17 行 Annual Target。

Q892 [extract/number] hint="Funnel management plan conversion rates"
  问：请从 92.jpg 的“Funnel management plan conversion rates”中提取：Rework 行 Avg Contract Value。
  脚本草稿（仅供参考，可能错）：500000  (r7c2)

Q893 [extract/number] hint="Funnel management plan conversion rates"
  问：请从 92.jpg 的“Funnel management plan conversion rates”中提取：Rework 行 Contracts Required。
  脚本草稿（仅供参考，可能错）：32  (r7c3)

Q894 [extract/number] hint="Funnel management plan conversion rates"
  问：请从 92.jpg 的“Funnel management plan conversion rates”中提取：2016-17 行 Shortfall/Surplus。

Q895 [extract/string] hint="Funnel management plan conversion rates"
  问：请从 92.jpg 的“Funnel management plan conversion rates”中提取：Individual Best Average 的 Proposal to Orderbook Ratio。
  脚本草稿（仅供参考，可能错）：84%  (r10c8)

Q896 [thinking/number] hint="Funnel management plan conversion rates"
  问：请计算 Rework 行 Contracts Generated per Month 与 Avg Target per Month 的乘积。

Q897 [thinking/number] hint="Funnel management plan conversion rates"
  问：请计算 Rework 行 Shortfall/Surplus 减 2016-17 行 Shortfall/Surplus。

Q898 [thinking/string] hint="Funnel management plan conversion rates"
  问：请判断 Rework 行是否达到正向 surplus。

## 文档 093（源表见 files/extract_result/093extract.md）
可用表：Table 1: ASCII Summary records table

Q899 [structure/json] hint="ASCII Summary records table"
  问：请恢复 93.jpg 中“ASCII Summary records table”的表头行结构。
  脚本草稿（仅供参考，可能错）：{"row_count":2,"col_count":3,"cells":[{"text":"XXX","row":0,"col":0,"rowspan":1,"colspan":1},{"text":"Summary","row":0,"col":1,"rowspan":1,"colspan":2},{"text":"","row":1,"col":0,"rowspan":1,"colspan"  (表头 2 行)

Q900 [extract/string] hint="ASCII Summary records table"
  问：请从 93.jpg 的“ASCII Summary records table”中提取：左上角标题。

Q901 [extract/string] hint="ASCII Summary records table"
  问：请从 93.jpg 的“ASCII Summary records table”中提取：右上角标题。

Q902 [extract/string] hint="ASCII Summary records table"
  问：请从 93.jpg 的“ASCII Summary records table”中提取：说明文字。

Q903 [extract/string] hint="ASCII Summary records table"
  问：请从 93.jpg 的“ASCII Summary records table”中提取：RECORDS 下 basic structure 的变量名。

Q904 [extract/string] hint="ASCII Summary records table"
  问：请从 93.jpg 的“ASCII Summary records table”中提取：RECORDS 下 local structure perturbations 的变量名。

Q905 [extract/json_array] hint="ASCII Summary records table"
  问：请从 93.jpg 的“ASCII Summary records table”中提取：中间列的两个 Description。

Q906 [thinking/number] hint="ASCII Summary records table"
  问：请计算 basic structure 变量名列表中的变量个数。

Q907 [thinking/number] hint="ASCII Summary records table"
  问：请计算 local structure perturbations 变量名列表中的变量个数。

Q908 [thinking/string] hint="ASCII Summary records table"
  问：请判断该表是否使用 ASCII 线框而非普通表格线。
