---
name: hafiza-ruyasi
description: MEMORY.md karar günlüğünü toparlar - geçersiz kalan kararları işaretler, aynı konudaki satırları birleştirir, kodla çelişenleri düzeltir, tekrar eden dersleri CLAUDE.md Hatalar'a taşır. Haftada bir, büyük bir dönemeçten sonra, MEMORY.md ~100 satırı geçince ya da kullanıcı "hafızayı toparla" dediğinde kullan.
---

# Hafıza rüyası

Hafıza zamanla şişer, bayatlar, çelişir. İş akışının dışında arada bir yapılan bir geçiş onu doğrular, düzenler, zenginleştirir.

## Adımlar
1. Oku: `MEMORY.md`, `CLAUDE.md`, `docs/DURUM.md`, `git log --oneline -30`.
2. **Doğrula:** her satırdaki iddia hâlâ doğru mu?
   - Kodla karşılaştır: dosya/sınıf adı var mı, değer aynı mı.
   - Yanlışsa düzelt ya da "(sonradan değişti: …)" ekle.
3. **Düzenle:**
   - Aynı konudaki satırları tek satırda birleştir (son durum + kısa tarihçe).
   - Tamamen geçersiz kararları sil (git geçmişi yeter).
   - **Kullanıcının tercihlerini ve "neden"lerini koru.** Tarih sırası korunur.
4. **Zenginleştir:**
   - Tekrar eden ders → `CLAUDE.md` → **Hatalar**.
   - Anlık durum bilgisi → `docs/DURUM.md` (MEMORY'de bırakma).
5. Diff'i göster, `adim-kapat` ile commit: `Hafıza toparlandı: N satır → M satır`.

## Sonucu kontrol
- MEMORY kısaldı ama güncel hiçbir karar kaybolmadı.
- Satırlardaki adlar kodda var (`grep`).
- Hiçbir ürün/tasarım kararı kullanıcıya sorulmadan değiştirilmedi; yalnızca kayıt toparlandı.
