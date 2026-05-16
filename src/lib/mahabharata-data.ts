import krishnaImg from "@/assets/char-krishna.jpg";
import arjunaImg from "@/assets/char-arjuna.jpg";
import karnaImg from "@/assets/char-karna.jpg";
import bhishmaImg from "@/assets/char-bhishma.jpg";
import draupadiImg from "@/assets/char-draupadi.jpg";
import duryodhanaImg from "@/assets/char-duryodhana.jpg";
import bhimaImg from "@/assets/char-bhima.jpg";

export type Character = {
  id: string;
  name: string;
  epithet: string;
  faction: "Pandava" | "Kaurava" | "Divine" | "Elder" | "Other";
  kingdom: string;
  weapon: string;
  image: string;
  tagline: string;
  bio: string;
  powers: string[];
  philosophy: string;
  quote: string;
  relationships: { name: string; relation: string }[];
  appearances: string[];
};

export const characters: Character[] = [
  {
    id: "krishna",
    name: "Krishna",
    epithet: "The Cosmic Charioteer",
    faction: "Divine",
    kingdom: "Dwarka",
    weapon: "Sudarshana Chakra",
    image: krishnaImg,
    tagline: "The incarnation of Vishnu who guided dharma through the storm of Kurukshetra.",
    bio: "Krishna, the eighth avatar of Vishnu, is the divine strategist of the Mahabharata. Born in a prison cell to thwart prophecy, he rose to lead Yadavas, found Dwarka, and become Arjuna's charioteer — delivering the Bhagavad Gita on the battlefield. He is both intimate friend and infinite cosmos.",
    powers: ["Sudarshana Chakra", "Vishvarupa (Cosmic Form)", "Divine wisdom", "Strategic genius"],
    philosophy: "Act without attachment to fruit. Surrender to dharma. The Self is eternal.",
    quote: "Whenever dharma declines and adharma rises, I manifest myself.",
    relationships: [
      { name: "Arjuna", relation: "Dearest friend & charioteer" },
      { name: "Draupadi", relation: "Sakha (spiritual brother)" },
      { name: "Rukmini", relation: "Beloved wife" },
    ],
    appearances: ["Bhagavad Gita", "Kurukshetra War", "Dwarka", "Vrindavan"],
  },
  {
    id: "arjuna",
    name: "Arjuna",
    epithet: "The Peerless Archer",
    faction: "Pandava",
    kingdom: "Indraprastha",
    weapon: "Gandiva Bow",
    image: arjunaImg,
    tagline: "Son of Indra, third Pandava, the archer who paused war to ask the deepest question.",
    bio: "Arjuna mastered every weapon under Drona, won Draupadi at her swayamvara, and reached realms beyond mortals. On the brink of Kurukshetra, his collapse of will prompted Krishna to deliver the Bhagavad Gita — and the world received its sharpest mirror of duty and the Self.",
    powers: ["Gandiva", "Pashupatastra", "Divine archery", "Single-pointed focus"],
    philosophy: "Duty over comfort. Skill perfected through devotion.",
    quote: "I will not fight, Krishna. My limbs grow weak; my mouth is dry.",
    relationships: [
      { name: "Krishna", relation: "Cousin, friend, guide" },
      { name: "Draupadi", relation: "Wife (shared)" },
      { name: "Karna", relation: "Unknown half-brother & rival" },
    ],
    appearances: ["Swayamvara", "Khandava Forest", "Kurukshetra", "Heavenly realms"],
  },
  {
    id: "karna",
    name: "Karna",
    epithet: "Son of the Sun",
    faction: "Kaurava",
    kingdom: "Anga",
    weapon: "Vijaya Bow",
    image: karnaImg,
    tagline: "Born of Surya, abandoned at birth — the noblest warrior bound by loyalty to the wrong side.",
    bio: "Karna was born of Kunti and the Sun God before she married, given away and raised by a charioteer. Despite being the equal of Arjuna in arms, society scorned his caste. Duryodhana alone gave him kingship — and to him Karna gave his unbreakable loyalty, even knowing it would cost him everything.",
    powers: ["Vijaya bow", "Divine kavacha & kundala (given up)", "Vasava Shakti", "Unmatched generosity"],
    philosophy: "Loyalty above survival. A debt of friendship is sacred.",
    quote: "I cannot change my birth, but I can choose how I die.",
    relationships: [
      { name: "Duryodhana", relation: "Sworn friend & king" },
      { name: "Kunti", relation: "Birth mother" },
      { name: "Surya", relation: "Divine father" },
    ],
    appearances: ["Tournament at Hastinapura", "Vow to Duryodhana", "Kurukshetra"],
  },
  {
    id: "bhishma",
    name: "Bhishma",
    epithet: "The Grandsire",
    faction: "Elder",
    kingdom: "Hastinapura",
    weapon: "Celestial bow",
    image: bhishmaImg,
    tagline: "He vowed lifelong celibacy for his father — and waited centuries to die on a bed of arrows.",
    bio: "Devavrata took the terrible vow that gave him his name — Bhishma — surrendering throne and lineage for his father's love. Bound to the throne of Hastinapura by oath, he fought for the Kauravas while his heart bled for the Pandavas. He chose the hour of his own death.",
    powers: ["Iccha-mrityu (death at will)", "Unmatched archery", "Wisdom of dharma"],
    philosophy: "The vow is the spine of the self. Dharma demands what we love most.",
    quote: "I have done what was right by my word. The rest is for time to judge.",
    relationships: [
      { name: "Pandavas", relation: "Grand-uncle" },
      { name: "Kauravas", relation: "Grand-uncle" },
      { name: "Ganga", relation: "Divine mother" },
    ],
    appearances: ["The Terrible Vow", "Regency of Hastinapura", "Bhishma Parva"],
  },
  {
    id: "draupadi",
    name: "Draupadi",
    epithet: "Empress of the Pandavas",
    faction: "Pandava",
    kingdom: "Panchala / Indraprastha",
    weapon: "Voice & fire of will",
    image: draupadiImg,
    tagline: "Born from sacrificial fire, wedded to five, humiliated in court — she became the war's flame.",
    bio: "Draupadi emerged full-grown from yajna, won by Arjuna, married to all five Pandavas by destiny. When Yudhishthira lost her in the dice game, her public humiliation in the Kuru court — and Krishna's intervention — sealed the inevitability of war. She is dignity that refuses to break.",
    powers: ["Devotion that summons the divine", "Moral authority", "Unbreakable will"],
    philosophy: "Justice is not optional. A queen kneels only before truth.",
    quote: "Am I won before he lost himself? Answer me, elders of the court.",
    relationships: [
      { name: "The Pandavas", relation: "Five husbands" },
      { name: "Krishna", relation: "Sakha (spiritual brother)" },
      { name: "Dhrishtadyumna", relation: "Brother" },
    ],
    appearances: ["Swayamvara", "Dice game", "Vastra-haran", "Vana Parva"],
  },
  {
    id: "duryodhana",
    name: "Duryodhana",
    epithet: "The Hard-Fought Crown",
    faction: "Kaurava",
    kingdom: "Hastinapura",
    weapon: "Mace (gada)",
    image: duryodhanaImg,
    tagline: "Eldest Kaurava — convinced the throne was his, and that the world owed him its silence.",
    bio: "Duryodhana's envy of his cousins began in childhood and hardened into the great war. He was not without virtue — generous to friends, brave in battle, loyal to Karna — but his refusal to share a 'needle-tip of land' with the Pandavas ignited Kurukshetra.",
    powers: ["Mace mastery", "Vajra body (in parts)", "Cunning rule"],
    philosophy: "Power is the only justice. What I hold, I hold.",
    quote: "Not even a needle-tip of land, without war.",
    relationships: [
      { name: "Karna", relation: "Closest friend" },
      { name: "Shakuni", relation: "Uncle & advisor" },
      { name: "Bhima", relation: "Sworn enemy" },
    ],
    appearances: ["Lakshagriha plot", "Dice game", "Kurukshetra", "Final duel with Bhima"],
  },
  {
    id: "bhima",
    name: "Bhima",
    epithet: "The Wind's Son",
    faction: "Pandava",
    kingdom: "Indraprastha",
    weapon: "Mace (gada)",
    image: bhimaImg,
    tagline: "Strongest of mortals, son of Vayu — the storm that kept his vows in blood.",
    bio: "Bhima's strength was the strength of ten thousand elephants. He swore in the open Kuru court that he would break Duryodhana's thigh and tear out Dushasana's heart — and at the end of the war, he kept every word.",
    powers: ["Supernatural strength", "Mace mastery", "Unstoppable rage"],
    philosophy: "A vow spoken aloud is a debt the body must pay.",
    quote: "I will drink the blood of Dushasana. I have sworn it.",
    relationships: [
      { name: "Draupadi", relation: "Wife & cause of his vows" },
      { name: "Hanuman", relation: "Half-brother" },
      { name: "Yudhishthira", relation: "Elder brother" },
    ],
    appearances: ["Bakasura", "Hidimba", "Dice game vows", "Kurukshetra"],
  },
];

export const getCharacter = (id: string) => characters.find((c) => c.id === id);

// ───────────────────────────────────────────────────────────────────────
// Timeline events
// ───────────────────────────────────────────────────────────────────────

export type TimelineEvent = {
  id: string;
  era: string;
  title: string;
  summary: string;
  detail: string;
  tag: "Birth" | "Court" | "Exile" | "War" | "Wisdom" | "End";
};

export const timeline: TimelineEvent[] = [
  {
    id: "ev1",
    era: "Dvapara Yuga · Early Years",
    title: "The Birth of the Pandavas & Kauravas",
    summary: "Two royal lines are born — five Pandavas of dharma, hundred Kauravas of ambition.",
    detail:
      "Pandu's wives Kunti and Madri invoke gods to bear sons: Yudhishthira, Bhima, Arjuna, Nakula, Sahadeva. In Hastinapura, Gandhari gives birth to a hundred sons led by Duryodhana — and the rivalry is sown.",
    tag: "Birth",
  },
  {
    id: "ev2",
    era: "Youth",
    title: "Drona's Tournament",
    summary: "Arjuna's mastery dazzles the court — and Karna walks in to challenge him.",
    detail:
      "The Kuru princes' martial display becomes Karna's entry into the world. Crowned king of Anga by Duryodhana on the spot, the two outsiders bind their fates.",
    tag: "Court",
  },
  {
    id: "ev3",
    era: "Marriage",
    title: "The Swayamvara of Draupadi",
    summary: "Arjuna wins the princess of Panchala — and Kunti's word makes her wife to five.",
    detail:
      "Disguised as brahmins, the Pandavas attend. Arjuna alone strings the bow and pierces the rotating eye. Returning home, Kunti's casual command — 'share what you have brought' — becomes destiny.",
    tag: "Court",
  },
  {
    id: "ev4",
    era: "Kingdom",
    title: "Indraprastha Rises",
    summary: "The Pandavas build a city of crystal in the Khandava forest.",
    detail:
      "Granted half the kingdom, the Pandavas raise Indraprastha with Mayasura's celestial craft. Its illusory halls would soon become the spark of Duryodhana's humiliation.",
    tag: "Court",
  },
  {
    id: "ev5",
    era: "Fall",
    title: "The Dice Game & Vastra-Haran",
    summary: "Shakuni's loaded dice; Yudhishthira loses kingdom, brothers, wife.",
    detail:
      "In the Kuru court, Dushasana drags Draupadi by her hair and tries to disrobe her. Krishna's grace makes her sari endless. She vows not to braid her hair until it is washed in Kaurava blood.",
    tag: "Court",
  },
  {
    id: "ev6",
    era: "Exile",
    title: "Thirteen Years in the Forest",
    summary: "Twelve years of exile and one of disguise — preparation written in patience.",
    detail:
      "The Pandavas wander the forests, gather divine weapons, meet sages. The final year in Virata's court tests their disguise — and ends with Duryodhana's refusal to return their kingdom.",
    tag: "Exile",
  },
  {
    id: "ev7",
    era: "Battlefield",
    title: "The Bhagavad Gita",
    summary: "Arjuna collapses; Krishna speaks the eternal song.",
    detail:
      "Between two armies, the warrior breaks. The Charioteer answers — 700 verses on duty, the Self, karma, devotion, and the path to the imperishable. War pauses for the timeless to be spoken.",
    tag: "Wisdom",
  },
  {
    id: "ev8",
    era: "War",
    title: "Eighteen Days of Kurukshetra",
    summary: "The greatest army ever assembled consumes itself.",
    detail:
      "Bhishma falls on the tenth day. Drona on the fifteenth. Karna on the seventeenth. Duryodhana's thigh shatters on the eighteenth. The Pandavas win — and inherit a graveyard.",
    tag: "War",
  },
  {
    id: "ev9",
    era: "End",
    title: "The Great Departure",
    summary: "The Pandavas walk into the Himalayas; one by one they fall.",
    detail:
      "Yudhishthira alone ascends with his dog — who proves to be Dharma himself — into the heavens, completing the cycle.",
    tag: "End",
  },
];

// ───────────────────────────────────────────────────────────────────────
// Teachings (Bhagavad Gita)
// ───────────────────────────────────────────────────────────────────────

export type Teaching = {
  id: string;
  chapter: string;
  verse: string;
  category: "Duty" | "Self" | "Action" | "Devotion" | "Detachment";
  sanskrit: string;
  translation: string;
  meaning: string;
};

export const teachings: Teaching[] = [
  {
    id: "t1",
    chapter: "2",
    verse: "47",
    category: "Action",
    sanskrit: "कर्मण्येवाधिकारस्ते मा फलेषु कदाचन।",
    translation: "You have the right to action alone — never to its fruits.",
    meaning:
      "Krishna's foundational teaching on karma yoga: do your duty fully, but release attachment to the result. Outcome belongs to the world; action belongs to you.",
  },
  {
    id: "t2",
    chapter: "2",
    verse: "20",
    category: "Self",
    sanskrit: "न जायते म्रियते वा कदाचिन्...",
    translation: "It is never born and never dies; it has not come into being and never shall.",
    meaning:
      "The Self (Atman) is eternal — uncreated, undying. Bodies fall like worn clothes; the wearer is changeless. This is the answer to Arjuna's grief.",
  },
  {
    id: "t3",
    chapter: "3",
    verse: "35",
    category: "Duty",
    sanskrit: "श्रेयान्स्वधर्मो विगुणः परधर्मात्स्वनुष्ठितात्।",
    translation: "Better your own dharma imperfectly done, than another's done well.",
    meaning:
      "Authenticity over imitation. Walk the path that is yours, even stumbling, rather than perfectly performing a role that was never yours to play.",
  },
  {
    id: "t4",
    chapter: "12",
    verse: "13-14",
    category: "Devotion",
    sanskrit: "अद्वेष्टा सर्वभूतानां मैत्रः करुण एव च।",
    translation: "Free of hatred toward all beings, friendly and compassionate...",
    meaning:
      "Krishna describes the devotee: rooted in equanimity, free of ego, gentle to all life. The mark of inner stillness is outward kindness.",
  },
  {
    id: "t5",
    chapter: "6",
    verse: "5",
    category: "Self",
    sanskrit: "उद्धरेदात्मनात्मानं नात्मानमवसादयेत्।",
    translation: "Lift yourself by yourself. Do not let yourself sink.",
    meaning:
      "You are your own ally and your own enemy. Liberation is not granted from outside — it is the courageous self-lifting of the disciplined mind.",
  },
  {
    id: "t6",
    chapter: "5",
    verse: "10",
    category: "Detachment",
    sanskrit: "ब्रह्मण्याधाय कर्माणि सङ्गं त्यक्त्वा करोति यः।",
    translation: "He who acts, surrendering all to Brahman, is untouched by sin — as a lotus leaf by water.",
    meaning:
      "The image of the lotus: rooted in mud, blooming in light, untouched by what surrounds it. Act fully in the world; let nothing stain the inner Self.",
  },
];

// ───────────────────────────────────────────────────────────────────────
// Battles
// ───────────────────────────────────────────────────────────────────────

export type Battle = {
  id: string;
  name: string;
  day: string;
  commander: string;
  formation: string;
  outcome: string;
  story: string;
};

export const battles: Battle[] = [
  {
    id: "b1",
    name: "Bhishma Parva",
    day: "Days 1–10",
    commander: "Bhishma",
    formation: "Garuda Vyuha · Krauncha Vyuha",
    outcome: "Bhishma falls on the bed of arrows",
    story:
      "Bhishma, unwilling to slay Pandava sons, fights with restraint. Krishna nearly breaks his vow not to wield arms. On the tenth day, Shikhandi rides Arjuna's chariot, and Bhishma lays down his bow.",
  },
  {
    id: "b2",
    name: "Drona Parva",
    day: "Days 11–15",
    commander: "Drona",
    formation: "Chakravyuha",
    outcome: "Abhimanyu martyred; Drona beheaded in meditation",
    story:
      "Drona's Chakravyuha traps the boy Abhimanyu, who slays his way in but cannot leave. Heartbroken, Yudhishthira's half-truth — 'Ashwatthama is dead' — disarms Drona, and Dhrishtadyumna ends him.",
  },
  {
    id: "b3",
    name: "Karna Parva",
    day: "Days 16–17",
    commander: "Karna",
    formation: "Makara Vyuha",
    outcome: "Karna slain while lifting his chariot wheel",
    story:
      "Karna and Arjuna meet. The earth swallows Karna's wheel; he steps down, unarmed, asking pause. Krishna whispers Karna's own past denials of mercy — and Arjuna releases the arrow.",
  },
  {
    id: "b4",
    name: "Shalya Parva",
    day: "Day 18",
    commander: "Shalya · Duryodhana",
    formation: "Sarvatobhadra Vyuha",
    outcome: "Duryodhana's thigh broken by Bhima's mace",
    story:
      "The last day. Shalya falls to Yudhishthira's spear. Duryodhana hides in a lake; drawn out, he duels Bhima — who, recalling his vow, strikes below the navel. The war ends in silence.",
  },
];

// ───────────────────────────────────────────────────────────────────────
// Kingdoms
// ───────────────────────────────────────────────────────────────────────

export type Kingdom = {
  id: string;
  name: string;
  ruler: string;
  region: string;
  significance: string;
};

export const kingdoms: Kingdom[] = [
  {
    id: "k1",
    name: "Hastinapura",
    ruler: "Dhritarashtra · Yudhishthira",
    region: "Upper Ganges plain",
    significance: "Kuru capital — throne over which the war was fought.",
  },
  {
    id: "k2",
    name: "Indraprastha",
    ruler: "Yudhishthira",
    region: "Khandava forest (modern Delhi)",
    significance: "Crystal city of the Pandavas, illusory halls, scene of Duryodhana's humiliation.",
  },
  {
    id: "k3",
    name: "Dwarka",
    ruler: "Krishna",
    region: "Western sea coast",
    significance: "Krishna's island kingdom, sunk into the sea after his departure.",
  },
  {
    id: "k4",
    name: "Panchala",
    ruler: "Drupada · Dhrishtadyumna",
    region: "Doab",
    significance: "Draupadi's homeland and the Pandavas' chief ally.",
  },
  {
    id: "k5",
    name: "Gandhara",
    ruler: "Shakuni",
    region: "Far northwest (modern Kandahar)",
    significance: "Gandhari's kingdom; source of Shakuni's loaded dice and lifelong vengeance.",
  },
  {
    id: "k6",
    name: "Anga",
    ruler: "Karna",
    region: "Eastern Ganga (modern Bihar)",
    significance: "Granted to Karna by Duryodhana — the gift that bought eternal loyalty.",
  },
];
