# Migibio 关键词修复 — Round 2

**日期：** 2026-11-26  
**范围：** 剩余短 description、疾病页首句、AI 检索索引  
**构建：** `npm run build` 成功，234 个 HTML + 234 个 markdown sidecar + 234 个 llms URL

## 1. 短 description 清零

Round 1 后仍有 34 个页面的 description 少于 120 字符，主要是：

- 剩余 reagent 页（抗体、组合检测、激素）
- biomarker 页
- 部分疾病页
- 两篇 blog

处理方式：

- 对产品页补充“sample / result time / FIA680/FIA880 / professional veterinary use”，不添加新的灵敏度或性能数字。
- 对 biomarker 页补充“quantitative FICT results require the current IFU and clinical context”。
- 对疾病页重写 `clinicalContext` 第一句，使其成为约 140–160 字符的 `meta description`，同时保留后面的完整临床段落。
- 对两篇短 blog 增加“Practical guidance for veterinary teams”。

结果：

| 指标 | Round 1 后 | Round 2 后 |
|---|---:|---:|
| description <120 | 34 | **0** |
| description 120–139 | 53 | **58** |
| description 140–160 | 147 | **176** |
| description >160 | 0 | **0** |
| 空 description | 0 | **0** |
| `site-audit` 报越界 | 87 | **58** |

还剩 58 个 120–139 字符的描述；它们不是空描述，也不再是极短描述。

## 2. 疾病页首句

重写了以下页面的 `clinicalContext` 第一句，解决“description 被第一句截短”的问题：

- `/diseases/canine-hypothyroidism/`
- `/diseases/feline-hyperthyroidism/`
- `/diseases/canine-coronavirus/`

疾病正文后续段落未删除，仍保留完整临床解释。

## 3. llms.txt 覆盖全部 234 页

原 `public/llms.txt` 只列了约 46 个 URL，主要是试剂和两台设备。

新增 `scripts/generate-llms.mjs`，在 `npm run build` 末尾读取 `dist/sitemap-0.xml`，为每个发布 URL 写入：

- 页面标题
- 绝对 URL
- 页面 description 摘要

生成结果：

| 指标 | 修复前 | 修复后 |
|---|---:|---:|
| llms.txt URL 数 | 46 | **234 / 234** |
| llms.txt 大小 | 8.8 KB | **63.5 KB** |
| markdown sidecars | 234 | **234** |

`package.json` build 链已更新：

```bash
astro build && node scripts/dedupe-css.mjs && node scripts/generate-markdown.mjs && node scripts/generate-llms.mjs
```

## 4. 当前验证

- HTML：**234**
- sitemap：**234**
- markdown sidecars：**234**
- llms.txt：**234** 个 URL
- 含 `…` 标题：**0**
- 标题 >60：**0**
- H1 数量异常：**0**
- noindex：**0**
- 重复 title / description：**0 / 0**
- 真实孤儿页：**0**
- 断链：**0**

## 5. 仍未完成

1. **58 个 description 仍在 120–139**，可继续补到 140–160。
2. **645 对近似页面仍在**；7 组疾病/标志物重复页尚未重写。
3. 35 个 reagent 页入链仍为 **4–16（中位 8）**；需要继续从 blog/疾病页补上下文链接。
4. `docs.migibio.net` 48 页、`research.migibio.net` 36 页仍是 self-canonical、可索引，主站每页向它们各发 3 个链接；合并/canonical 策略未定。
5. 没有 Search Console 数据，曝光变化仍无法量化。

## 复现

```bash
cd /home/ubuntu/work/migi
npm install --include=dev
npm run build
python3 ~/.hermes/skills/devops/static-site-content-audit/scripts/site-audit.py dist
```
