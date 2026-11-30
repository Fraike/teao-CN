#!/usr/bin/env node
/**
 * AI 搜索可抽取性审计。
 *
 * 用法：
 *   node scripts/audit-ai-search.mjs --base=http://localhost:3000
 *   node scripts/audit-ai-search.mjs --base=https://www.chinateao.com
 *
 * 检查：title/description/canonical、单 H1、JSON-LD 类型、可见 FAQ、
 * 正文长度、llms.txt、robots、AI UA 访问、sitemap。
 * 有错误时退出码 1。
 */
import { readFileSync } from "node:fs";

const args = process.argv.slice(2);
const baseArg = args.find(arg => arg.startsWith("--base="));
const base = (baseArg?.slice("--base=".length) || "http://localhost:3000").replace(/\/$/, "");
const errors = [];
const warnings = [];

function fail(path, message) {
  errors.push(`${path}: ${message}`);
}

function warn(path, message) {
  warnings.push(`${path}: ${message}`);
}

async function fetchText(path, init = {}) {
  const res = await fetch(`${base}${path}`, {
    redirect: "follow",
    signal: AbortSignal.timeout(20_000),
    headers: { "user-agent": "Mozilla/5.0 (compatible; teao-ai-audit/1.0)", ...(init.headers ?? {}) },
    ...init,
  });
  return { status: res.status, text: await res.text(), headers: res.headers };
}

function textOf(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function titleOf(html) {
  return html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.replace(/\s+/g, " ").trim() ?? "";
}

function metaDescription(html) {
  return html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i)?.[1]?.trim() ?? "";
}

function canonicalOf(html) {
  return html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']*)["']/i)?.[1]?.trim() ?? "";
}

function jsonLdTypes(html) {
  const types = [];
  for (const match of html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const data = JSON.parse(match[1]);
      const walk = value => {
        if (!value || typeof value !== "object") return;
        if (Array.isArray(value)) {
          value.forEach(walk);
          return;
        }
        if (value["@type"]) {
          const values = Array.isArray(value["@type"]) ? value["@type"] : [value["@type"]];
          for (const item of values) types.push(String(item));
        }
        Object.values(value).forEach(walk);
      };
      walk(data);
    } catch {
      errors.push("JSON-LD 解析失败");
    }
  }
  return [...new Set(types)];
}

function countH1(html) {
  return (html.match(/<h1\b/gi) ?? []).length;
}

function countDetails(html) {
  return (html.match(/<details\b/gi) ?? []).length;
}

function hasType(types, name) {
  return types.includes(name);
}

async function auditPage(path, { requireFaq = false, minText = 400 } = {}) {
  let res;
  try {
    res = await fetchText(path);
  } catch (error) {
    fail(path, `请求失败：${error.message}`);
    return;
  }
  if (res.status !== 200) {
    fail(path, `HTTP ${res.status}`);
    return;
  }

  const html = res.text;
  const title = titleOf(html);
  const description = metaDescription(html);
  const canonical = canonicalOf(html);
  const h1 = countH1(html);
  const types = jsonLdTypes(html);
  const bodyLength = Array.from(textOf(html)).length;

  if (!title) fail(path, "缺少 title");
  if (!description) fail(path, "缺少 meta description");
  if (!canonical) fail(path, "缺少 canonical");
  if (h1 !== 1) fail(path, `H1 数量为 ${h1}，应为 1`);
  if (bodyLength < minText) warn(path, `正文偏短（${bodyLength} 字）`);
  if (requireFaq && countDetails(html) < 4) fail(path, "可见 FAQ 少于 4 条");
  if (!hasType(types, "BreadcrumbList")) warn(path, "缺少 BreadcrumbList JSON-LD");

  console.log(`[ok] ${path} H1=${h1} JSON-LD=${types.join(",") || "-"} 正文=${bodyLength}`);
  return { html, types, title, description, canonical };
}

async function auditSitemap() {
  try {
    const res = await fetchText("/sitemap.xml");
    if (res.status !== 200) {
      fail("/sitemap.xml", `HTTP ${res.status}`);
      return [];
    }
    const urls = [...res.text.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
    console.log(`[ok] /sitemap.xml ${urls.length} 条`);
    if (urls.length < 140) fail("/sitemap.xml", `URL 数量异常：${urls.length}`);
    return urls;
  } catch (error) {
    fail("/sitemap.xml", `请求失败：${error.message}`);
    return [];
  }
}

async function auditLlms() {
  try {
    const res = await fetchText("/llms.txt");
    if (res.status !== 200) {
      fail("/llms.txt", `HTTP ${res.status}`);
      return;
    }
    for (const token of ["# 特澳", "## 公司事实", "/glossary/", "/selection-guide/", "Q:"]) {
      if (!res.text.includes(token)) fail("/llms.txt", `缺少 ${token}`);
    }
    console.log(`[ok] /llms.txt ${Array.from(res.text).length} 字`);
  } catch (error) {
    fail("/llms.txt", `请求失败：${error.message}`);
  }
}

async function auditRobots() {
  try {
    const res = await fetchText("/robots.txt");
    if (res.status !== 200) {
      fail("/robots.txt", `HTTP ${res.status}`);
      return;
    }
    for (const token of ["Baiduspider", "Bytespider", "GPTBot", "ClaudeBot", "PerplexityBot"]) {
      if (!res.text.includes(token)) fail("/robots.txt", `缺少 ${token}`);
    }
    console.log("[ok] /robots.txt");
  } catch (error) {
    fail("/robots.txt", `请求失败：${error.message}`);
  }
}

async function auditAiUserAgents() {
  for (const ua of ["Bytespider", "GPTBot", "ClaudeBot", "Baiduspider", "PerplexityBot"]) {
    try {
      const res = await fetch(`${base}/`, {
        headers: { "user-agent": ua },
        redirect: "follow",
        signal: AbortSignal.timeout(15_000),
      });
      if (res.status !== 200) fail(`/ (${ua})`, `HTTP ${res.status}`);
      else console.log(`[ok] ${ua} -> 200`);
    } catch (error) {
      fail(`/ (${ua})`, `请求失败：${error.message}`);
    }
  }
}

async function main() {
  const categoryRoutes = JSON.parse(
    readFileSync(new URL("../src/content/live-site/category-routes.json", import.meta.url), "utf8"),
  );
  const staticPaths = [
    "/",
    "/products/",
    "/about-us/",
    "/quality-control/",
    "/faq/",
    "/applications/",
    "/applications/automotive-interior/",
    "/applications/home-life/",
    "/applications/office-equipment/",
    "/applications/industrial-application/",
    "/contacts/",
    "/convert/",
    "/glossary/",
    "/selection-guide/",
    "/news/",
  ];

  console.log(`AI search audit: ${base}`);
  for (const path of staticPaths) {
    await auditPage(path, { requireFaq: ["/faq/", "/selection-guide/", "/products/"].includes(path), minText: 500 });
  }
  for (const category of categoryRoutes) {
    await auditPage(new URL(category.path, base).pathname, { requireFaq: true, minText: 700 });
  }

  const sitemapUrls = await auditSitemap();
  const productUrls = sitemapUrls
    .filter(url => /\.html$/i.test(new URL(url).pathname) && !new URL(url).pathname.startsWith("/news/"))
    .slice(0, 3);
  const newsUrls = sitemapUrls
    .filter(url => new URL(url).pathname.startsWith("/news/") && /\.html$/i.test(new URL(url).pathname))
    .slice(0, 2);

  for (const url of productUrls) {
    const path = new URL(url).pathname + new URL(url).search;
    const result = await auditPage(path, { requireFaq: true, minText: 800 });
    if (result && !hasType(result.types, "Product")) fail(path, "缺少 Product JSON-LD");
    if (result && !hasType(result.types, "FAQPage")) fail(path, "缺少 FAQPage JSON-LD");
  }
  for (const url of newsUrls) {
    const path = new URL(url).pathname + new URL(url).search;
    const result = await auditPage(path, { minText: 800 });
    if (result && !hasType(result.types, "NewsArticle")) fail(path, "缺少 NewsArticle JSON-LD");
  }

  await auditLlms();
  await auditRobots();
  await auditAiUserAgents();

  console.log("\n=== 结果 ===");
  if (warnings.length) {
    console.log(`Warnings (${warnings.length}):`);
    warnings.forEach(item => console.log(`  - ${item}`));
  }
  if (errors.length) {
    console.error(`Errors (${errors.length}):`);
    errors.forEach(item => console.error(`  - ${item}`));
    process.exitCode = 1;
  } else {
    console.log("全部通过。");
  }
}

main().catch(error => {
  console.error(error.stack || error.message);
  process.exitCode = 1;
});
