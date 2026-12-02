# Migibio 内容与 SEO 关键词审计

**日期：** 2026-11-26  
**对象：** `migibio.net` 本地构建与线上 234 页版本  
**仓库：** `martinxionbiotech-max/migi`，`main`，审计时提交 `531f27c`  
**数据边界：** 没有接入 Google Search Console、Ahrefs 或 Semrush，因此本报告
**不报搜索量、点击量、排名或“曝光下降百分比”**。关键词需求只分两类：

- **证据**：Google Autocomplete 能返回该 query 或 query family；
- **判断**：根据 SERP 上是谁在排名、页面回答得是否完整，判断竞争强弱。

要看真实曝光原因，需要 Search Console 的 Queries / Pages / Indexing / Sitemaps
导出；本报告只能判断“为什么可能拿不到曝光”。

---

## 1. 当前内容库存

构建：**234 个 HTML 页面**，`dist` sitemap **234 条**，`noindex` **0**，
canonical **234/234**，本地构建与线上 sitemap 都是 234 页。

| 页面族 | 页数 | 正文中位词数 | 主要意图 |
|---|---:|---:|---|
| Blog | 81 | 1,309 | 临床问题、检测解释、采购教育 |
| Reagents | 35 | 1,277 | 具体试剂盒商业页 |
| Diseases | 31 | 509 | 疾病诊断/检测参考 |
| Biomarkers | 26 | 1,200 | 标志物参考 |
| Technology | 12 | 1,144 | 方法学、QC、性能 |
| Compare | 9 | 968 | FICT vs ELISA/PCR/LFIA 等 |
| Applications | 7 | 958 | 诊所、实验室、繁殖场等场景 |
| Species | 6 | 816 | 犬猫、幼年/老年 |
| Equipment | 3 | 556 | 分析仪与设备 |
| Resources | 5 | 766 | 证书、IFU、验证资料 |
| 其他静态页 | 19 | — | About、Contact、OEM、法规等 |

内容本身不是“空站”：有 **81 篇博客 + 35 个试剂盒 + 31 个疾病 + 26 个标志物**，
中位正文普遍在 500–1,300 词之间。

## 2. 技术收录与链接底座 — 基本通过

规范化 URL 后的真实结果：

| 检查 | 结果 |
|---|---:|
| 站内 `<a>` 链接 | **20,806** |
| 断链 | **0** |
| 真实孤儿页 | **1**（`/resources/coa/`） |
| 点击深度 ≤2 的页面 | **190 / 234** |
| canonical | 234 条，无缺失/重复 |
| sitemap | 234 条，0 条 noindex 混入 |
| H1≠1 | **0** |
| 重复 title / description | **0 / 0** |
| JSON-LD | 234/234 |
| 图片、字体、CSS | 本地资源缺失 **0** |

注意：未经 URL 规范化的 `site-audit.py` 会报 129 个孤儿页，因为站内导航大量
使用无尾斜杠链接，而文件和 sitemap 使用尾斜杠；规范化后真实孤儿只有 1 个。
这不是站内链接断裂。

**技术底座没有明显“搜索引擎进不来”的问题。** 234 页可抓取、可收录、sitemap
完整、canonical 干净。曝光少更可能来自关键词匹配、页面权重分配与内容竞争，
而不是 robots 或 noindex。

## 3. 关键词与标题的真实错位

Google Autocomplete 已确认下列 query family 存在（**只证明 query 存在，不是搜索量**）。
逐页检查后，**高意图 query 的完整短语几乎不出现在任何 `<title>` 里**：

| Query family（Autocomplete 证据） | 当前最相关页面 | title 是否含完整 query | 主要问题 |
|---|---|---:|---|
| `canine parvovirus test kit` | `/reagents/migi-dog-cpv-ag-canine-parvovirus-antigen-rapid-quantitative-test/` | 否 | title 以 `CPV-Ag` 开头，写的是 “Antigen Test”，没有 “Test Kit” |
| `feline coronavirus test kit` | `/reagents/migi-cat-feline-coronavirus-antigen-fcov-ag-rapid-quantitative-test-kit/` | 否 | 中间插入 “Antigen”，完整短语不连续 |
| `feline infectious peritonitis test` | `/diseases/feline-coronavirus-fip/` | 否 | title 是 “Feline Coronavirus / FIP”，没有 “Test” |
| `dog pregnancy test` | `/blog/what-is-a-canine-pregnancy-test-.../` 有；`/reagents/...relaxin.../` 没有 | 仅博客 | 商业页写成 `cRelaxin Canine Relaxin Test Kit`，没有 dog/pregnancy |
| `veterinary sdma test` | `/reagents/sdma-stage-chronic-kidney-disease-kit/` | 否 | title 没有 “veterinary”，也没把 SDMA Test 放前面 |
| `canine pancreatitis test` | `/diseases/canine-pancreatitis/` | 否 | title 是 `Canine Pancreatitis (cPL)`，没有 “Test” |
| `veterinary crp test` | `/reagents/...c-reactive-protein-ccrp.../` | 否 | 写的是 `cCRP Canine C-Reactive Protein Test Kit` |
| `canine distemper test kit` | `/reagents/...cdv-ag.../` | 否 | 中间插入 “Virus Antigen” |
| `feline leukemia test` | `/reagents/...felv-ag.../` | 否 | 中间插入 “Virus Antigen” |
| `veterinary fluorescence immunoassay analyzer` | `/equipment/` | 否 | 写的是 `Veterinary Immunofluorescence Analyzers`，词序/词形不同 |
| `veterinary immunofluorescence analyzer` | `/equipment/` | 近似 | 复数 “Analyzers”，不是完整 query |
| `canine cpl test` | `/reagents/...cpl.../` | 否 | 写的是 `cPL Canine Pancreatic Lipase Test Kit` |
| `feline fpl test` | `/reagents/...fpl.../` | 否 | 写的是 `fPL Feline Pancreatic Lipase Test Kit` |

结论：**页面在“语义上相关”，但标题不是买家实际输入的那句话。** 这不是要求
关键词堆砌；问题是产品页把缩写/型号放在最前，导致 SERP 标题与 query 的
相关性、点击意愿都变弱。

### 另一个标题问题：29 个标题被截成 `…`

`Layout.astro` 的 `fitTitle()` 在 57 字符处截断并补 `…`。当前有 **29 个页面**
的 `<title>` 以 `…` 结尾，包括：

- 首页：`Migibio — Veterinary Rapid Diagnostic Equipment &…`（50 字符，话没说完）
- `/technology/`
- `/compare/`
- `/resources/`
- `/technology/reference-intervals/`
- `/technology/interference/`
- `/technology/quality-control/`

这些标题虽然不超过 60 字符，但**不是完整语义标题**。首页尤其严重：用户看到的
是 `&…`，而不是“设备与试剂制造商”的完整定位。

### Description 覆盖

- 0 个空 description；
- **83 页 <120 字符**；
- 40 页 120–139 字符；
- 111 页 140–160 字符；
- 0 页 >160 字符；
- 短描述例子：`/technology/` 39 字符、`/regulatory-compliance/` 7 字符、
  `/author-dr-tang/` 24 字符、`/species/kittens/` 34 字符。

Description 没有重复，但 83 页过短，商业页和 hub 页浪费了 SERP 文案空间。

## 4. 内容架构与关键词竞争

### 4.1 每个病种有四层页面

以 parvovirus 为例：

- `/diseases/canine-parvovirus/` — 疾病参考
- `/biomarkers/canine-cpv/` — 标志物参考
- `/reagents/...cpv-ag.../` — 商品页
- `/blog/canine-parvovirus-testing-guide/` — 临床文章

这种“疾病 / 标志物 / 试剂 / 文章”结构本身合理，但当前的问题是三页的
title 都在争同一组词，且内容差异不足。`site-audit` 检出 **645 对**
5-gram Jaccard >0.12 的近似页面，最高包括：

- `/diseases/canine-heart-disease/` vs `/diseases/feline-heart-disease/` — **0.89**
- `/diseases/canine-chronic-kidney-disease/` vs feline — **0.695**
- `/biomarkers/canine-leishmania/` vs `/biomarkers/canine-toxoplasma/` — **0.669**
- 多个 reagent 页面之间约 **0.48**

疾病页中位仅 **509 词**（最低 428），而 blog 中位 1,309 词。Google 在同一个
病种上很可能只选一条最完整的页面；剩下三条拿不到独立曝光。

### 4.2 内部链接权重集中反了

对商品页的站内入链统计：

| 目标 | 入链数 |
|---|---:|
| `/equipment/FIA680` | **725** |
| `/equipment/FIA880` | **725** |
| 35 个 reagent 商品页 | **4–9 个/页** |

设备页每个 725 条入链（全站导航），35 个真正承担商业转化的试剂盒页面只有
4–9 条入链。结果是：

- 设备页链接权重很高，但搜索需求主要是型号词（FIA680/FIA880）；
- 具体试剂盒页面缺少来自疾病页、标志物页、博客的上下文锚文本；
- 35 个商品页即使有排名，也很难获得足够的站内支持。

### 4.3 三个可索引主机在分主题

主站之外还有两个可索引子站：

| 主机 | URL 数 | Canonical | robots | 主站链接 |
|---|---:|---|---|---:|
| `migibio.net` | 234 | self | Allow | — |
| `docs.migibio.net` | 48 | self | Allow | 702 |
| `research.migibio.net` | 36 | self | Allow | 702 |

`docs` 与 `research` 的标题和主站不完全重复，但主题高度重叠：
`/technology/analytical-performance/` 与 research 的 `/analytical-performance/`、
`/technology/calibration-traceability/` 与 docs 的 `/calibration-standard-curves/`。
主站每页都向这两个子站发 3 个导航链接，等于把**站内链接权重与技术主题**
分散到三个主机；搜索品牌/技术 query 时，子站也可能抢占主站结果。

这不是“子站有错”，而是需要明确策略：  
- 若子站是主站知识库：加 canonical 到主站对应页，或合并；
- 若子站独立运营：从主站导航移除重复入口，并做独立关键词规划，避免同一 query 三站互打。

## 5. 商业 query 缺口

Autocomplete 证据较弱或为空的 query 不应编造需求；以下是**判断型缺口**：

| 缺口 | 现状 | 判断 |
|---|---|---|
| `veterinary test kit manufacturer` / OEM | `/oem-odm/` 610 词，title 是 `OEM/ODM & Manufacturing` | 有页面但没对准“manufacturer”商业 query；建议扩成采购落地页 |
| `veterinary fluorescence immunoassay analyzer` | `/equipment/` 556 词，title 用 “Immunofluorescence” | 有页面，词形不对；应把完整 query 放进 title/H1 |
| 价格 / MOQ / 交期 | 只有 TCO 博客，无商业价格解释页 | B2B 买家会用 cost/price 比较；可做“价格构成”页，但不能编价格 |
| `canine parvo test instructions` | 产品页有操作信息，但标题/FAQ 未覆盖 | 可在现有产品页加 FAQ，不需新 URL |
| `veterinary rapid test kit` | `/reagents/` hub 标题包含 “Test Kits”，但产品页多为缩写 | 需把 hub 与商品页的 query 分层 |

另外，`llms.txt` 只列 **46 个 URL**（reagents 34、equipment 2、about 1 等），
而站内有 234 页；markdown sidecar 目前已生成 234 个，但 `llms.txt` 没有覆盖
blog、diseases、biomarkers、technology、compare。对 AI 搜索曝光来说，这是
一个明显的覆盖缺口。

## 6. 诊断：为什么曝光少

**不是 robots 拦截。** 234 页 sitemap、0 noindex、canonical 完整，技术收录
条件正常。更可能的原因按优先级：

1. **标题与买家 query 不同形**：13 个已确认的高意图 query family 中，只有
   `dog pregnancy test` 在博客 title 里完整出现；商业页普遍用缩写/型号开头。
2. **站内权重分配反了**：35 个 reagent 页每页只有 4–9 条入链，设备页却有
   725 条；商品页缺少疾病/博客的上下文链接。
3. **同题页面过多且高度相似**：645 对近似页面；疾病页只有 509 词，却要
   和 blog、biomarker、reagent 竞争同一病种词。
4. **主题被三个主机拆分**：docs 48 + research 36，全部 self-canonical，主站
   每页向它们各发 3 个链接。
5. **商业落地页缺口**：manufacturer/OEM、设备类目、cost/MOQ 没有对准 query。
6. **元数据浪费**：29 个 title 以 `…` 结尾；83 个 description 少于 120 字符。
7. **外部权重未知**：没有 GSC/backlink 数据，不能排除“新站/低外链”这个
   独立因素；竞争 SERP 上是 Seamaty、AllTest、Citest、drugs.com、VCA 等
   成熟站点。

## 7. 修复清单（按投入产出排序）

| # | 动作 | 页数/范围 | 工作量 | 预期效果 |
|---|---|---|---:|---|
| 1 | 把商品页标题改为“买家 query + 缩写”结构，例如 `Canine Parvovirus Test Kit (CPV-Ag) — Migibio` | 12–15 个高意图商品/设备页 | 3–4 h | 标题与 query 直接对齐，最高优先 |
| 2 | 修首页与 29 个 `…` 标题，改成完整 ≤60 字符标题 | 30 页 | 2 h | SERP 文案完整，首页定位清楚 |
| 3 | 把 83 个 <120 字符 description 扩到 140–160；优先 hub/商业页 | 83 页 | 2–3 h | CTR 与 query 覆盖 |
| 4 | 给 35 个 reagent 页补上下文内链：疾病页、biomarker 页、相关 blog 各 2–3 条，锚文本用买家 query | 35 页 | 4–6 h | 解决 4–9 条入链的权重不足 |
| 5 | 把 `/oem-odm/` 扩成 `Veterinary Test Kit Manufacturer / OEM` 落地页，补 MOQ、QMS、交期、文件、定制流程 | 1 页 | 3–4 h | 商业 query 与询盘 |
| 6 | 重写 7 组疾病/标志物重复页，优先 heart disease、CKD、leishmania/toxoplasma、FIV/FeLV | 14 页 | 1–2 天 | 降低“重复未选规范页” |
| 7 | 明确 docs/research 策略：合并到主站或 canonical/noindex；若保留独立站，去掉主站全站重复入口 | 84 页 + 导航 | 2–4 h | 收回分散的主题权重 |
| 8 | `llms.txt` 覆盖全部 234 页；保持 234 个 markdown sidecar | 全站 | 1–2 h | AI 搜索可见性 |
| 9 | 接入 GSC，拉 Queries/Pages/Indexing/Sitemaps 近 3 个月数据，按真实 query 重排优先级 | — | 0.5 h | 从“猜测”变成可验证优化 |

## 8. 需要补充的真实数据

要判断“曝光少”的真实原因，请提供 Search Console：

1. Performance → Queries（近 3 个月，含 impressions/clicks/position）；
2. Performance → Pages；
3. Indexing → Pages（已编入索引/未编入索引原因）；
4. Sitemaps 状态；
5. 如有可能，提供 Bing Webmaster 的 index/query 数据。

没有这些数据，任何“搜索量/曝光下降”的数字都是编的；本报告只对可验证的
标题、内容、链接、收录条件和 query 覆盖负责。

## 9. 复现

```bash
cd /home/ubuntu/work/migi
npm install --include=dev
npm run build
python3 ~/.hermes/skills/devops/static-site-content-audit/scripts/site-audit.py dist
```
