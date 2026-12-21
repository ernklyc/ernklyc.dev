# CLAUDE.md: ernklyc.dev

## Proje nedir
Eren KALAYCI'nın kişisel sitesi ve küçük arka uçları. **Tür: web (Next.js) + mobil (Flutter)**, tek repo (`github.com/ernklyc/ernklyc.dev`, canlı: ernklyc.dev, Vercel).
- **Portfolyo + blog + admin:** içerik Firestore'dan, `/admin` Google ile giriş (tek sahip UID).
- **Film/dizi arşivi (`/movies`, `/admin/movies`, `mobile/`):** web ve Flutter uygulaması (MoTLog) aynı Firestore'u paylaşır; TMDB, IMDb veri setleri ve DoesTheDogDie (ebeveyn rehberi) sunucu rotalarından geçer. Ayrıntı: `docs/movie-archive.md`.
- **Ironlog arka ucu (`/api/ironlog/*`):** başka bir uygulamanın push (FCM) ve abonelik doğrulama (Apple/Google) uçları, gizlilik/şartlar sayfaları.

**Okuma sırası:** `docs/DURUM.md` (nerede kaldık, sırada ne var) → bu dosya → `MEMORY.md` (karar günlüğü, gerekirse) → ilgili `docs/` belgesi.

## Çalışma şekli
- Kullanıcı net yönlendirme bekler ve **Türkçe, kısa, günlük dille** yazar (yazım hatalı olabilir; niyeti oku). Teknik kararları **gerekçesiyle sun**, kararsız bırakma. Ürün/tasarım kararlarını kullanıcıya bırak.
- **Yalnızca istenen yere dokun:** ilgisiz kodu, yorumu, biçimi "düzeltme"; fark küçük ve okunur kalsın. En basit çalışan çözüm: istenmeyen özellik, soyutlama, ayar ekleme.
- **"Bitti" demeden önce hedefi ölçülebilir yaz** (test, curl çıktısı, ekran görüntüsü) ve onu doğrula. Görmediğini "çalışıyor" deme; denenmeyeni "denenmedi" diye yaz.
- **Adım ritmi:** uygula → test → belge (`MEMORY.md` satırı) → küçük, tek konulu commit (`adim-kapat` becerisi).
- Karar değişirse ilgili belgeyi güncelle ve `MEMORY.md`'ye tek satır ekle (tarih, karar, neden).
- **Önce veri:** Firestore'daki arşive, bloga, kullanıcı verisine dokunan her kural bir **kırmızı testle** korunur: önce kod bilerek bozulur ve test kırmızı yanar, sonra yeşil. Belgelerdeki sayılar ÖLÇÜLDÜ / HEDEF / TAHMİN diye etiketlenir.
- **Canlıya dokunan işler kullanıcıya sorulur:** `git push` (main = otomatik Vercel deploy), `firebase deploy`, Vercel ortam değişkeni, Firestore kuralı. Gizli anahtarı sohbete yazdırma, `.env.local` içeriğini gösterme.
- Commit'ten önce riskli değişiklikte (veri, akış, eşzamanlılık, güvenlik) `inceleyici` ajanı.

## Bağlamı koru
- Oturum başında `docs/DURUM.md` oku. Büyük adım bitince ya da oturum sonunda `devir-yaz`.
- Geniş arama/çok dosya okuma → alt ajan (`Explore`). Büyük dosyada yalnızca gereken satırlar.
- Uzun komut çıktısını kısalt (`| tail -20`, `| grep`). `node_modules`, `.next`, `package-lock.json` okunmaz.
- Bu dosya ≤ 150 satır: ayrıntı `docs/`'a, buraya bağlantı.

## Araçları kendiliğinden kullan (kullanıcı hatırlatmaz)
| Durum | Araç |
|---|---|
| Kod/varlık değiştiren bir adım bitti | `adim-kapat` |
| Veri, akış, eşzamanlılık, güvenlik değişti; commit'ten önce | `inceleyici` ajanı |
| "Bitti" demeden önce, görünür bir değişiklik | `dogrulayici` ajanı |
| Büyük adım bitti, oturum uzadı, konu değişiyor, bağlam dolmak üzere | `devir-yaz` |
| MEMORY.md ~120 satırı geçti ya da çelişkili | `hafiza-ruyasi` (önce kullanıcıya bir satırla öner) |
| Geniş arama / çok dosya okuma | `Explore` alt ajanı |
Kancalar yardım eder: oturum açılışında DURUM.md bağlama gelir; `src/` değişip hızlı testler kırmızıysa tur bitmez; DURUM çok geride kalırsa tur sonunda `devir-yaz` hatırlatılır.

## Komutlar
- Kurulum: `npm ci` (CI böyle; yerelde `npm install`)
- Çalıştır: `npm run dev` (Turbopack, :3000). Test için ikinci sunucu: `npx next dev -p 4174`
- Kontrol: `npm run typecheck && npm run lint && npm test` (≈20 sn, **ÖLÇÜLDÜ 2026-11-17**: 78 test yeşil)
- Build: `npm run build` (≈25 sn). `prebuild` yalnızca Vercel'de (`VERCEL=1`) ya da `FORCE_BAKE=1` ile bölüm puanlarını gömer; yerelde atlar.
- Mobil: `cd mobile && flutter pub get && flutter analyze && flutter test`. Release APK: `flutter build apk --release --split-per-abi --dart-define=API_BASE_URL=https://ernklyc.dev`
- CI (`.github/workflows/ci.yml`): web (typecheck, lint, test, `npm audit --audit-level=high`) + mobil (analyze, test). Push sonrası `gh run watch`.
Her adım sonunda test ve build yeşil.

## Repo düzeni
- `src/app/`: sayfalar ve `api/**/route.ts` (movies, ironlog); `admin/` giriş + yazı + içerik + film yönetimi.
- `src/features/movies/`: arşiv arayüzü; `server/` altında TMDB, IMDb akışı, ebeveyn rehberi, çeviri, kota sayacı, erişim kontrolü; `generated/episode-ratings.json` build'de üretilir (repoda boş **stub** durur).
- `src/lib/`: Firestore erişimi, blog/içerik, `ironlog*.ts` (saf yardımcılar + admin SDK). `src/data/`: statik varsayılanlar, `featuredProjects.ts` (öne çıkan projeler).
- `tests/`: vitest (`*.test.ts`, node ortamı). `mobile/`: Flutter. `firestore.rules`: web ve mobilin ortak sözleşmesi.
- `scripts/`: `bake-episode-ratings.mjs`, `seed-blog-post.mjs`. `docs/`: `DURUM.md`, `movie-archive.md`.
- Kullanılmayan kod/varlık/belge tutulmaz (git geçmişi yeter). Yerel kardeş klasör `/Volumes/SSD/Project/movie_log` **eski kopyadır**: oradan push/deploy yapma.

## Kod kuralları
- TypeScript `strict`, `@/*` = `src/*`, Next.js App Router, Tailwind v4, React 19. UI metinleri Türkçe (tr/en çeviri `src/data/translations.ts`).
- Sunucu işi `src/features/*/server` ya da `src/lib`; saf mantık (gruplama, ayrıştırma, tazelik, doğrulama) görünümden ve I/O'dan ayrılır ve `tests/`'te test edilir (`ironlog*.ts`, `parents-guide.ts` örnek).
- Ağır/kotalı uçlar (bölüm puanları, ebeveyn rehberi, çeviri) `checkMediaAccess` ile korunur. Bölüm puanlarında önbellek tazelik kuralına bağlıdır (yayındaki dizi kısa, biten dizi uzun) ve **`stale-while-revalidate` kullanılmaz** (bayat puan gösterilmez); rehber/çeviri yavaş değiştiği için bilerek 30 gün + SWR.
- Dış API hatası kullanıcıya görünür olur (mesaj + "Tekrar dene"); `catch {}` ile sessizce yutulmaz.
- Yorumlar "neden"i anlatır.

## Tür eki: web
- Değişen sayfa/arayüz **tarayıcıda gerçek çözünürlükte** (masaüstü + telefon genişliği) denenir; konsol hataları okunur; klavye ve kontrast gözden geçirilir.
- API sözleşmesi ve hata durumları (401/403/429/502/503) denenir, yalnızca mutlu yol değil.
- Güvenlik başlıkları `next.config.ts`'te: yeni gömme/script/popup (Firebase Auth, reCAPTCHA, YouTube) eklerken `/admin/login` girişinin bozulmadığını doğrula.

## Tür eki: mobil (Flutter, Android öncelikli)
- Android'de gerçek cihazda doğrula (iOS bu makinede denenmedi); izin, çevrimdışı/yavaş ağ ve yerel depolama (`shared_preferences` önbelleği) göçü düşünülür: kayıtlı veri bozulmasın, kırmızı testle.
- Debug APK yavaştır; hız release'le ölçülür. Sürüm numarası `mobile/pubspec.yaml`.
- Firestore'a yazan her alan `firestore.rules` izin listesinde olmalı (bkz. Hatalar).

## Hatalar (düzeltildikçe büyür; aynı hatayı ikinci kez yapma)
- 2026-09-24: Firestore kuralı **eksik kopyadan** deploy edildi, arşiv kuralları silinip okuma/yazma kırıldı → `firebase deploy` öncesi `pwd` ve `grep "library/{mediaId}" firestore.rules` kontrol edilir; deploy'u kullanıcıya sor.
- 2026-09-24: Kural izin listesi istemci yükünün gerisinde kaldı (`imdbRating/imdbVotes`), tüm ekleme `permission-denied` verdi ve arayüzde **sessiz** kaldı → alan değişince kural + `tests/firestore-contract.test.ts` birlikte güncellenir; hata arayüzde gösterilir.
- 2026-09-24: IMDb akışında `input.pipe(gunzip)` zaman aşımında yakalanmamış istisna olup süreci çökertti → `pipeline` + `scanGzipLines`; testi eski kodla **kırmızı** görüldü. Akış kodunda `pipe` kullanma.
- 2026-09-24: Async üreteçle 8 milyon satır taramak 25 sn'yi aştı; satırları senkron işlemek 8 sn → büyük dosyada satır başına `await` yok.
- 2026-09-24: `vitest` peer'i `@types/node ^22` istedi, `^20` yerelde (npm 11) geçti ama CI/Vercel (npm 10) `ERESOLVE` ile kırıldı → bağımlılık eklerken `npx -y npm@10 ci --dry-run`.
- 2026-09-24: Hover'a bağlı (`opacity-0 group-hover`) silme butonu telefonda hiç görünmedi → dokunmatikte kritik eylem hover'a bağlanmaz.
- 2026-09-24: `FORCE_BAKE=1` sonrası `generated/episode-ratings.json` doldu → commit'e girmesin, stub'a döndür.
- 2026-11-17: `secret-guard` kancası **komut metnini** tarar; commit mesajında ya da komutta `.env` + boşluk geçince engeller → mesajda "ortam dosyası" yaz, `.env.local`'a hiç dokunma.
- 2026-12-21: `firebase-admin` 14 → `jwks-rsa` 4 (ESM-only `jose`) Vercel'de `ERR_REQUIRE_ESM` verip Ironlog uçlarını 500'e düşürdü; testler yakalamadı → `jwks-rsa` 3.2.2'ye sabit (`overrides`). Bağımlılık yükseltince push sonrası `/api/ironlog/*` uçlarına istek at (401/405 beklenir, 500 değil) ve `get_runtime_logs`'a bak.
- Genel: zsh'de `?` içeren URL'yi tırnakla; macOS'ta `sed -i` ve `timeout` yok (python ya da `perl -i` kullan).
