# 批次 15：文档 075, 076, 077, 078, 079


## 文档 075（源表见 files/extract_result/075extract.md）
可用表：Table 1: Pro Forma Capitalization Table | Table 2: Variables（右上角变量框）

Q719 [structure/json] hint="Pro Forma Capitalization Table"
  问：请恢复 75.jpg 中“Pro Forma Capitalization Table”的表头行结构。
  脚本草稿（仅供参考，可能错）：{"row_count":3,"col_count":13,"cells":[{"text":"Common","row":0,"col":0,"rowspan":3,"colspan":1},{"text":"Common Stock","row":0,"col":1,"rowspan":1,"colspan":4},{"text":"Investor Rounds","row":0,"col"  (表头 3 行)

Q720 [extract/number] hint="Pro Forma Capitalization Table"
  问：请从 75.jpg 的“Pro Forma Capitalization Table”中提取：Stock Options 变量值。

Q721 [extract/string] hint="Pro Forma Capitalization Table"
  问：请从 75.jpg 的“Pro Forma Capitalization Table”中提取：Round 1 Premoney Valuation。

Q722 [extract/string] hint="Pro Forma Capitalization Table"
  问：请从 75.jpg 的“Pro Forma Capitalization Table”中提取：Round 1 Raise。

Q723 [extract/string] hint="Pro Forma Capitalization Table"
  问：请从 75.jpg 的“Pro Forma Capitalization Table”中提取：Round 2 Premoney value。

Q724 [extract/string] hint="Pro Forma Capitalization Table"
  问：请从 75.jpg 的“Pro Forma Capitalization Table”中提取：Round 2 Raise。

Q725 [extract/number] hint="Pro Forma Capitalization Table"
  问：请从 75.jpg 的“Pro Forma Capitalization Table”中提取：Total 行 Round 2 Shares。
  脚本草稿（仅供参考，可能错）：888889  (r15c9)

Q726 [thinking/number] hint="Pro Forma Capitalization Table"
  问：请计算 Round 1 的 Post-money Valuation。

Q727 [thinking/number] hint="Pro Forma Capitalization Table"
  问：请计算 Total Founders 在 Exit 列的金额。

Q728 [thinking/number] hint="Pro Forma Capitalization Table"
  问：请计算 Total Common Exit 与 Total Investor Rounds Exit 的合计。

## 文档 076（源表见 files/extract_result/076extract.md）
可用表：Table 1: Simple Income Statement

Q729 [structure/json] hint="Simple Income Statement"
  问：请恢复 76.jpg 中“Simple Income Statement”的表头行结构。
  脚本草稿（仅供参考，可能错）：{"row_count":2,"col_count":2,"cells":[{"text":"Income Statement:","row":0,"col":0,"rowspan":1,"colspan":2},{"text":"Revenue:","row":1,"col":0,"rowspan":1,"colspan":1},{"text":"Year 1","row":1,"col":1,  (表头 2 行)

Q730 [extract/number] hint="Simple Income Statement"
  问：请从 76.jpg 的“Simple Income Statement”中提取：Online Courses Revenue。

Q731 [extract/number] hint="Simple Income Statement"
  问：请从 76.jpg 的“Simple Income Statement”中提取：Resume/CV Editing and Coaching Revenue。

Q732 [extract/number] hint="Simple Income Statement"
  问：请从 76.jpg 的“Simple Income Statement”中提取：Total Revenue。

Q733 [extract/number] hint="Simple Income Statement"
  问：请从 76.jpg 的“Simple Income Statement”中提取：Total Cost of Goods Sold (COGS)。

Q734 [extract/number] hint="Simple Income Statement"
  问：请从 76.jpg 的“Simple Income Statement”中提取：Operating Income。

Q735 [extract/string] hint="Simple Income Statement"
  问：请从 76.jpg 的“Simple Income Statement”中提取：Net Income Margin。

Q736 [thinking/number] hint="Simple Income Statement"
  问：请计算 Total Revenue 减 Total COGS 后的 Total Gross Profit。

Q737 [thinking/number] hint="Simple Income Statement"
  问：请计算 Sales & Marketing、Research & Development、General & Administrative 三项经营费用合计。

Q738 [thinking/string] hint="Simple Income Statement"
  问：请用 Net Income 除以 Total Revenue 计算净利率。

## 文档 077（源表见 files/extract_result/077extract.md）
可用表：Table 1: Monster Beverage consolidated financial statements - Balance Sheets | Table 2: Monster Beverage consolidated financial statements - Income Statement | Table 3: Monster Beverage consolidated financial statements - Cash Flows

Q739 [structure/json] hint="Monster Beverage consolidated financial statements"
  问：请恢复 77.pdf 中“Monster Beverage consolidated financial statements”的表头行结构。
  脚本草稿（仅供参考，可能错）：{"row_count":1,"col_count":4,"cells":[{"text":"","row":0,"col":0,"rowspan":1,"colspan":1},{"text":"2021","row":0,"col":1,"rowspan":1,"colspan":1},{"text":"2020","row":0,"col":2,"rowspan":1,"colspan":1  (表头 1 行)

Q740 [extract/number] hint="Monster Beverage consolidated financial statements"
  问：请从 77.pdf 的“Monster Beverage consolidated financial statements”中提取：Balance Sheets 中 2021 Total Assets。

Q741 [extract/number] hint="Monster Beverage consolidated financial statements"
  问：请从 77.pdf 的“Monster Beverage consolidated financial statements”中提取：Balance Sheets 中 2020 Total current liabilities。

Q742 [extract/number] hint="Monster Beverage consolidated financial statements"
  问：请从 77.pdf 的“Monster Beverage consolidated financial statements”中提取：Income Statement 中 2021 NET SALES。

Q743 [extract/number] hint="Monster Beverage consolidated financial statements"
  问：请从 77.pdf 的“Monster Beverage consolidated financial statements”中提取：Income Statement 中 2019 Diluted EPS。

Q744 [extract/number] hint="Monster Beverage consolidated financial statements"
  问：请从 77.pdf 的“Monster Beverage consolidated financial statements”中提取：Cash Flows 中 2021 Net cash provided by operating activities。

Q745 [extract/number] hint="Monster Beverage consolidated financial statements"
  问：请从 77.pdf 的“Monster Beverage consolidated financial statements”中提取：Cash Flows 中 2019 CASH AND CASH EQUIVALENTS, end of year。

Q746 [thinking/number] hint="Monster Beverage consolidated financial statements"
  问：请计算 2021 Total Assets 与 2020 Total Assets 的差值。

Q747 [thinking/number] hint="Monster Beverage consolidated financial statements"
  问：请计算 2021 NET SALES 减 2021 COST OF SALES。

Q748 [thinking/number] hint="Monster Beverage consolidated financial statements"
  问：请计算 2021、2020、2019 三年 NET INCOME 合计。

## 文档 078（源表见 files/extract_result/078extract.md）
可用表：Table 1: Amazon consolidated statements of operations

Q749 [structure/json] hint="Amazon consolidated statements of operations"
  问：请恢复 78.png 中“Amazon consolidated statements of operations”的表头行结构。
  脚本草稿（仅供参考，可能错）：{"row_count":2,"col_count":4,"cells":[{"text":"","row":0,"col":0,"rowspan":2,"colspan":1},{"text":"Year Ended December 31,","row":0,"col":1,"rowspan":1,"colspan":3},{"text":"2015","row":1,"col":1,"row  (表头 2 行)

Q750 [extract/number] hint="Amazon consolidated statements of operations"
  问：请从 78.png 的“Amazon consolidated statements of operations”中提取：2017 Net product sales。

Q751 [extract/number] hint="Amazon consolidated statements of operations"
  问：请从 78.png 的“Amazon consolidated statements of operations”中提取：2016 Net service sales。

Q752 [extract/number] hint="Amazon consolidated statements of operations"
  问：请从 78.png 的“Amazon consolidated statements of operations”中提取：2015 Total net sales。

Q753 [extract/number] hint="Amazon consolidated statements of operations"
  问：请从 78.png 的“Amazon consolidated statements of operations”中提取：2017 Cost of sales。

Q754 [extract/number] hint="Amazon consolidated statements of operations"
  问：请从 78.png 的“Amazon consolidated statements of operations”中提取：2016 Net income。

Q755 [extract/number] hint="Amazon consolidated statements of operations"
  问：请从 78.png 的“Amazon consolidated statements of operations”中提取：2017 Diluted earnings per share。

Q756 [thinking/number] hint="Amazon consolidated statements of operations"
  问：请计算 2017 Total net sales 减 2017 Total operating expenses。

Q757 [thinking/number] hint="Amazon consolidated statements of operations"
  问：请计算 2015-2017 三年 Net income 合计。

Q758 [thinking/number] hint="Amazon consolidated statements of operations"
  问：请计算 2017 Net product sales 与 Net service sales 的差值。

## 文档 079（源表见 files/extract_result/079extract.md）
可用表：Table 1: Amazon consolidated statements of cash flows

Q759 [structure/json] hint="Amazon consolidated statements of cash flows"
  问：请恢复 79.png 中“Amazon consolidated statements of cash flows”的表头行结构。
  脚本草稿（仅供参考，可能错）：{"row_count":2,"col_count":4,"cells":[{"text":"","row":0,"col":0,"rowspan":2,"colspan":1},{"text":"Year Ended December 31,","row":0,"col":1,"rowspan":1,"colspan":3},{"text":"2015","row":1,"col":1,"row  (表头 2 行)

Q760 [extract/number] hint="Amazon consolidated statements of cash flows"
  问：请从 79.png 的“Amazon consolidated statements of cash flows”中提取：2015 beginning cash and cash equivalents。

Q761 [extract/number] hint="Amazon consolidated statements of cash flows"
  问：请从 79.png 的“Amazon consolidated statements of cash flows”中提取：2017 Net cash provided by operating activities。

Q762 [extract/number] hint="Amazon consolidated statements of cash flows"
  问：请从 79.png 的“Amazon consolidated statements of cash flows”中提取：2016 Purchases of marketable securities。

Q763 [extract/number] hint="Amazon consolidated statements of cash flows"
  问：请从 79.png 的“Amazon consolidated statements of cash flows”中提取：2017 Net cash used in investing activities。

Q764 [extract/number] hint="Amazon consolidated statements of cash flows"
  问：请从 79.png 的“Amazon consolidated statements of cash flows”中提取：2017 Net cash provided by financing activities。

Q765 [extract/number] hint="Amazon consolidated statements of cash flows"
  问：请从 79.png 的“Amazon consolidated statements of cash flows”中提取：2017 ending cash and cash equivalents。

Q766 [thinking/number] hint="Amazon consolidated statements of cash flows"
  问：请计算 2017 期末现金减期初现金。

Q767 [thinking/number] hint="Amazon consolidated statements of cash flows"
  问：请计算 2015-2017 三年 Cash paid for income taxes 合计。

Q768 [thinking/number] hint="Amazon consolidated statements of cash flows"
  问：请计算 2017 Sales and maturities of marketable securities 减 Purchases of marketable securities。
