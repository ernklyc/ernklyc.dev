import type { Locale } from "@/data/translations";

/**
 * Öne çıkan projeler: "Google Play Uygulamalarım"ın üstündeki bölüm.
 * Yeni proje eklemek için diziye bir nesne eklemek yeter; görsel `public/` altına konur.
 */
export interface FeaturedProject {
  id: string;
  name: string;
  /** Kısa tür etiketi (kartın üstündeki küçük yazı). */
  kind: Record<Locale, string>;
  description: Record<Locale, string>;
  /** `public/` içindeki görsel (soldaki fotoğraf) ve boyutu. */
  image: { src: string; width: number; height: number; alt: Record<Locale, string> };
  tags: string[];
  links: { href: string; label: Record<Locale, string>; primary?: boolean }[];
}

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: "klyc-box",
    name: "KLYC-Box",
    kind: { tr: "macOS uygulaması · Açık kaynak", en: "macOS app · Open source" },
    description: {
      tr: "Windows oyunlarını ve uygulamalarını Apple Silicon'lu Mac'te çalıştıran, ücretsiz ve açık kaynaklı bir macOS uygulaması. Steam ve Epic kütüphanen tek yerde; bir oyunun Mac'te açılıp açılmayacağını satın almadan önce oyun rehberinden görürsün. Dört dil: Türkçe, English, 简体中文, 日本語.",
      en: "A free, open source macOS app that runs Windows games and apps on Apple Silicon Macs. Your Steam and Epic libraries in one place, and a game guide that tells you whether a game opens on a Mac before you buy it. Four languages: Türkçe, English, 简体中文, 日本語.",
    },
    image: {
      src: "/klyc-box.jpg",
      width: 1272,
      height: 822,
      alt: { tr: "KLYC-Box uygulamasının Steam mağazası ekranı", en: "KLYC-Box's Steam store screen" },
    },
    tags: ["Swift", "SwiftUI", "Wine", "Next.js", "GPL-3.0"],
    links: [
      { href: "https://klycbox.ernklyc.dev", label: { tr: "Siteyi aç", en: "Open the site" }, primary: true },
      { href: "https://github.com/ernklyc/klyc-box/releases/latest/download/KLYC-Box.dmg", label: { tr: "İndir (.dmg)", en: "Download (.dmg)" } },
      { href: "https://github.com/ernklyc/klyc-box", label: { tr: "GitHub", en: "GitHub" } },
    ],
  },
  {
    id: "klyc-pulse",
    name: "KLYC-Pulse",
    kind: { tr: "Windows uygulaması · Açık kaynak", en: "Windows app · Open source" },
    description: {
      tr: "Windows oyun bilgisayarları için performans, ısı, pil ve bakımı tek pencerede yöneten uygulama. Oyun, Günlük, Sessiz ve Boşta modları, oyun açılınca otomatik geçiş, temizlik ve sürücü kontrolü. Yaptığı her ayarı geri okuyup gerçekten tuttuğunu doğrular.",
      en: "One window to manage performance, thermals, battery and maintenance on Windows gaming PCs. Game, Daily, Quiet and Idle modes, automatic switching when a game starts, cleanup and driver checks. It reads every setting back to verify it actually took effect.",
    },
    image: {
      src: "/klyc-pulse.jpg",
      width: 1325,
      height: 900,
      alt: { tr: "KLYC-Pulse ana ekranı", en: "KLYC-Pulse home screen" },
    },
    tags: ["C#", ".NET 8", "WPF", "MIT"],
    links: [
      { href: "https://github.com/ernklyc/klyc-pulse/releases/latest", label: { tr: "İndir (Windows)", en: "Download (Windows)" }, primary: true },
      { href: "https://github.com/ernklyc/klyc-pulse", label: { tr: "GitHub", en: "GitHub" } },
    ],
  },
  {
    id: "klyc-konsol",
    name: "KLYC Konsol",
    kind: { tr: "Windows uygulaması · Açık kaynak", en: "Windows app · Open source" },
    description: {
      tr: "Bilgisayarı fare ve klavye olmadan, yalnızca kolla konsol gibi kullandıran tam ekran arayüz. Steam, Epic, Xbox, GOG ve diğer mağazalardaki oyunlar tek kütüphanede; uygulama içi tarayıcı ve ayarlar da koldan yönetilir. Türkçe ve İngilizce.",
      en: "A full screen interface that turns a PC into a console, driven by a controller with no mouse or keyboard. Games from Steam, Epic, Xbox, GOG and other stores in one library, plus an in-app browser and settings. Turkish and English.",
    },
    image: {
      src: "/klyc-konsol.jpg",
      width: 1280,
      height: 720,
      alt: { tr: "KLYC Konsol oyun kütüphanesi", en: "KLYC Konsol game library" },
    },
    tags: ["C#", ".NET 8", "WPF", "WebView2", "MIT"],
    links: [
      { href: "https://github.com/ernklyc/klyc-konsol/releases/latest", label: { tr: "İndir (Windows)", en: "Download (Windows)" }, primary: true },
      { href: "https://github.com/ernklyc/klyc-konsol", label: { tr: "GitHub", en: "GitHub" } },
    ],
  },
  {
    id: "hytale-turkce-ceviri",
    name: "Hytale Türkçe Çeviri",
    kind: { tr: "Oyun yaması · Topluluk çevirisi", en: "Game patch · Community translation" },
    description: {
      tr: "Hytale'in menülerini ve oyun içi metinlerini baştan sona Türkçeleştiren çeviri paketi: eşya ve blok adları, açıklamalar, komutlar, NPC'ler ve avatar özelleştirme. Windows ve macOS için tek tıkla kurulum. Resmî olmayan, hayran yapımı bir çalışmadır.",
      en: "A translation pack that turns Hytale's menus and in-game text into Turkish: item and block names, descriptions, commands, NPCs and avatar customization. One-click install on Windows and macOS. An unofficial, fan-made project.",
    },
    image: {
      src: "/hytale-turkce-ceviri.jpg",
      width: 1274,
      height: 712,
      alt: { tr: "Türkçeleştirilmiş Hytale ana menüsü", en: "Hytale main menu in Turkish" },
    },
    tags: ["Python", "Windows", "macOS"],
    links: [
      { href: "https://github.com/ernklyc/hytale-turkce-ceviri/releases/latest", label: { tr: "İndir", en: "Download" }, primary: true },
      { href: "https://github.com/ernklyc/hytale-turkce-ceviri", label: { tr: "GitHub", en: "GitHub" } },
    ],
  },
];
