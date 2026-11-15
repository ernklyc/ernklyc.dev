import { Metadata } from "next";
import LegalDoc, { type LegalLang } from "@/components/legal/LegalDoc";

export const metadata: Metadata = {
  title: "Ironlog - Gizlilik Politikası / Privacy Policy | Eren KALAYCI",
  description:
    "Ironlog antrenman günlüğü uygulaması gizlilik politikası ve KVKK aydınlatma metni. Ironlog privacy policy and GDPR/KVKK notice.",
  alternates: { canonical: "/ironlog-privacy" },
};

const M = "ernklycdev@icloud.com";

const tr: LegalLang = {
  id: "tr",
  label: "Türkçe",
  heading: "IRONLOG GİZLİLİK POLİTİKASI VE KVKK AYDINLATMA METNİ",
  updated: "Son güncelleme: 15 Kasım 2026",
  intro:
    "Bu metin, Ironlog mobil uygulamasının (“Uygulama”) hangi verileri işlediğini, neden işlediğini ve haklarınızı açıklar. 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) ve AB Genel Veri Koruma Tüzüğü (GDPR) kapsamında hazırlanmıştır. Ironlog çevrimdışı çalışır: antrenman verileriniz varsayılan olarak yalnızca cihazınızda tutulur.",
  sections: [
    {
      title: "1. Veri sorumlusu",
      body: [
        `Veri sorumlusu: Eren KALAYCI (bireysel geliştirici). İletişim: ${M}`,
      ],
    },
    {
      title: "2. İşlenen veriler",
      items: [
        "Antrenman kayıtları: gün, hareket, set (kg × tekrar), notlar, rutinler, klasörler. Cihazda saklanır.",
        "Vücut verileri (isteğe bağlı): vücut ağırlığı, ölçüler, boy, yaş gibi profil bilgileri ve ilerleme fotoğrafları. Fotoğraflar yalnızca cihazınızda kalır, sunucularımıza yüklenmez.",
        "Sağlık verileri (isteğe bağlı, açık izninizle): Apple Sağlık / Health Connect üzerinden kilo, adım, uyku, aktif enerji, dinlenme nabzı ve antrenmanlar okunur; girdiğiniz kilo ve antrenmanlar geri yazılabilir. Bu veriler reklam, pazarlama veya analiz amacıyla kullanılmaz ve üçüncü taraflarla paylaşılmaz.",
        "Kamera görüntüsü (şınav sayacı): görüntü cihazda anlık işlenir, kaydedilmez ve yüklenmez. İsterseniz paylaştığınız takip dosyası yalnızca eklem koordinat sayılarını içerir, görüntü içermez.",
        "Hesap bilgileri: Uygulama varsayılan olarak anonim bir kimlikle (Firebase Authentication) çalışır. Google veya Apple ile giriş yaparsanız e-posta adresiniz ve görünen adınız hesabınıza bağlanır.",
        "Bulut yedeği/senkronizasyon (hesap bağlıysa): antrenman verileriniz Google Firebase Firestore üzerindeki size ait alana yansıtılır.",
        "Sosyal özellikler (isteğe bağlı): takma ad, avatar ve liderlik tablosu için aylık hacim, bölge rekorları, şınav rekoru; topluluklarda gönderdiğiniz mesajlar, anketler, tepkiler ve şikayetler. Bunlar diğer kullanıcılar tarafından görülebilir.",
        "Bildirim verileri: topluluk bildirimleri için Firebase Cloud Messaging tarafından üretilen cihaz bildirim anahtarı (yalnızca hesaplı kullanıcılar için hesabınıza bağlı saklanır, çıkış yapınca silinir).",
        "Abonelik (Ironlog Plus, açıldığında): ödeme bilgileriniz bize ulaşmaz, Apple/Google tarafından işlenir. Sunucumuz satın alımı mağazadan doğrular ve hesabınıza bağlı bir abonelik durumu (aktif mi, bitiş tarihi, ürün) ile aynı aboneliğin birden çok hesapta kullanılmasını önlemek için aboneliğin şifrelenmemiş olmayan kısaltılmış bir tanımlayıcısını ve hesap kimliğinizi saklar. Hesabınızı sildiğinizde abonelik durumu silinir.",
        "Teknik veriler: uygulama sürümü ve uzaktan yapılandırma değerleri (Firebase Remote Config). Reklam kimliği toplanmaz, reklam gösterilmez, kullanıcı takibi yapılmaz.",
      ],
    },
    {
      title: "3. İşleme amaçları ve hukuki sebepler",
      items: [
        "Uygulamayı çalıştırmak ve antrenman günlüğü hizmetini sunmak: sözleşmenin ifası (KVKK m.5/2-c; GDPR m.6/1-b).",
        "Hesap güvenliği, kötüye kullanımın ve topluluk ihlallerinin önlenmesi: meşru menfaat (KVKK m.5/2-f; GDPR m.6/1-f).",
        "Sağlık verileri, kamera, bildirim ve topluluk profili: açık rıza (KVKK m.5/1 ve m.6; GDPR m.6/1-a ve m.9/2-a). Rızanızı Ayarlar bölümünden istediğiniz zaman geri çekebilirsiniz; geri çekme önceki işlemelerin hukuka uygunluğunu etkilemez.",
      ],
    },
    {
      title: "4. Verilerin aktarıldığı taraflar",
      body: [
        "Verileriniz satılmaz. Hizmetin sunulması için şu hizmet sağlayıcılar kullanılır:",
      ],
      items: [
        "Google Firebase (Authentication, Firestore, Remote Config): hesap, yedek/senkronizasyon, topluluk ve yapılandırma.",
        "Google Firebase Cloud Messaging: anlık bildirimlerin iletilmesi (Firebase ile aynı sağlayıcı).",
        "Apple / Google: giriş (Sign in with Apple, Google ile giriş), sağlık platformları ve abonelik/satın alma işlemleri.",
        "Yasal zorunluluk halinde yetkili makamlar.",
        "Bu sağlayıcıların sunucuları yurt dışında (ABD ve diğer ülkeler) bulunabilir. Aktarım, açık rızanıza ve sağlayıcıların standart sözleşme/uygun güvence mekanizmalarına dayanır.",
      ],
    },
    {
      title: "5. Saklama süresi ve silme",
      items: [
        "Cihazdaki veriler uygulamayı kaldırdığınızda silinir.",
        "Ayarlar > Hesabı Sil ile hesabınızı ve buluttaki verilerinizi (yedek, profil, topluluk üyelikleri ve mesajlarınız) kalıcı olarak silebilirsiniz. Silme geri alınamaz.",
        "Yedeklenmiş sistem kayıtları en fazla 30 gün içinde tamamen temizlenir.",
        "Hesap silme için uygulamaya erişemiyorsanız " + M + " adresine yazın.",
      ],
    },
    {
      title: "6. Haklarınız (KVKK m.11, GDPR m.15-22)",
      items: [
        "Verilerinizin işlenip işlenmediğini öğrenme, işlenmişse bilgi talep etme.",
        "Verilerinize erişme ve kopyasını alma (Ayarlar > Dışa aktar ile kendiniz de alabilirsiniz).",
        "Düzeltme, silme ve işlemeyi kısıtlama talebi.",
        "İşlemeye itiraz etme ve rızayı geri çekme.",
        "Veri taşınabilirliği.",
        "Kişisel Verileri Koruma Kurumu'na (KVKK) veya yerleşik olduğunuz ülkenin denetim otoritesine şikayet hakkı.",
        `Başvuru için: ${M}. Talebinizi en geç 30 gün içinde yanıtlarız.`,
      ],
    },
    {
      title: "7. Güvenlik",
      body: [
        "Veriler aktarım sırasında şifreli bağlantılarla iletilir. Firestore erişimi güvenlik kurallarıyla yalnızca kendi verilerinizle sınırlandırılmıştır. Hiçbir sistem tamamen risksiz değildir; makul teknik ve idari önlemleri uygularız.",
      ],
    },
    {
      title: "8. Çocukların gizliliği",
      body: [
        "Ironlog 13 yaşın altındaki çocuklara yönelik değildir ve bilerek onlardan veri toplamaz. Böyle bir durumu fark edersek ilgili verileri sileriz.",
      ],
    },
    {
      title: "9. Sağlık uyarısı",
      body: [
        "Ironlog tıbbi bir cihaz veya tavsiye değildir. Egzersiz programına başlamadan önce gerekirse doktorunuza danışın.",
      ],
    },
    {
      title: "10. Değişiklikler",
      body: [
        "Bu metni güncelleyebiliriz. Önemli değişikliklerde uygulama içinde bilgilendirir, gerekli yerlerde yeniden rıza isteriz.",
      ],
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
  heading: "IRONLOG PRIVACY POLICY",
  updated: "Last updated: November 15, 2026",
  intro:
    "This policy explains what the Ironlog mobile app (“App”) processes, why, and what rights you have under the GDPR and Turkish KVKK. Ironlog is offline-first: your workout data stays on your device by default.",
  sections: [
    {
      title: "1. Data controller",
      body: [`Controller: Eren KALAYCI (individual developer). Contact: ${M}`],
    },
    {
      title: "2. Data we process",
      items: [
        "Workout logs: days, exercises, sets (kg × reps), notes, routines, folders. Stored on your device.",
        "Body data (optional): bodyweight, measurements, profile details such as height or age, and progress photos. Photos stay on your device and are not uploaded.",
        "Health data (optional, with your explicit permission): via Apple Health / Health Connect the app reads weight, steps, sleep, active energy, resting heart rate and workouts, and can write back the weight and workouts you log. It is never used for advertising, marketing or analytics and never shared with third parties.",
        "Camera (push-up counter): video is analysed live on your device; it is not stored or uploaded. If you choose to share a tracking file it contains only joint coordinates, no images.",
        "Account data: by default the App uses an anonymous ID (Firebase Authentication). If you sign in with Google or Apple, your email and display name are linked to your account.",
        "Cloud backup/sync (when an account is linked): your workout data is mirrored to your own area in Google Firebase Firestore.",
        "Social features (optional): nickname, avatar and leaderboard stats (monthly volume, region bests, push-up record); messages, polls, reactions and reports in communities. These are visible to other users.",
        "Notification data: a device push token generated by Firebase Cloud Messaging for community notifications (stored against your account only if you are signed in, and deleted when you sign out).",
        "Subscription (Ironlog Plus, when enabled): your payment details never reach us; Apple/Google process them. Our server verifies the purchase with the store and stores a subscription status linked to your account (active or not, expiry date, product) plus a shortened subscription identifier and your account ID to stop one subscription being used on several accounts. Deleting your account deletes the subscription status.",
        "Technical data: app version and remote configuration values (Firebase Remote Config). We do not collect an advertising ID, show ads or track you across apps.",
      ],
    },
    {
      title: "3. Purposes and legal bases",
      items: [
        "Running the App and providing the workout log: performance of a contract (GDPR Art. 6(1)(b)).",
        "Account security and preventing abuse or community violations: legitimate interests (Art. 6(1)(f)).",
        "Health data, camera, notifications and community profile: explicit consent (Art. 6(1)(a), 9(2)(a)). You can withdraw consent at any time in Settings; withdrawal does not affect earlier processing.",
      ],
    },
    {
      title: "4. Who receives data",
      body: ["We do not sell your data. We use these service providers to run the App:"],
      items: [
        "Google Firebase (Authentication, Firestore, Remote Config): accounts, backup/sync, communities, configuration.",
        "Google Firebase Cloud Messaging: delivering push notifications (same provider as Firebase).",
        "Apple / Google: sign-in, health platforms and subscription/purchase processing.",
        "Authorities, where legally required.",
        "These providers may process data in the USA and other countries under standard contractual clauses or equivalent safeguards, and on the basis of your consent where required.",
      ],
    },
    {
      title: "5. Retention and deletion",
      items: [
        "Data on your device is removed when you uninstall the App.",
        "Settings > Delete Account permanently deletes your account and cloud data (backup, profile, community memberships and your messages). This cannot be undone.",
        "Backup system logs are fully purged within 30 days.",
        `If you cannot access the App, email ${M} to request deletion.`,
      ],
    },
    {
      title: "6. Your rights",
      items: [
        "Access and receive a copy of your data (you can also use Settings > Export).",
        "Rectification, erasure and restriction of processing.",
        "Object to processing and withdraw consent.",
        "Data portability.",
        "Lodge a complaint with your supervisory authority (in Türkiye, the KVKK Board).",
        `Contact: ${M}. We respond within 30 days.`,
      ],
    },
    {
      title: "7. Security",
      body: [
        "Data is sent over encrypted connections and Firestore access is restricted by security rules to your own data. No system is risk-free; we apply reasonable technical and organisational measures.",
      ],
    },
    {
      title: "8. Children",
      body: [
        "Ironlog is not directed to children under 13 and does not knowingly collect their data. If we learn we have, we delete it.",
      ],
    },
    {
      title: "9. Health notice",
      body: [
        "Ironlog is not a medical device or medical advice. Consult a doctor before starting an exercise programme if needed.",
      ],
    },
    {
      title: "10. Changes",
      body: [
        "We may update this policy. For significant changes we will notify you in the App and ask for consent again where required.",
      ],
    },
    {
      title: "11. Contact",
      items: [`Email: ${M}`],
    },
  ],
  back: "← Back",
};

export default function IronlogPrivacyPage() {
  return <LegalDoc langs={[tr, en]} />;
}
