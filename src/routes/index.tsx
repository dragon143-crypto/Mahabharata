import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles, Scroll, Sword, Crown, MessageCircle, Clock } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { ParticleField } from "@/components/ParticleField";
import { characters, teachings } from "@/lib/mahabharata-data";
import heroImg from "@/assets/hero-mahabharata.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mahabharata Universe — The Eternal Epic, Reborn" },
      {
        name: "description",
        content:
          "A cinematic, AI-powered journey through the Mahabharata — its characters, battles, kingdoms, and the timeless wisdom of the Bhagavad Gita.",
      },
      { property: "og:title", content: "Mahabharata Universe — The Eternal Epic, Reborn" },
      {
        property: "og:description",
        content:
          "Explore characters, walk the timeline of Kurukshetra, ask Krishna directly — an interactive mythology platform.",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <AppShell>
      <Hero />
      <FeaturesStrip />
      <FeaturedCharacters />
      <TimelinePreview />
      <GitaPreview />
      <AskKrishnaCta />
    </AppShell>
  );
}

function Hero() {
  return (
    <section className="relative -mt-20 flex min-h-[100svh] items-center overflow-hidden pt-20">
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Krishna and Arjuna on the chariot at Kurukshetra"
          className="h-full w-full object-cover opacity-55"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/50 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-transparent" />
      </div>
      <ParticleField count={50} />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-10 px-6 py-24 lg:px-10">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-background/40 px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-gold backdrop-blur">
            <Sparkles className="h-3.5 w-3.5" /> The Eternal Epic · Reborn
          </div>
          <h1 className="mt-6 font-display text-5xl leading-[1.05] tracking-tight text-balance md:text-7xl lg:text-8xl">
            Where dharma meets the
            <span className="block shimmer-text">flame of war.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty md:text-xl">
            Step into the universe of the Mahābhārata. Meet Krishna and Arjuna,
            walk the eighteen days of Kurukshetra, and converse with the
            characters of the world's longest epic — guided by AI, lit like a
            film, rooted in scripture.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              to="/timeline"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold to-gold-glow px-7 py-3.5 text-sm font-medium text-primary-foreground transition-all hover:shadow-[0_0_40px_oklch(0.78_0.14_82/0.5)]"
            >
              Begin the Journey
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/chat"
              className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-background/40 px-7 py-3.5 text-sm text-foreground backdrop-blur transition-colors hover:bg-background/70 hover:border-gold/70"
            >
              <MessageCircle className="h-4 w-4 text-gold" />
              Ask Krishna
            </Link>
          </div>

          <div className="mt-16 flex items-center gap-8 text-xs text-muted-foreground">
            <Stat n="100,000+" label="Verses" />
            <Divider />
            <Stat n="18" label="Days of war" />
            <Divider />
            <Stat n="700" label="Gita ślokas" />
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.4em] text-muted-foreground animate-pulse">
        Scroll
      </div>
    </section>
  );
}

const Stat = ({ n, label }: { n: string; label: string }) => (
  <div>
    <div className="font-display text-3xl text-gold">{n}</div>
    <div className="mt-1 uppercase tracking-[0.25em]">{label}</div>
  </div>
);
const Divider = () => <div className="h-10 w-px bg-border" />;

function FeaturesStrip() {
  const items = [
    { icon: Scroll, title: "Interactive Timeline", body: "Walk the chronology from birth to battlefield." },
    { icon: Crown, title: "Character Universe", body: "Portraits, powers, philosophies, relationships." },
    { icon: Sword, title: "Battles of Kurukshetra", body: "Day by day. Formations, fall, and consequence." },
    { icon: MessageCircle, title: "AI Conversations", body: "Speak with Krishna, Arjuna, Karna, Bhishma." },
  ];
  return (
    <section className="relative border-y border-border/40 bg-background/40 py-20 backdrop-blur">
      <div className="mx-auto grid max-w-7xl gap-6 px-6 sm:grid-cols-2 lg:grid-cols-4 lg:px-10">
        {items.map((it) => (
          <div
            key={it.title}
            className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card/40 p-6 transition-all hover:-translate-y-1 hover:border-gold/40"
          >
            <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gold/10 opacity-0 blur-2xl transition-opacity group-hover:opacity-100" />
            <it.icon className="h-6 w-6 text-gold" />
            <h3 className="mt-4 font-display text-xl">{it.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{it.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function FeaturedCharacters() {
  return (
    <section className="relative py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader
          eyebrow="Dramatis Personae"
          title="The figures the world cannot forget"
          subtitle="Heroes who chose dharma. Warriors who chose loyalty. A queen born of fire. Each life a doorway into the epic."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {characters.slice(0, 4).map((c, i) => (
            <Link
              key={c.id}
              to="/characters/$id"
              params={{ id: c.id }}
              className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-border/60 bg-card transition-all hover:border-gold/50"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <img
                src={c.image}
                alt={c.name}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <div className="text-[10px] uppercase tracking-[0.3em] text-gold">{c.faction}</div>
                <div className="mt-1 font-display text-2xl text-foreground">{c.name}</div>
                <div className="text-sm italic text-muted-foreground">{c.epithet}</div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/characters"
            className="inline-flex items-center gap-2 text-sm text-gold hover:gap-3 transition-all"
          >
            Explore the full character universe <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function TimelinePreview() {
  const events = [
    { era: "Birth", title: "Pandavas & Kauravas are born" },
    { era: "Court", title: "Draupadi's Swayamvara" },
    { era: "Fall", title: "The Dice Game" },
    { era: "Exile", title: "Thirteen Years in the Forest" },
    { era: "Wisdom", title: "The Bhagavad Gita" },
    { era: "War", title: "Eighteen Days of Kurukshetra" },
  ];
  return (
    <section className="relative overflow-hidden py-32">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,oklch(0.3_0.1_75/0.18),transparent_60%)]" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader
          eyebrow="The Epic, Mapped"
          title="From a prophecy to a bed of arrows"
          subtitle="Every great moment of the Mahābhārata, walkable in order."
        />

        <div className="mt-16 relative">
          <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-gold/40 to-transparent" />
          <div className="space-y-12">
            {events.map((ev, i) => (
              <div
                key={ev.title}
                className={`flex items-center gap-6 ${i % 2 ? "lg:flex-row-reverse" : ""}`}
              >
                <div className="flex-1 lg:max-w-md">
                  <div
                    className={`glass-card rounded-2xl p-6 ${
                      i % 2 ? "lg:text-right" : ""
                    }`}
                  >
                    <div className="text-[10px] uppercase tracking-[0.3em] text-gold">{ev.era}</div>
                    <div className="mt-2 font-display text-xl">{ev.title}</div>
                  </div>
                </div>
                <div className="hidden lg:block">
                  <div className="relative h-4 w-4 rounded-full bg-gold ring-4 ring-gold/20" />
                </div>
                <div className="hidden flex-1 lg:block" />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 text-center">
          <Link
            to="/timeline"
            className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-6 py-3 text-sm text-foreground transition-colors hover:bg-gold/10"
          >
            <Clock className="h-4 w-4 text-gold" /> Walk the full timeline
          </Link>
        </div>
      </div>
    </section>
  );
}

function GitaPreview() {
  const t = teachings[0];
  return (
    <section className="relative py-32">
      <div className="mx-auto max-w-5xl px-6 text-center lg:px-10">
        <SectionHeader
          eyebrow="The Song of the Lord"
          title="The Bhagavad Gītā"
          subtitle="Seven hundred verses spoken between two armies. The world's most concentrated map of mind, duty, and the Self."
        />

        <div className="mt-16 glass-card relative overflow-hidden rounded-3xl p-10 md:p-16">
          <div className="absolute -left-20 -top-20 h-60 w-60 rounded-full bg-gold/10 blur-3xl" />
          <div className="absolute -bottom-20 -right-20 h-60 w-60 rounded-full bg-ember/10 blur-3xl" />
          <div className="relative">
            <div className="text-xs uppercase tracking-[0.3em] text-gold">
              Chapter {t.chapter} · Verse {t.verse}
            </div>
            <p className="mt-6 font-display text-2xl text-foreground/90 md:text-3xl">
              {t.sanskrit}
            </p>
            <p className="mt-6 font-display text-xl italic text-gold md:text-2xl">
              "{t.translation}"
            </p>
            <p className="mx-auto mt-6 max-w-2xl text-muted-foreground">{t.meaning}</p>
            <Link
              to="/teachings"
              className="mt-10 inline-flex items-center gap-2 text-sm text-gold hover:gap-3 transition-all"
            >
              Read all teachings <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function AskKrishnaCta() {
  return (
    <section className="relative py-32">
      <div className="mx-auto max-w-5xl px-6 lg:px-10">
        <div className="glass-card relative overflow-hidden rounded-3xl p-12 text-center md:p-20">
          <ParticleField count={20} />
          <div className="relative">
            <div className="text-xs uppercase tracking-[0.4em] text-gold">An Audience With the Divine</div>
            <h2 className="mt-6 font-display text-4xl md:text-6xl text-balance">
              Speak directly with <span className="shimmer-text">Krishna</span>.
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-muted-foreground">
              Ask anything — about duty, fear, the Self, the war, or the life you are
              living right now. Our AI channels the voice of the Gītā.
            </p>
            <Link
              to="/chat"
              className="mt-10 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold to-gold-glow px-8 py-4 text-sm font-medium text-primary-foreground transition-all hover:shadow-[0_0_50px_oklch(0.78_0.14_82/0.5)]"
            >
              Enter the chamber <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <div className="text-[10px] uppercase tracking-[0.4em] text-gold">{eyebrow}</div>
      <h2 className="mt-4 font-display text-4xl text-balance md:text-5xl">{title}</h2>
      <p className="mx-auto mt-5 max-w-2xl text-muted-foreground text-pretty">{subtitle}</p>
    </div>
  );
}
