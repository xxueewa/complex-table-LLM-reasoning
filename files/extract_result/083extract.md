# 083 - The Error Rate on Different Forms

## Tables

### Table 1: The Error Rate on Different Forms
- 来源: files/images/083.png
- 表头行数: 2（第 0-1 行为表头；「Error rate* (Y/X) × 100 (%)」为 colspan=2 的二级表头，下辖「X/Y」「%age」；「Form name」「A」「B」「Total fields (X = A × B)」「Fields with errors (Y)」rowspan=2。表格最上方的标题「The Error Rate on Different Forms」是跨 7 列的合并标题行，不计入表头行数，见「其他文字」）
- 数据行: 8 行（分组行 High Risk Errors、Breast pathology、Clinical follow-up、Patient consent、分组行 Low Risk Errors、Demographics、Specimen accession、Total）；逻辑网格 10 行 × 7 列

```json
{
  "row_count": 10,
  "col_count": 7,
  "cells": [
    {"text": "Form name", "row": 0, "col": 0, "rowspan": 2, "colspan": 1},
    {"text": "A", "row": 0, "col": 1, "rowspan": 2, "colspan": 1},
    {"text": "B", "row": 0, "col": 2, "rowspan": 2, "colspan": 1},
    {"text": "Total fields (X = A × B)", "row": 0, "col": 3, "rowspan": 2, "colspan": 1},
    {"text": "Fields with errors (Y)", "row": 0, "col": 4, "rowspan": 2, "colspan": 1},
    {"text": "Error rate* (Y/X) × 100 (%)", "row": 0, "col": 5, "rowspan": 1, "colspan": 2},
    {"text": "X/Y", "row": 1, "col": 5, "rowspan": 1, "colspan": 1},
    {"text": "%age", "row": 1, "col": 6, "rowspan": 1, "colspan": 1},

    {"text": "High Risk Errors", "row": 2, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "", "row": 2, "col": 1, "rowspan": 1, "colspan": 6},

    {"text": "Breast pathology", "row": 3, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "48", "row": 3, "col": 1, "rowspan": 1, "colspan": 1},
    {"text": "733", "row": 3, "col": 2, "rowspan": 1, "colspan": 1},
    {"text": "35184", "row": 3, "col": 3, "rowspan": 1, "colspan": 1},
    {"text": "188", "row": 3, "col": 4, "rowspan": 1, "colspan": 1},
    {"text": "0.0053", "row": 3, "col": 5, "rowspan": 1, "colspan": 1},
    {"text": "0.53", "row": 3, "col": 6, "rowspan": 1, "colspan": 1},

    {"text": "Clinical follow-up", "row": 4, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "15", "row": 4, "col": 1, "rowspan": 1, "colspan": 1},
    {"text": "1115", "row": 4, "col": 2, "rowspan": 1, "colspan": 1},
    {"text": "16725", "row": 4, "col": 3, "rowspan": 1, "colspan": 1},
    {"text": "2", "row": 4, "col": 4, "rowspan": 1, "colspan": 1},
    {"text": "0.0001", "row": 4, "col": 5, "rowspan": 1, "colspan": 1},
    {"text": "0.01", "row": 4, "col": 6, "rowspan": 1, "colspan": 1},

    {"text": "Patient consent", "row": 5, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "11", "row": 5, "col": 1, "rowspan": 1, "colspan": 1},
    {"text": "379", "row": 5, "col": 2, "rowspan": 1, "colspan": 1},
    {"text": "4169", "row": 5, "col": 3, "rowspan": 1, "colspan": 1},
    {"text": "11", "row": 5, "col": 4, "rowspan": 1, "colspan": 1},
    {"text": "0.0026", "row": 5, "col": 5, "rowspan": 1, "colspan": 1},
    {"text": "0.26", "row": 5, "col": 6, "rowspan": 1, "colspan": 1},

    {"text": "Low Risk Errors", "row": 6, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "", "row": 6, "col": 1, "rowspan": 1, "colspan": 6},

    {"text": "Demographics", "row": 7, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "20", "row": 7, "col": 1, "rowspan": 1, "colspan": 1},
    {"text": "348", "row": 7, "col": 2, "rowspan": 1, "colspan": 1},
    {"text": "6960", "row": 7, "col": 3, "rowspan": 1, "colspan": 1},
    {"text": "9", "row": 7, "col": 4, "rowspan": 1, "colspan": 1},
    {"text": "0.0013", "row": 7, "col": 5, "rowspan": 1, "colspan": 1},
    {"text": "0.13", "row": 7, "col": 6, "rowspan": 1, "colspan": 1},

    {"text": "Specimen accession", "row": 8, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "28", "row": 8, "col": 1, "rowspan": 1, "colspan": 1},
    {"text": "667", "row": 8, "col": 2, "rowspan": 1, "colspan": 1},
    {"text": "18676", "row": 8, "col": 3, "rowspan": 1, "colspan": 1},
    {"text": "63", "row": 8, "col": 4, "rowspan": 1, "colspan": 1},
    {"text": "0.0034", "row": 8, "col": 5, "rowspan": 1, "colspan": 1},
    {"text": "0.34", "row": 8, "col": 6, "rowspan": 1, "colspan": 1},

    {"text": "Total", "row": 9, "col": 0, "rowspan": 1, "colspan": 1},
    {"text": "122", "row": 9, "col": 1, "rowspan": 1, "colspan": 1},
    {"text": "3242", "row": 9, "col": 2, "rowspan": 1, "colspan": 1},
    {"text": "81714", "row": 9, "col": 3, "rowspan": 1, "colspan": 1},
    {"text": "273", "row": 9, "col": 4, "rowspan": 1, "colspan": 1},
    {"text": "0.0033", "row": 9, "col": 5, "rowspan": 1, "colspan": 1},
    {"text": "0.33", "row": 9, "col": 6, "rowspan": 1, "colspan": 1}
  ]
}
```

## 其他文字

- 表内首行标题（跨全部 7 列、加粗居中）：「The Error Rate on Different Forms」。
- 分组行：「High Risk Errors」（其下 Breast pathology / Clinical follow-up / Patient consent）、「Low Risk Errors」（其下 Demographics / Specimen accession）；两行首列之外为整行空白合并单元格（colspan=6，图中无竖向分隔线）。
- 「Specimen accession」在首列中换行显示（「Specimen」/「accession」），此处合并为一行。
- 表头含脚注星号：「Error rate* (Y/X) × 100 (%)」；图内未见对应脚注文字说明。
- 数值千分位逗号已按规则去除：35,184→35184、1,115→1115、16,725→16725、4,169→4169、6,960→6960、18,676→18676、3,242→3242、81,714→81714。

## 验证记录

- Pass 1 / Pass 2 独立读图逐格比对：全部文本、数值、rowspan/colspan 两遍完全一致，无分歧。
- 分组行结构经 3-5 倍放大确认：High Risk Errors 行与 Low Risk Errors 行首列右侧无竖向分隔线，判为 colspan=6 空白合并单元格。
- 一致性校验：48×733=35184、15×1115=16725、11×379=4169、20×348=6960、28×667=18676；Total 行 122=48+15+11+20+28、3242=733+1115+379+348+667、81714=各行之和、273=188+2+11+9+63，均与图中数值吻合。
- 网格自检：10 行 × 7 列，每个 (row,col) 恰被一个单元格覆盖，无重叠无空洞。
