#!/usr/bin/env node
// Stop: tur biterken kaynak klasöründe commit'lenmemiş değişiklik varsa hızlı testleri çalıştırır.
// Ayar `.claude/proje.json`: { "src": "src", "quick": ["npx tsc --noEmit", "npx vitest run --reporter=dot"] }. Dosya yoksa ya da `quick` boşsa hiçbir şey yapmaz.
// Kırmızıysa çıkış 2: Claude durmaz, hatayı görüp düzeltir. Değişiklik yoksa (sohbet turu) hiçbir şey çalışmaz.
// `stop_hook_active` true ise (zaten bir kez engellendi) sonsuz döngüye girmemek için bırakır.
import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join } from "node:path";

let input = {};
try {
  input = JSON.parse(readFileSync(0, "utf8") || "{}");
} catch {
  /* girdi yoksa varsayılan */
}
if (input.stop_hook_active) process.exit(0);
const cwd = process.env.CLAUDE_PROJECT_DIR || process.cwd();
let cfg = { src: "src", quick: [] };
try {
  cfg = { ...cfg, ...JSON.parse(readFileSync(join(cwd, ".claude", "proje.json"), "utf8")) };
} catch {
  process.exit(0);
}
if (!Array.isArray(cfg.quick) || cfg.quick.length === 0) process.exit(0);
const sh = (cmd) => execSync(cmd, { cwd, stdio: ["ignore", "pipe", "pipe"], encoding: "utf8", timeout: 120000 });

let changed = "";
try {
  changed = sh(`git status --porcelain -- ${JSON.stringify(cfg.src)}`).trim();
} catch {
  process.exit(0);
}
if (!changed) process.exit(0);
try {
  for (const cmd of cfg.quick) sh(cmd);
} catch (e) {
  const out = `${e.stdout ?? ""}${e.stderr ?? ""}`.split("\n").filter(Boolean).slice(-25).join("\n");
  process.stderr.write(`${cfg.src} değişti ve hızlı testler kırmızı; bitirmeden düzelt:\n${out}\n`);
  process.exit(2);
}
process.exit(0);
