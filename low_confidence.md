# 低置信答案清单

- 生成时间：2026/11/23 15:25:03
- 生成脚本：`node files/scripts/build_submit.js`
- 提交文件：`submit-answer.xlsx`（908 行）
- 低置信条目：183 条

| 题号 | 文档 | 类型 | 已填答案 | 问题原文 | 备注 |
|---|---|---|---|---|---|
| Q5 | 002 | extract/json_array | [188661393.95,"","",46023324.74] | 应收账款,应收票据,应收款项融资,其他应收款项 上期末各是多少？ | Table1 c3(上期期末)：r6应收账款/r5应收票据(空)/r7应收款项融资(空)/r9其他应收款；空值口径未定（0或""） |
| Q7 | 002 | extract/json_array | [95250987.68,"","","",881323.23,"","","",15401527.35,10540766.93,""] | 列出所有非流动负债的本期金额 | Table2 非流动负债r17-r27×c2（不含合计r28）；11行中仅4行有值，是否只列非空待确认 |
| Q8 | 002 | extract/json_array | ["","",17663778.06,"","",24132677.69,908086512.30,26653628.18,"","",3907669.91,1 | 列出所有非流动资产的上期末金额 | Table1 非流动资产r17-r34×c3（不含合计r35）；18项，多数为空按"" |
| Q19 | 003 | thinking/json_array | ["主营业务收入","其他业务收入"] | 营业总收入由那些项组成？ | 003合并利润表r1营业总收入下无子项拆分，注释36明细未抽取，按标准口径推测 |
| Q20 | 003 | thinking/number | 223689870.83 | 不计算投资收入，本期净利润是多少？ | 净利润r24c2 236222873.52 − 投资收益r11c2 12533002.69；"投资收入"取投资收益，未考虑税影响 |
| Q22 | 005 | thinking/json_array | ["专项储备","未分配利润","少数股东权益"] | 那些项，今年有增减变动？ | Table1 r10本年增减变动金额非空列c8/c10/c11；股东权益合计(c12)为合计项未列，是否计入待确认 |
| Q23 | 005 | thinking/json_array | ["本期提取","本期使用"] | 专项储备，本年度增减是由那些变动引起的？ | Table1 c8：r29本期提取10805362.40 + r30本期使用-2715764.99 = r28专项储备变动8089597.41；原表标签为"1．本期提取""2．本期使用" |
| Q30 | 006 | thinking/number | 1882715.86 | 应收账款表，2年以内账款，本期变动是多少？ (hint: 应收账款表) | 题面"2年以内"表内无该行，取最近行"1-2年"r2：14971288.67−13088572.81；若按≤2年累计口径为-18037722.89 |
| Q31 | 006 | thinking/number | -61840.95 | 应收账款表，3年以内账款，本期变动是多少？ (hint: 应收账款表) | 题面"3年以内"表内无该行，取"2-3年"r3：5320416.74−5382257.69；若按≤3年累计口径为-18099563.84 |
| Q33 | 006 | extract/json_array | [12851007.45,59.03] | 坏账表中，期末余额中单项计提坏账准备的金额和计提比例是分别是多少？ (hint: 坏账表中) | Table3 r3：账面余额金额c1=12851007.45、计提比例c4=59.03；若"金额"指坏账准备列c3则为7586126.44 |
| Q35 | 006 | extract/json_array | [7586126.44,24653375.86] | 坏账表中，期末余额中坏账准备中，各个分类的金额是多少 (hint: 坏账表中) | Table3 c3：r3单项计提/r4按组合计提；r5其中：信用风险特征组合与r4同值，是否列入待确认 |
| Q38 | 006 | extract/json_array | [4881245.42,25768946.28] | 坏账表中，期初余额中坏账准备，各个分类的金额是多少 (hint: 坏账表中) | Table4 c3：r3单项计提/r4按组合计提；r5其中行为r4重复值 |
| Q39 | 006 | thinking/number | 7969762.03 | 坏账表中，单项计提坏账准备的金额期末余额与期初余额的差值是多少？ (hint: 坏账表中) | Table3 r3c1 12851007.45 − Table4 r3c1 4881245.42；若"金额"取坏账准备列则7586126.44−4881245.42=2704881.02 |
| Q40 | 006 | thinking/number | 7969762.03 | 坏账表中，单项计提坏账准备的金额期末余额与期初余额的差值是多少？ (hint: 坏账表中) | 与Q39题面完全重复，同一算式；备选口径2704881.02 |
| Q41 | 006 | thinking/number | -27003325.59 | 坏账表中，按组合计提坏账准备的应收账款的金额期末余额与期初余额的插值是多少？ (hint: 坏账表中) | Table3 r4c1 187427014.64 − Table4 r4c1 214430340.23；若取坏账准备列则24653375.86−25768946.28=-1115570.42 |
| Q48 | 006 | thinking/number | 57.94 | 单项计提坏账准备表，新疆蓝海新能源有限公司和新疆海联三邦投资有限公司合计后，计提比例是多少？ (hint: 单项计提坏账准备表) | (5264881.02+1987509.80)/(10529762.03+1987509.80)=57.9391%；按表内百分比数值口径，若要小数则0.5794 |
| Q57 | 007 | extract/json_array | [311640136.81,1502429632.12,802815549.18,33551089.51,24711347.91] | 固定资产情况表中账面原值期末余额按资产类别列出。 (hint: 固定资产情况表) | Table3 一、账面原值 4.期末余额 r10c1..c5 按5类；若需含合计再补2675147755.53（口径不确定） |
| Q58 | 007 | extract/json_array | ["","",81371.67,1876349.13,1767848.19] | 固定资产情况表本期购置的各分类资产金额是多少？ (hint: 固定资产情况表) | Table3 账面原值 购置 r4c1..c5；房屋及建筑物与管网设备原表为空（合计3725568.99勾稽通过）；空值是否写0不确定 |
| Q59 | 007 | extract/json_array | ["","",1876349.13] | 固定资产情况表本期购置的房屋及建筑，官网设备，运输工具分别是多少？ (hint: 固定资产情况表) | Table3 购置 r4：房屋及建筑物c1空、管网设备（题面「官网设备」）c2空、运输工具c4=1876349.13；空值写法不确定 |
| Q61 | 008 | extract/json_array | ["房屋","房屋","房屋"] | 关联租赁情况表中租赁资产种类是什么？ (hint: 关联租赁情况) | Table2 c1 租赁资产种类三行均为「房屋」；若参考答案去重则为["房屋"] |
| Q74 | 010 | thinking/number | 30 | 复盘的持续时间是多少分钟？ | Table1「阶段复盘+明确次日目标」在 r8(21:30)，下一时刻标签 r9=22:00，推断 30 分钟；表内无时长字段 |
| Q75 | 010 | extract/json_array | ["发布成果与成长","家长结营交接"] | Day 6 下午 14:00-17:30 包含哪些事项？ | Table1 Day6 14:00\|17:30 两张卡片 r4c6、r5c6 标题；若需整格文字则为「发布成果与成长；颁发证书与荣誉奖项；结营证书+项目档案」与「家长结营交接；有序返程」 |
| Q79 | 010 | thinking/number | 0.5 | “阶段复盘 + 明确次日目标”持续多少小时？ | 同 Q74 推断：21:30→22:00 = 0.5 小时，表内无结束时刻 |
| Q89 | 010 | extract/json_array | ["用户验证实验","基于数据分析"] | Day 4 下午 14:00-17:30 包含哪两个任务？ | Table1 Day4 14:00\|17:30 上下两卡 r4c4、r5c4 标题；若需整格文字含说明与成果标签 |
| Q90 | 010 | extract/json_array | ["发布成果与成长","家长结营交接"] | Day 6 下午 14:00-17:30 包含哪两个事项？ | Table1 Day6 r4c6、r5c6 卡片标题（同 Q75） |
| Q94 | 010 | thinking/json_array | ["Day 1","Day 3","Day 4","Day 5","Day 6"] | 14:00-17:30 时段中，哪些天的卡片带有绿色“成果”标签？ | extract 颜色说明：14:00\|17:30 绿色标签为 Day1成果启动:项目立项、Day3产品逻辑图、Day4测试数据、Day5原型v4.0、Day6结营证书+项目档案；若只认字面「成果：」前缀则去掉 Day 6 |
| Q99 | 011 | extract/string | Course Outline | 该文件中主表或主区域的标题是什么？ (hint: Course Outline) | 011 页面上方居中标题（extract 其他文字记为「页面主标题，hint 对应」）；若指表内首行跨列总标题则为「课程基本信息（Course Information）」 |
| Q106 | 011 | extract/string | 生物信息学算法原理 | 请提取“课程名称/Course Name”对应的值。 (hint: Course Outline) | Table1 r2c1「中文：生物信息学算法原理」；同字段 r3c1 为英文「Algorithms in computational biology」，答案是否含英文名不确定 |
| Q109 | 012 | extract/string | (B) Co- Scholastic Achievement | 该文件中主表或主区域的标题是什么？ (hint: Co-Scholastic Achievement) | extract 其他文字：Table 1 上方小节标题逐字为「(B) Co- Scholastic Achievement :」；是否需去括号编号与冒号不确定 |
| Q111 | 012 | thinking/number | 3 | 请给出该表可见主表的列数；如果图片基本为空则填写 0。 (hint: Co-Scholastic Achievement) | 按 hint 所指 Table 1（Co-Scholastic Achievement）为 3 列（序号\|项目\|证书要求）；若「主表」指 TGT 学科表则按最细一层为 11 列 |
| Q112 | 012 | extract/string | 序号 | 请给出该表可见主表的最左侧的表头或字段名是什么？ (hint: Co-Scholastic Achievement) | Table 1 无表头行（表头行数0），最左列仅为序号 1–9，按 extract 列语义写作「序号」；若指 Table 2/3/4 则为「Course of Study」 |
| Q113 | 012 | extract/string | 证书要求 | 请给出该表可见主表的最右侧的表头或字段名是什么？ (hint: Co-Scholastic Achievement) | 同上：Table 1 最右列为证书要求（值均为 Attach copy of certificate）；若指 Table 2/3/4 则为「Remarks」 |
| Q117 | 012 | extract/string | Art/Music/Literature | 请提取“包含的文化活动”对应的值。 (hint: Co-Scholastic Achievement) | Table1 r6c1/r7c1 提及的文化活动为 Art/Music/Literature；若题目指课外活动条目则可能为 NCC/NSS/Scout & Guide |
| Q118 | 012 | thinking/json_array | ["3","Chemistry、Biology、Zoology","History、Geography","Yes"] | 请按表中顺序列出以下字段的答案：数学表的阶段数、科学表包含科目、社会科学表包含科目、是否多级表头。 (hint: Co-Scholastic Achievement) | Table2 三个学年(Ist/Ilnd/IIrd Year)=3；Table3 科目 Chemistry/Biology/Zoology；Table4 科目 History/Geography；两级表头=是；数组元素用字符串还是子数组、是 |
| Q120 | 013 | extract/string | 阿拉伯语+英语 | 该表主要使用哪种语言或语言组合？ (hint: Air conditioner specification) | 013extract 其他文字：表内全英文、仅表上方阿拉伯语标题；若按正文口径应为 英语 |
| Q121 | 013 | extract/number | 8 | 请给出该表可见主表的列数；如果图片基本为空则填写 0。 (hint: Air conditioner specification) | Table1 JSON col_count=8；实际表头信息行 7 字段、规格区本体最细 5 列（已读 013.jpg 一次核对） |
| Q128 | 013 | thinking/json_array | ["AC≥ (220)V/(50)Hz","Available","N/A","Compressor (5) Year.  Other parts: ≥ (2) | 请按表中顺序列出以下字段的答案：电源、过滤网、室内机颜色、保修。 (hint: Air conditioner specification) | 依题目顺序：电源 r17c2 / 过滤网 r11c2 / 室内机颜色(extract 与读 013.jpg 一次均无该字段→N/A) / 保修 r23c2+r23c3 |
| Q130 | 014 | extract/string | 阿拉伯语+英语 | 该表主要使用哪种语言或语言组合？ (hint: Lot No.1 sewing and ironing machines) | 014extract 语言行：标题行阿拉伯语、表格正文全英语；按正文口径可为 英语 |
| Q133 | 014 | extract/string | Lock stitch | 该表最右侧的表头或字段名是什么？ (hint: Lot No.1 sewing and ironing machines) | extract 指定 Q133=Table1 r1c1，但右列本身无独立表头（备选 Warranty r15c0） |
| Q138 | 014 | thinking/json_array | ["Drop feed","≥ 5 mm","2 year","≥ 1800 spm"] | 请按表中顺序列出以下字段的答案：直缝纫机送料机构、直缝纫机针距、直缝纫机保修、之字形缝纫机最大速度。 (hint: Lot No.1 sewing and ironing mach | Table1 r2c1 送料机构 / r6c1 Stitch length / r15c1 Warranty / Table2 r3「Zig-Zag stitch sewing : ≥ 1800 spm」；extract 对照给 ≥ 250 |
| Q143 | 015 | extract/string | (70) or more. | 该表可见主表最右侧的表头或字段名是什么？ (hint: Circular Coil and Electric Fan) | extract 指定 Q143=Table1 r2c1；取值列无独立表头（备选 Component & Specification r1c0） |
| Q148 | 015 | thinking/json_array | ["N/A","37","Yes","Yes"] | 请按表中顺序列出以下字段的答案：电风扇颜色、表格所在页码、圆形线圈表包含规格区、电风扇表包含 Specifications 区。 (hint: Circular Coil and  | 电风扇颜色：Table3 仅 Dimensions 一行，读 015.jpg 一次仍无颜色字段→N/A；页码 Page 37 of 81；Table1 r1c0 与 Table3 r1c0 均有 Component & Specificat |
| Q152 | 016 | extract/string | Socket | 该表最左侧的表头或字段名是什么？ (hint: Photoelectric and Leads Set) | 本页顶部续表 Table1 r0c0；若按主表 Table2 则首个字段名为 The Box r2c0 |
| Q153 | 016 | extract/string | Component & Specification | 该表最右侧的表头或字段名是什么？ (hint: Photoelectric and Leads Set) | 取值列无独立表头文字；跨列标题 Table2 r1c0（备选：续表标签列 Capacitors r2c1） |
| Q156 | 016 | extract/string | ["Banana plugs.","Flexible leads.","Double (PVC) covered."] | 请提取“Leads Set 组成”对应的值。 (hint: Photoelectric and Leads Set) | Table3 r2c1/r3c1/r4c1（字段 Leads Set）；若按 r6「set of (9) pieces consist of」口径则为 (25)/(50)/(100) cm 三种长度 |
| Q158 | 016 | thinking/json_array | ["set of (9) pieces","11EU/2016 R1 Page 45 of 81","Yes","No"] | 请按表中顺序列出以下字段的答案：Leads Set 数量单位、第一页脚注格式、Photoelectric 是否带红字标题、Leads Set 是否含图片/示意表。 (hint: P | Table3 r6c0；页脚经读 016.jpg 一次确认为「11EU/2016 R1  Page 45 of 81」；Photoelectric Item Name 为红色斜体=Yes；全页无图片/示意图=No |
| Q168 | 017 | thinking/json_array | ["Idaho State University","313","250","Page 13"] | 请按表中顺序列出以下字段的答案：District 2 第二名学校、District 1 第一名分数、District 2 第一名分数、页脚。 (hint: Overall Rank | Table2 r3c2 / Table1 r2c1 / Table2 r2c1 / 页脚右 Page 13（页脚左为 Fall 2012 NDT Ranking Report） |
| Q178 | 018 | thinking/json_array | ["Teatro Principal","Servicios generales",5,"PCT gasóleo C"] | 请按表中顺序列出以下字段的答案：标黄服务、标蓝分组、表格页码、文件主题。 (hint: Datos de consumo estimado) | 标黄=334.06 Teatro Principal；标蓝=920.03 Servicios generales（橙色才是 Deportes）；页码取页脚 Página 5 de 14；主题取页脚 PCT gasóleo C，属推断 |
| Q179 | 019 | extract/string | 2.1. Santechnikos įtaisai | 该文件中主表或主区域的标题是什么？ (hint: Santykinis ir maksimalusis vandens srautas) | extract 记左栏框首行章节标题为该文字；题面 hint「Santykinis ir maksimalusis vandens srautas」在 extract 中无对应 |
| Q192 | 020 | extract/string | Program 1.1: Food regulatory activity and services to the Minister and Parliamen | 该表最左侧的表头或字段名是什么？ (hint: Program 1.1 financial table) | Table1 r0c0/r1c0 皆空，行名列无表头文字，取左列首个标签 r2c0 |
| Q196 | 020 | extract/number | 0 | 请提取“2013-14 Operating deficit (surplus)”对应的值。 (hint: Program 1.1 financial table) | Table1 r6c3（Operating deficit (surplus) × 2013-14）为「-」，按 nil 记 0 |
| Q197 | 020 | extract/number | 2169 | 请提取“2015-16 Expenses from own-source income”对应的值。 (hint: Program 1.1 financial table) | extract 中无「Expenses from own-source income」行，取最接近行 Revenues from independent sources r5c5 |
| Q208 | 021 | thinking/json_array | [0.22,0.45,8,16] | 请按表中顺序列出以下字段的答案：BTM Si%、2HM C%、红色限制单元数量、绿色数值单元数量。 (hint: Material composition limits) | BTM 疑为 B7M 笔误，取实测行 r10c2=0.220→0.22；2HM C% 取实测行 r12c1=0.450→0.45；红色限值单元=4 限值行×2 列=8，绿色数值单元=8 实测行×2 列=16（extract 配色核验注） |
| Q212 | 022 | extract/string | ASSETS | 该表最左侧的表头或字段名是什么？ (hint: Statement of financial position) | r0c0/r1c0 空，最左项目列无表头文字，取左列首个标签 r2c0 |
| Q229 | 024 | extract/string | Services performed and frequency | 该文件中主表或主区域的标题是什么？ (hint: Services performed and frequency) | 024 图内无独立标题行，hint/文档标题即此；表内首格为"Services Performed"(见Q232) |
| Q238 | 024 | thinking/json_array | [20,2,10,2] | 请按表中顺序列出以下字段的答案：Never serviced residential inland、Don’t know/refused residential total、Fre | 024 r6"Have never had equipment serviced" Inland=20；024无Don't know/refused与"once every two years"行，按同族025 Table1 r10c3=2 |
| Q240 | 025 | extract/string | 36 | 住宅客户中，Inland 地区选择“Never”的比例是多少？ | 025 r9"Never" Residential Inland r9c1原文存为"36"(该行其余格亦无%)，如按百分比读为36% |
| Q241 | 025 | extract/number | 0 | “Three or more times a year”这一行中，住宅客户 Mild 列的值是什么？ | 025 r3「Three or more times a year」Residential Mild 原格印作 --（无数据）；题型为 number，按 --→0 处理。若口径要求空值请改回 "" |
| Q247 | 025 | thinking/number | 1194 | 所有样本量，总计是多少？ | 025 Sample Size行 r2 全部6格求和 236+61+297+235+65+300=1194；若只计两个Total列则为597 |
| Q248 | 025 | thinking/json_array | ["Once every two years","Once every three years","Once every four years or less  | 在小型商业客户 Total 列中，找出比例低于10%的所有频率选项。 | 025 Small Commercial Total列(c6)：6、2、5、4<10；Sample Size(300)与Installed Central AC(n/a)排除；"Don't know/Refused"作是否计入需推断 |
| Q249 | 026 | extract/json_array | [3,1,"",""] | 2027年各季度，剂量错误的数量是多少？ | 026 Wrong Dose r2：1Q2017=3、2Q2017=1、3Q2017与4Q2017为空单元格；题目"2027"应为2017(表内年份) |
| Q252 | 026 | extract/string | Units | 该表最左侧的表头或字段名是什么？ | 026 表头r0c0为空白单元格，最左有字表头为r0c1="Units" |
| Q259 | 027 | extract/string | OCR benchmark table | 该文件中主表或主区域的标题是什么？ (hint: OCR benchmark table) | 027 图内无独立标题文字，主表/主区域标题按hint为OCR benchmark table |
| Q262 | 027 | extract/string | GLM-OCR | 该表最左侧的表头或字段名是什么？ (hint: OCR benchmark table) | 027 表头r0c0为空白，最左有字表头为r0c1="GLM-OCR"(其下为基准名/类别标签列) |
| Q269 | 028 | extract/string | 学期课程表 | 该文件中主表或主区域的标题是什么？ (hint: 学期课程表) | 028 Table1 名=学期课程表；extract「其他文字」称表框上方标题为「20  -20  学期第   学期课程表」（年份/学期为空格），题干 hint 亦为「学期课程表」，取表名 |
| Q278 | 028 | thinking/json_array | ["大学生心理健康教育(1-4周)","网络设备及应用(1-16周)","",5] | 请按表中顺序列出以下字段的答案：星期三第一二节、星期五第九十节、午休行文本、每周列数。 (hint: 学期课程表) | 028 r1c2/r2c3…：周三第1、2节=r1c3、r2c3=大学生心理健康教育(1-4周)；周五第9、10节=r9c5、r10c5=网络设备及应用(1-16周)；extract 明确表中无午休行→空串；「每周列数」按星期列计=5（若按 |
| Q294 | 030 | extract/number | 8 | 请提取“行数”对应的值。 (hint: Povinnosti výrobcu) | 030 数据行（义务 1.–8.）=8，含表头共 9 行（JSON row_count=9）；按「义务条数」取 8，口径需推断 |
| Q297 | 030 | extract/string | najneskôr 30 dní pred uvedením zariadenia výrobcu elektriny do prevádzky | 请提取“第三条期限”对应的值。 (hint: Povinnosti výrobcu) | 030 r3c0 含两个时间条件：「uvedených do prevádzky po 15. auguste」与「najneskôr 30 dní pred uvedením …」；取作为期限的那句，extract 备注亦并列两者，口径不 |
| Q315 | 032 | extract/number | 91 | 请提取“张萌分数”对应的值。 (hint: Excel测试成绩单) | 032 表内无「张萌」，只有 r1「张明」分数 91；按最接近行取值，题面姓名与 extract 对不上 |
| Q319 | 033 | extract/number | 116.03 | 房产面积是多少？ (hint: 不动产权信息表) | Table1 r7c1 面积="共有宗地面积46768.6㎡/房屋建筑面积116.03㎡"；"房产面积"取房屋建筑面积，与宗地面积存在口径歧义 |
| Q322 | 033 | extract/string | 权利人 | 该表最左侧的表头或字段名是什么？ (hint: 不动产权信息表) | 表头行数为0，取左列首个字段名 r0c0（口径为推断） |
| Q323 | 033 | extract/string | 权利其他状况 | 该表最下侧的表头或字段名是什么？ (hint: 不动产权信息表) | 表头行数为0，取左列最末字段名 r9c0（口径为推断） |
| Q332 | 034 | extract/string | 姓名 | 该表最左侧的表头或字段名是什么？ (hint: 员工工作信息表) | 表头行数为0，左列字段名首格 Table1 r0c0 |
| Q333 | 034 | extract/string | 姓名拼音 | 该表最右侧的表头或字段名是什么？ (hint: 员工工作信息表) | Table1 字段名分布在 col0 与 col2，最右侧字段名列首格 r0c2；col4 为无文字头像 |
| Q342 | 035 | extract/string | Concise and readable | 该表最左侧的表头或字段名是什么？ (hint: Markup format comparison) | 第1列表头单元格为空（无列名），取最左列首个字段名 r1c0；若按有文字表头则为 Quarkdown(r0c1) |
| Q351 | 036 | extract/number | 8 | 请给出该表可见主表的列数；如果图片基本为空则填写 0。 | 主表取 Table1 报关单表头信息区 col_count=8；若"主表"指 Table2 商品明细表则=10 |
| Q352 | 036 | extract/string | 境内发货人 | 该表最左侧的表头或字段名是什么？ | 表头行数为0，Table1 r0c0；跨三个表存在歧义 |
| Q353 | 036 | extract/string | 备案号 | 该表最右侧的表头或字段名是什么？ | Table1 顶行最右字段 r0c6(colspan2)；若以商品明细表为主表则为「征免」 |
| Q354 | 036 | extract/number | 121.75 | 手写批注的值是什么？ | 手写批注三段 19CT/121.75/1.2，题型为 number 故取其中的数值段 121.75；若口径要三段需改为字符串 |
| Q374 | 038 | extract/string | ["25", "30", "35"] | 请提取“Temperature levels”对应的值。 | 038 Table1 r2c3–c5（−1/0/1 三水平）；Levels 组另含 Range 列 25–35，若计入则为 ["25–35","25","30","35"] |
| Q375 | 038 | extract/string | ["4", "6", "8"] | 请提取“pH levels”对应的值。 | 038 Table1 r3c3–c5；同上未计入 Range 列 4–8 |
| Q376 | 038 | extract/string | ["4", "6", "8"] | 请提取“Initial dye concentration levels”对应的值。 | 038 Table1 r4c3–c5；同上未计入 Range 列 4–8 |
| Q377 | 038 | extract/string | ["50", "100", "150"] | 请提取“Mesh size levels”对应的值。 | 038 Table1 r5c3–c5；同上未计入 Range 列 50–150 |
| Q378 | 038 | thinking/json_array | [8.635, 84.172, "Coded name", 4] | 请按表中顺序列出以下字段的答案：HCMRM total pore volume、HCMRM average particle size、编码列名、设计因素数量。 | 038 Table3 r1c2=8.635、r1c3=84.172（题面 HCMRM，图中实为 HCMM，extract 已注明）；编码列名取表头 Coded name（若指编码取值则为 x1–x4）；设计因素数量 4（Table1 四行） |
| Q383 | 039 | extract/string | Utility decrement associated with moderate AD health state | 该表最右侧的表头或字段名是什么？ | 039 Table1 r0c4（跨2列，最右组表头）；最右列叶子表头为 Bootstrap SE* |
| Q388 | 039 | thinking/json_array | [0.1028, 0.0877] | 请按表中顺序列出以下字段的答案：Multiple R-squared、Adjusted R-squared。 | 039 Table1 r13c2、r14c2（EQ-5D 模型）；AD 效用减值模型对应 0.1415、0.1208，题目未指明模型 |
| Q392 | 040 | extract/string | Control N = 938 N | 该表最左侧的表头或字段名是什么？ | 040 Table1 r0c1（图中竖排三行 Control / N = 938 / N）；第 0 列（行名称列）表头为空，故取最左侧非空表头 |
| Q403 | 041 | extract/string | Maximum force (N) | 该表最右侧的表头或字段名是什么？ | 041 Table1 r0c5（跨3列，本表最右指标组）；最右列叶子表头为 C；若以整幅图下半 Table2 为准则最右组为 Maximum mean pressure (kPa) |
| Q414 | 043 | extract/number | 6 | 请提取“一级分类数量”对应的值。 (hint: 能力分类表) | 043 Table1「一级」列去重 6 项：模型能力、工具平台能力、开放性、应用广度、应用深度、应用生态；若指「分类」列一级则为 3 |
| Q419 | 044 | extract/string | 中标项目表 | 该文件中主表或主区域的标题是什么？ (hint: 中标项目表) | 044 Table1；图内无caption（上下均无标题/表号，外框完整），取tests.md hint名；若gold要求图内原文则取不到 |
| Q428 | 044 | thinking/json_array | ["10.41%","合同签订之日起至2024年12月31日，具体项目及工期按每个项目施工合同中确定","王永平","2023年4月12日"] | 请按表中顺序列出以下字段的答案：中标价、工期、项目经理、合同签订时间。 (hint: 中标项目表) | 中标价r1c4 rowspan3；工期r1c5虽题头为「天」实为文字说明；项目经理列三行不同（王永平/梁卫凤/胡浙明），单值字段取第1行；合同签订时间r1c6 |
| Q429 | 045 | extract/string | FinTabNet and PubTabNet results | 该文件中主表或主区域的标题是什么？ (hint: FinTabNet and PubTabNet results) | 045 Table1；图片本身无caption行，仅有FinTabNet/PubTabNet两个分组标题行，取tests.md hint（论文表题写法） |
| Q438 | 045 | thinking/json_array | [96.31,97.50,"PTN",2] | 请按表中顺序列出以下字段的答案：PubTabNet VAST TEDS、PubTabNet TSRFormer S-TEDS、训练数据集类型之一、表中分组数量。 (hint: Fi | VAST TEDS r20c3=96.31；TSRFormer S-TEDS r18c2=97.50；训练数据集类型取值有PTN/FTN/SciTSR三种，取出现最多的PTN（gold取哪一种不确定）；分组=FinTabNet+PubTab |
| Q440 | 046 | extract/string | 中英双语 | 该表主要使用哪种语言或语言组合？ | 046 Table1 字段名均为「English 中文」并列（如Vehicle department 用车部门），gold措辞可能为中英文/中英混合 |
| Q448 | 046 | thinking/json_array | ["021-88888888","公务出行","沪M888888","合小安"] | 请按表中顺序列出以下字段的答案：Driver contact number、Car reason、License plate number、Driver name。 | Driver contact number取第4-5行司机信息块（与License plate/Driver's name同块）的contact number联系电话=021-88888888；另有第2行「Contact 联系人 合小合」旁 |
| Q450 | 047 | extract/string | 中文 | 该表主要使用哪种语言或语言组合？ | 047 Table1（基本信息）以中文为主，夹E-mail等英文；若按整页含PS/CAD/Adobe计则可能标为中英混合 |
| Q459 | 048 | extract/string | 资产负债表 | 该文件中主表或主区域的标题是什么？ | 048 Table1 图内无caption行，最上方仅表头「项目\|期末余额\|年初余额」；图片顶端y<5有一行被裁切文字残留不可辨读，按报表科目性质推定为资产负债表，gold也可能取「项目」或hint「资产负债表（资产部分）」 |
| Q470 | 049 | extract/string | 中文为主，含英文 | 该表主要使用哪种语言或语言组合？ | 049 extract 其他文字：中文为主，商品名称/介绍含 NIKE SB COACHES、Nike Shield 等英文品牌技术名；语言组合表述口径不确定 |
| Q471 | 049 | extract/number | 4 | 请给出该表可见主表的列数；如果图片基本为空则填写 0。 | 049 Table1 可见主表列数 4（x≈9/97/325/412/642）；若题目指 Table2 尺码表则为 6，未指定表 |
| Q479 | 051 | extract/string | ["特殊关系确认：否","价格影响确认：否","支付特许权使用费确认：否","自报自缴："] | 最后一个表格的表头是什么？ | 051 Table3（最后一个表格）row0 四个表头单元格原样；若只取字段名则去掉「：否」 |
| Q480 | 051 | extract/string | 简体中文为主，含英文和数字 | 该表主要使用哪种语言或语言组合？ | 051 extract 其他文字（Q480）：简体中文，含 FOB、ROSSINKA、84818090.00；组合口径不确定 |
| Q481 | 051 | extract/number | 8 | 请给出该表可见主表的列数；如果图片基本为空则填写 0。 | 051 Table1 可见主表列数 8（按最细第 4 行计）；若按 Table2 出口商品明细表则 9，extract 自身亦注明两种口径 |
| Q484 | 051 | extract/string | Yes | 请提取“是否含二维码/图标”对应的值。 | 051 左上角有海关徽标图标、未发现二维码（顶部/编号被打码）；「二维码/图标」为复合项，取含图标=Yes |
| Q490 | 052 | extract/string | 简体中文为主，夹带英文与数字 | 该表主要使用哪种语言或语言组合？ | 052 extract：简体中文，夹 SOUTH MANILA, PHILIPPINES / PALLETS / CIF / USD；组合口径不确定 |
| Q491 | 052 | extract/number | 9 | 请给出该表可见主表的列数；如果图片基本为空则填写 0。 | 052 Table2 标注「可见主表，9 列」；若按 Table1 表头信息栏最细一行为 8，题目未指定表 |
| Q492 | 052 | extract/string | 项号 | 该表最左侧的表头或字段名是什么？ | 052 Table2 r0c0；若指 Table1 表单区则最左字段为 境内发货人 |
| Q493 | 052 | extract/string | 征免 | 该表最右侧的表头或字段名是什么？ | 052 Table2 r0c8；若指 Table1 最细一行则最右字段为 杂费 |
| Q502 | 053 | extract/string | Serving Size | 该表最左侧的表头或字段名是什么？ (hint: Nutrition Facts) | 053 无独立表头行；左列 c0 首个字段名 r1c0（extract 称左列为字段名/营养素名一列，备选 r0c0 标题 Nutrition Facts） |
| Q503 | 053 | extract/string | % Daily Value | 该表最右侧的表头或字段名是什么？ (hint: Nutrition Facts) | 053 右列 c1 无表头；r12 整行「% Daily Value」为含量列口径标题（备选 Amount Per Serving r3、或首个取值 About 1/4 cup (7g)） |
| Q524 | 055 | extract/string | 官方标配(原封) | 请提取“套餐分类之一”对应的值。 (hint: 套餐表) | 055 Table1 r1c0 为「套餐」列第一个分类值；同列其余取值 套餐A-F(定制/原封)、套餐G/H(原封)、加内存(定制)、加机械硬盘(定制)，「之一」gold 可能取其中任一项 |
| Q528 | 055 | thinking/json_array | [399,79999,"是",3] | 请按表中顺序列出以下字段的答案：最低活动价、最高活动价、备注中是否含退换规则、表格下方说明条数。 (hint: 套餐表) | 最低活动价=399（r12 加1000G机械硬盘 活动价列；若只统计套餐行则最低为 20699，见_verify/055 第5条口径分歧）；最高活动价=79999（r9 套餐H c12）；注2「3年内非人为原因质量问题硬件免费换新」属换货规 |
| Q529 | 056 | extract/string | 6 | 包含蓝色标签的模块一共有多少个？ (hint: 夏令营日程表) | 056 正文模块内蓝色标签 6 个（Day2 BP模块Problem 上午、Day3 BP模块Product、Day5 BP模块Business、Day2 BP模块Problem 下午、Day2 BP模块Solution、Day5 Stor |
| Q531 | 056 | extract/number | 7 | 请给出该表可见主表的列数；如果图片基本为空则填写 0。 (hint: 夏令营日程表) | 056 Table1 col_count=7（1 个时间列 + Day1-Day6）；若不计时序列 6 列，见_verify/056 第3条口径待确认 |
| Q532 | 056 | extract/string | 时间段 | 该表最左侧的表头或字段名是什么？ (hint: 夏令营日程表) | 056 表头 r0c0 无文字（extract：时间列无文字标题，仅显示 9:30\|12:00 等时间段）；gold 可能为「时间」/「时间段」或改取 r0c1「Day 1 / 机会发现」，见_verify/056 第2条 |
| Q542 | 057 | extract/string | 公司 | 该表最左侧的表头或字段名是什么？ (hint: 芯片公司薪酬图表) | 057 表头 r0c0、r0c1 在图中均无文字标题（r0c0 位置为「澎湃·美数课」栏目标识），第 0 列为公司名；gold 可能为「CEO总薪酬」（最左侧有文字的表头）或「澎湃·美数课」，见_verify/057 第1条 |
| Q549 | 058 | structure/json | {"row_count":1,"col_count":6,"cells":[{"text":"","row":0,"col":0,"rowspan":1,"co | 请恢复 58.pdf 中“Table 1 DeepSeek 基座模型对比”的表头行结构。 (hint: Table 1 DeepSeek 基座模型对比) | 58.pdf Table 1 表头仅 1 行、6 列（首列为竖排大类列、表头空白）；_verify/058 第2条记旧版按 5 列建模（丢弃首列）或将 Benchmark 记 colspan=2，且来自 pdf 文字层重建无像素核对 |
| Q550 | 058 | extract/json_array | ["MoE","MoE","MoE"] | 请从 58.pdf 的“Table 1 DeepSeek 基座模型对比”中提取：Architecture 行三个模型的值。 (hint: Table 1 DeepSeek 基座模型 | 58.pdf r1c3/c4/c5（Architecture 行三模型列，按表头左→右 V3.2/Flash/Pro）；058 为文字层重建，列归属未经像素核对 |
| Q551 | 058 | extract/string | 1.6T | 请从 58.pdf 的“Table 1 DeepSeek 基座模型对比”中提取：DeepSeek-V4-Pro Base 的 # Total Params。 (hint: Tabl | 58.pdf r3c5（# Total Params 行 DeepSeek-V4-Pro Base）；纯数值口径则为 1.6；文字层重建，列归属待核 |
| Q552 | 058 | extract/json_array | [80.1,82.6,83.1] | 请从 58.pdf 的“Table 1 DeepSeek 基座模型对比”中提取：AGIEval (EM) 的三列分数。 (hint: Table 1 DeepSeek 基座模型对比 | 58.pdf r4c3/c4/c5 AGIEval (EM) 三模型列；文字层重建，列归属待核 |
| Q553 | 058 | extract/number | 73.5 | 请从 58.pdf 的“Table 1 DeepSeek 基座模型对比”中提取：MMLU-Pro (EM) 中 DeepSeek-V4-Pro Base 的分数。 (hint: T | 58.pdf r7c5（MMLU-Pro (EM) 行 DeepSeek-V4-Pro Base）；文字层重建，列归属待核 |
| Q554 | 058 | extract/json_array | [62.8,69.5,76.8] | 请从 58.pdf 的“Table 1 DeepSeek 基座模型对比”中提取：HumanEval (Pass@1) 的三列分数。 (hint: Table 1 DeepSeek  | 58.pdf r22c3/c4/c5 HumanEval (Pass@1)；文字层重建，列归属待核 |
| Q555 | 058 | extract/number | 44.7 | 请从 58.pdf 的“Table 1 DeepSeek 基座模型对比”中提取：LongBench-V2 (EM) 中 DeepSeek-V4-Flash Base 的分数。 (h | 58.pdf r27c4（LongBench-V2 (EM)，Long Context 组唯一一行，Flash Base 列）；文字层重建，列归属待核 |
| Q556 | 058 | thinking/number | 8 | 请计算 MMLU-Pro (EM) 中 DeepSeek-V4-Pro Base 比 DeepSeek-V3.2 Base 高多少分。 (hint: Table 1 DeepSee | 58.pdf r7c5 73.5 − r7c3 65.5 = 8.0；文字层重建，列归属待核 |
| Q557 | 058 | thinking/string | DeepSeek-V4-Pro Base | 请判断 AGIEval (EM) 三个模型中分数最高的模型名称。 (hint: Table 1 DeepSeek 基座模型对比) | 58.pdf AGIEval (EM) r4 三值 80.1/82.6/83.1，最高 83.1 落在 c5 即 DeepSeek-V4-Pro Base；文字层重建 |
| Q558 | 058 | thinking/number | 183.9 | 请计算 World Knowl. 下 C-Eval 与 CMMLU 两项中 DeepSeek-V4-Pro Base 分数之和。 (hint: Table 1 DeepSeek 基 | 58.pdf World Knowl. 组 C-Eval (EM) r9c5 93.1 + CMMLU (EM) r10c5 90.8 = 183.9；文字层重建，列归属待核 |
| Q559 | 059 | structure/json | {"row_count":1,"col_count":8,"cells":[{"text":"","row":0,"col":0,"rowspan":1,"co | 请恢复 59.pdf 中“Table 6 DeepSeek-V4-Pro-Max 与其他模型对比”的表头行结构。 (hint: Table 6 DeepSeek-V4-Pro-Ma | 59.pdf Table 6 表头 1 行 8 列（首列竖排大类列无表头文字）；_verify/059 第2条记旧版 col_count=7 未含该列，且来自 pdf 文字层重建无像素核对 |
| Q560 | 059 | extract/json_array | [46.2,45.3,75.6,36.9,38.1,57.9] | 请从 59.pdf 的“Table 6 DeepSeek-V4-Pro-Max 与其他模型对比”中提取：SimpleQA-Verified (Pass@1) 六个模型分数。 (hi | 59.pdf r2c2-c7 SimpleQA-Verified (Pass@1)，按表头六模型列 Opus/GPT/Gemini/K2.6/GLM/DS 顺序；文字层重建，列归属待核 |
| Q561 | 059 | extract/number | 3206 | 请从 59.pdf 的“Table 6 DeepSeek-V4-Pro-Max 与其他模型对比”中提取：Codeforces (Rating) 中 DS-V4-Pro Max 的值 | 59.pdf r7c7（Codeforces (Rating) DS-V4-Pro Max）；文字层重建 |
| Q562 | 059 | extract/number | 90.2 | 请从 59.pdf 的“Table 6 DeepSeek-V4-Pro-Max 与其他模型对比”中提取：Apex Shortlist (Pass@1) 中 DS-V4-Pro Ma | 59.pdf r11c7（Apex Shortlist (Pass@1) DS-V4-Pro Max）；文字层重建 |
| Q563 | 059 | extract/number | 75.1 | 请从 59.pdf 的“Table 6 DeepSeek-V4-Pro-Max 与其他模型对比”中提取：Terminal Bench 2.0 (Acc) 中 GPT-5.4 xHi | 59.pdf r14c3（Terminal Bench 2.0 (Acc) GPT-5.4 xHigh）；文字层重建 |
| Q564 | 059 | extract/number | 1619 | 请从 59.pdf 的“Table 6 DeepSeek-V4-Pro-Max 与其他模型对比”中提取：GDPval-AA (Elo) 中 Opus-4.6 Max 的值。 (hi | 59.pdf r20c2（GDPval-AA (Elo) Opus-4.6 Max）；文字层重建 |
| Q565 | 059 | extract/number | 40.7 | 请从 59.pdf 的“Table 6 DeepSeek-V4-Pro-Max 与其他模型对比”中提取：Toolathlon (Pass@1) 中 GLM-5.1 Thinking | 59.pdf r22c6（Toolathlon (Pass@1) GLM-5.1 Thinking）；文字层重建 |
| Q566 | 059 | thinking/number | 4.2 | 请计算 GPQA Diamond 中 Gemini-3.1-Pro High 与 DS-V4-Pro Max 的分差。 (hint: Table 6 DeepSeek-V4-Pro | 59.pdf GPQA Diamond r4c4 94.3 − r4c7 90.1 = 4.2；文字层重建，列归属待核 |
| Q567 | 059 | thinking/number | 60.9 | 请找出 Apex (Pass@1) 六个模型中的最高分。 (hint: Table 6 DeepSeek-V4-Pro-Max 与其他模型对比) | 59.pdf Apex (Pass@1) r10 c2-c7 = 34.5/54.1/60.9/24.0/11.5/38.3，最高 60.9（Gemini-3.1-Pro High）；文字层重建 |
| Q568 | 059 | thinking/number | 82.80 | 请计算 BrowseComp (Pass@1) 中 Gemini-3.1-Pro High、K2.6 Thinking、GLM-5.1 Thinking 三者平均分，保留两位小数。 | 59.pdf BrowseComp (Pass@1) r18：c4 85.9 + c5 83.2 + c6 79.3 = 248.4，÷3 = 82.80；文字层重建，列归属待核 |
| Q580 | 061 | extract/json_array | ["Subtotal (小计)",1349,879,436,34,65.16,32.32,2.52] | 请从 61.pdf 的“Table 12 中文功能写作评估”中提取：Business Writing 的 Subtotal 行。 (hint: Table 12 中文功能写作评估) | Table 12 Business Writing 组 Subtotal 行 r11 全行（c3–c8 属 Internal Evaluation 列组，c0 被大类 rowspan 覆盖）；是否包含行标签口径不明，纯数值版为[1349,8 |
| Q592 | 062 | extract/json_array | [24,24,0] | 请从 62.pdf 的“Table 13 中文创意写作评估”中提取：Classical Poetry (古诗文) 的指令遵循 DS/Gem/Tie。 (hint: Table 13 | Table 13 Classical Poetry r10c2/c3/c4 = 指令遵循组 DS/Gem/Tie 三值；脚本草稿[24,24,0,50,50,0]把同组 DS%/Gem%/Tie% 也带上，取值个数口径待定（备选[24,24 |
| Q595 | 062 | extract/json_array | [4,2,0] | 请从 62.pdf 的“Table 13 中文创意写作评估”中提取：Creative Writing (创意写作) 的写作质量 DS/Gem/Tie。 (hint: Table 1 | Table 13 Creative Writing r17c8/c9/c10 = 写作质量组 DS/Gem/Tie 三值（勿取指令遵循组 r17c2/c3/c4=2,4,0）；脚本草稿[4,2,0,66.67,33.33,0]多带百分比，个 |
| Q615 | 064 | extract/json_array | [32,35] | 请从 64.pdf 的“Table 5”中提取：Average reduction 行的 Estimated total/low flow reduction。 (hint: Ta | Table 5 列组 Estimated from Fig. 4 内 c5=32、c6=35；脚本草稿[32,"<20"]把 Published 组 c4 当成 Estimated low flow，属跨列组错配；另 extract r9c |
| Q616 | 064 | thinking/number | -9 | 请计算 Redhill 的 Published total flow reduction 与 Estimated total flow reduction 的差值。 (hint:  | Table 5 Redhill Published total r7c3 66 − Estimated total r7c5 75 = -9；若评测按绝对值则为 9 |
| Q625 | 065 | extract/string | 6.50 - 7.00 元 | 请从 65.pdf 的“盈利预测和财务指标”中提取：合理估值区间。 (hint: 盈利预测和财务指标) | 值不在 Table1，取自065 Table2 基础数据 r2c1「合理估值」（hint 指向盈利预测表，表选择靠推断；文字层为 6.50-7.00元，空格为第一遍可读写法） |
| Q630 | 066 | extract/json_array | [21021,22776,24601] | 请从 66.pdf 的“图7 盈利预测假设拆分表”中提取：调整后 2024-2026 年收入。 | 收入金额 r1 c3/c4/c5（表内单位百万元）；「调整后」=表内值（正文210.2/227.8/246.0亿元印证），若gold按亿元则应为[210.2,227.8,246.0] |
| Q631 | 066 | extract/json_array | [220.2,247.7,275.3] | 请从 66.pdf 的“图7 盈利预测假设拆分表”中提取：收入前值 2024-2026 年。 | 表内无前值行，取066正文1「收入…（前值为220.2/247.7/275.3 亿元）」，单位亿元（若折百万元则22020/24770/27530） |
| Q632 | 066 | extract/json_array | ["44.4%","44.6%","44.6%"] | 请从 66.pdf 的“图7 盈利预测假设拆分表”中提取：调整后毛利率 2024-2026 年。 | 毛利率 r13 c3/c4/c5，正文2印证；保留百分号写法（若gold数值化则为[44.4,44.6,44.6]） |
| Q635 | 066 | extract/json_array | [28.5,32.7,36.2] | 请从 66.pdf 的“图7 盈利预测假设拆分表”中提取：归母净利润前值 2024-2026 年。 | 表内无前值行，取066正文「归母净利润…（前值为 28.5/32.7/36.2 亿元）」，单位亿元 |
| Q636 | 066 | thinking/number | 29.3 | 请计算 2026E 调整后收入比前值低多少亿元。 | 前值275.3 − 调整后246.0 = 29.3 亿元（若用表内精确值24601→246.01则29.29） |
| Q637 | 066 | thinking/number | 1.1 | 请计算 2024E 销售费用率调整后比前值高多少百分点。 | 22.6%(表 r20c3) − 21.5%(正文前值2024E) = 1.1 百分点；前值仅见于正文 |
| Q638 | 066 | thinking/number | 8163 | 请计算 2024-2026 年调整后归母净利润合计。 | 归母净利润合计 r28 c3/c4/c5 = 2397+2764+3002 = 8163 百万元（=81.6 亿元，题目未给单位） |
| Q649 | 068 | structure/json | {"row_count":2,"col_count":10,"cells":[{"text":"","row":0,"col":0,"rowspan":2,"c | 请恢复 68.pdf 中“第一张表”的表头行结构。 | 068 Table1 表头2行；Before跨5列/After跨4列及首列rowspan=2 由x中心推断，无像素核对 |
| Q659 | 069 | structure/json | {"row_count":2,"col_count":6,"cells":[{"text":"","row":0,"col":0,"rowspan":2,"co | 请恢复 69.pdf 中“Table 1 SQA perturbation results”的表头行结构。 (hint: Table 1 SQA perturbation resu | 069 Table1 表头2行；Before跨3列/After跨2列由x中心(≈26.9/≈29.9)推断，竖线位置无像素验证 |
| Q679 | 071 | structure/json | {"row_count":4,"col_count":25,"cells":[{"text":"合金牌号","row":0,"col":0,"rowspan": | 请恢复 71.pdf 中“表1 工业纯钛、α型和近α型钛合金牌号和化学成分”的表头行结构。 | 按 extract 4 行平铺；列组「杂质，不大于」按 colspan=7 覆盖 col18–24（含「其他元素」单一/总和），若按 colspan=5 则「其他元素」应上移第 1 行；files/headersquestion.md 的  |
| Q689 | 072 | structure/json | {"row_count":4,"col_count":25,"cells":[{"text":"合金牌号","row":0,"col":0,"rowspan": | 请恢复 72.pdf 中“表1（续）和表2 β型和近β型钛合金牌号及化学成分”的表头行结构。 | 题面含两张表：本答案取 Table1「表1（续）」4×25 表头（与 071 同）；Table2 表2 的表头为 4×20（主要成分 col2–12、杂质，不大于 col13–19），若 gold 取表2 需换用；列组「杂质，不大于」按 c |
| Q699 | 073 | structure/json | {"row_count":4,"col_count":20,"cells":[{"text":"合金牌号","row":0,"col":0,"rowspan": | 请恢复 73.pdf 中“表2（续）”的表头行结构。 | 按 extract 4×20 平铺；列组「杂质，不大于」col13–19 按 colspan=7（含「其他元素」单一/总和），colspan=5 口径未决；files/headersquestion.md 的 Q699 参考 JSON 元素 |
| Q703 | 073 | extract/string | 2 | 请从 73.pdf 的“表2（续）”中锆元素含量大于 1.5 的有多少个？ | 列组「主要成分」下子列 Zr（c8）仅两行有值：TB9 3.5~4.5、TB17 0.5~2.5；按区间上限>1.5 计 2 个，按区间下限>1.5（整体大于）计 1 个（仅 TB9）；「—」不计 |
| Q704 | 073 | extract/string | 2.5~3.5、2.6~3.4、—、2.5~3.5、3.0~4.0、2.5~3.5、—、—、3.0~4.5、—、3.5~4.5、2.5~3.5、3.5~5.5 | 请从 73.pdf 的“表2（续）”中提取：表格中的 Al 列单元格内容。 | 列组「主要成分」下子列 Al（c3）TB5→TB17 共 13 格、按行序以「、」连接（题型为 string，非数组）；若 gold 只要表头文本则为「Al」，若要求杂质组需另计（本表 Al 只在「主要成分」组出现一次） |
| Q707 | 073 | thinking/number | 4 | 请计算该 PDF 的页数与第1页可见主表数量的乘积。 | 页数 2 × 第 1 页可见主表 2 张（表2（续）、表3）= 4；若「主表」只算被提取的表2（续）则为 2×1=2 |
| Q708 | 073 | thinking/string | Nb | 请从 73.pdf 的““表2（续）”中TB14中含量最多的元素？ | TB14（Ti-45Nb）列组「主要成分」下子列 Nb（c9）=42.0~47.0 为唯一大值元素；但同组 Ti 列（c2）为「余量」（约 53%~58%），若把「余量」计入则含量最多的是 Ti——两种结果：计入=Ti、不计入=Nb |
| Q709 | 074 | structure/json | {"row_count":3,"col_count":4,"cells":[{"text":"Invoice #123456789","row":0,"col" | 请恢复 74.jpg 中“A complex table invoice”的表头行结构。 (hint: A complex table invoice) | 按 extract 的「表头行数: 3」（HTML 语义：Invoice 行 3+1、地址行 2+2、列名行 1+1+1+1）；若按视觉文字行计 6 行表头（全表 row_count 8→11）则需重算；files/headersquest |
| Q710 | 074 | extract/string | 123456789 | 请从 74.jpg 的“A complex table invoice”中提取：Invoice 编号。 (hint: A complex table invoice) | row0 合并格（col0 colspan=3）原文为「Invoice #123456789」；题问「编号」故取纯数字，若 gold 要求原样整格文本则为「Invoice #123456789」（或 #123456789） |
| Q719 | 075 | structure/json | {"row_count":3,"col_count":13,"cells":[{"text":"Common","row":0,"col":0,"rowspan | 请恢复 75.jpg 中“Pro Forma Capitalization Table”的表头行结构。 (hint: Pro Forma Capitalization Table) | 075 Table1 r0-r2；按现产物：Exit 下 $20000000(r1c11)/Multiple(r1c12) 各 rowspan=1、r2c11-12 补空格；角格 Common rowspan=3。未决口径见 _verify |
| Q729 | 076 | structure/json | {"row_count":2,"col_count":2,"cells":[{"text":"Income Statement:","row":0,"col": | 请恢复 76.jpg 中“Simple Income Statement”的表头行结构。 (hint: Simple Income Statement) | 076 Table1 表头按现产物 row_count=2（r0 "Income Statement:" colspan=2；r1 "Revenue:" + "Year 1"）。未决：若把整行深蓝条视作标题带、只认 "Year 1" 一行为 |
| Q737 | 076 | thinking/number | -700 | 请计算 Sales & Marketing、Research & Development、General & Administrative 三项经营费用合计。 (hint: Sim | 076 r15(-300)+r16(-250)+r17(-150)=-700，等于 r18 Total Operating Expenses "(700)"。符号口径未决：若按费用绝对值口径应为 700 |
| Q738 | 076 | thinking/string | 15.0% | 请用 Net Income 除以 Total Revenue 计算净利率。 (hint: Simple Income Statement) | 076 150/1000=0.15 → 15.0%，与 r26 印值一致。string 形式不确定（也可能要 0.15 或 15%） |
| Q739 | 077 | structure/json | {"row_count":1,"col_count":3,"cells":[{"text":"","row":0,"col":0,"rowspan":1,"co | 请恢复 77.pdf 中“Monster Beverage consolidated financial statements”的表头行结构。 (hint: Monster Bev | 077 hint 为整页级，实含三表（Balance Sheets 1x3、Income Statement/Cash Flows 1x4），取第一张 Table1 表头（r0c0 空、r0c1/c2 日期）。备选口径：{"",2021,2 |
| Q768 | 079 | thinking/number | 23765 | 请计算 2017 Sales and maturities of marketable securities 减 Purchases of marketable securitie | 079 r22c3 9988 减 r23c3 "(13777)"：按括号转负号口径 9988-(-13777)=23765；若按绝对值口径为 9988-13777=-3789，符号约定未决（_verify/079.md 同记） |
| Q769 | 080 | thinking/number | 45 | 请恢复 80.png 中 Balance 表的 Cash 行，对应在 CashFlow 表的哪一行？ (hint: Historical Results financial sta | 080 Table1（46 行单表）：Balance 段 Cash=row16，六值 167971/181210/183715/211069/239550/272530 与 Cash Flow 段 Closing Cash Balance= |
| Q791 | 082 | extract/string | 第 7 页 共 10 页 | 请从 82.png 的“表1-2 分部分项工程量清单及计价表（号清单）”中提取：页码标识。 (hint: 表1-2 分部分项工程量清单及计价表（号清单）) | 082「其他文字」表头上方右侧页码标识；截图底部续页表头另有一处「第 8 页 共 10 页」，本表数据行所在页为第 7 页；图中数字两侧空格数不确定 |
| Q817 | 084 | thinking/string | Stearalkonium Chloride | 请找出可见行中 Resistance index 最高的化学品。 (hint: Catalog of chemicals) | 084 Table1 col3 Resistance index 可见 15 行最大值 0.9658 并列出现两次：Stearalkonium Chloride(row8) 与 Guar Gum(row13)；按表内先后取首行，若 gold |
| Q840 | 087 | extract/number | 0.91 | 请从 87.png 的“Classification Results Heatmap”中提取：Apple 在 Data1-Recall 的值。 (hint: Classificat | 087 Table1 Apple r1 × Data1-Recall c2；色阶反演值（Pass2-A 与格内标注一致，最大偏差 0.0036） |
| Q841 | 087 | extract/number | 0.86 | 请从 87.png 的“Classification Results Heatmap”中提取：Banana 在 Data2-Orig-Precision 的值。 (hint: Cl | 087 Table1 Banana r2 × Data2-Orig-Precision c4；色阶反演值 |
| Q842 | 087 | extract/number | 0.28 | 请从 87.png 的“Classification Results Heatmap”中提取：Grapes 在 Data2-Exp3-Recall 的值。 (hint: Class | 087 Table1 Grapes r3 × Data2-Exp3-Recall c8；色阶反演值 |
| Q843 | 087 | extract/number | 0.87 | 请从 87.png 的“Classification Results Heatmap”中提取：Mango 在 Data2-Orig-Precision 的值。 (hint: Cla | 087 Table1 Mango r4 × Data2-Orig-Precision c4；色阶反演值 |
| Q844 | 087 | extract/number | 0.18 | 请从 87.png 的“Classification Results Heatmap”中提取：Orange 在 Data1-F1 的值。 (hint: Classification | 087 Table1 Orange r5 × Data1-F1 c3；色阶反演值 |
| Q845 | 087 | extract/number | 0.87 | 请从 87.png 的“Classification Results Heatmap”中提取：Apple 在 Data2-Exp4-F1 的值。 (hint: Classifica | 087 Table1 Apple r1 × Data2-Exp4-F1 c12；色阶反演值 |
| Q846 | 087 | thinking/number | 0.76 | 请计算 Apple 的 Data1-Precision 与 Data1-Recall 的平均值。 (hint: Classification Results Heatmap) | 087 Table1 Apple：(Data1-Precision r1c1 0.61 + Data1-Recall r1c2 0.91)/2 = 0.76；色阶反演值 |
| Q848 | 087 | thinking/number | 0.73 | 请计算 Banana 在前三个 Data2-Orig 指标的平均值，保留两位小数。 (hint: Classification Results Heatmap) | 087 Table1 Banana Data2-Orig 三项 c4/c5/c6 = 0.86/0.81/0.53，(0.86+0.81+0.53)/3 = 0.7333 → 0.73（两位小数）；色阶反演值 |
| Q849 | 088 | structure/json | {"row_count":2,"col_count":9,"cells":[{"text":"Games by Continent","row":0,"col" | 请恢复 88.png 中“Games by Continent”的表头行结构。 (hint: Games by Continent) | 按本轮修正后的 088extract.md（表头2行、像素竖线 x=179/423/727 → Place=Flag/City/Country 即 c2-4、Dates=Year/From/To 即 c5-7、c0-1 空、c8 空）给；注 |
| Q859 | 089 | thinking/json | {"count":10} | 请恢复 89.png 中红色的方块一共有多少个？ (hint: colored merged-cell layout) | _verify/089.md 判读：红色(255,0,0)连通块共 10 个 = 带编号 1(r0-2,c0)/8(r7-9,c3)/15(r14,c3) 三块 + 7 个空白红块（见 089extract.md 颜色补充说明）；另一口径「 |
| Q861 | 089 | extract/number | 9 | 请从 89.png 的“colored merged-cell layout”中提取：黄色小块中位于上方的编号。 (hint: colored merged-cell layout | 089 _verify/089.md 登记的未决口径：按 Q862/Q866 对"黄色小块"的同一口径（紫色块右侧 r8c1=9、r9c1=10），上方者为 9（row8）；另一口径按像素纯黄(255,255,0)小块 3(r2,c1-2) |
| Q862 | 089 | extract/json_array | [9, 10] | 请从 89.png 的“colored merged-cell layout”中提取：紫色大块内黄色小块编号。 (hint: colored merged-cell layout) | _verify/089.md 判读：紫色大块 7（r6-9,c0）右侧与其同高的成对小块 r8c1=9、r9c1=10，按 Q866 口径记为紫色区域内黄色小块 → [9,10]；严格像素上 9 为橙(255,192,0)、10 为黄(25 |
| Q876 | 090 | thinking/number | 8 | 请计算包含 RowSpan="3" 的两个合并区域覆盖的行数合计。 (hint: merged-cell spreadsheet example) | 两个同时含 RowSpan+ColumnSpan 标注的区域：C3:D5(3行)+E3:F7(5行)=8；若仅按字面 RowSpan="3" 则只有 1 个区域=3 |
| Q889 | 092 | structure/json | {"row_count":6,"col_count":13,"cells":[{"text":"FUNNEL MANAGEMENT PLAN BASED ON  | 请恢复 92.jpg 中“Funnel management plan conversion rates”的表头行结构。 (hint: Funnel management plan | 表头 6 行裁剪自 092extract.md；Account Manager=colspan3 / Debaljit Mukherjee=colspan10（_verify/092 像素+中心+算术定稿），但 headersquestio |
| Q890 | 092 | extract/string | Debaljit Mukherjee | 请从 92.jpg 的“Funnel management plan conversion rates”中提取：Account Manager。 (hint: Funnel man | r1 col3-col12 即 Account Manager 标签格的取值；若题目只要标签本身则答案为 "Account Manager" |

## 附：与 `files/headersquestion.md` 手工参考答案不一致的结构题

参考文件写于本轮重提取之前，其中若干文档（071/072/073/074/075/092）的表头建模已按两遍复核结果重建。
以下条目**保留 extract 口径的答案进入提交**，仅在此列出供人工定夺。

| 题号 | 文档 | 差异 |
|---|---|---|
| Q679 | 071 | 行列数一致、单元格建模不同<br>参考：`{"row_count":4,"col_count":25,"cells":[{"text":"合金牌号","row":0,"col":0,"rowspan":3,"colspan":1},{"text":"名义化学成分","row":0,"col":1,"rowspan":3,"colspan":1},{"text":"化学成分（质量分数）/%","row":0,"col":23,"rowspan":3,"colspan":1},{"text":"主要成分","row":1,"col":2,"rowspan":1,"colspan":16},{"text":"杂质，不大于","row":1,`<br>现答案：`{"row_count":4,"col_count":25,"cells":[{"text":"合金牌号","row":0,"col":0,"rowspan":4,"colspan":1},{"text":"名义化学成分","row":0,"col":1,"rowspan":4,"colspan":1},{"text":"化学成分（质量分数）/%","row":0,"col":2,"rowspan":1,"colspan":23},{"text":"主要成分","row":1,"col":2,"rowspan":1,"colspan":16},{"text":"杂质，不大于","row":1,` |
| Q699 | 073 | 行列数一致、单元格建模不同<br>参考：`{"row_count":4,"col_count":20,"cells":[{"text":"合金牌号","row":0,"col":0,"rowspan":3,"colspan":1},{"text":"名义化学成分","row":0,"col":1,"rowspan":3,"colspan":1},{"text":"化学成分（质量分数）/%","row":0,"col":1,"rowspan":3,"colspan":1},{"text":"主要成分","row":1,"col":2,"rowspan":1,"colspan":11},{"text":"杂质，不大于","row":1,"`<br>现答案：`{"row_count":4,"col_count":20,"cells":[{"text":"合金牌号","row":0,"col":0,"rowspan":4,"colspan":1},{"text":"名义化学成分","row":0,"col":1,"rowspan":4,"colspan":1},{"text":"化学成分（质量分数）/%","row":0,"col":2,"rowspan":1,"colspan":18},{"text":"主要成分","row":1,"col":2,"rowspan":1,"colspan":11},{"text":"杂质，不大于","row":1,` |
| Q709 | 074 | 行列数一致、单元格建模不同<br>参考：`{"row_count":3,"col_count":4,"cells":[{"text":"Invoice #123456789","row":0,"col":0,"rowspan":1,"colspan":3},{"text":"14 January 2025","row":0,"col":3,"rowspan":1,"colspan":1},{"text":"Pay to:","row":1,"col":0,"rowspan":1,"colspan":2},{"text":"Customer:","row":1,"col":2,"rowspan":1,"colspan":2},{"tex`<br>现答案：`{"row_count":3,"col_count":4,"cells":[{"text":"Invoice #123456789","row":0,"col":0,"rowspan":1,"colspan":3},{"text":"14 January 2025","row":0,"col":3,"rowspan":1,"colspan":1},{"text":"Pay to: Acme Billing Co. 123 Main St. Cityville, NA 12345","row":1,"col":0,"rowspan":1,"colspan":2},{"text":"Custome` |
| Q719 | 075 | 行列数一致、单元格建模不同<br>参考：`{"row_count":3,"col_count":13,"cells":[{"text":"Common","row":0,"col":0,"rowspan":3,"colspan":1},{"text":"Common Stock","row":0,"col":1,"rowspan":1,"colspan":4},{"text":"Investor Rounds","row":0,"col":5,"rowspan":1,"colspan":6},{"text":"Exit","row":0,"col":11,"rowspan":1,"colspan":2},{"text":"Founde`<br>现答案：`{"row_count":3,"col_count":13,"cells":[{"text":"Common","row":0,"col":0,"rowspan":3,"colspan":1},{"text":"Common Stock","row":0,"col":1,"rowspan":1,"colspan":4},{"text":"Investor Rounds","row":0,"col":5,"rowspan":1,"colspan":6},{"text":"Exit","row":0,"col":11,"rowspan":1,"colspan":2},{"text":"Founde` |
| Q849 | 088 | 行列数不同（参考 3×9 / 现答案 2×9）<br>参考：`{"row_count":3,"col_count":9,"cells":[{"text":"Games by Continent","row":0,"col":0,"rowspan":1,"colspan":9},{"text":"","row":1,"col":0,"rowspan":1,"colspan":1},{"text":"Place","row":1,"col":1,"rowspan":1,"colspan":3},{"text":"Dates","row":1,"col":5,"rowspan":1,"colspan":3},{"text":"Season","row":2,"`<br>现答案：`{"row_count":2,"col_count":9,"cells":[{"text":"Games by Continent","row":0,"col":0,"rowspan":1,"colspan":9},{"text":"","row":1,"col":0,"rowspan":1,"colspan":2},{"text":"Place","row":1,"col":2,"rowspan":1,"colspan":3},{"text":"Dates","row":1,"col":5,"rowspan":1,"colspan":3},{"text":"","row":1,"col":8` |
| Q889 | 092 | 行列数一致、单元格建模不同<br>参考：`{"row_count":6,"col_count":13,"cells":[{"text":"FUNNEL MANAGEMENT PLAN BASED ON INDIVIDUAL CONVERSION RATES","row":0,"col":0,"rowspan":1,"colspan":13},{"text":"Account Manager","row":1,"col":0,"rowspan":1,"colspan":3},{"text":"Debaljit Mukherjee","row":1,"col":3,"rowspan":1,"colspan":9},{"text":"","`<br>现答案：`{"row_count":6,"col_count":13,"cells":[{"text":"FUNNEL MANAGEMENT PLAN BASED ON INDIVIDUAL CONVERSION RATES","row":0,"col":0,"rowspan":1,"colspan":13},{"text":"Account Manager","row":1,"col":0,"rowspan":1,"colspan":3},{"text":"Debaljit Mukherjee","row":1,"col":3,"rowspan":1,"colspan":10},{"text":"",` |
| Q899 | 093 | 行列数一致、单元格建模不同<br>参考：`{"row_count":2,"col_count":3,"cells":[{"text":"XXX","row":0,"col":0,"rowspan":1,"colspan":1},{"text":"Summary","row":0,"col":1,"rowspan":1,"colspan":2},{"text":"Description","row":1,"col":1,"rowspan":1,"colspan":1},{"text":"Variable Names(units)","row":1,"col":2,"rowspan":1,"colspan":1}]}`<br>现答案：`{"row_count":2,"col_count":3,"cells":[{"text":"XXX","row":0,"col":0,"rowspan":1,"colspan":1},{"text":"Summary","row":0,"col":1,"rowspan":1,"colspan":2},{"text":"","row":1,"col":0,"rowspan":1,"colspan":1},{"text":"Description","row":1,"col":1,"rowspan":1,"colspan":1},{"text":"Variable Names(units)","` |
