# 068 - Table 2 / Table 3 SQA·TabFact·WTQ perturbation results

## Tables

### Table 1: Table 2 (TABFACT binary classification, Before/After Perturb) —— 第一张表
- 来源: files/remaining/068.jpg
- 表头行数: 2（第 0 行「Before Perturb」跨 dev/test/testsimple/testcomplex/testsmall 共 5 列，「After Perturb」跨 test/testsimple/testcomplex/testsmall 共 4 列；第 1 行为二级表头；首列（模型名列表头）为空）

```json
{"row_count": 12, "col_count": 10, "cells": [
{"text": "", "row": 0, "col": 0, "rowspan": 2, "colspan": 1},
{"text": "Before Perturb", "row": 0, "col": 1, "rowspan": 1, "colspan": 5},
{"text": "After Perturb", "row": 0, "col": 6, "rowspan": 1, "colspan": 4},
{"text": "dev", "row": 1, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "test", "row": 1, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "testsimple", "row": 1, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "testcomplex", "row": 1, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "testsmall", "row": 1, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "test", "row": 1, "col": 6, "rowspan": 1, "colspan": 1},
{"text": "testsimple", "row": 1, "col": 7, "rowspan": 1, "colspan": 1},
{"text": "testcomplex", "row": 1, "col": 8, "rowspan": 1, "colspan": 1},
{"text": "testsmall", "row": 1, "col": 9, "rowspan": 1, "colspan": 1},
{"text": "Eisenschlos et al. (2020)", "row": 2, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "81.0", "row": 2, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "81.0", "row": 2, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "92.3", "row": 2, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "75.6", "row": 2, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "83.9", "row": 2, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "–", "row": 2, "col": 6, "rowspan": 1, "colspan": 1},
{"text": "–", "row": 2, "col": 7, "rowspan": 1, "colspan": 1},
{"text": "–", "row": 2, "col": 8, "rowspan": 1, "colspan": 1},
{"text": "–", "row": 2, "col": 9, "rowspan": 1, "colspan": 1},
{"text": "Eisenschlos et al. (2021)", "row": 3, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "–", "row": 3, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "81.4", "row": 3, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "–", "row": 3, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "–", "row": 3, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "–", "row": 3, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "–", "row": 3, "col": 6, "rowspan": 1, "colspan": 1},
{"text": "–", "row": 3, "col": 7, "rowspan": 1, "colspan": 1},
{"text": "–", "row": 3, "col": 8, "rowspan": 1, "colspan": 1},
{"text": "–", "row": 3, "col": 9, "rowspan": 1, "colspan": 1},
{"text": "TAPASBASE", "row": 4, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "72.8", "row": 4, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "72.3", "row": 4, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "84.8", "row": 4, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "66.2", "row": 4, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "74.4", "row": 4, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "71.2", "row": 4, "col": 6, "rowspan": 1, "colspan": 1},
{"text": "83.4", "row": 4, "col": 7, "rowspan": 1, "colspan": 1},
{"text": "65.2", "row": 4, "col": 8, "rowspan": 1, "colspan": 1},
{"text": "72.5", "row": 4, "col": 9, "rowspan": 1, "colspan": 1},
{"text": "TABLEFORMERBASE", "row": 5, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "75.1", "row": 5, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "75.0", "row": 5, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "88.2", "row": 5, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "68.5", "row": 5, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "77.1", "row": 5, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "75.0", "row": 5, "col": 6, "rowspan": 1, "colspan": 1},
{"text": "88.2", "row": 5, "col": 7, "rowspan": 1, "colspan": 1},
{"text": "68.5", "row": 5, "col": 8, "rowspan": 1, "colspan": 1},
{"text": "77.1", "row": 5, "col": 9, "rowspan": 1, "colspan": 1},
{"text": "TAPASLARGE", "row": 6, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "74.7", "row": 6, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "74.5", "row": 6, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "86.6", "row": 6, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "68.6", "row": 6, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "76.8", "row": 6, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "73.7", "row": 6, "col": 6, "rowspan": 1, "colspan": 1},
{"text": "86.0", "row": 6, "col": 7, "rowspan": 1, "colspan": 1},
{"text": "67.7", "row": 6, "col": 8, "rowspan": 1, "colspan": 1},
{"text": "76.1", "row": 6, "col": 9, "rowspan": 1, "colspan": 1},
{"text": "TABLEFORMERLARGE", "row": 7, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "77.2", "row": 7, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "77.0", "row": 7, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "90.2", "row": 7, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "70.5", "row": 7, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "80.3", "row": 7, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "77.0", "row": 7, "col": 6, "rowspan": 1, "colspan": 1},
{"text": "90.2", "row": 7, "col": 7, "rowspan": 1, "colspan": 1},
{"text": "70.5", "row": 7, "col": 8, "rowspan": 1, "colspan": 1},
{"text": "80.3", "row": 7, "col": 9, "rowspan": 1, "colspan": 1},
{"text": "TAPASBASE inter", "row": 8, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "78.4", "row": 8, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "77.9", "row": 8, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "90.1", "row": 8, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "71.9", "row": 8, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "80.5", "row": 8, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "76.8", "row": 8, "col": 6, "rowspan": 1, "colspan": 1},
{"text": "89.5", "row": 8, "col": 7, "rowspan": 1, "colspan": 1},
{"text": "70.5", "row": 8, "col": 8, "rowspan": 1, "colspan": 1},
{"text": "79.7", "row": 8, "col": 9, "rowspan": 1, "colspan": 1},
{"text": "TABLEFORMERBASE inter", "row": 9, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "79.7", "row": 9, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "79.2", "row": 9, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "91.6", "row": 9, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "73.1", "row": 9, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "81.7", "row": 9, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "79.2", "row": 9, "col": 6, "rowspan": 1, "colspan": 1},
{"text": "91.6", "row": 9, "col": 7, "rowspan": 1, "colspan": 1},
{"text": "73.1", "row": 9, "col": 8, "rowspan": 1, "colspan": 1},
{"text": "81.7", "row": 9, "col": 9, "rowspan": 1, "colspan": 1},
{"text": "TAPASLARGE inter", "row": 10, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "80.6", "row": 10, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "80.6", "row": 10, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "92.0", "row": 10, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "74.9", "row": 10, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "83.1", "row": 10, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "79.2", "row": 10, "col": 6, "rowspan": 1, "colspan": 1},
{"text": "91.7", "row": 10, "col": 7, "rowspan": 1, "colspan": 1},
{"text": "73.0", "row": 10, "col": 8, "rowspan": 1, "colspan": 1},
{"text": "83.0", "row": 10, "col": 9, "rowspan": 1, "colspan": 1},
{"text": "TABLEFORMERLARGE inter", "row": 11, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "82.0", "row": 11, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "81.6", "row": 11, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "93.3", "row": 11, "col": 3, "rowspan": 1, "colspan": 1},
{"text": "75.9", "row": 11, "col": 4, "rowspan": 1, "colspan": 1},
{"text": "84.6", "row": 11, "col": 5, "rowspan": 1, "colspan": 1},
{"text": "81.6", "row": 11, "col": 6, "rowspan": 1, "colspan": 1},
{"text": "93.3", "row": 11, "col": 7, "rowspan": 1, "colspan": 1},
{"text": "75.9", "row": 11, "col": 8, "rowspan": 1, "colspan": 1},
{"text": "84.6", "row": 11, "col": 9, "rowspan": 1, "colspan": 1}
]}
```

### Table 2: Table 3 (WTQ denotation accuracy) —— 第二张表
- 来源: files/remaining/068.jpg
- 表头行数: 1（首行「Model / dev / test」，无二级合并表头）

```json
{"row_count": 11, "col_count": 3, "cells": [
{"text": "Model", "row": 0, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "dev", "row": 0, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "test", "row": 0, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "Herzig et al. (2020)", "row": 1, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "–", "row": 1, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "48.8", "row": 1, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "Eisenschlos et al. (2021)", "row": 2, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "–", "row": 2, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "51.5", "row": 2, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "TAPASBASE", "row": 3, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "23.6", "row": 3, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "24.1", "row": 3, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "TABLEFORMERBASE", "row": 4, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "34.4", "row": 4, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "34.8", "row": 4, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "TAPASLARGE", "row": 5, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "40.8", "row": 5, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "41.7", "row": 5, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "TABLEFORMERLARGE", "row": 6, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "42.5", "row": 6, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "43.9", "row": 6, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "TAPASBASE inter-sqa", "row": 7, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "44.8", "row": 7, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "45.1", "row": 7, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "TABLEFORMERBASE inter-sqa", "row": 8, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "46.7", "row": 8, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "46.5", "row": 8, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "TAPASLARGE inter-sqa", "row": 9, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "49.9", "row": 9, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "50.4", "row": 9, "col": 2, "rowspan": 1, "colspan": 1},
{"text": "TABLEFORMERLARGE inter-sqa", "row": 10, "col": 0, "rowspan": 1, "colspan": 1},
{"text": "51.3", "row": 10, "col": 1, "rowspan": 1, "colspan": 1},
{"text": "52.6", "row": 10, "col": 2, "rowspan": 1, "colspan": 1}
]}
```

## 其他文字
- 表号与表题: "Table 2: Binary classification accuracy on TABFACT development and 4 splits of test set, as well as performance on test sets with our perturbation evaluation. Median of 5 independent runs are reported. Missing values are those not reported in the original paper."
- 表号与表题: "Table 3: Denotation accuracy on WTQ development and test set. Median of 5 independent runs are reported."
- 正文（表 3 下方承接上页）: "on similar perturbations, both in terms of performance and robustness?"
- 列表项: "Can we use perturbation based data augmentation to achieve robustness at test time?"
- 列表项: "Which attention biases in TABLEFORMER contribute the most to performance?"
- 小节标题: "5.1 Main Results"
- 正文: "Table 1, 2, and 3 shows TABLEFORMER performance on SQA, TABFACT, and WTQ, respectively. As can be seen, TABLEFORMER outperforms corresponding TAPAS baseline models in all settings on SQA and WTQ datasets, which shows the general effectiveness of TABLEFORMER's structural biases in Table QA datasets. Specifically, TABLEFORMERLARGE combined with intermediate pretraining achieves new state-of-the-art performance on SQA dataset."
- 正文: "Similarly, Table 2 shows that TABLEFORMER also outperforms TAPAS baseline models in all set-"（接下页）
- 正文（右栏）: "tings, which shows the effectiveness of TABLEFORMER in the table entailment task. Note that, Liu et al. (2021) is not comparable to our results, because they used different pretraining data, different pretraining objectives, and BART NLG model instead of BERT NLU model. But TABLEFORMER attention bias is compatible with BART model."
- 小节标题: "5.2 Perturbation Results"
- 正文: "One of our major contributions is to systematically evaluate models' performance when facing row and column order perturbation in the testing stage."
- 正文: "Ideally, model predictions should be consistent on table QA and entailment tasks when facing such perturbation, because the table semantics remains the same after perturbation."
- 正文: "However, in Table 1 and 2, we can see that in our perturbed test set, performance of all TAPAS models drops significantly in both tasks. TAPAS models drops by at least 3.7% and up to 6.5% in all settings on SQA dataset in terms of ALL accuracy, while our TABLEFORMER being strictly invariant to such row and column order perturbation leads to no drop in performance.4 Thus, in the perturbation setting, TABLEFORMER outperforms all TAPAS baselines even more significantly, with at least 6.2% and 2.4% improvements on SQA and TABFACT dataset, respectively. In the instance level, we can see that, with TAPAS, there are many example predictions changed due to high VP, while there is nearly no"
- 脚注 4: "In SQA dataset, there is at most absolute 0.1% performance drop because of some bad data point issues. Specifically, some columns in certain tables are exactly the same, but the ground-truth selected cells are in only one of such columns. TABLEFORMER would select from one column randomly."
