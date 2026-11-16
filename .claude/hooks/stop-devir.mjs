#!/usr/bin/env node
// Stop: DURUM.md son güncellemesinden beri çok commit birikmişse Claude durmadan önce `devir-yaz` çalıştırsın (çıkış 2 = Claude devam eder, mesajı görür).
// Commit'lenmemiş kaynak değişikliği varken karışmaz (iş sürüyor). `stop_hook_active` true ise (bir kez hatırlatıldı) bırakır: döngü yok.
// Eşik `.claude/proje.json` → "devirEsigi" (varsayılan 6 commit).
import { execSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

let input = {};
try {
  input = JSON.parse(readFileSync(0, "utf8") || "{}");
} catch {
  /* girdi yoksa varsayılan */
}
if (input.stop_hook_active) process.exit(0);
const cwd = process.env.CLAUDE_PROJECT_DIR || process.cwd();
if (!existsSync(join(cwd, "docs", "DURUM.md"))) process.exit(0);
let esik = 6;
try {
  esik = Number(JSON.parse(readFileSync(join(cwd, ".claude", "proje.json"), "utf8")).devirEsigi) || 6;
} catch {
  /* varsayılan */
}
const sh = (cmd) => execSync(cmd, { cwd, stdio: ["ignore", "pipe", "ignore"], encoding: "utf8", timeout: 5000 }).trim();
try {
  if (sh("git status --porcelain")) process.exit(0); // iş sürüyor: önce adım kapansın
  const last = sh("git log -1 --format=%H -- docs/DURUM.md");
  const since = last ? Number(sh(`git rev-list --count ${last}..HEAD`)) : 0;
  if (since >= esik) {
    process.stderr.write(`DURUM.md ${since} commit geride kaldı. Durmadan önce \`devir-yaz\` becerisini çalıştır (docs/DURUM.md'yi güncelle, commit'le), sonra kullanıcıya bir satırla söyle.\n`);
    process.exit(2);
  }
} catch {
  /* git yoksa karışma */
}
process.exit(0);
