export const STACK = [
  {
    name: "Journal",
    href: "/journal",
    job: "Scout",
    body: "What is now possible. Firsts. Working tools. You circle one capability a nation could pick up.",
  },
  {
    name: "Shield",
    href: "/shield",
    job: "Gate",
    body: "What may enter. A named deal, tool, or data relation tested against the seven laws before it touches a people.",
  },
  {
    name: "Plan",
    href: "/plan",
    job: "Standing",
    body: "Ninety days of work a nation can inspect. You become useful. You do not become a mouthpiece.",
  },
  {
    name: "Moonshot",
    href: "/moonshot",
    job: "Decade",
    body: "Infrastructure under the words. Trusts. Language. Compute. Youth. Consent protocol. Observatory.",
  },
] as const;

export const KINDS = [
  "A vendor or contract",
  "A data relation leaving the nation",
  "A language tool",
  "A health or enrollment system",
  "A compute or data-center deal",
  "A land, water, or sky instrument",
  "A youth or education program",
] as const;

export const GATES = [
  {
    id: "nation",
    law: "01",
    title: "Named nation",
    ask: "Does this speak in one nation's name, or as a blur of peoples?",
  },
  {
    id: "relation",
    law: "02",
    title: "Named relation",
    ask: "Is the data a relation with an owner, a holder, and an exit, or is it called a resource?",
  },
  {
    id: "language",
    law: "03",
    title: "Language of the land",
    ask: "Does the tool keep the tongue under keepers, or flatten it into English as a feature?",
  },
  {
    id: "consent",
    law: "04",
    title: "Consent as law",
    ask: "Is CARE or OCAP® named as the frame that actually binds this, not mixed as flavor?",
  },
  {
    id: "unborn",
    law: "05",
    title: "Kill switch",
    ask: "Can the unborn shut this down, or is refusal a support ticket?",
  },
  {
    id: "compute",
    law: "06",
    title: "Civic compute",
    ask: "Can the nation house, inspect, or refuse the inference, or is this only a cloud lease?",
  },
  {
    id: "return",
    law: "07",
    title: "Return",
    ask: "Does more come back than leaves, in capability and in the capacity to say no?",
  },
] as const;

export const VENDOR = [
  {
    id: "inference",
    title: "Where inference runs",
    ask: "On-nation, nation-controlled, or someone else's building?",
  },
  {
    id: "inspect",
    title: "Who inspects",
    ask: "Who can read weights, logs, and subprocessors without a lawsuit?",
  },
  {
    id: "refusal",
    title: "How refusal moves",
    ask: "When a keeper says no, does that no follow every copy, every model, every backup?",
  },
  {
    id: "exit",
    title: "When the contract ends",
    ask: "Do the records come home, get deleted, or stay in a warehouse with a new logo?",
  },
] as const;

export const ANSWERS = [
  { id: "holds", label: "The nation holds it" },
  { id: "lease", label: "Rented, with a written exit" },
  { id: "unknown", label: "Cannot answer yet" },
  { id: "refuse", label: "Refuse" },
] as const;

export type AnswerId = (typeof ANSWERS)[number]["id"];
export type KindId = (typeof KINDS)[number];

export type ShieldForm = {
  name: string;
  kind: KindId;
  nation: string;
  note: string;
  answers: Record<string, AnswerId>;
};

export type ShieldVerdict = {
  grade: "holds" | "lease" | "hold" | "refuse";
  title: string;
  body: string;
  moonshot: string;
};

export type SavedShield = ShieldForm & {
  id: string;
  at: string;
  verdict: ShieldVerdict;
};

const GATE_IDS = [...GATES, ...VENDOR].map((g) => g.id);

export function emptyAnswers(): Record<string, AnswerId> {
  return Object.fromEntries(GATE_IDS.map((id) => [id, "unknown"])) as Record<string, AnswerId>;
}

export function emptyForm(): ShieldForm {
  return {
    name: "",
    kind: KINDS[0],
    nation: "",
    note: "",
    answers: emptyAnswers(),
  };
}

const YEAR: Record<KindId, string> = {
  "A vendor or contract": "Years 5 to 6. Protocol of consent. Put the four questions in writing.",
  "A data relation leaving the nation": "Year 1. Nation data trusts. Give the relation a legal home before a model sees it.",
  "A language tool": "Years 2 to 3. Languages of the land. Speakers paid as architects, never as anonymous data.",
  "A health or enrollment system": "Year 1. Nation data trusts. Health and kinship stop leaking.",
  "A compute or data-center deal": "Years 3 to 4. Sovereign compute. Inspection in the contract. A kill switch that is not a ticket.",
  "A land, water, or sky instrument": "Years 3 to 4. Civic compute for the map. The nation runs inference or the map becomes a claim.",
  "A youth or education program": "Years 4 to 5. Youth architects. A civil service for intelligence, not a content farm.",
};

export function judge(form: ShieldForm): ShieldVerdict {
  const vals = GATE_IDS.map((id) => form.answers[id] ?? "unknown");
  const moonshot = YEAR[form.kind];
  const subject = form.name.trim() || "This instrument";

  if (vals.includes("refuse")) {
    return {
      grade: "refuse",
      title: "Refuse",
      body: `${subject} fails the Shield. A refuse on any gate is a refuse on the whole. Do not let it touch the relation until the refuse is gone, in writing.`,
      moonshot,
    };
  }
  if (vals.includes("unknown")) {
    return {
      grade: "hold",
      title: "Hold",
      body: `${subject} is not cleared. An unanswered gate is not a maybe. It is a stop. Sit with whoever can actually authorize, and do not proceed on vibe.`,
      moonshot,
    };
  }
  if (vals.includes("lease")) {
    return {
      grade: "lease",
      title: "Lease",
      body: `${subject} may be used as a time-boxed lease, not as a home. Write the exit. Name the date. Keep the kill switch off their support queue.`,
      moonshot,
    };
  }
  return {
    grade: "holds",
    title: "The Shield holds",
    body: `${subject} may enter on the nation's terms. Keep the finding. Recruit one youth architect and one elder reviewer before anything ships.`,
    moonshot,
  };
}

export function briefFrom(saved: SavedShield) {
  const lines = [
    `Shield verdict: ${saved.verdict.title}.`,
    `Instrument: ${saved.name || "unnamed"}.`,
    `Kind: ${saved.kind}.`,
    saved.nation.trim() ? `Nation context: ${saved.nation.trim()}.` : "No nation named. Do not invent one.",
    saved.verdict.body,
    `Infrastructure this maps to: ${saved.verdict.moonshot}`,
    saved.note.trim() ? `Note from the holder: ${saved.note.trim()}` : "",
  ].filter(Boolean);
  return {
    form: "statement" as const,
    occasion: `A Shield finding on ${saved.name || "an unnamed instrument"}`,
    mustSay: lines.join(" "),
    mustNot:
      "Do not claim to speak for all tribal nations. Do not invent sacred knowledge. Do not treat a Shield finding as a mandate you were not given.",
  };
}
