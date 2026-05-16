import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { kingdoms } from "@/lib/mahabharata-data";
import { Crown, MapPin } from "lucide-react";

export const Route = createFileRoute("/kingdoms")({
  head: () => ({
    meta: [
      { title: "Kingdoms — The Geography of the Epic" },
      {
        name: "description",
        content:
          "Hastinapura, Indraprastha, Dwarka, Panchala, Gandhara — the ancient kingdoms whose alliances and rivalries shaped the Mahabharata.",
      },
      { property: "og:title", content: "Kingdoms of the Mahabharata" },
      {
        property: "og:description",
        content: "The geography of the epic — kingdoms, rulers, and their stakes in the war.",
      },
    ],
  }),
  component: KingdomsPage,
});

function KingdomsPage() {
  return (
    <AppShell>
      <section className="mx-auto max-w-7xl px-6 py-12 text-center lg:px-10">
        <div className="text-[10px] uppercase tracking-[0.4em] text-gold">The Map of Bharata</div>
        <h1 className="mt-4 font-display text-5xl md:text-7xl">
          Ancient <span className="shimmer-text">Kingdoms</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-muted-foreground">
          Crystal cities, mountain fortresses, sea-built capitals — the lands whose
          alliances and rivalries shaped the epic.
        </p>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-6 pb-32 md:grid-cols-2 lg:grid-cols-3 lg:px-10">
        {kingdoms.map((k) => (
          <article
            key={k.id}
            className="glass-card group relative overflow-hidden rounded-2xl p-6 transition-all hover:-translate-y-1 hover:border-gold/40"
          >
            <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-gold">
              <Crown className="h-3.5 w-3.5" /> Kingdom
            </div>
            <h2 className="mt-3 font-display text-3xl">{k.name}</h2>
            <div className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
              <MapPin className="h-3 w-3" /> {k.region}
            </div>
            <div className="mt-5 text-sm">
              <div className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                Ruled by
              </div>
              <div className="mt-1 text-foreground">{k.ruler}</div>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              {k.significance}
            </p>
          </article>
        ))}
      </section>
    </AppShell>
  );
}
