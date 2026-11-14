import type { ReactNode } from "react";
import BackOrHomeLink from "@/components/BackOrHomeLink";
import SectionBackground from "@/components/ui/SectionBackground";
import GlassCard from "@/components/ui/GlassCard";

export type LegalSection = {
  title: string;
  /** Plain paragraphs. */
  body?: string[];
  /** Bullet list shown after the paragraphs. */
  items?: string[];
};

export type LegalLang = {
  id: "tr" | "en";
  label: string;
  heading: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
  back: string;
};

const MAIL = "ernklycdev@icloud.com";

function Mail({ children }: { children?: ReactNode }) {
  return (
    <a href={`mailto:${MAIL}`} className="text-[#A9B7C4] hover:text-[#C7D2DA] underline underline-offset-2">
      {children ?? MAIL}
    </a>
  );
}

function renderText(text: string) {
  const parts = text.split(MAIL);
  return parts.flatMap((part, i) => (i < parts.length - 1 ? [part, <Mail key={i} />] : [part]));
}

/** Bilingual (TR + EN) legal document used by the Ironlog policy pages. */
export default function LegalDoc({ langs }: { langs: LegalLang[] }) {
  return (
    <main className="min-h-screen text-white pt-32 pb-20 px-4 relative overflow-hidden">
      <SectionBackground />
      <section className="container mx-auto max-w-4xl relative z-10">
        <nav aria-label="Language" className="mb-4 flex gap-3 text-sm">
          {langs.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className="px-4 py-2 rounded-xl border border-white/10 bg-[#12161B] text-gray-300 hover:text-white hover:border-white/20 transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>
        {langs.map((l) => (
          <GlassCard key={l.id} className="p-8 md:p-10 mb-8">
            <article id={l.id} lang={l.id} className="scroll-mt-32">
              <h1 className="text-3xl md:text-4xl font-bold mb-3 text-transparent bg-clip-text bg-gradient-to-r from-white via-[#A9B7C4] to-white">
                {l.heading}
              </h1>
              <p className="text-gray-400 text-sm mb-6">{l.updated}</p>
              <p className="text-gray-300 leading-relaxed mb-8">{renderText(l.intro)}</p>
              {l.sections.map((s) => (
                <section key={s.title} className="mb-8">
                  <hr className="border-white/10 mb-6" />
                  <h2 className="text-xl md:text-2xl font-semibold mb-3 text-white">{s.title}</h2>
                  {s.body?.map((p) => (
                    <p key={p} className="text-gray-300 leading-relaxed mb-3">
                      {renderText(p)}
                    </p>
                  ))}
                  {s.items && (
                    <ul className="list-disc list-inside space-y-2 text-gray-300 ml-4">
                      {s.items.map((it) => (
                        <li key={it}>{renderText(it)}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
              <div className="mt-10 pt-6 border-t border-white/10 text-center">
                <BackOrHomeLink className="inline-flex items-center gap-2 bg-[#12161B] hover:bg-[#1A1F26] text-gray-300 hover:text-white text-sm transition-all duration-300 border border-white/10 hover:border-white/20 px-6 py-3 rounded-xl">
                  {l.back}
                </BackOrHomeLink>
              </div>
            </article>
          </GlassCard>
        ))}
      </section>
    </main>
  );
}
