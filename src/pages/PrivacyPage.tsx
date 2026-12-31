import { Navbar } from "@/components/Navbar";
import { AmbientBackground } from "@/components/AmbientBackground";
import { Footer } from "@/components/Footer";
import { useDict } from "@/lib/i18n";

// Privacy policy (step 15), needed with Google Analytics. The wording was
// approved by Mohamed on 23 December 2026; it makes no legal-compliance claim.
export function PrivacyPage() {
  const d = useDict();
  return (
    <div className="min-h-screen overflow-x-clip text-foreground">
      <AmbientBackground />
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none mx-auto max-w-3xl px-5 sm:px-8 py-16 sm:py-24">
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-foreground">{d.privacy.h1}</h1>
        <p className="mt-3 text-sm text-muted-foreground">{d.privacy.updated}</p>
        {d.privacy.sections.map((s) => (
          <section key={s.h} className="mt-10">
            <h2 className="font-display font-semibold text-xl text-foreground">{s.h}</h2>
            {s.p.map((t) => (
              <p key={t} className="mt-3 text-muted-foreground leading-relaxed">
                {t}
              </p>
            ))}
          </section>
        ))}
      </main>
      <Footer />
    </div>
  );
}
