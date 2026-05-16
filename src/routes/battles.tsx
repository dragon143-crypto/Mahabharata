import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { battles } from "@/lib/mahabharata-data";
import { Sword } from "lucide-react";

export const Route = createFileRoute("/battles")({
  head: () => ({
    meta: [
      { title: "Battles of Kurukshetra" },
      {
        name: "description",
        content:
          "The eighteen-day war told through its phases — Bhishma, Drona, Karna, and Shalya Parvas. Formations, commanders, outcomes.",
      },
      { property: "og:title", content: "Battles of Kurukshetra" },
      {
        property: "og:description",
        content: "Phases of the great war, day by day.",
      },
    ],
  }),
  component: BattlesPage,
});

function BattlesPage() {
  return (
    <AppShell>
      <section className="mx-auto max-w-7xl px-6 py-12 text-center lg:px-10">
        <div className="text-[10px] uppercase tracking-[0.4em] text-gold">The Eighteen Days</div>
        <h1 className="mt-4 font-display text-5xl md:text-7xl">
          Battles of <span className="shimmer-text">Kurukshetra</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-muted-foreground">
          The greatest army ever assembled consuming itself — phase by phase.
        </p>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-6 pb-32 md:grid-cols-2 lg:px-10">
        {battles.map((b) => (
          <article
            key={b.id}
            className="glass-card relative overflow-hidden rounded-2xl p-8 transition-all hover:-translate-y-1 hover:border-gold/40"
          >
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-ember/10 blur-3xl" />
            <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-gold">
              <Sword className="h-3.5 w-3.5" /> {b.day}
            </div>
            <h2 className="mt-3 font-display text-3xl">{b.name}</h2>
            <div className="mt-5 grid grid-cols-2 gap-4 text-sm">
              <Field label="Commander" value={b.commander} />
              <Field label="Formation" value={b.formation} />
            </div>
            <div className="mt-4 rounded-lg border border-gold/20 bg-gold/5 px-4 py-3 text-sm text-gold">
              {b.outcome}
            </div>
            <p className="mt-5 leading-relaxed text-foreground/85">{b.story}</p>
          </article>
        ))}
      </section>
    </AppShell>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">{label}</div>
      <div className="mt-1 text-foreground">{value}</div>
    </div>
  );
}
