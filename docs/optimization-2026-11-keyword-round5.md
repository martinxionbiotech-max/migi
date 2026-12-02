# Migibio 关键词修复 — Round 5

**日期：** 2026-11-26  
**范围：** 34 个 reagent 商品页的互链网络

## 执行内容

在 `src/pages/reagents/[slug].astro` 增加 **Related test kits** 区块：

- 每个商品页指向 3 个临床相关商品页
- 分组按感染病、猫呼吸道/肠道、内分泌、心脏、肾脏、胰腺、炎症
- 只做真实商品链接，不生成幻影页面或隐藏链接

示例：

- CPV-Ag → CPV-Ab、CDV-Ag、cCRP
- FCoV-Ag → FPV-Ag、FHV-Ag、FeLV-Ag
- SDMA → 犬/猫 Cystatin C、猫 NT-proBNP
- cPL → fPL、cCRP、cTSH
- cTSH → cTT4、cCortisol、fTT4

## 结果

| 指标 | Round 4 后 | Round 5 后 |
|---|---:|---:|
| 站内锚点 | 20,901 | **21,003** |
| reagent 页入链中位数 | 9 | **12** |
| reagent 页最小入链 | 5 | **7** |
| reagent 页最大入链 | 20 | **24** |
| 断链 | 0 | **0** |
| 真实孤儿页 | 0 | **0** |

最低入链的 Leishmania / Toxoplasma 现在各 **7 条**，不再是薄弱商品页。

## 当前元数据

- HTML：**234**
- sitemap：**234**
- llms.txt：**234 URLs**
- markdown sidecars：**234**
- title >60：**0**
- 含 `…` 标题：**0**
- description <120：**0**
- description 140–160：**176**
- description 120–139：**58**
- 重复 title / description：**0 / 0**
- H1 异常：**0**
- noindex：**0**

## 仍未完成

1. 58 个 description 仍在 120–139。
2. `docs.migibio.net` 48 页、`research.migibio.net` 36 页仍是 self-canonical，主站每页向它们各发 3 个链接。
3. 疾病页整页相似度来自共享模板，正文口径约 0.36–0.39；不建议按整页分数重写。
4. 没有 Search Console 数据，曝光/排名变化无法量化。

## 复现

```bash
cd /home/ubuntu/work/migi
npm install --include=dev
npm run build
python3 ~/.hermes/skills/devops/static-site-content-audit/scripts/site-audit.py dist
```
