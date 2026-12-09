import {
  site,
  fullAddress,
  fromPrice,
  money,
  type Location,
  type Service,
} from "./site";

export type Faq = { q: string; a: string };

/** Insurer sentence — names them when the list is filled in, stays general otherwise. */
function directBillAnswer(): string {
  if (!site.directBilling) return "";
  if (site.insurers.length) {
    return `Yes. I direct bill ${site.insurers.join(", ")}. Bring your plan details to your appointment, or call ${site.phone} if your provider isn't listed.`;
  }
  // CONFIRM WITH CLIENT: which insurers. Answer names them automatically once site.insurers is filled.
  return `Yes, direct billing is available. Call ${site.phone} or ask when you book to check that your provider is covered.`;
}

/** Her eight real questions (/contact and homepage-linked). */
export function generalFaqs(): Faq[] {
  const list: Faq[] = [
    {
      q: "What payment methods do you accept?",
      a: `${site.payment.join(", ")}.`,
    },
    {
      // CONFIRM WITH CLIENT: her actual policy on children at the clinic.
      q: "Can I bring my children to the clinic?",
      a: `Please call ${site.phone} before your appointment so we can talk through what works for your visit.`,
    },
    { q: "Do you direct bill to insurance providers?", a: directBillAnswer() },
    {
      q: "Do I need to book an appointment in advance?",
      a: "Yes, massage is by appointment. Booking ahead is the best way to get the day and time you want. You can see open times and book online any time.",
    },
    {
      q: "What should I expect during my first massage?",
      a: "We start with a short conversation about what's bothering you, your health history and the pressure you like. Then I leave the room while you get settled on the table. During the massage you can ask for more or less pressure at any time. Afterwards, I'll share a few simple tips for the next day or two.",
    },
    {
      // CONFIRM WITH CLIENT: matches standard professional draping practice.
      q: "What should I wear for my massage?",
      a: "Wear something comfortable. You only undress to your comfort level, and you stay covered with a sheet the whole time except for the area being massaged.",
    },
    {
      q: "Can I get a massage if I'm pregnant or have a health condition?",
      a: "Often, yes, but tell me when you book and again at your intake. Depending on your situation, I may adjust the massage or ask you to check with your doctor first.",
    },
    {
      q: "What is your cancellation policy?",
      a: `${site.cancellation} ${site.lateArrival}`,
    },
  ];
  return list.filter((f) => f.a);
}

/** 3–4 per service page. */
export function serviceFaqs(s: Service): Faq[] {
  const base: Faq[] = [
    {
      q: `How long is a ${s.shortName.toLowerCase()} session?`,
      a: `${s.name} is available in ${Object.keys(s.prices).join(", ")}-minute sessions. Longer sessions give more time for the areas you want focused on.`,
    },
    { q: `Is ${s.name.toLowerCase()} covered by insurance?`, a: "" },
  ];
  if (site.directBilling) {
    base[1].a = `Many extended health plans cover massage from a Registered Massage Therapist. Direct billing is available. Check your plan for your yearly limit, and call ${site.phone} if you're unsure.`;
  }
  const specific: Record<string, Faq[]> = {
    "swedish-massage": [
      {
        q: "Is Swedish massage good for a first massage?",
        a: "Yes. It uses light to medium pressure and a steady, flowing pace, so it's an easy place to start if you've never had a massage.",
      },
    ],
    "therapeutic-massage": [
      {
        q: "What's the difference between therapeutic and Swedish massage?",
        a: "Swedish massage is about overall relaxation. Therapeutic massage spends the session on the specific areas that are bothering you.",
      },
    ],
    "deep-tissue-massage": [
      {
        q: "Does deep tissue massage hurt?",
        a: "It shouldn't be painful. You'll feel firm pressure, and some spots may feel intense, but you set the limit. Tell me any time it's too much and I'll ease off.",
      },
      {
        q: "Will I be sore after a deep tissue massage?",
        a: "Some people feel mild soreness for a day or two, a bit like after a workout. Drinking water and gentle movement can help.",
      },
    ],
    "hot-stone-massage": [
      {
        q: "Are the stones very hot?",
        a: "They're warm, not hot. I check the temperature before using them, and you can ask for cooler stones at any time.",
      },
    ],
    "cupping-therapy": [
      {
        q: "Does cupping leave marks?",
        a: "It can leave round, reddish marks where the cups were. They usually fade within a few days to a week. Let me know if you have an event coming up and we can plan around it.",
      },
    ],
  };
  return [...(specific[s.slug] ?? []), ...base].filter((f) => f.a).slice(0, 4);
}

/** Location FAQs — only questions we can actually answer render. */
export function locationFaqs(l: Location): Faq[] {
  const list: Faq[] = [];
  const addr = fullAddress(l);
  if (addr) list.push({ q: `Where is the ${l.city} clinic?`, a: `${addr}.` });
  if (l.parking) list.push({ q: `Is there parking at the ${l.city} clinic?`, a: l.parking });
  if (l.transit) list.push({ q: `Can I get there by transit?`, a: l.transit });
  if (l.usesStandardPricing) {
    const lowest = Math.min(...site.services.map(fromPrice));
    list.push({
      q: `How much is a massage in ${l.city}?`,
      a: `Massage in ${l.city} starts at ${money(lowest)}, depending on the service and session length. Current prices are on the booking page.`,
    });
  } else {
    list.push({
      q: `Are ${l.city} prices the same as Calgary?`,
      a: `${l.city} pricing is different. ${l.bookingUrl ? "You'll see current prices on the booking page." : `Call ${site.phone} for current ${l.city} prices.`}`,
    });
  }
  if (site.directBilling) {
    list.push({ q: `Do you direct bill insurance in ${l.city}?`, a: directBillAnswer() });
  }
  list.push({
    q: `How do I book in ${l.city}?`,
    a: l.bookingUrl
      ? `Book online any time. You'll see open times right away. Or call ${site.phone}.`
      : `Call ${site.phone} to book in ${l.city}.`,
  });
  return list;
}
