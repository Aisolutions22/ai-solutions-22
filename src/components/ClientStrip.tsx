import { useDict } from "@/lib/i18n";

// The clients' names right under the hero, where a visitor still looks. Names
// only, as plain text: every client agreed to have the name shown (P46, P47),
// while logos are not decided in file 02 (DESIGN.md, real content only). Plain
// text also lets search engines and AI tools tie these names to the company.
const CLIENTS = ["Hegazy Group", "Inspire Pharma", "Crunchy", "You AI", "Asir Fish Farming"];

export function ClientStrip() {
  const d = useDict();
  return (
    <section aria-label={d.clients.label}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="border-t border-border py-7 sm:py-8 flex flex-col gap-4 md:flex-row md:items-center md:gap-10">
          <p className="shrink-0 text-sm text-muted-foreground">{d.clients.label}</p>
          <ul className="flex flex-wrap items-center gap-x-8 gap-y-3 sm:gap-x-10">
            {CLIENTS.map((name) => (
              <li
                key={name}
                lang="en"
                className="text-lg sm:text-xl font-semibold tracking-tight text-foreground/65"
                style={{ fontFamily: '"Inter", system-ui, sans-serif' }}
              >
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
