# DURUM: nerede kaldık, sırada ne var

Son güncelleme: **2026-12-21**. Yeni oturum buradan başlar.
Bu dosya **anlık durumdur**, geçmiş tutmaz: biten iş "Şu anki hâli"ne kısa bir cümle olur ya da silinir. Gerekçeler `MEMORY.md`'de.

## Şu anki hâli
Web doğrulandı **2026-12-10**: `typecheck`, `lint`, `test` (9 dosya, 78 test), `build` yeşil. Mobil `flutter analyze`/`flutter test` son **2026-11-17**'de yeşildi. CI **çalışmıyor** (aşağıda). `main` = `origin/main` (`b1b38ab`, 2026-12-21'de kontrol edildi), çalışma ağacı temiz; 2026-12-10'daki birleştirme öncesi yerel hal `yedek-12-10` dalında (silinebilir).
- **Portfolyo/blog/admin:** `src/app/page.tsx`, `src/app/blog`, `src/app/admin`, `src/lib/{blog,adminPosts,siteContent,adminSiteContent}.ts`. Giriş yalnızca Google (e-posta/şifre kaldırıldı).
- **Öne çıkan projeler:** `src/data/featuredProjects.ts` (KLYC-Box, KLYC-Pulse, KLYC Konsol, Hytale Türkçe Çeviri; görseller `public/`); metinler `src/data/translations.ts` (tr/en). Düzen tek sütun, alt alta, tek kaydırma (kullanıcı kararı); canlıda.
- **Gizlilik/şartlar sayfaları:** `/erzoncanvasco-privacy` (Pinterest pin aracı, 2026-12-07), `artifusion-privacy`/`artifusion-terms` (coin modeli, artwork istek verisi).
- **Film arşivi web:** `/movies` (herkese açık, `isPublic`), `/admin/movies` (ekle, kaldır, CSV içe aktar, API kota kartı); `src/features/movies/`.
- **Film arşivi mobil (MoTLog):** `mobile/lib`. Web ile aynı detay yapısı (aç/kapa Bölüm puanları ve Detay arşivi), aramadan detaya girip "Ekle", ebeveyn rehberi, kota ekranı. Android arm64 release ≈19 MB (**ÖLÇÜLDÜ 2026-09-24**).
- **Sunucu tarafı (`src/features/movies/server`):** erişim kısıtı (`archive-access.ts`), IMDb bölüm puanları (build'de gömülü 43 dizi/1.386 bölüm + arşiv dışı canlı hesap, tazelik dizinin durumuna bağlı), ebeveyn rehberi (DoesTheDogDie, 30 gün önbellek), notların Türkçe çevirisi (MyMemory), kota sayacı (Firestore `apiUsage/{YYYY-AA}`).
- **Ironlog arka ucu:** `/api/ironlog/push` (FCM), `/api/ironlog/plus/verify` (Apple/Google abonelik doğrulama); saf mantık `src/lib/ironlog*.ts`, testler `tests/ironlog-*.test.ts`; gizlilik/şartlar/destek sayfaları (tr+en).
- **Güvenlik:** `next.config.ts` başlıkları (X-Frame-Options, CSP `frame-ancestors`, vb.), HSTS; `firestore.rules` web+mobil sözleşmesi, `tests/firestore-contract.test.ts` bekçi.
- **CI:** `.github/workflows/ci.yml` (web typecheck/lint/test/`npm audit --audit-level=high`, mobil analyze/test).

## Sırada (öncelik sırası **önerimdir**, kullanıcı onaylamadı)
1. ~~`firebase-admin` açığı~~ **kapandı 2026-12-21** (`npm audit` 0; `jwks-rsa` 3.2.2'ye sabit, `overrides`). Ironlog'u gerçek push/verify ile denemek hâlâ yapılmadı. Eski not: `npm audit --omit=dev` 8 orta açık gösteriyor (hepsi `firebase-admin@13` → `uuid`); düzeltme `firebase-admin@14.5.1` (major). Ironlog push ve doğrulama uçlarını kullandığı için güncellemeden sonra `tests/ironlog-*.test.ts` + gerçek bir push/verify denemesi şart. Önce `npx -y npm@10 ci --dry-run`.
2. **`.env.example`'ı tamamla:** kodda kullanılan ama dosyada olmayan: `IRONLOG_FIREBASE_SERVICE_ACCOUNT`, `IRONLOG_PLAY_SERVICE_ACCOUNT`, `IRONLOG_PLUS_ENFORCED`, `APPLE_IAP_ISSUER_ID`, `APPLE_IAP_KEY_ID`, `APPLE_IAP_PRIVATE_KEY`, `IMDB_DATASET_TIMEOUT_MS` (isteğe bağlı). Değer yazma, yalnızca ad + açıklama.
3. **README'yi güncelle:** teknoloji tablosu "Next.js 15" diyor, kurulu sürüm 16.4.6; `mobile/README.md` Flutter şablonu. Ironlog uçları README'de yok.

## Bekleyen kararlar (kullanıcı)
- **Kalıcı önbellek için Firebase servis hesabı anahtarı:** arşiv dışı dizinin ilk bölüm-puanı açılışı ≈7–8 sn (**ÖLÇÜLDÜ 2026-09-24**) anında olur ve kota sayacı güvenli yazılır. Anahtarı Vercel'e kullanıcı ekler. (Ironlog zaten bir servis hesabı kullanıyor; yeniden kullanılıp kullanılamayacağı sorulmadı.)
- **Günlük otomatik redeploy (Vercel Deploy Hook):** yayındaki dizilerin gömülü puanı 2 günden eskiyse canlı hesaba düşer (yavaş ama taze). Günlük deploy hem hızlı hem taze tutar.
- **Hata izleme:** mobil için Firebase Crashlytics, web için Sentry (ikisi ücretsiz; hesap gerekir).

## Yarım kalan / bilinen sorunlar
- **GitHub Actions kapalı:** hesap fatura sorunu nedeniyle kilitli ("account is locked due to a billing issue"), 2026-11-30'dan beri her koşu başlamadan kırmızı. Kod hatası değil; kullanıcı GitHub → Settings → Billing'den çözer. O zamana kadar push öncesi testler yerelde koşulur.
- **Doğrulanmadı:** gerçek cihazda sahip oturumuyla arşiv dışı önizleme (rehber/bölüm puanları) — telefon kilitliydi (2026-09-24). Yeni güvenlik başlıklarının Google ile admin girişini bozmadığı kullanıcıyla teyit edilmedi (başlıklarda yalnızca `frame-ancestors`/`object-src`/`base-uri`/`form-action` var, `script-src` yok).
- **Denenmedi:** iOS (bu makinede); Lighthouse (Chrome yok, PageSpeed kotası dolmuştu).
- **Bilinen ödünleşim:** `apiUsage` kuralı herkese sayacı +1 artırma izni verir (veri bozulmaz, gösterge şişirilebilir). Kalıcı çözüm servis hesabı.
- **Ironlog:** Vercel'de ilgili ortam değişkenlerinin (servis hesapları, Apple IAP, `IRONLOG_PLUS_ENFORCED`) tanımlı olup olmadığı bu oturumda görülmedi; `.env.local` gizli dosya olduğu için okunmaz.
- **Yerel kopya:** `/Volumes/SSD/Project/movie_log` eski (`ee29806`), origin'in gerisinde. Oradan push/deploy yapma; silinebilir (kullanıcıya sor).

## Nasıl çalışılır (bu projede işe yarayanlar)
- **API doğrulama:** `npx next dev -p 4174` arka planda + `curl` (zsh'de URL'yi tırnakla); canlı: `curl` ile `https://ernklyc.dev/api/...`. Girişsiz arşiv dışı yapım `403`, `usage`/`search` `401` dönmeli.
- **Görsel web kontrolü:** yerleşik tarayıcı (`mcp__Claude_Browser__*`), masaüstü + `resize_window mobile`. Sahip oturumu gerektiren ekranlar (admin) kullanıcıda açık oturumla görülür; ben giriş yapamam.
- **Mobil cihaz:** Android kablosuz hata ayıklama; ekran kapanınca port değişir → `nc -z` ile `192.168.1.x` portlarını tara, `adb connect`. Telefon kilitliyse dokunuş boşa gider (PIN'e dokunma). `flutter run` yerine APK derle + `adb install -r`; release'de hot reload yok.
- **Firebase/Vercel:** proje `ernklyc-dev`; `firebase deploy --only firestore:rules --project ernklyc-dev` yalnızca bu klasörden ve kullanıcı onayıyla. Vercel'de main push'u deploy eder; Vercel MCP bağlıysa build ve çalışma zamanı log'u oradan okunur (ortam değişkenlerini listeleme izni yoktu, 403); bağlı değilse `gh run` ve `curl`.
- **Bake:** `FORCE_BAKE=1 node scripts/bake-episode-ratings.mjs` dosyayı doldurur; denedikten sonra stub'a döndür (commit'e girmez).
- **Hız ölçümü:** release APK ile; ölçüm yaparken önbellekten gelmediğinden emin ol (`?n=$RANDOM`).
