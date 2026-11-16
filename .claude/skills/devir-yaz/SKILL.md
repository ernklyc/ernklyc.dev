---
name: devir-yaz
description: docs/DURUM.md devir belgesini güncel duruma getirir - ne çalışıyor, sırada ne var, bekleyen kararlar, yarım kalanlar - böylece yeni oturum kaldığı yerden başlar. Büyük bir adım bitince, oturum sonunda, bağlam dolmak üzereyken ya da kullanıcı "kaydet / devret / nerede kaldık yaz" dediğinde kullan.
---

# Devir yaz

## Adımlar
1. Oku:
   - `docs/DURUM.md` (yoksa proje-kur şablonuyla oluştur)
   - `MEMORY.md`'nin son ~20 satırı
   - `git log --oneline -20`
   - `git status`
2. Güncelle (kısa, madde madde, toplam ≤ 80 satır):
   - **Şu anki hâli:** biten işler bir cümleye iner (ayrıntı git ve MEMORY'de); her özelliğin kodda yeri.
   - **Sırada:** öncelik sırasıyla. Her iş için neden + ilk adım + dikkat edilecek tuzak.
   - **Bekleyen kararlar:** kullanıcıya sorulacaklar, önerimle.
   - **Yarım kalan / bilinen sorunlar:** commit'lenmemiş iş varsa ne olduğu ve nasıl devam edileceği.
   - **Nasıl çalışılır:** bu oturumda işe yarayan yöntem/araç/tuzak (bir sonraki oturum bilmeli).
   - Tarihi güncelle.
3. Bitmiş ya da geçersiz maddeleri sil. Geçmiş anlatma: DURUM anlık fotoğraftır.
4. `CLAUDE.md`'deki okuma sırası `docs/DURUM.md` ile başlıyor mu? Değilse ekle.
5. `adim-kapat` ile commit: `Devir: DURUM güncellendi`.

## Sonucu kontrol
- Yeni bir oturum yalnızca `CLAUDE.md` + `docs/DURUM.md` okuyarak ilk işe başlayabiliyor mu? (Kendine sor: "Sıradaki işin ilk komutu ne?" cevabı belgede var mı?)
- Belgedeki dosya/komut adları gerçekten var (`ls`, `grep` ile).
