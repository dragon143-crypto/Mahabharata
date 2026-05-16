import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { teachings } from "@/lib/mahabharata-data";
import { useState } from "react";

export const Route = createFileRoute("/teachings")({
  head: () => ({
    meta: [
      { title: "Teachings — The Bhagavad Gita" },
      {
        name: "description",
        content:
          "Verses from the Bhagavad Gita with Sanskrit, translation, and meaning — categorized by duty, the Self, action, devotion, and detachment.",
      },
      { property: "og:title", content: "Bhagavad Gita Teachings" },
      {
        property: "og:description",
        content: "The Song of the Lord — verses, translations, and meaning.",
      },
    ],
  }),
  component: TeachingsPage,
});

const categories = ["All", "Duty", "Self", "Action", "Devotion", "Detachment"] as const;

function TeachingsPage() {
  const [cat, setCat] = useState<(typeof categories)[number]>("All");
  const list = cat === "All" ? teachings : teachings.filter((t) => t.category === cat);

  return (
    <AppShell>
      <section className="mx-auto max-w-7xl px-6 py-12 text-center lg:px-10">
        <div className="text-[10px] uppercase tracking-[0.4em] text-gold">The Song of the Lord</div>
        <h1 className="mt-4 font-display text-5xl md:text-7xl">
          The <span className="shimmer-text">Bhagavad Gītā</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-muted-foreground">
          Seven hundred verses spoken between two armies. The world's most concentrated
          map of mind, duty, and the Self.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`rounded-full border px-5 py-2 text-xs uppercase tracking-[0.2em] transition-all ${
                cat === c
                  ? "border-gold bg-gold/15 text-gold"
                  : "border-border/60 text-muted-foreground hover:border-gold/40 hover:text-foreground"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-6 pb-32 md:grid-cols-2 lg:px-10">
        {list.map((t) => (
          <article
            key={t.id}
            className="glass-card relative overflow-hidden rounded-2xl p-8 transition-all hover:-translate-y-1 hover:border-gold/40"
          >
            <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.3em]">
              <span className="text-gold">
                Chapter {t.chapter} · Verse {t.verse}
              </span>
              <span className="rounded-full border border-border/60 px-3 py-1 text-muted-foreground">
                {t.category}
              </span>
            </div>
            <p className="mt-6 font-display text-xl text-foreground/90">{t.sanskrit}</p>
            <p className="mt-4 font-display text-lg italic text-gold/90">"{t.translation}"</p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{t.meaning}</p>
          </article>
        ))}
      </section>
    </AppShell>
  );
}
