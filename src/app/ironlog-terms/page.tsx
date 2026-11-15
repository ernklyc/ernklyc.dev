import { Metadata } from "next";
import LegalDoc, { type LegalLang } from "@/components/legal/LegalDoc";

export const metadata: Metadata = {
  title: "Ironlog - Kullanım Koşulları / Terms of Use | Eren KALAYCI",
  description: "Ironlog uygulaması kullanım koşulları. Ironlog terms of use.",
  alternates: { canonical: "/ironlog-terms" },
};

const M = "ernklycdev@icloud.com";

const tr: LegalLang = {
  id: "tr",
  label: "Türkçe",
  heading: "IRONLOG KULLANIM KOŞULLARI",
  updated: "Son güncelleme: 15 Kasım 2026",
  intro:
    "Ironlog'u kullanarak bu koşulları kabul etmiş olursunuz. Kabul etmiyorsanız uygulamayı kullanmayın.",
  sections: [
    {
      title: "1. Hizmet",
      body: [
        "Ironlog, antrenmanlarınızı (gün, hareket, set) kaydetmenizi ve ilerlemenizi görmenizi sağlayan bir günlüktür. Çoğu özellik çevrimdışı çalışır. Topluluklar, liderlik tablosu, bulut yedeği ve bildirimler internet gerektirir.",
      ],
    },
    {
      title: "2. Sağlık sorumluluk reddi",
      body: [
        "Ironlog tıbbi tavsiye vermez. Koç önerileri, şınav sayacı ve sağlık verisi yorumları genel bilgi amaçlıdır ve doğruluğu garanti edilmez. Egzersiz yaparken kendi sağlığınızdan siz sorumlusunuz; gerekiyorsa önce doktorunuza danışın. Yaralanma, ağrı veya rahatsızlık hissederseniz egzersizi bırakın.",
      ],
    },
    {
      title: "3. Hesap",
      body: [
        "Uygulama hesap açmadan kullanılabilir. İsterseniz Google veya Apple ile giriş yapabilirsiniz. Hesabınızı Ayarlar > Hesabı Sil ile istediğiniz zaman kalıcı olarak silebilirsiniz.",
      ],
    },
    {
      title: "4. Topluluk kuralları",
      items: [
        "Nefret söylemi, taciz, tehdit, cinsel içerik, yasa dışı içerik, spam ve başkalarının kişisel bilgilerini paylaşmak yasaktır.",
        "Uygunsuz içeriği mesajın menüsünden şikayet edebilir, kullanıcıları engelleyebilirsiniz. Şikayetleri en geç 24 saat içinde inceleriz.",
        "Kuralları ihlal eden içerik kaldırılabilir; ihlal eden hesaplar topluluklardan çıkarılabilir veya kapatılabilir.",
      ],
    },
    {
      title: "5. İçeriğiniz",
      body: [
        "Girdiğiniz verilerin sahibi sizsiniz. Toplulukta paylaştığınız içerik için, uygulamanın bu içeriği diğer üyelere göstermesi amacıyla sınırlı bir kullanım izni vermiş olursunuz.",
      ],
    },
    {
      title: "6. Kabul edilebilir kullanım",
      items: [
        "Uygulamayı tersine mühendislik, kötüye kullanım, otomatik istek veya güvenlik açıklarını suistimal için kullanamazsınız.",
        "Liderlik tablosuna sahte veri göndermek yasaktır; sahte verili kayıtlar kaldırılabilir.",
      ],
    },
    {
      title: "7. Fiyat",
      body: [
        "Antrenman kaydı, istatistikler, koç, widget'lar ve bulut yedek ücretsizdir ve ücretsiz kalacaktır. İsteğe bağlı bir bağış (bahşiş) satın alabilirsiniz; karşılığında hiçbir özellik açılmaz.",
        "Sunucu maliyeti olan sosyal özellikler (topluluklar ve grup sohbeti, liderlik tabloları, topluluk bildirimleri) \"Ironlog Plus\" adlı otomatik yenilenen aboneliğe bağlanabilir. Bu abonelik açıldığında fiyat ve dönem satın alma ekranında gösterilir. Ödeme satın alma onayında Apple ID veya Google Play hesabınızdan alınır; abonelik, dönem bitiminden en az 24 saat önce mağaza ayarlarınızdan iptal edilmedikçe otomatik yenilenir. Yönetim ve iptal Apple / Google abonelik ayarlarından yapılır; iade talepleri ilgili mağazaya yapılır. Abonelik sona ererse yalnızca bu sosyal özellikler kapanır; verileriniz ve yedeğiniz korunur.",
      ],
    },
    {
      title: "8. Sorumluluğun sınırı",
      body: [
        "Uygulama “olduğu gibi” sunulur. Yasaların izin verdiği ölçüde, uygulamanın kullanımından doğan dolaylı zararlardan, veri kaybından veya egzersiz kaynaklı yaralanmalardan sorumlu değiliz. Verilerinizi düzenli olarak dışa aktararak yedeklemenizi öneririz. Tüketici mevzuatından doğan emredici haklarınız saklıdır.",
      ],
    },
    {
      title: "9. Değişiklikler ve fesih",
      body: [
        "Koşulları ve uygulamayı güncelleyebiliriz. Önemli değişiklikleri uygulama içinde duyururuz. Koşulları ihlal ederseniz erişiminizi kısıtlayabiliriz.",
      ],
    },
    {
      title: "10. Uygulanacak hukuk",
      body: ["Bu koşullara Türkiye Cumhuriyeti hukuku uygulanır. Tüketici olarak bulunduğunuz yerin zorunlu tüketici koruma hükümleri saklıdır."],
    },
    {
      title: "11. İletişim",
      items: [`E-posta: ${M}`],
    },
  ],
  back: "← Geri dön",
};

const en: LegalLang = {
  id: "en",
  label: "English",
  heading: "IRONLOG TERMS OF USE",
  updated: "Last updated: November 15, 2026",
  intro: "By using Ironlog you agree to these terms. If you do not agree, do not use the App.",
  sections: [
    {
      title: "1. The service",
      body: [
        "Ironlog is a log for recording your workouts (day, exercise, set) and seeing your progress. Most features work offline. Communities, the leaderboard, cloud backup and notifications need an internet connection.",
      ],
    },
    {
      title: "2. Health disclaimer",
      body: [
        "Ironlog does not give medical advice. Coach suggestions, the push-up counter and health data insights are general information and not guaranteed to be accurate. You are responsible for your own health when exercising; consult a doctor first if needed. Stop if you feel pain or discomfort.",
      ],
    },
    {
      title: "3. Account",
      body: [
        "You can use the App without an account. You may optionally sign in with Google or Apple. You can permanently delete your account any time in Settings > Delete Account.",
      ],
    },
    {
      title: "4. Community rules",
      items: [
        "Hate speech, harassment, threats, sexual content, illegal content, spam and sharing others' personal information are prohibited.",
        "You can report content from the message menu and block users. We review reports within 24 hours.",
        "Violating content may be removed, and violating accounts may be removed from communities or closed.",
      ],
    },
    {
      title: "5. Your content",
      body: [
        "You own the data you enter. For content you share in communities you grant the App a limited permission to show it to other members.",
      ],
    },
    {
      title: "6. Acceptable use",
      items: [
        "Do not reverse engineer the App, abuse it, send automated requests, or exploit security issues.",
        "Submitting fake data to the leaderboard is prohibited; such entries may be removed.",
      ],
    },
    {
      title: "7. Price",
      body: [
        "Workout logging, statistics, the coach, widgets and cloud backup are free and will stay free. You can optionally buy a tip; nothing is unlocked in return.",
        "The social features that cost money to run (communities and group chat, leaderboards, community notifications) may be tied to an auto-renewing subscription called \"Ironlog Plus\". When it is enabled, the price and period are shown on the purchase screen. Payment is charged to your Apple ID or Google Play account at confirmation; the subscription renews automatically unless cancelled at least 24 hours before the period ends in your store subscription settings. Manage or cancel it in the Apple / Google subscription settings; refund requests go to the respective store. If the subscription ends, only these social features close; your data and backup are kept.",
      ],
    },
    {
      title: "8. Limitation of liability",
      body: [
        "The App is provided “as is”. To the extent permitted by law we are not liable for indirect damages, data loss or exercise-related injuries. We recommend exporting your data regularly as a backup. Your mandatory consumer rights are unaffected.",
      ],
    },
    {
      title: "9. Changes and termination",
      body: [
        "We may update these terms and the App and will announce significant changes in the App. We may restrict access if you violate the terms.",
      ],
    },
    {
      title: "10. Governing law",
      body: ["These terms are governed by the laws of the Republic of Türkiye, without affecting mandatory consumer protection rules where you live."],
    },
    {
      title: "11. Contact",
      items: [`Email: ${M}`],
    },
  ],
  back: "← Back",
};

export default function IronlogTermsPage() {
  return <LegalDoc langs={[tr, en]} />;
}
