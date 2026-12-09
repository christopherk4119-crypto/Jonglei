/**
 * Unique copy for each service page. No medical claims: we say what it does
 * (eases tension, supports relaxation), never "treats / cures / heals / boosts immunity".
 */
export type ServiceContent = {
  h1: string;
  firstSentence: string; // contains the main phrase + city
  whatItIs: string[];
  whoFor: string[];
  steps: { title: string; body: string }[];
  priceFactors: string;
  compare: { q: string; a: string[] };
  /** 120–155 chars once filled. Tokens: {price} = from-price, {phone} = site.phone. */
  metaDescription: string;
};

const intake = {
  title: "A quick check-in",
  body: "We talk about what's bothering you, your health history, and the pressure you like.",
};
const after = {
  title: "Aftercare",
  body: "Before you go, I'll share a couple of simple tips for the next day or two.",
};

export const serviceContent: Record<string, ServiceContent> = {
  "swedish-massage": {
    h1: "Swedish massage in Calgary",
    firstSentence:
      "Swedish massage in Calgary with Nya is a full-body relaxation massage: long, flowing strokes at an unhurried pace, with light to medium pressure.",
    whatItIs: [
      "It's the classic massage most people picture: gliding strokes, gentle kneading and a steady rhythm. The goal is simple: help your body and mind slow down.",
      "Because the pressure is moderate, it's a comfortable first massage and an easy one to come back to regularly.",
    ],
    whoFor: [
      "You feel wound up, and stress is showing up in your shoulders, jaw or sleep",
      "You've never had a massage and want a gentle place to start",
      "You want regular time to switch off, not to work on one specific problem",
      "You prefer lighter pressure",
    ],
    steps: [
      intake,
      { title: "Settle in", body: "I step out while you get comfortable on the table, covered by a sheet." },
      { title: "Full-body massage", body: "Long, flowing strokes over back, shoulders, arms, legs and feet. Say the word and I'll adjust pressure." },
      after,
    ],
    priceFactors:
      "The price depends on session length. Longer sessions leave more time for a slower, full-body massage.",
    compare: {
      q: "What's the difference between Swedish and deep tissue massage?",
      a: [
        "Swedish massage uses lighter, flowing pressure to help you relax all over. Deep tissue massage uses slower, firmer pressure focused on the deeper layers of muscle where stubborn tension sits.",
        "If relaxation is the goal, choose Swedish. If you have knots that a lighter massage doesn't touch, choose deep tissue.",
      ],
    },
    metaDescription:
      "Swedish relaxation massage in Calgary from {price} with a Registered Massage Therapist. Direct billing available. Book online or call {phone}.",
  },
  "therapeutic-massage": {
    h1: "Therapeutic massage in Calgary",
    firstSentence:
      "Therapeutic massage in Calgary is a focused massage that spends the session on the specific areas that are bothering you, like a stiff neck, sore lower back or tight shoulders.",
    whatItIs: [
      "Instead of an even, full-body routine, we start with where you feel it and build the session around that. Pressure ranges from moderate to firm, depending on what you're comfortable with.",
      "It's a good fit when you have a clear problem area and want most of your time spent there.",
    ],
    whoFor: [
      "Your neck, shoulders or lower back feel tight most days",
      "You do physical work, or spend long hours at a desk or driving",
      "One side of your body feels stiffer or more restricted than the other",
      "You want to move more comfortably between workouts or busy weeks",
    ],
    steps: [
      intake,
      { title: "Find the problem areas", body: "I check how the areas you mentioned feel and move, so we know where to spend time." },
      { title: "Focused massage", body: "Most of the session goes to those areas, with techniques and pressure adjusted as we go." },
      after,
    ],
    priceFactors:
      "The price depends on session length. A shorter session works well for one area; longer sessions cover more ground.",
    compare: {
      q: "What's the difference between therapeutic and deep tissue massage?",
      a: [
        "Therapeutic massage is defined by focus: it targets the areas you came in with, using whatever pressure suits you. Deep tissue massage is defined by depth: slow, firm pressure into the deeper muscle layers.",
        "Many therapeutic sessions include some deep work, but if you know you want firm pressure throughout, book deep tissue.",
      ],
    },
    metaDescription:
      "Therapeutic massage in Calgary for tight necks, backs and shoulders, from {price} with a Registered Massage Therapist. Direct billing. Call {phone}.",
  },
  "deep-tissue-massage": {
    h1: "Deep tissue massage in Calgary",
    firstSentence:
      "Deep tissue massage in Calgary uses slow, firm pressure to work into the deeper layers of muscle, for tension that a lighter massage doesn't reach.",
    whatItIs: [
      "The pace is slower than a relaxation massage, and pressure builds gradually so your muscles can let go rather than tense up against it.",
      "It shouldn't hurt. You'll feel strong pressure, and some spots may feel intense, but you set the limit, and I'll check in throughout.",
    ],
    whoFor: [
      "You have knots or tension that keeps coming back",
      "Lighter massages feel nice but don't seem to make a difference",
      "Your body takes a beating from physical work, training or long drives",
      "You simply like firm pressure",
    ],
    steps: [
      intake,
      { title: "Warm up", body: "Lighter strokes first, so the muscles are ready for deeper work." },
      { title: "Slow, deep work", body: "Firm, focused pressure on the tight areas. Tell me any time it's too much." },
      { title: "Aftercare", body: "Some people feel mild soreness for a day or two. I'll give you tips to help with that." },
    ],
    priceFactors:
      "Deep tissue prices are listed as \"from\" because the final price can vary with the session. Session length is the main factor.",
    compare: {
      q: "What's the difference between deep tissue and Swedish massage?",
      a: [
        "Swedish massage is lighter and flowing, aimed at overall relaxation. Deep tissue is slower and firmer, aimed at stubborn tension in the deeper layers of muscle.",
        "If you're new to massage or mostly stressed, start with Swedish. If you want firm pressure on specific knots, choose deep tissue.",
      ],
    },
    metaDescription:
      "Deep tissue massage in Calgary from {price} for stubborn tension and knots, with a Registered Massage Therapist. Direct billing. Call {phone}.",
  },
  "hot-stone-massage": {
    h1: "Hot stone massage in Calgary",
    firstSentence:
      "Hot stone massage in Calgary combines hands-on massage with smooth, heated stones, so the warmth helps tight muscles soften as you're massaged.",
    whatItIs: [
      "Warm stones are placed on the body and also used as an extension of my hands during the massage. The heat spreads slowly, which many people find deeply calming.",
      "The stones are warm, not hot. I check the temperature first, and you can ask for cooler stones at any time.",
    ],
    whoFor: [
      "You always run cold, especially through an Alberta winter",
      "Tight muscles relax better for you with heat",
      "You want a slower, especially soothing session",
      "You find firm pressure too much but want more than a light massage",
    ],
    steps: [
      intake,
      { title: "Warm stones", body: "Heated stones are placed along the back and other areas to start warming the muscles." },
      { title: "Stone + hands massage", body: "I massage with the stones and my hands together, adjusting heat and pressure to you." },
      after,
    ],
    priceFactors:
      "The price depends on session length. Hot stone sessions start at 60 minutes, since the stones need time to work.",
    compare: {
      q: "Is hot stone massage better than a regular massage?",
      a: [
        "It's not better, just different. The heat helps many people relax faster and lets muscles soften with less pressure. If you love warmth, it's worth trying.",
        "If you'd rather have firm, focused work on one area, therapeutic or deep tissue massage may suit you more.",
      ],
    },
    metaDescription:
      "Hot stone massage in Calgary from {price}: heated stones plus hands-on massage with a Registered Massage Therapist. Direct billing. Call {phone}.",
  },
  "cupping-therapy": {
    h1: "Cupping therapy in Calgary",
    firstSentence:
      "Cupping therapy in Calgary uses cups that create gentle suction on the skin, lifting the tissue underneath instead of pressing into it.",
    whatItIs: [
      "The cups can stay in place or glide over the skin with oil. Many people describe the feeling as a deep stretch rather than pressure.",
      "Cupping can leave round, reddish marks where the cups were. They usually fade within a few days to a week, so plan around events if that matters to you.",
    ],
    whoFor: [
      "You have tight, restricted areas, often across the back and shoulders",
      "You want something different from pressure-based massage",
      "You've tried cupping before and liked how it felt",
      "You're curious and want to try it alongside massage",
    ],
    steps: [
      intake,
      { title: "Prepare the area", body: "Oil is applied so the cups can sit or glide comfortably." },
      { title: "Cupping", body: "Cups are placed on the tight areas. I adjust suction so it stays comfortable." },
      { title: "Aftercare", body: "I'll explain what to expect from any marks and how to look after the area." },
    ],
    priceFactors: "The price depends on session length. Sessions start at 60 minutes.",
    compare: {
      q: "What's the difference between cupping and deep tissue massage?",
      a: [
        "Deep tissue massage presses into the muscle with slow, firm pressure. Cupping uses suction to lift and stretch the tissue instead.",
        "Some people prefer one, some like both. If firm pressure is uncomfortable for you, cupping is a different way to work on tight areas.",
      ],
    },
    metaDescription:
      "Cupping therapy in Calgary from {price} for tight, restricted muscles, with a Registered Massage Therapist. Direct billing. Call {phone}.",
  },
};
