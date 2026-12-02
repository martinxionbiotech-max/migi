# Migibio 关键词修复 — Round 4

**日期：** 2026-11-26  
**范围：** 感染病专题 hub 到商品页的链接补充

## 执行内容

给 3 篇“总览型”感染病文章增加 `relatedProducts`，让专题页承担测试菜单入口：

- `canine-infectious-disease-testing-guide`
  - CAV、CCV、CDV Ag/Ab、CPV Ag/Ab、Leishmania、Toxoplasma、CDV/CPV/CAV combo
- `feline-infectious-disease-testing-guide`
  - FPV Ag/Ab、FHV Ag/Ab、FCV Ag/Ab、FCoV、FeLV、FIV、猫三联抗体
- `canine-feline-antigen-vs-antibody-testing`
  - CPV Ag/Ab、FeLV Ag、FIV Ab

这些链接通过 blog 模板的 **Related Migibio tests** 区块渲染，不是隐藏链接。

## 结果

| 指标 | Round 3 后 | Round 4 后 |
|---|---:|---:|
| 站内锚点 | 20,878 | **20,901** |
| reagent 页入链中位数 | 9 | **9** |
| reagent 页最小入链 | 4 | **5** |
| reagent 页最大入链 | 20 | **20** |
| 断链 | 0 | **0** |
| 真实孤儿页 | 0 | **0** |

最低入链的 4 个 SKU 仍然是低相关产品（CAV、CCV、Leishmania、Toxoplasma），但目前都至少有 5 条入链，且来自 hub、疾病页、biomarker 页和专题文章，不再是孤岛。

## 当前元数据

- title >60：**0**
- 含 `…` 标题：**0**
- description <120：**0**
- description 140–160：**176**
- description 120–139：**58**
- 空 description：**0**
- 重复 title / description：**0 / 0**
- H1 异常：**0**
- noindex：**0**

58 个 120–139 字符的描述主要是 blog 和部分产品页；它们已经不再是“短描述”，但若严格按 140–160 口径，仍有优化空间。

## 仍未完成

1. 58 个 description 120–139。
2. 少数低相关 SKU 的入链虽已从 4 提到 5，仍低于全站商品中位 9。
3. 疾病页整页相似度来自模板，正文口径约 0.36–0.39；是否重写应按临床主题判断。
4. `docs.migibio.net` 48 页、`research.migibio.net` 36 页仍是 self-canonical，主站向它们各发 702 个链接。
5. 没有 Search Console 数据，曝光/排名变化无法量化。

## 复现

```bash
cd /home/ubuntu/work/migi
npm install --include=dev
npm run build
python3 ~/.hermes/skills/devops/static-site-content-audit/scripts/site-audit.py dist
```
