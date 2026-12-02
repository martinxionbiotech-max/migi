# Migibio 关键词修复 — Round 1

**日期：** 2026-11-26  
**修复范围：** 标题、商业页描述、站内链接与资源孤儿页  
**构建：** `npm run build` 成功，234 个 HTML + 234 个 markdown sidecar

## 执行内容

### 1. 清掉 29 个 `…` 标题

首页和 28 个内容页的 `<title>` 原先被 `fitTitle()` 截成半句话。现在全部改为完整标题：

- 首页：`Veterinary Diagnostic Manufacturer — POCT Test Kits`
- `/technology/`：`Veterinary POCT Technology Reference`
- `/compare/`：`Compare Veterinary Diagnostic Methods`
- `/resources/`：`Resources: IFU, Certificates & Validation`
- 各 technology / compare / species / applications / resources / disease 子页

结果：**29 → 0** 个含 `…` 的标题；**0** 个超过 60 字符的标题。

### 2. 商业页标题改为买家 query 结构

保留型号/缩写作为后半段，不牺牲产品识别：

| 页面 | 新标题 |
|---|---|
| CPV-Ag | `Canine Parvovirus Test Kit (CPV-Ag)` |
| FCoV-Ag | `Feline Coronavirus Test Kit (FCoV-Ag)` |
| FeLV-Ag | `Feline Leukemia Test Kit (FeLV-Ag)` |
| CDV-Ag | `Canine Distemper Test Kit (CDV-Ag)` |
| cPL | `Canine Pancreatitis Test Kit (cPL)` |
| fPL | `Feline Pancreatitis Test Kit (fPL)` |
| SDMA | `Veterinary SDMA Test Kit` |
| cCRP | `Veterinary CRP Test Kit (cCRP)` |
| Relaxin | `Dog Pregnancy Test Kit (Relaxin)` |
| fTT4 | `Feline T4 Test Kit (fTT4)` |
| cTSH | `Canine Thyroid Test Kit (cTSH)` |
| Feline NT-proBNP | `Feline NT-proBNP Test Kit` |
| FIA680/FIA880 | `FIA680/FIA880 Fluorescence Immunoassay Analyzer` |
| Equipment hub | `Veterinary Fluorescence Immunoassay Analyzer` |
| OEM | `Veterinary Test Kit Manufacturer / OEM` |

疾病页补充：

- `Feline Infectious Peritonitis Test (FIP)`
- `Feline Hyperthyroidism Test (fT4)`

### 3. 商业页描述

CPV、FCoV、FeLV、CDV、cPL、fPL、SDMA、CRP、Relaxin、fTT4、cTSH、NT-proBNP、FIA680、FIA880 的 description 已改为约 145–151 字符，包含：

- 检测物/样本类型
- 结果时间
- 适用 FIA680/FIA880
- 专业兽医用途（适用时）

未添加新的性能数字或未经验证的灵敏度声明。

### 4. 站内链接

- 在 10 篇高相关 blog 增加 `relatedProducts`：
  - parvo、pancreatitis、FCoV/FIP、SDMA、heart disease、pregnancy、thyroid、CRP/SAA、CKD
- blog 模板新增可见的 **Related Migibio tests** 区块，链接到实际商品页。
- `/resources/` 增加 `/resources/coa/` 入口，清掉最后一个孤儿页。

结果：

| 指标 | 修复前 | 修复后 |
|---|---:|---:|
| 真实孤儿页 | 1 | **0** |
| 站内锚点 | 20,806 | **20,830** |
| 断链 | 0 | **0** |
| reagent 页入链（min–max / median） | — | **4–16 / 8** |
| equipment 页入链 | 725 | 729–733 |

### 5. 元数据结果

| 指标 | 修复前 | 修复后 |
|---|---:|---:|
| 含 `…` 标题 | 29 | **0** |
| 标题 >60 | 0 | **0** |
| description 140–160 | 111 | **147** |
| description <120 | 83 | **34** |
| description 120–139 | 40 | **53** |
| 空 description | 0 | **0** |
| 重复 title / description | 0 / 0 | **0 / 0** |
| H1 异常 | 0 | **0** |
| noindex | 0 | **0** |

`site-audit.py` 的 description 越界数从 **102 → 87**。

## 仍未完成

1. 34 个页面 description 仍少于 120 字符（主要是 22 个 reagent/biomarker 页）。
2. 645 对近似页面仍在；7 组疾病/标志物重复页尚未重写。
3. 35 个 reagent 页里仍有页面只有 4 条入链；Round 2 继续补疾病/biomarker/blog 上下文链接。
4. `docs.migibio.net`（48 页）与 `research.migibio.net`（36 页）仍是 self-canonical、可索引；主站每页向它们各发 3 个链接，尚未统一 canonical/合并策略。
5. `llms.txt` 仍只列 46 个 URL，未覆盖全部 234 页。
6. 没有 Search Console 数据，无法量化曝光/排名变化。

## 复现

```bash
cd /home/ubuntu/work/migi
npm install --include=dev
npm run build
python3 ~/.hermes/skills/devops/static-site-content-audit/scripts/site-audit.py dist
```
