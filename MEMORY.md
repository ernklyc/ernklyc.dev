# MEMORY: karar günlüğü

Her satır: `- YYYY-AA-GG (kimin kararı): ne karar verildi; neden.` Tek satır, tarih sırası.
Kod ne yaptığını zaten söyler; burada **neden** ve **vazgeçilenler** durur.
Şişince `hafiza-ruyasi` becerisi toparlar (aynı konudaki satırlar birleşir, kodla çelişen düzeltilir).

- 2026-09-24 (kullanıcı): admin girişi yalnızca Google; e-posta/şifre formu kaldırıldı (kullanıcı "mail ile girişi kaldıralım, gmail kalsın" dedi).
- 2026-09-24 (Claude, kullanıcı onayladı): film ekleme `permission-denied` hatasının sebebi kural izin listesinde `imdbRating/imdbVotes` yokluğuydu; kural düzeltildi. Aynı sınıf hata bir daha olmasın diye `tests/firestore-contract.test.ts` kural ↔ istemci yükünü bağlar.
- 2026-09-24 (kullanıcı): ebeveyn rehberi kaynağı DoesTheDogDie ücretsiz API'si ("en mantıklısı sadece 2"). Vazgeçilenler: IMDb Parents Guide kazıma (IMDb şartlarına aykırı, reddedildi); kendi notlarımız ve yapay zekâ özeti (kullanıcı seçmedi).
- 2026-09-24 (Claude): rehberde "hafif/orta/şiddetli" derecesi **verilmez**; DoesTheDogDie'de yalnızca "var mı" evet/hayır oyu var ve sayıdan derece türetmek Shrek'i "şiddetli" yaptı (yanıltıcı). Konu doğrulanmış sayılması: en az 3 evet ve %60 evet oranı.
- 2026-09-24 (kullanıcı): not çevirisi ücretsiz olsun ("beleş yok mu"); MyMemory seçildi (anahtarsız, kartsız). DeepL Free kredi kartı istiyor ve yeni kayıtlara kapalı olabilir. Yalnızca dokunulan konunun notları çevrilir (günlük ücretsiz limit ≈5.000 karakter).
- 2026-09-24 (Claude): bölüm puanları arşivdeki diziler için build'de gömülür (`scripts/bake-episode-ratings.mjs`); neden: yavaşlık kodda değil IMDb dosyalarını (55+9 MB) her soğuk istekte indirmekteydi (ÖLÇÜLDÜ), 23 sn → ≈0,3–0,7 sn. Arşiv dışı diziler canlı hesaplanır (≈7–8 sn).
- 2026-09-24 (Claude): bölüm puanlarında tazelik dizinin TMDB durumuna bağlı (yayında: gömülü ≤2 gün, önbellek 6 sa; biten: 30 gün / 7 gün / 3 gün) ve `stale-while-revalidate` yok; kullanıcı "bayat veri göstermemek kaydıyla" önbellek istemişti.
- 2026-09-24 (Claude, kullanıcı "1 2 3 4 yap" dedi): ağır uçlara erişim kısıtı (yalnızca herkese açık arşivdeki yapımlar ya da sahibin oturumu); neden: girişsiz rastgele ID'lerle 55 MB indirme ve DoesTheDogDie/MyMemory kotası tüketilebiliyordu.
- 2026-09-24 (Claude): güvenlik başlıklarında CSP'de bilerek yalnızca `frame-ancestors/object-src/base-uri/form-action` var, `script-src` yok; neden: Firebase Auth popup'ı, reCAPTCHA ve YouTube gömmelerini bozmamak.
- 2026-09-24 (Claude): API kota sayacı Firestore'da (`apiUsage/{YYYY-AA}`), kural yalnızca +1 artışa izin verir; neden: DoesTheDogDie kalan kotayı vermiyor ve servis hesabı anahtarı yoktu. Ödünleşim: herkes sayacı şişirebilir (veri bozulmaz). TMDB'nin aylık kotası yok, gösterilmez.
- 2026-09-24 (Claude): Android APK `--split-per-abi` ile dağıtılır (51,6 → 19,3 MB, ÖLÇÜLDÜ); hız ölçümü debug değil release ile.
- 2026-09-24 (Claude, kullanıcıya bırakıldı): kalıcı önbellek (servis hesabı), günlük redeploy (Vercel Deploy Hook) ve hata izleme (Crashlytics/Sentry) "sonra konuşuruz"; `docs/DURUM.md` → Bekleyen kararlar.
- 2026-10-07 (git kaydı; neden yazılı değil): KLYC-Box'ın site içi sayfaları geri alındı (`c14bb8b`), eski `/klyc-box` yolları `klycbox.ernklyc.dev`'e yönlendirilir; ana sayfada veriyle beslenen "Öne çıkan projeler" bölümü (`src/data/featuredProjects.ts`) var.
- 2026-11-15 (git kaydı; neden yazılı değil): Ironlog'un push (FCM) ve abonelik doğrulama uçları bu repoya eklendi; push için `firebase-admin` geri geldi (2026-09-24'te kullanılmadığı için çıkarılmıştı). Sonuç: `npm audit --omit=dev` yeniden 8 orta açık gösteriyor (`uuid`), düzeltme `firebase-admin@14` major sürüm.
- 2026-11-17: Claude çalışma düzeni kuruldu (CLAUDE.md, docs/DURUM.md, MEMORY.md, beceriler, ajanlar, kancalar).
- 2026-12-07: `/erzoncanvasco-privacy` eklendi (footer + sitemap); neden: Erzon Canvas Co.nun kişisel Pinterest pin aracı için API başvurusunda gizlilik linki gerekiyor.
- 2026-12-10 (kullanıcı): öne çıkan projelere KLYC-Pulse, KLYC Konsol ve Hytale Türkçe Çeviri eklendi; siteleri olmadığından birincil bağlantı GitHub `releases/latest` (sürümlü dosya adları kırılmasın), bölüm alt metni "her birinin sitesi var" demiyor.
- 2026-12-10 (kullanıcı): öne çıkan projeler düzeni tek sütun, alt alta, tek kaydırma olarak canlıdaki gibi kalır; önerilen 2 sütun ızgara ve "Daha fazla göster" reddedildi (neden belirtilmedi). Ayrı `/projects` sayfası da istenmedi çünkü site tek sayfa akışı. Proje sayısı çok artarsa yeniden konuşulur (araştırma: gizli kalan içerik görülmüyor, ana sayfada 3-5 proje önerilir, bunlar görüş yazıları).
2026-12-21 (karar): audit açıkları kapatıldı (firebase-admin 14.7, tailwind, audit fix → 0 açık); `jwks-rsa` 3.2.2'ye sabit çünkü 4.x canlıda Ironlog'u çökertti (`afee90e` ile düzeldi, uçlar 401/405 dönüyor).
