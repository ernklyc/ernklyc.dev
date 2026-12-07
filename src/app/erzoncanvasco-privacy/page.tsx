import { Metadata } from "next";
import BackOrHomeLink from "@/components/BackOrHomeLink";
import SectionBackground from "@/components/ui/SectionBackground";
import GlassCard from "@/components/ui/GlassCard";

export const metadata: Metadata = {
  title: "Erzon Pin Publisher - Privacy Policy | Eren KALAYCI",
  description: "Privacy policy of Erzon Pin Publisher, a personal Pinterest publishing tool of Erzon Canvas Co.",
  alternates: { canonical: "/erzoncanvasco-privacy" },
};

const SECTIONS = [
  {
    title: "1. WHO WE ARE AND WHAT THE APP DOES",
    text: "Erzon Pin Publisher is a personal publishing tool operated by Eren Kalaycı, owner of the Etsy shop Erzon Canvas Co. (ErzonCanvasCo). It creates and schedules Pins on the shop's own Pinterest account, each linking to the shop's own Etsy listing. It is not offered, sold or distributed to other users.",
  },
  {
    title: "2. INFORMATION THE APP ACCESSES",
    text: "Through the official Pinterest API, and only after the owner authorizes it with Pinterest's own sign-in screen, the app accesses the owner's own account identifier, boards, Pins and the access tokens issued by Pinterest. It also uses the shop's own listing titles, images and links. It never asks for or stores a Pinterest password.",
  },
  {
    title: "3. HOW THE INFORMATION IS USED",
    text: "The information is used only to choose a board, create and schedule Pins, and avoid publishing the same Pin twice. It is not used for advertising profiles, tracking, resale or training of machine learning models.",
  },
  {
    title: "4. STORAGE AND SECURITY",
    text: "Access tokens and a record of published Pins are stored locally on the owner's own computer, which is protected by the owner's login. They are not uploaded to any server run by the app.",
  },
  {
    title: "5. SHARING",
    text: "No information is sold, rented or shared with third parties. Requests are sent only to Pinterest in order to carry out the actions described above. No data about other Pinterest users is collected.",
  },
  {
    title: "6. RETENTION AND DELETION",
    text: "Information is kept only while the app is in use. The owner can revoke access at any time in Pinterest account settings and delete the locally stored tokens and records. Anyone with a question or a deletion request can contact us at the address below.",
  },
  {
    title: "7. COOKIES AND CHILDREN",
    text: "The app itself sets no cookies and contains no analytics or advertising trackers. It is not directed to children.",
  },
  {
    title: "8. CHANGES TO THIS POLICY",
    text: "If the way the app handles information changes, this page is updated together with the date above.",
  },
];

export default function ErzonPrivacyPage() {
  return (
    <main className="min-h-screen text-white pt-32 pb-20 px-4 relative overflow-hidden">
      <SectionBackground />
      <section className="container mx-auto max-w-4xl relative z-10">
        <GlassCard className="p-8 md:p-10">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-white via-[#A9B7C4] to-white">
              ERZON PIN PUBLISHER PRIVACY POLICY
            </h1>
            <p className="text-gray-400 text-sm">Last Updated: December 7, 2026</p>
          </div>

          {SECTIONS.map((section) => (
            <section key={section.title} className="mb-8">
              <h2 className="text-2xl font-semibold mb-4 text-white">{section.title}</h2>
              <p className="text-gray-300 leading-relaxed">{section.text}</p>
            </section>
          ))}

          <p className="text-gray-400 text-sm leading-relaxed mb-8">
            Pinterest handles data on its own platform under the{" "}
            <a href="https://policy.pinterest.com/en/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-[#A9B7C4] hover:text-[#C7D2DA] transition-colors">
              Pinterest Privacy Policy
            </a>
            . Shop:{" "}
            <a href="https://www.etsy.com/shop/ErzonCanvasCo" target="_blank" rel="noopener noreferrer" className="text-[#A9B7C4] hover:text-[#C7D2DA] transition-colors">
              Erzon Canvas Co. on Etsy
            </a>
          </p>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-white">9. CONTACT</h2>
            <p className="text-gray-300 leading-relaxed">
              Email:{" "}
              <a href="mailto:ernklyc@gmail.com" className="text-[#A9B7C4] hover:text-[#C7D2DA] transition-colors">
                ernklyc@gmail.com
              </a>
            </p>
          </section>

          <div className="mt-12 pt-6 border-t border-white/10 text-center">
            <BackOrHomeLink className="inline-flex items-center gap-2 bg-[#12161B] hover:bg-[#1A1F26] text-gray-300 hover:text-white text-sm transition-all duration-300 border border-white/10 hover:border-white/20 px-6 py-3 rounded-xl">
              ← Geri dön
            </BackOrHomeLink>
          </div>
        </GlassCard>
      </section>
    </main>
  );
}
