export const PATH = [
  {
    phase: "Days 1 to 30",
    title: "Stand where you actually stand",
    moves: [
      "Name your authority in one sentence: citizen, leader, language keeper, youth, counsel, builder, artist, or ally under instruction. Do not inflate it.",
      "Read the seven laws, CARE (GIDA), and OCAP® (FNIGC) as distinct documents. Write three lines on where they bind you.",
      "Pick one room you will enter this year: a council, a hearing, a classroom, a newsroom, a feed. One room. Not the internet.",
      "Take the oath on this device. If you cannot keep it, do not take it.",
      "Draft one 90-second statement in the Voice Chamber. Speak it aloud. Cut every sentence you would not say to an elder and a child in the same hour.",
    ],
  },
  {
    phase: "Days 31 to 60",
    title: "Become useful, not loud",
    moves: [
      "Keep a weekly Journal: five stories on AI, land, language, health, or governance that a nation can pick up. Sovereign Journal does the gathering. You do the judgment.",
      "Sit with language keepers, IT, legal, and youth separately. Ask what they need the machine to do, and what it must never see.",
      "Map one data relation that already leaves your nation: health, enrollment, education, energy, wildlife, language archives. Who holds it. Who can refuse.",
      "Publish one piece of writing under your own name. A statement, an op-ed, a testimony. No pan-Indigenous we.",
      "Find two peers in other nations doing parallel work. Exchange templates, not talking points. Sovereignty is not a brand alliance.",
    ],
  },
  {
    phase: "Days 61 to 90",
    title: "Put infrastructure under the words",
    moves: [
      "Table a data-trust conversation with whoever can actually authorize one. CARE for the design. OCAP® if you are in that First Nations frame. Do not mix them as flavor.",
      "Ask vendors four questions in writing, in the Shield: where inference runs, who can inspect weights, how refusal propagates, what happens when the contract ends.",
      "Recruit one youth architect and one elder reviewer for every public draft. If either says no, the draft does not ship.",
      "Deliver a 12-minute address. Record it. Give it to the room it was for, not to a feed first.",
      "Write the year-two list: language, compute, consent protocol, observatory. Circle only what a nation can fund or refuse this year.",
    ],
  },
] as const;

export const DAILY = [
  { t: "Morning", d: "Read the Journal. Circle one capability a nation can pick up today." },
  { t: "Midday", d: "One concrete act: a call, a sentence, a meeting request, a vendor question, a language hour." },
  { t: "Evening", d: "Cut one claim you cannot stand behind tomorrow. Silence is a tool." },
] as const;

export const WEEKLY = [
  "One chamber draft, spoken, then edited on paper.",
  "One conversation with someone who can stop a project, not only praise it.",
  "One page of notes on a data relation: owner, holder, exit.",
  "One hour with a living language, as a learner, a keeper, or a guest who does not record.",
] as const;

export const BENEFITS = [
  {
    n: "01",
    title: "Language stays a government, not a dataset",
    body: "Living-language models, under nation authority, give children a machine that answers in the tongue of the land, and give keepers a veto. Utilized well, every nation can fork a method without surrendering a corpus.",
  },
  {
    n: "02",
    title: "Health and kinship stop leaking",
    body: "Epidemiology, enrollment, and social data can serve the people they describe if a trust sits in front of the model. Shared protocol, local possession. One nation's contract language can be reused; its records cannot.",
  },
  {
    n: "03",
    title: "Land, water, and sky get instruments, not landlords",
    body: "Remote sensing, climate, wildlife, and fire tools already exist. The benefit is not the satellite. It is whether a nation can run the inference, keep the archive, and tell a company no when the map would become a claim.",
  },
  {
    n: "04",
    title: "Youth become architects, not content",
    body: "A civil service for intelligence, paid, credentialed, and accountable, is an employment policy and a defense policy. If utilized, nations stop sending their best minds to train someone else's model on their own relatives.",
  },
  {
    n: "05",
    title: "Vendors meet a standard instead of a vibe",
    body: "Seven laws plus CARE and OCAP® become procurement. When many nations ask the same four questions, the market moves. That is collective benefit without a single spokesperson.",
  },
  {
    n: "06",
    title: "Consultation gets a memory",
    body: "Hearings, treaty research, and consultation records are how governments forget on purpose. A nation-controlled archive that can search, timestamp, and refuse deletion is civic infrastructure, not a chatbot.",
  },
  {
    n: "07",
    title: "Refusal becomes cheaper",
    body: "The more nations share a consent protocol and an observatory, the less any one of them pays to say no. Sovereignty scales by template and by spine, never by a celebrity voice speaking for 574 governments.",
  },
] as const;

export const NOT_THIS = [
  "A pan-Indigenous influencer program.",
  "A model trained on unmarked archives and sold back as heritage.",
  "A news feed that treats nations as a topic instead of as governments.",
  "A plan that requires you to be famous before you are accountable.",
] as const;
