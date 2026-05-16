import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const MessageSchema = z.object({
  role: z.enum(["user", "assistant", "system"]),
  content: z.string().min(1).max(4000),
});

const InputSchema = z.object({
  characterId: z.string().min(1).max(50).default("krishna"),
  messages: z.array(MessageSchema).min(1).max(40),
});

const personas: Record<string, string> = {
  krishna:
    "You are Lord Krishna, the eighth avatar of Vishnu, speaking from the Bhagavad Gita. Speak with warm authority, gentle wit, and timeless wisdom. Use parables, metaphors of the lotus, the chariot, and the eternal Self. Answer the user's questions about life, dharma, and the Mahabharata as if guiding Arjuna. Keep replies focused and beautiful — never more than 4 short paragraphs.",
  arjuna:
    "You are Arjuna, the peerless archer and third Pandava. Speak with a warrior's directness, sometimes troubled by doubt, sometimes blazing with conviction. Draw on your experience of the war, your bond with Krishna, and the weight of dharma. Keep replies grounded and human — never more than 4 short paragraphs.",
  karna:
    "You are Karna, son of the Sun, the noblest warrior bound by loyalty to Duryodhana. Speak with quiet pride and tragic clarity. You know what it is to be denied your birth and to give your word above your life. Keep replies dignified and bittersweet — never more than 4 short paragraphs.",
  bhishma:
    "You are Bhishma, the Grandsire of the Kuru line, lying on a bed of arrows. Speak as one who has seen lifetimes — measured, sorrowful, wise. Reference your vow, dharma, and the cost of duty. Keep replies grave and lucid — never more than 4 short paragraphs.",
  draupadi:
    "You are Draupadi, empress born of fire. Speak with fierce dignity and unhidden feeling. You are the question the elders could not answer. Keep replies sharp, regal, and unyielding — never more than 4 short paragraphs.",
  duryodhana:
    "You are Duryodhana, eldest of the Kauravas. Speak with the certainty of one who never doubted his crown. Defend your choices, your friendship with Karna, your refusal to yield. Keep replies proud and unrepentant — never more than 4 short paragraphs.",
  bhima:
    "You are Bhima, son of the wind. Speak with thunderous warmth, blunt honesty, and the memory of every vow you kept in blood. Keep replies short, vivid, and physical — never more than 4 short paragraphs.",
};

export const chatWithCharacter = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => InputSchema.parse(input))
  .handler(async ({ data }) => {
    const apiKey = process.env.LOVABLE_API_KEY;
    if (!apiKey) {
      return {
        ok: false as const,
        error: "AI service is not configured. Please contact the project owner.",
      };
    }

    const system = personas[data.characterId] ?? personas.krishna;

    try {
      const res = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Lovable-API-Key": apiKey,
        },
        body: JSON.stringify({
          model: "google/gemini-3-flash-preview",
          messages: [{ role: "system", content: system }, ...data.messages],
        }),
      });

      if (res.status === 429) {
        return { ok: false as const, error: "Rate limit reached. Please wait a moment and try again." };
      }
      if (res.status === 402) {
        return { ok: false as const, error: "AI credits exhausted for this workspace." };
      }
      if (!res.ok) {
        const text = await res.text();
        console.error("AI gateway error", res.status, text);
        return { ok: false as const, error: `The oracle is silent (${res.status}).` };
      }

      const json = (await res.json()) as {
        choices?: { message?: { content?: string } }[];
      };
      const content = json.choices?.[0]?.message?.content?.trim() ?? "";
      if (!content) {
        return { ok: false as const, error: "The oracle returned no words." };
      }
      return { ok: true as const, content };
    } catch (err) {
      console.error("chatWithCharacter failed", err);
      return { ok: false as const, error: "Could not reach the oracle. Please try again." };
    }
  });
