# Migibio 关键词修复 — Round 3

**日期：** 2026-11-26  
**范围：** 站内商品链接权重、重复内容复核  
**构建：** `npm run build` 成功，234 个 HTML + 234 个 markdown sidecar + 234 个 llms URL

## 1. 增加商品页上下文链接

为 23 篇疾病/标志物相关 blog 增加 `relatedProducts`，覆盖：

- 犬瘟、猫三联、猫白血病/FIV、猫疱疹/杯状
- 库兴/Addison、甲状腺（犬猫）、free T4 vs total T4
- MMVD、NT-proBNP、HCM
- SDMA / creatinine / cystatin C / IRIS CKD
- 孕酮、relaxin、繁殖时间

blog 模板中的 **Related Migibio tests** 区块现在会在这些文章底部渲染实际商品卡片链接。

结果：

| 指标 | Round 2 后 | Round 3 后 |
|---|---:|---:|
| 站内锚点 | 20,830 | **20,878** |
| reagent 入链中位数 | 8 | **9** |
| reagent 入链最大值 | 16 | **20** |
| reagent 入链最小值 | 4 | **4** |
| 断链 | 0 | **0** |
| 真实孤儿页 | 0 | **0** |

仍有少数商品页只有 4 条入链；这些是低相关或没有被疾病页/文章自然引用的 SKU。

## 2. 重复内容复核：修正上一轮的过度判断

`site-audit.py` 的 645 对“近似页面”使用的是**整页文本**，包含全站共享的导航、页脚、FAQ 和产品卡片。按正文容器（`<article>`）重新计算后：

| 页面对 | 整页 5-gram | 正文 5-gram |
|---|---:|---:|
| canine heart disease vs feline heart disease | 0.89 | **0.387** |
| canine CKD vs feline CKD | 0.695 | **0.363** |
| canine parvovirus disease vs biomarker | — | **0.106** |

结论：**不要按整页 0.89 直接重写这些页面**。页面正文已经是物种特异内容；分数主要来自共享模板。真正需要处理的重复，应先按正文容器复核，而不是批量删改 14 页。

`site-audit` 的 645 对仍保留为“模板相似度”指标，不作为“必须合并”的清单。

## 3. 当前校验

- HTML：**234**
- sitemap：**234**
- llms.txt：**234 URLs**
- markdown sidecars：**234**
- title >60：**0**
- 含 `…` 标题：**0**
- H1 异常：**0**
- noindex：**0**
- 重复 title / description：**0 / 0**
- description <120：**0**
- description 140–160：**176**
- description 120–139：**58**
- 断链：**0**
- 真实孤儿页：**0**

## 4. 仍未完成

1. 58 个 description 仍在 120–139；可再补到 140–160。
2. 少数 reagent 页只有 4 条入链；Round 4 可继续从低相关专题补链接。
3. 7 组被整页指标标出的疾病页，正文相似度约 0.36–0.39；是否重写需要按临床主题判断，不应仅按模板分数操作。
4. `docs.migibio.net` 48 页、`research.migibio.net` 36 页仍是 self-canonical，主站每页向它们各发 3 个链接。
5. 没有 Search Console 数据，曝光/排名变化仍不能量化。

## 复现

```bash
cd /home/ubuntu/work/migi
npm install --include=dev
npm run build
python3 ~/.hermes/skills/devops/static-site-content-audit/scripts/site-audit.py dist
```
