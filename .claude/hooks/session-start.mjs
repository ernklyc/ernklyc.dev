#!/usr/bin/env node
// SessionStart: oturum açılırken (ve bağlam özetlendikten sonra) docs/DURUM.md'yi bağlama koyar; kimse "oku" demeden iş kaldığı yerden sürer.
// Ayrıca kendiliğinden hatırlatır: DURUM eskidiyse `devir-yaz`, MEMORY.md şiştiyse `hafiza-ruyasi`. Çıktı (stdout) Claude'un bağlamına eklenir.
import { execSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const cwd = process.env.CLAUDE_PROJECT_DIR || process.cwd();
const sh = (cmd) => {
  try {
    return execSync(cmd, { cwd, stdio: ["ignore", "pipe", "ignore"], encoding: "utf8", timeout: 5000 }).trim();
  } catch {
    return "";
  }
};
const out = [];
const durum = join(cwd, "docs", "DURUM.md");
if (existsSync(durum)) {
  const lines = readFileSync(durum, "utf8").split("\n");
  out.push("=== docs/DURUM.md (oturum başı; nerede kaldık) ===", ...lines.slice(0, 90));
  if (lines.length > 90) out.push(`… (${lines.length - 90} satır daha; gerekirse dosyayı oku)`);
  const since = Number(sh("git rev-list --count $(git log -1 --format=%H -- docs/DURUM.md)..HEAD")) || 0;
  if (since >= 6) out.push(`HATIRLATMA: DURUM.md son güncellemeden beri ${since} commit geride; ilk uygun anda \`devir-yaz\` becerisini çalıştır.`);
} else {
  out.push("HATIRLATMA: docs/DURUM.md yok. Proje çalışma düzeni eksikse `proje-kur` becerisini öner.");
}
const mem = join(cwd, "MEMORY.md");
if (existsSync(mem)) {
  const n = readFileSync(mem, "utf8").split("\n").filter((l) => l.startsWith("- ")).length;
  if (n > 120) out.push(`HATIRLATMA: MEMORY.md ${n} satır; bu oturumda uygun bir anda \`hafiza-ruyasi\` becerisini öner.`);
}
process.stdout.write(out.join("\n") + "\n");
process.exit(0);
