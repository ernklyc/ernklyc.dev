import { Metadata } from "next";
import BackOrHomeLink from "@/components/BackOrHomeLink";
import SectionBackground from "@/components/ui/SectionBackground";
import GlassCard from "@/components/ui/GlassCard";

export const metadata: Metadata = {
  title: "Artifusion - Terms of Service | Eren KALAYCI",
  description: "Artifusion mobile application terms of service and conditions.",
  alternates: { canonical: "/artifusion-terms" },
};

export default function ArtifusionTermsPage() {
  return (
    <main className="min-h-screen text-white pt-32 pb-20 px-4 relative overflow-hidden">
      <SectionBackground />
      <section className="container mx-auto max-w-4xl relative z-10">
        <GlassCard className="p-8 md:p-10">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-white via-[#A9B7C4] to-white">
              ARTIFUSION TERMS OF SERVICE
            </h1>
            <p className="text-gray-400 text-sm">Last Updated: November 17, 2026</p>
          </div>

          <div className="prose prose-invert max-w-none space-y-6">
            <p className="text-gray-300 leading-relaxed">
              These Terms of Service (&quot;Terms&quot;) govern your use of the Artifusion mobile application (&quot;Application&quot;). By downloading, installing, or using the Application, you agree to these Terms. Please read carefully.
            </p>

            <hr className="border-white/10 mb-8" />
            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4 text-white">1. ACCEPTANCE AND APPLICABILITY</h2>
              <p className="text-gray-300 leading-relaxed">
                These Terms apply to all users of the Artifusion application. By using the Application, you agree to these Terms. If you do not agree, please do not use the Application.
              </p>
            </section>

            <hr className="border-white/10 mb-8" />
            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4 text-white">2. APPLICATION DESCRIPTION</h2>
              <p className="text-gray-300 leading-relaxed">
                Artifusion is a mobile application that merges your photos with famous artworks using artificial intelligence to create stylized images. The Application offers both free and premium (paid) features.
              </p>
            </section>

            <hr className="border-white/10 mb-8" />
            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4 text-white">3. ELIGIBILITY</h2>
              <ul className="list-disc list-inside space-y-2 text-gray-300 ml-4">
                <li>You must be at least 13 years old to use the Application</li>
                <li>You are responsible for all activity that occurs through your device</li>
                <li>The Application does not require account registration</li>
              </ul>
            </section>

            <hr className="border-white/10 mb-8" />
            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4 text-white">4. PAID SERVICES, SUBSCRIPTIONS AND COINS</h2>
              <ul className="list-disc list-inside space-y-2 text-gray-300 ml-4">
                <li>Artifusion offers free and premium (paid) features</li>
                <li>Each image creation uses 1 coin. You can get coins in three ways: a free welcome coin for new users, one-time coin packs (for example 50, 150 or 400 coins), and auto-renewable subscriptions that add coins when you subscribe and at every renewal</li>
                <li>Each subscription plan includes a fixed number of coins per billing period, and the maximum number of creations a plan gives you equals that coin amount. Currently the weekly plan includes 40 coins per week and the yearly plan includes 600 coins per year. The exact coin amount and price of each plan are shown on the in-app purchase screen before you confirm, and we may change them for future purchases</li>
                <li>Coins added by a subscription expire at the end of the billing period in which they were added. Coins from coin packs do not expire</li>
                <li>If your plan&apos;s coins run out you can buy additional coins with coin packs at any time</li>
                <li>If a creation fails, the coin used for it is automatically returned to you</li>
                <li>To protect the service from abuse, a fair-use limit applies to the number of creations per user per day (currently 30). We may change this limit</li>
                <li>Coins have no cash value, cannot be transferred or exchanged for money, and unused coins are non-refundable except where required by applicable law</li>
                <li>Premium access is offered through auto-renewable subscriptions (for example, weekly and yearly plans)</li>
                <li>Subscription prices are displayed in the in-app purchase screen before you confirm</li>
                <li>Payment is charged to your Apple ID account upon confirmation of purchase</li>
                <li>Subscriptions automatically renew unless canceled at least 24 hours before the end of the current period</li>
                <li>Your account is charged for renewal within 24 hours prior to the end of the current period</li>
                <li>You can manage or cancel subscriptions in your Apple ID account settings after purchase</li>
                <li>Subscriptions are processed through the Apple App Store and managed via the RevenueCat service</li>
                <li>Payments are non-refundable except where required by applicable law; your statutory rights are reserved</li>
              </ul>
            </section>

            <hr className="border-white/10 mb-8" />
            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4 text-white">5. USER CONTENT</h2>
              <ul className="list-disc list-inside space-y-2 text-gray-300 ml-4">
                <li>You are responsible for the photos and content you upload to the Application</li>
                <li>You must own or have the necessary rights to any photo you use</li>
                <li>Do not upload illegal, harmful, offensive, or rights-violating content</li>
                <li>Do not upload photos of other people without their consent</li>
                <li>Do not use the Application for any unlawful purpose</li>
              </ul>
            </section>

            <hr className="border-white/10 mb-8" />
            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4 text-white">6. AI-GENERATED CONTENT</h2>
              <ul className="list-disc list-inside space-y-2 text-gray-300 ml-4">
                <li>Artworks are generated automatically by artificial intelligence and results may vary</li>
                <li>We do not guarantee that any generated result will meet your expectations</li>
                <li>You are responsible for how you use and share the artworks you generate</li>
                <li>Generated artworks reference the styles of famous artworks for transformation purposes only</li>
              </ul>
            </section>

            <hr className="border-white/10 mb-8" />
            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4 text-white">7. INTELLECTUAL PROPERTY RIGHTS</h2>
              <ul className="list-disc list-inside space-y-2 text-gray-300 ml-4">
                <li>The Application and all its content are protected by copyright and intellectual property laws</li>
                <li>You may use the Application only for personal purposes</li>
                <li>You may not copy, modify, distribute, or reverse engineer any part of the Application</li>
              </ul>
            </section>

            <hr className="border-white/10 mb-8" />
            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4 text-white">8. SERVICE INTERRUPTIONS AND CHANGES</h2>
              <ul className="list-disc list-inside space-y-2 text-gray-300 ml-4">
                <li>The Application may be temporarily unavailable due to maintenance, updates, or technical issues</li>
                <li>We reserve the right to change features, pricing, or services without prior notice</li>
                <li>We reserve the right to discontinue or terminate the Application at any time</li>
              </ul>
            </section>

            <hr className="border-white/10 mb-8" />
            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4 text-white">9. LIMITATION OF LIABILITY</h2>
              <ul className="list-disc list-inside space-y-2 text-gray-300 ml-4">
                <li>The Application is provided &quot;as is&quot;. We do not guarantee it will be uninterrupted, error-free, or secure</li>
                <li>We are not liable for direct or indirect damages arising from use of the Application</li>
                <li>We are not responsible for how AI-generated content is used or shared by you</li>
              </ul>
            </section>

            <hr className="border-white/10 mb-8" />
            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4 text-white">10. DATA SECURITY</h2>
              <ul className="list-disc list-inside space-y-2 text-gray-300 ml-4">
                <li>Your data security is important to us. See our Privacy Policy for details</li>
                <li>By using the Application, you agree to the collection and processing of data as described in the Privacy Policy</li>
              </ul>
            </section>

            <hr className="border-white/10 mb-8" />
            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4 text-white">11. CHANGES</h2>
              <ul className="list-disc list-inside space-y-2 text-gray-300 ml-4">
                <li>We may update these Terms at any time</li>
                <li>Significant changes will be communicated through the Application</li>
                <li>Continuing to use the Application after changes means you accept the updated Terms</li>
              </ul>
            </section>

            <hr className="border-white/10 mb-8" />
            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4 text-white">12. LEGAL APPLICABILITY</h2>
              <ul className="list-disc list-inside space-y-2 text-gray-300 ml-4">
                <li>These Terms are subject to applicable laws</li>
                <li>Any disputes arising from these Terms will be resolved in appropriate courts</li>
              </ul>
            </section>

            <hr className="border-white/10 mb-8" />
            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4 text-white">13. CONTACT</h2>
              <p className="text-gray-300 leading-relaxed mb-3">
                For questions or complaints, you can contact us:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-300 ml-4">
                <li>Email: <a href="mailto:ernklycdev@icloud.com" className="text-[#A9B7C4] hover:text-[#C7D2DA] transition-colors">ernklycdev@icloud.com</a></li>
              </ul>
            </section>

            <hr className="border-white/10 mb-8" />
            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4 text-white">14. GENERAL PROVISIONS</h2>
              <ul className="list-disc list-inside space-y-2 text-gray-300 ml-4">
                <li>If any provision of these Terms is held invalid, the remaining provisions shall remain in effect</li>
                <li>These Terms constitute the entire agreement regarding use of the Application</li>
              </ul>
            </section>

            <div className="mt-8 p-4 bg-white/5 border border-white/10 rounded-xl">
              <p className="text-gray-300 leading-relaxed">
                By accepting these Terms of Service, you may begin using the Artifusion application.
              </p>
            </div>

            <div className="mt-12 pt-6 border-t border-white/10 text-center">
              <BackOrHomeLink className="inline-flex items-center gap-2 bg-[#12161B] hover:bg-[#1A1F26] text-gray-300 hover:text-white text-sm transition-all duration-300 border border-white/10 hover:border-white/20 px-6 py-3 rounded-xl">
                ← Geri dön
              </BackOrHomeLink>
            </div>
          </div>
      </GlassCard>
      </section>
    </main>
  );
}
