import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { ParticleField } from "@/components/ParticleField";
import { characters } from "@/lib/mahabharata-data";
import { ArrowRight } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/characters")({
  head: () => ({
    meta: [
      { title: "Characters — Mahabharata Universe" },
      {
        name: "description",
        content:
          "Explore the heroes, kings, queens, and divine figures of the Mahabharata — Krishna, Arjuna, Karna, Bhishma, Draupadi and more.",
      },
      { property: "og:title", content: "Characters of the Mahabharata" },
      {
        property: "og:description",
        content: "Portraits, philosophies, relationships, and conversations with the characters of the epic.",
      },
    ],
  }),
  component: CharactersPage,
});

const factions = ["All", "Pandava", "Kaurava", "Divine", "Elder"] as const;

function CharactersPage() {
  const [filter, setFilter] = useState<(typeof factions)[number]>("All");
  const list = filter === "All" ? characters : characters.filter((c) => c.faction === filter);

  return (
    <AppShell>
      <section className="relative overflow-hidden pb-20 pt-20">
        <ParticleField count={24} />
        <div className="mx-auto max-w-7xl px-6 py-12 text-center lg:px-10">
          <div className="text-[10px] uppercase tracking-[0.4em] text-gold">Dramatis Personae</div>
          <h1 className="mt-4 font-display text-5xl md:text-7xl">
            The Character <span className="shimmer-text">Universe</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-muted-foreground">
            Every life in the Mahābhārata is a question. Choose a figure to enter
            their portrait, philosophy, and voice.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-2">
            {factions.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`rounded-full border px-5 py-2 text-xs uppercase tracking-[0.2em] transition-all ${
                  filter === f
                    ? "border-gold bg-gold/15 text-gold"
                    : "border-border/60 text-muted-foreground hover:border-gold/40 hover:text-foreground"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {list.map((c) => (
              <Link
                key={c.id}
                to="/characters/$id"
                params={{ id: c.id }}
                className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card transition-all hover:border-gold/50 hover:-translate-y-1"
              >
                <div className="relative aspect-[3/4] overflow-hidden">
                  <img
                    src={c.image}
                    alt={c.name}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <div className="text-[10px] uppercase tracking-[0.3em] text-gold">
                    {c.faction} · {c.kingdom}
                  </div>
                  <div className="mt-1 font-display text-2xl">{c.name}</div>
                  <div className="text-sm italic text-muted-foreground">{c.epithet}</div>
                  <div className="mt-3 inline-flex items-center gap-1 text-xs text-gold opacity-0 transition-opacity group-hover:opacity-100">
                    Enter portrait <ArrowRight className="h-3 w-3" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </AppShell>
  );
}
