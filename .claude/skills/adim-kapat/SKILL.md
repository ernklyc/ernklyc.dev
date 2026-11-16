---
name: adim-kapat
description: Bir iş adımını projenin ritmine göre kapatır - test/build, belge ve MEMORY satırı, tek konulu commit, push. Kod/varlık değiştiren her adımın sonunda kullan.
---

# Adım kapat

## Adımlar
1. **Kırmızı test** (kullanıcı verisine ya da durum mantığına dokunan yeni test yazıldıysa):
   - Kodu, testin yakalaması gereken hatayla geçici olarak boz; testin KIRMIZI yandığını gör.
   - Kodu geri al, YEŞİL'i gör.
   - Kullanıcıya hangi bozmayla kırmızı yandığını söyle.
2. Web: `npm run typecheck && npm run lint && npm test`, sonra `npm run build` (≈25 sn; `prebuild` Vercel dışında bake'i atlar, kaynağa dokunmaz).
   Mobil kodu değiştiyse: `cd mobile && flutter analyze && flutter test`. Kırmızıysa düzelt; geçmeden commit yok.
   `FORCE_BAKE=1` ile bake denendiyse `src/features/movies/generated/episode-ratings.json` stub'a döndürülür (`git checkout -- src/features/movies/generated/episode-ratings.json`), commit'e girmez.
3. Görünüm değiştiyse gerçek ekranda doğrula (`dogrulayici` ajanı ya da projenin doğrulama yolu).
   - Riskli değişiklikte (veri, akış, eşzamanlılık) commit'ten önce `inceleyici`.
   - Bulguları düzelt, **en fazla 2 tur**; kalan itirazı kullanıcıya yaz.
4. Belgeler:
   - Sayılar ÖLÇÜLDÜ / HEDEF / TAHMİN etiketli.
   - Davranış değiştiyse ilgili `docs/` belgesi.
   - `MEMORY.md`'ye **tek satır**: `- YYYY-AA-GG (kim): ne; neden`.
   - Tekrarlanabilir bir ders varsa `CLAUDE.md` → **Hatalar**'a bir madde.
5. Kullanılmayan kod/varlık kaldıysa sil.
6. `git add -A && git commit`: mesaj tek konu, ne yapıldığını söyler.
7. `git push` yalnızca kullanıcı isterse: **main'e push = canlı deploy** (Vercel otomatik). Push'tan önce `git status -sb` ve `pwd` (doğru klasör: `/Volumes/SSD/Project/ernklyc`). Hata verirse bildir, zorlama yok.
   Push sonrası CI'yı izle (`gh run watch`); kırmızıysa nedenini oku ve düzelt.

## Sonucu kontrol
- `git status` temiz, `git log -1` beklenen mesaj.
- Kullanıcıya: commit kimliği, neyin doğrulandığı, neyin doğrulanmadığı.
