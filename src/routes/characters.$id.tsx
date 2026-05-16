import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { ParticleField } from "@/components/ParticleField";
import { getCharacter, type Character } from "@/lib/mahabharata-data";
import { ArrowLeft, MessageCircle, Sword, Sparkles, Users } from "lucide-react";

export const Route = createFileRoute("/characters/$id")({
  loader: ({ params }) => {
    const c = getCharacter(params.id);
    if (!c) throw notFound();
    return { character: c };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.character.name} — ${loaderData?.character.epithet}` },
      { name: "description", content: loaderData?.character.tagline ?? "" },
      { property: "og:title", content: `${loaderData?.character.name} — Mahabharata Universe` },
      { property: "og:description", content: loaderData?.character.tagline ?? "" },
      { property: "og:image", content: loaderData?.character.image ?? "" },
    ],
  }),
  notFoundComponent: () => (
    <AppShell>
      <div className="grid min-h-[60vh] place-items-center">
        <div className="text-center">
          <div className="font-display text-5xl text-gold">404</div>
          <p className="mt-2 text-muted-foreground">This figure is not in our chronicles.</p>
          <Link to="/characters" className="mt-6 inline-block text-gold underline">
            Back to characters
          </Link>
        </div>
      </div>
    </AppShell>
  ),
  errorComponent: ({ error }) => (
    <AppShell>
      <div className="grid min-h-[60vh] place-items-center px-6 text-center">
        <p className="text-muted-foreground">{error.message}</p>
      </div>
    </AppShell>
  ),
  component: CharacterPage,
});

function CharacterPage() {
  const { character: c } = Route.useLoaderData() as { character: Character };

  return (
    <AppShell>
      {/* Cinematic hero */}
      <section className="relative -mt-20 min-h-[80svh] overflow-hidden pt-20">
        <div className="absolute inset-0">
          <img
            src={c.image}
            alt={c.name}
            className="absolute inset-0 h-full w-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/60" />
        </div>
        <ParticleField count={30} />

        <div className="relative z-10 mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-2 lg:px-10">
          <div className="flex flex-col justify-center">
            <Link to="/characters" className="inline-flex w-fit items-center gap-2 text-xs uppercase tracking-[0.3em] text-muted-foreground hover:text-gold">
              <ArrowLeft className="h-3 w-3" /> All characters
            </Link>
            <div className="mt-6 text-[10px] uppercase tracking-[0.4em] text-gold">
              {c.faction} · {c.kingdom}
            </div>
            <h1 className="mt-4 font-display text-6xl text-balance md:text-7xl">{c.name}</h1>
            <p className="mt-3 font-display text-2xl italic text-gold/90">{c.epithet}</p>
            <p className="mt-8 max-w-xl text-lg text-muted-foreground text-pretty">{c.tagline}</p>

            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                to="/chat"
                search={{ character: c.id }}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold to-gold-glow px-6 py-3 text-sm font-medium text-primary-foreground transition-all hover:shadow-[0_0_40px_oklch(0.78_0.14_82/0.4)]"
              >
                <MessageCircle className="h-4 w-4" />
                Speak with {c.name}
              </Link>
              <div className="inline-flex items-center gap-2 rounded-full border border-border/60 px-5 py-3 text-sm text-muted-foreground">
                <Sword className="h-4 w-4 text-gold" /> {c.weapon}
              </div>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="absolute inset-0 -m-8 rounded-3xl bg-gold/10 blur-3xl" />
            <div className="relative aspect-[3/4] overflow-hidden rounded-3xl border border-gold/30 gold-border">
              <img src={c.image} alt={c.name} className="h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="relative py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-3 lg:px-10">
          <div className="space-y-8 lg:col-span-2">
            <Panel title="The Story" icon={Sparkles}>
              <p className="text-lg leading-relaxed text-foreground/85">{c.bio}</p>
            </Panel>

            <Panel title="Quote" icon={Sparkles}>
              <blockquote className="border-l-2 border-gold pl-6 font-display text-2xl italic text-foreground/90">
                "{c.quote}"
              </blockquote>
            </Panel>

            <Panel title="Philosophy" icon={Sparkles}>
              <p className="text-lg leading-relaxed text-foreground/85">{c.philosophy}</p>
            </Panel>
          </div>

          <aside className="space-y-6">
            <Panel title="Powers & Arms" icon={Sword}>
              <ul className="space-y-2">
                {c.powers.map((p) => (
                  <li key={p} className="flex items-center gap-3 text-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold" /> {p}
                  </li>
                ))}
              </ul>
            </Panel>

            <Panel title="Relationships" icon={Users}>
              <ul className="space-y-3">
                {c.relationships.map((r) => (
                  <li key={r.name}>
                    <div className="text-sm font-medium text-foreground">{r.name}</div>
                    <div className="text-xs text-muted-foreground">{r.relation}</div>
                  </li>
                ))}
              </ul>
            </Panel>

            <Panel title="Appearances" icon={Sparkles}>
              <div className="flex flex-wrap gap-2">
                {c.appearances.map((a) => (
                  <span
                    key={a}
                    className="rounded-full border border-border/60 bg-secondary/50 px-3 py-1 text-xs text-muted-foreground"
                  >
                    {a}
                  </span>
                ))}
              </div>
            </Panel>
          </aside>
        </div>
      </section>
    </AppShell>
  );
}

function Panel({
  title,
  icon: Icon,
  children,
}: {
  title: string;
  icon: typeof Sparkles;
  children: React.ReactNode;
}) {
  return (
    <div className="glass-card rounded-2xl p-6 md:p-8">
      <div className="mb-5 flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-gold">
        <Icon className="h-3.5 w-3.5" /> {title}
      </div>
      {children}
    </div>
  );
}
