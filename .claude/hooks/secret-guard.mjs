#!/usr/bin/env node
// PreToolUse: .env ve gizli anahtar dosyalarının okunmasını/düzenlenmesini engeller (çıkış 2 = araç çağrısı reddedilir, mesaj Claude'a gider).
// Neden: gizli anahtarlar ya da yerel .env yanlışlıkla bağlama/commit'e girmesin.
import { readFileSync } from "node:fs";

const SECRET = /(^|[\/\s"'])(\.env(\.[\w.-]+)?|[\w.-]*\.(pem|key|p12)|id_(rsa|ed25519)[\w.]*|credentials(\.json)?|secrets?\.(json|ya?ml|toml))(["'\s]|$)/i;
const ALLOWED = /\.env\.example(["'\s]|$)/i;

let input = {};
try {
  input = JSON.parse(readFileSync(0, "utf8") || "{}");
} catch {
  process.exit(0);
}
const t = input.tool_input ?? {};
const targets = [t.file_path, t.path, t.notebook_path, t.command].filter((v) => typeof v === "string");
for (const s of targets) {
  if (SECRET.test(s) && !ALLOWED.test(s)) {
    process.stderr.write(`Gizli dosya erişimi engellendi (${s.slice(0, 120)}). Gizli anahtarlar okunmaz/yazılmaz; gerekiyorsa kullanıcıya sor.\n`);
    process.exit(2);
  }
}
process.exit(0);
