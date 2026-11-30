#!/usr/bin/env node
/**
 * 统计 Nginx access log 中 AI 爬虫请求。
 *
 * 服务器用法：
 *   node scripts/ai-crawler-report.mjs --log=/var/log/nginx/access.log
 * 或：
 *   ssh ... "cat /var/log/nginx/access.log" | node scripts/ai-crawler-report.mjs
 */
import { createReadStream } from "node:fs";
import readline from "node:readline";

const args = process.argv.slice(2);
const logArg = args.find(arg => arg.startsWith("--log="));
const uaPattern = /(Bytespider|GPTBot|OAI-SearchBot|ChatGPT-User|ClaudeBot|Claude-SearchBot|Claude-User|PerplexityBot|Perplexity-User|Baiduspider)/i;
const counts = new Map();
const urls = new Map();

async function processLine(line) {
  const match = line.match(/"([^"]*)"\s+(\d{3})\s+\S+\s+"([^"]*)"?/);
  if (!match) return;
  const ua = match[3] || "";
  const bot = ua.match(uaPattern)?.[1];
  if (!bot) return;
  counts.set(bot, (counts.get(bot) ?? 0) + 1);
  const path = line.match(/"(?:GET|HEAD|POST)\s+(\S+)/)?.[1];
  if (path) urls.set(path, (urls.get(path) ?? 0) + 1);
}

const input = logArg
  ? createReadStream(logArg.slice("--log=".length), { encoding: "utf8" })
  : process.stdin;

const rl = readline.createInterface({ input, crlfDelay: Infinity });
for await (const line of rl) await processLine(line);

console.log("AI crawler hits:");
for (const [bot, count] of [...counts.entries()].sort((a, b) => b[1] - a[1])) {
  console.log(`  ${bot}: ${count}`);
}
console.log("\nTop URLs:");
for (const [path, count] of [...urls.entries()].sort((a, b) => b[1] - a[1]).slice(0, 20)) {
  console.log(`  ${count}\t${path}`);
}
if (counts.size === 0) console.log("  (no AI crawler hits found)");
