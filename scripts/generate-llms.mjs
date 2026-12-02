/**
 * Generate a complete llms.txt from the built sitemap.
 *
 * The hand-maintained public/llms.txt only listed the product catalogue. This
 * build-time file covers every published URL so AI retrieval tools can discover
 * the disease, biomarker, technology and blog pages as well as the reagents.
 */
import { readFile, writeFile, access } from "node:fs/promises";
import { join } from "node:path";

const DIST = "dist";
const ORIGIN = "https://migibio.net";

const decode = (value = "") =>
  value
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/g, "'")
    .replace(/&nbsp;/g, " ");

const sectionFor = (pathname) => {
  if (pathname === "/") return "Home";
  const first = pathname.split("/").filter(Boolean)[0];
  const labels = {
    equipment: "Equipment — fluorescence immunoassay analyzers",
    reagents: "Reagents — canine and feline test kits",
    diseases: "Disease reference",
    biomarkers: "Biomarker reference",
    technology: "Technology and analytical performance",
    compare: "Method and platform comparisons",
    applications: "Applications by setting",
    species: "Species and life-stage guides",
    blog: "Blog and clinical guides",
    resources: "Resources and documents",
    about: "Company and site pages",
    contact: "Company and site pages",
    support: "Company and site pages",
    glossary: "Reference",
  };
  return labels[first] ?? "Company and site pages";
};

const escape = (value) => String(value).replace(/\r?\n/g, " ").trim();

const main = async () => {
  let sitemap;
  try {
    sitemap = await readFile(join(DIST, "sitemap-0.xml"), "utf8");
  } catch {
    console.error("generate-llms: dist/sitemap-0.xml not found; run astro build first");
    process.exit(1);
  }
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
  const groups = new Map();
  for (const url of urls) {
    const pathname = new URL(url).pathname;
    const file = pathname === "/" ? join(DIST, "index.html") : join(DIST, pathname.replace(/^\//, ""), "index.html");
    let html = "";
    try {
      html = await readFile(file, "utf8");
    } catch {
      continue;
    }
    const title = decode((html.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || pathname).trim();
    const desc = decode((html.match(/<meta name="description" content="([^"]*)"/i) || [])[1] || "").trim();
    const section = sectionFor(pathname);
    if (!groups.has(section)) groups.set(section, []);
    groups.get(section).push({ url, title, desc });
  }
  const order = [
    "Home",
    "Equipment — fluorescence immunoassay analyzers",
    "Reagents — canine and feline test kits",
    "Disease reference",
    "Biomarker reference",
    "Technology and analytical performance",
    "Method and platform comparisons",
    "Applications by setting",
    "Species and life-stage guides",
    "Blog and clinical guides",
    "Resources and documents",
    "Reference",
    "Company and site pages",
  ];
  const lines = [
    "# Migibio (Guangzhou Magic Biotech) — POCT Veterinary Diagnostics",
    "> Official B2B website: https://migibio.net",
    "> Company: Guangzhou Magic Biotech Co., Ltd. (brand: Migibio)",
    "> Founded: November 2017 · Guangzhou Science City, China",
    "> Core technology: Fluorescence Immunochromatographic Technology (FICT)",
    "> This file is generated from the published sitemap; every listed URL is a public HTML page.",
    "",
  ];
  let count = 0;
  for (const section of order) {
    const items = groups.get(section);
    if (!items?.length) continue;
    lines.push(`## ${section}`, "");
    for (const item of items.sort((a, b) => a.url.localeCompare(b.url))) {
      const suffix = item.desc ? ` — ${item.desc.slice(0, 180)}` : "";
      lines.push(`- [${escape(item.title)}](${item.url})${suffix}`);
      count += 1;
    }
    lines.push("");
  }
  await writeFile(join(DIST, "llms.txt"), lines.join("\n"), "utf8");
  console.log(`generate-llms: wrote ${count} URLs`);
};

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
