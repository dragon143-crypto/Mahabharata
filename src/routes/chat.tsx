import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { z } from "zod";
import { AppShell } from "@/components/AppShell";
import { ParticleField } from "@/components/ParticleField";
import { characters } from "@/lib/mahabharata-data";
import { chatWithCharacter } from "@/lib/chat.functions";
import { Send, Sparkles } from "lucide-react";

const SearchSchema = z.object({
  character: z.string().optional(),
});

export const Route = createFileRoute("/chat")({
  validateSearch: SearchSchema,
  head: () => ({
    meta: [
      { title: "Ask Krishna — AI Conversations with Mahabharata Characters" },
      {
        name: "description",
        content:
          "Speak with Krishna, Arjuna, Karna, Bhishma, Draupadi and more — AI-powered conversations rooted in the Mahabharata.",
      },
      { property: "og:title", content: "Ask Krishna — Mahabharata Universe" },
      {
        property: "og:description",
        content: "AI conversations with the characters of the great epic.",
      },
    ],
  }),
  component: ChatPage,
});

type Msg = { role: "user" | "assistant"; content: string };

function ChatPage() {
  const search = Route.useSearch();
  const initialChar =
    characters.find((c) => c.id === search.character)?.id ?? "krishna";

  const [characterId, setCharacterId] = useState(initialChar);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const character = characters.find((c) => c.id === characterId)!;

  useEffect(() => {
    inputRef.current?.focus();
  }, [characterId]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, pending]);

  // Reset conversation when character changes
  useEffect(() => {
    setMessages([]);
    setError(null);
  }, [characterId]);

  const send = async () => {
    const text = input.trim();
    if (!text || pending) return;
    setError(null);
    const next: Msg[] = [...messages, { role: "user", content: text }];
    setMessages(next);
    setInput("");
    setPending(true);
    try {
      const res = await chatWithCharacter({ data: { characterId, messages: next } });
      if (res.ok) {
        setMessages((m) => [...m, { role: "assistant", content: res.content }]);
      } else {
        setError(res.error);
      }
    } catch (e) {
      setError("Something went wrong. Please try again.");
    } finally {
      setPending(false);
      inputRef.current?.focus();
    }
  };

  return (
    <AppShell>
      <section className="relative overflow-hidden">
        <ParticleField count={18} />
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-10 lg:grid-cols-[280px_1fr] lg:px-10">
          {/* Character switcher */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="text-[10px] uppercase tracking-[0.3em] text-gold">Audience with</div>
            <h2 className="mt-2 font-display text-3xl">Choose a voice</h2>
            <div className="mt-6 grid grid-cols-2 gap-2 lg:grid-cols-1">
              {characters.map((c) => {
                const active = c.id === characterId;
                return (
                  <button
                    key={c.id}
                    onClick={() => setCharacterId(c.id)}
                    className={`group relative flex items-center gap-3 overflow-hidden rounded-xl border p-2 text-left transition-all ${
                      active
                        ? "border-gold/60 bg-gold/10"
                        : "border-border/60 hover:border-gold/40 hover:bg-secondary/50"
                    }`}
                  >
                    <img
                      src={c.image}
                      alt=""
                      className="h-10 w-10 rounded-lg object-cover"
                      loading="lazy"
                    />
                    <div className="min-w-0">
                      <div className={`truncate text-sm font-medium ${active ? "text-gold" : ""}`}>
                        {c.name}
                      </div>
                      <div className="truncate text-[10px] text-muted-foreground">
                        {c.epithet}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Chat panel */}
          <div className="glass-card flex h-[78svh] flex-col overflow-hidden rounded-3xl">
            <header className="flex items-center gap-4 border-b border-border/40 p-5">
              <img
                src={character.image}
                alt={character.name}
                className="h-12 w-12 rounded-full object-cover ring-2 ring-gold/40"
              />
              <div className="min-w-0 flex-1">
                <div className="font-display text-xl">{character.name}</div>
                <div className="truncate text-xs text-muted-foreground">{character.epithet}</div>
              </div>
              <span className="hidden items-center gap-1 rounded-full border border-gold/30 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-gold sm:inline-flex">
                <Sparkles className="h-3 w-3" /> AI-channeled
              </span>
            </header>

            <div ref={scrollRef} className="flex-1 overflow-y-auto px-5 py-6">
              {messages.length === 0 && !pending && (
                <div className="mx-auto max-w-md py-10 text-center">
                  <div className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-gold/30 bg-gold/10 text-2xl text-gold">
                    ॐ
                  </div>
                  <h3 className="mt-6 font-display text-2xl">
                    The chamber awaits your question.
                  </h3>
                  <p className="mt-3 text-sm text-muted-foreground">
                    Ask about dharma, fear, the war, the Self — or the question you woke up with.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-2">
                    {[
                      "What is dharma?",
                      "Why must Arjuna fight?",
                      "How do I act without attachment?",
                    ].map((s) => (
                      <button
                        key={s}
                        onClick={() => setInput(s)}
                        className="rounded-full border border-border/60 px-4 py-1.5 text-xs text-muted-foreground hover:border-gold/40 hover:text-foreground"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="space-y-6">
                {messages.map((m, i) => (
                  <MessageBubble key={i} role={m.role} content={m.content} character={character} />
                ))}
                {pending && (
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <img
                      src={character.image}
                      alt=""
                      className="h-8 w-8 rounded-full object-cover ring-1 ring-gold/40"
                    />
                    <span className="shimmer-text font-display text-lg">
                      {character.name} is composing wisdom…
                    </span>
                  </div>
                )}
                {error && (
                  <div className="rounded-xl border border-destructive/40 bg-destructive/10 p-4 text-sm text-destructive-foreground">
                    {error}
                  </div>
                )}
              </div>
            </div>

            <form
              className="border-t border-border/40 p-4"
              onSubmit={(e) => {
                e.preventDefault();
                send();
              }}
            >
              <div className="flex items-end gap-3 rounded-2xl border border-border/60 bg-background/60 p-2 transition-colors focus-within:border-gold/50">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      send();
                    }
                  }}
                  rows={1}
                  placeholder={`Ask ${character.name}…`}
                  className="max-h-40 flex-1 resize-none bg-transparent px-3 py-2 text-sm outline-none placeholder:text-muted-foreground"
                  disabled={pending}
                />
                <button
                  type="submit"
                  disabled={pending || !input.trim()}
                  className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-gold to-gold-glow text-primary-foreground transition-all disabled:opacity-40 hover:shadow-[0_0_20px_oklch(0.78_0.14_82/0.5)]"
                  aria-label="Send"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-2 px-1 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                Press Enter to send · Shift+Enter for newline
              </div>
            </form>
          </div>
        </div>
      </section>
    </AppShell>
  );
}

function MessageBubble({
  role,
  content,
  character,
}: {
  role: "user" | "assistant";
  content: string;
  character: { name: string; image: string };
}) {
  if (role === "user") {
    return (
      <div className="flex justify-end">
        <div className="max-w-[80%] rounded-2xl rounded-tr-sm bg-gradient-to-br from-gold/90 to-gold-glow/90 px-4 py-3 text-sm text-primary-foreground">
          {content}
        </div>
      </div>
    );
  }
  return (
    <div className="flex gap-3">
      <img
        src={character.image}
        alt=""
        className="h-8 w-8 flex-none rounded-full object-cover ring-1 ring-gold/40"
      />
      <div className="min-w-0 flex-1">
        <div className="text-[10px] uppercase tracking-[0.2em] text-gold">{character.name}</div>
        <div className="mt-1 whitespace-pre-wrap text-[15px] leading-relaxed text-foreground/90">
          {content}
        </div>
      </div>
    </div>
  );
}
