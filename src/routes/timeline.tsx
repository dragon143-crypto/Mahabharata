import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { ParticleField } from "@/components/ParticleField";
import { timeline } from "@/lib/mahabharata-data";
import { useState } from "react";

export const Route = createFileRoute("/timeline")({
  head: () => ({
    meta: [
      { title: "Timeline — The Mahabharata, Mapped in Order" },
      {
        name: "description",
        content:
          "From the birth of the Pandavas to the final ascent into the Himalayas — every great moment of the Mahabharata in chronological order.",
      },
      { property: "og:title", content: "Mahabharata Timeline" },
      {
        property: "og:description",
        content: "Walk the chronology of the world's longest epic, event by event.",
      },
    ],
  }),
  component: TimelinePage,
});

const tagColor: Record<string, string> = {
  Birth: "from-emerald-500/20 to-emerald-500/0 text-emerald-300",
  Court: "from-amber-500/20 to-amber-500/0 text-amber-300",
  Exile: "from-violet-500/20 to-violet-500/0 text-violet-300",
  War: "from-red-500/20 to-red-500/0 text-red-300",
  Wisdom: "from-gold/30 to-gold/0 text-gold",
  End: "from-slate-400/20 to-slate-400/0 text-slate-300",
};

function TimelinePage() {
  const [active, setActive] = useState<string>(timeline[0].id);
  const event = timeline.find((e) => e.id === active) ?? timeline[0];

  return (
    <AppShell>
      <section className="relative overflow-hidden pb-12 pt-12">
        <ParticleField count={20} />
        <div className="mx-auto max-w-7xl px-6 py-10 text-center lg:px-10">
          <div className="text-[10px] uppercase tracking-[0.4em] text-gold">The Epic in Order</div>
          <h1 className="mt-4 font-display text-5xl md:text-7xl">
            Walk the <span className="shimmer-text">Chronology</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-muted-foreground">
            From birth to bed of arrows — pick any moment to enter it.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-6 pb-32 lg:grid-cols-[1fr_2fr] lg:px-10">
        {/* Sidebar timeline */}
        <ol className="relative">
          <div className="absolute left-3 top-2 bottom-2 w-px bg-gradient-to-b from-transparent via-gold/40 to-transparent" />
          {timeline.map((ev) => {
            const isActive = ev.id === active;
            return (
              <li key={ev.id} className="relative pl-10 pb-8">
                <button
                  onClick={() => setActive(ev.id)}
                  className="absolute left-0 top-1 grid h-6 w-6 place-items-center"
                  aria-label={ev.title}
                >
                  <span
                    className={`block h-3 w-3 rounded-full transition-all ${
                      isActive
                        ? "bg-gold ring-4 ring-gold/20 animate-[glow-pulse_3s_ease-in-out_infinite]"
                        : "bg-border ring-2 ring-background"
                    }`}
                  />
                </button>
                <button
                  onClick={() => setActive(ev.id)}
                  className="block w-full text-left"
                >
                  <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                    {ev.era}
                  </div>
                  <div
                    className={`mt-1 font-display text-lg transition-colors ${
                      isActive ? "text-gold" : "text-foreground/80 hover:text-foreground"
                    }`}
                  >
                    {ev.title}
                  </div>
                </button>
              </li>
            );
          })}
        </ol>

        {/* Detail panel */}
        <div className="glass-card relative overflow-hidden rounded-3xl p-8 md:p-12">
          <div
            key={event.id}
            className="animate-[fade-up_0.5s_ease-out_both]"
          >
            <div
              className={`inline-flex rounded-full bg-gradient-to-r px-4 py-1 text-[10px] uppercase tracking-[0.3em] ${tagColor[event.tag]}`}
            >
              {event.tag}
            </div>
            <div className="mt-6 text-xs uppercase tracking-[0.3em] text-muted-foreground">
              {event.era}
            </div>
            <h2 className="mt-3 font-display text-4xl md:text-5xl">{event.title}</h2>
            <p className="mt-6 text-lg italic text-gold/90">{event.summary}</p>
            <p className="mt-6 text-lg leading-relaxed text-foreground/85">{event.detail}</p>
          </div>
        </div>
      </section>
    </AppShell>
  );
}
