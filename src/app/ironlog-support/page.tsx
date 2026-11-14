import { Metadata } from "next";
import LegalDoc, { type LegalLang } from "@/components/legal/LegalDoc";

export const metadata: Metadata = {
  title: "Ironlog - Destek / Support | Eren KALAYCI",
  description: "Ironlog destek, hesap silme ve iletişim. Ironlog support, account deletion and contact.",
  alternates: { canonical: "/ironlog-support" },
};

const M = "ernklycdev@icloud.com";

const tr: LegalLang = {
  id: "tr",
  label: "Türkçe",
  heading: "IRONLOG DESTEK",
  updated: "Sorunuz, önerileriniz veya veri talepleriniz için bize yazın.",
  intro: `Yanıt süresi genellikle 1-3 iş günüdür. İletişim: ${M}`,
  sections: [
    {
      title: "Hesabımı ve verilerimi nasıl silerim?",
      items: [
        "Uygulamada Ayarlar > Hesabı Sil'e gidin, onay kelimesini yazın ve onaylayın.",
        "Hesabınız, buluttaki yedekleriniz, profiliniz ve topluluk verileriniz kalıcı olarak silinir. Cihazdaki veriler de sıfırlanır.",
        `Uygulamaya erişemiyorsanız ${M} adresine hesabınızla ilişkili e-posta adresinden yazın; talebi 30 gün içinde yerine getiririz.`,
      ],
    },
    {
      title: "Verilerimi nasıl dışa aktarırım?",
      items: ["Ayarlar > Dışa aktar ile antrenman verilerinizi dosya olarak alabilirsiniz."],
    },
    {
      title: "Bir mesajı veya kullanıcıyı şikayet etmek",
      items: [
        "Topluluk sohbetinde mesaja uzun basıp Şikayet Et'i seçin. Şikayetleri 24 saat içinde inceleriz.",
        "Kullanıcıyı engellemek için profilinden Engelle'yi seçin.",
      ],
    },
    {
      title: "Sık karşılaşılan konular",
      items: [
        "Şınav sayacı: telefonu zemine, vücudunuzun önüne veya yanına koyun; kameranın omuz ve kollarınızı görmesi gerekir.",
        "Bildirimler gelmiyor: telefon ayarlarından Ironlog bildirimlerine izin verin ve pil tasarrufu kısıtlamasını kaldırın.",
        "Sağlık verisi: Sağlık / Health Connect izinlerini telefon ayarlarından istediğiniz zaman kapatabilirsiniz.",
      ],
    },
    {
      title: "Hukuki belgeler",
      body: ["Gizlilik Politikası: /ironlog-privacy · Kullanım Koşulları: /ironlog-terms"],
    },
  ],
  back: "← Geri dön",
};

const en: LegalLang = {
  id: "en",
  label: "English",
  heading: "IRONLOG SUPPORT",
  updated: "Write to us with questions, suggestions or data requests.",
  intro: `We usually reply within 1-3 business days. Contact: ${M}`,
  sections: [
    {
      title: "How do I delete my account and data?",
      items: [
        "In the App go to Settings > Delete Account, type the confirmation word and confirm.",
        "Your account, cloud backups, profile and community data are permanently deleted. Data on the device is reset too.",
        `If you cannot access the App, email ${M} from the address linked to your account; we complete the request within 30 days.`,
      ],
    },
    {
      title: "How do I export my data?",
      items: ["Use Settings > Export to download your workout data as a file."],
    },
    {
      title: "Reporting a message or user",
      items: [
        "In a community chat, long-press the message and choose Report. We review reports within 24 hours.",
        "To block a user choose Block on their profile.",
      ],
    },
    {
      title: "Common topics",
      items: [
        "Push-up counter: place the phone on the floor in front of or beside you; the camera must see your shoulders and arms.",
        "Notifications not arriving: allow Ironlog notifications in phone settings and remove battery restrictions.",
        "Health data: you can revoke Health / Health Connect permissions in phone settings at any time.",
      ],
    },
    {
      title: "Legal documents",
      body: ["Privacy Policy: /ironlog-privacy · Terms of Use: /ironlog-terms"],
    },
  ],
  back: "← Back",
};

export default function IronlogSupportPage() {
  return <LegalDoc langs={[tr, en]} />;
}
