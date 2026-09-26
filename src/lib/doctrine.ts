export const LAWS = [
  {
    n: "01",
    title: "Nations speak for themselves",
    body: "There is no generic Indigenous prompt. A nation is a government, a language, a land, and a future. Not a persona. Not a dataset. Not a vibe. No model, company, or ally may speak in a nation's name.",
  },
  {
    n: "02",
    title: "Data is a relation, not a resource",
    body: "What is taken from a people without their authority is not training data. It is extraction. Records of language, ceremony, kinship, health, and land are relations. They do not become raw material by being digitized.",
  },
  {
    n: "03",
    title: "Language is infrastructure",
    body: "A living language is not a feature to be added later. It is the operating system of a nation's knowledge. A model that flattens it into English has already chosen a side.",
  },
  {
    n: "04",
    title: "Consent is governance",
    body: "CARE and OCAP are not ethics theater. They are law-shaped: who benefits, who decides, who holds the keys, who may refuse. Checkbox consent is how extraction learned to smile.",
  },
  {
    n: "05",
    title: "The unborn have standing",
    body: "Every model outlives its builders. Sovereign AI is accountable to children who will inherit its mistakes, and who must retain the right to shut it down.",
  },
  {
    n: "06",
    title: "Compute is civic",
    body: "Inference and storage that a nation cannot house, inspect, or refuse are not sovereign. They are rented. A moonshot that lives only in someone else's cloud is a lease.",
  },
  {
    n: "07",
    title: "Return is the test",
    body: "If knowledge leaves a nation, more must come back than left: capability, language, and the capacity to say no. Benefit that cannot be refused is not benefit.",
  },
] as const;

export const PILLARS = [
  {
    href: "/plan",
    kicker: "The path",
    title: "Plan",
    body: "Ninety days to become a voice. Accountable, named, and useful to nations.",
  },
  {
    href: "/journal",
    kicker: "The press",
    title: "Journal",
    body: "A daily abundance report of what AI can already do for life and sovereignty.",
  },
  {
    href: "/shield",
    kicker: "The gate",
    title: "Shield",
    body: "Test a vendor, a tool, or a data relation before it touches a nation.",
  },
  {
    href: "/doctrine",
    kicker: "The law",
    title: "Doctrine",
    body: "Seven laws for intelligence that answers to nations, not to whoever scraped the archive.",
  },
  {
    href: "/moonshot",
    kicker: "The work",
    title: "Moonshot",
    body: "Seven years: language models of the land, data trusts, civic compute, the right to refuse.",
  },
  {
    href: "/pledge",
    kicker: "The oath",
    title: "Pledge",
    body: "A private oath on this device. Not a mailing list. A line you are willing to stand on.",
  },
] as const;

export const PROGRAMS = [
  {
    year: "Year 1",
    title: "Nation data trusts",
    body: "Stand up CARE-aligned trusts so language, land, health, and kinship data have a legal home before a model ever sees them. OCAP® remains the First Nations standard in Canada, not a synonym for CARE.",
  },
  {
    year: "Years 2 to 3",
    title: "Languages of the land",
    body: "Living-language models trained only under nation authority, with speakers paid as architects, never as anonymous data. Orthographies, audio, and story stay where they belong.",
  },
  {
    year: "Years 3 to 4",
    title: "Sovereign compute",
    body: "On-nation or nation-controlled inference and storage. Inspection rights in the contract. A kill switch that is not a support ticket.",
  },
  {
    year: "Years 4 to 5",
    title: "Youth architects",
    body: "A generation of builders who can read a weights file and a treaty in the same week. Not coding camps as charity. A civil service for intelligence.",
  },
  {
    year: "Years 5 to 6",
    title: "Protocol of consent",
    body: "Machine-readable permission for knowledge: who may train, for what, until when, and how refusal propagates through every downstream copy.",
  },
  {
    year: "Years 6 to 7",
    title: "Night Sky Observatory",
    body: "Independent audit of models that touch Indigenous data, including the ones that claim they do not. Public findings. No NDAs for the harmed.",
  },
  {
    year: "Throughout",
    title: "The Voice",
    body: "A chamber where nations draft, hear, and deliver their own words. The moonshot is not a demo. It is a people speaking in time.",
  },
] as const;

export const CARE = [
  {
    letter: "C",
    title: "Collective benefit",
    body: "Data ecosystems must be designed so Indigenous Peoples derive benefit from inclusive development, better governance, and equitable outcomes.",
  },
  {
    letter: "A",
    title: "Authority to control",
    body: "Indigenous rights and interests in Indigenous data must be recognized, and authority to control that data must be empowered.",
  },
  {
    letter: "R",
    title: "Responsibility",
    body: "Those working with Indigenous data must show how it is used to support self-determination and collective benefit.",
  },
  {
    letter: "E",
    title: "Ethics",
    body: "Indigenous rights and wellbeing are the primary concern at every stage of the data life cycle. Not an appendix.",
  },
] as const;

export const OCAP = [
  {
    letter: "O",
    title: "Ownership",
    body: "First Nations communities collectively own their information.",
  },
  {
    letter: "C",
    title: "Control",
    body: "Communities have the right to control how their data is collected, used, and shared.",
  },
  {
    letter: "A",
    title: "Access",
    body: "Communities must be able to reach their own data, wherever it is stored.",
  },
  {
    letter: "P",
    title: "Possession",
    body: "Physical custody of data should support community ownership and governance.",
  },
] as const;

export const FORMS = [
  {
    id: "council",
    label: "Council address",
    hint: "Spoken to a nation, a council, or a gathering of peers.",
  },
  {
    id: "testimony",
    label: "Testimony",
    hint: "For a hearing, legislature, agency, or court of public opinion.",
  },
  {
    id: "statement",
    label: "Nation statement",
    hint: "A written public position. Measured. Citable.",
  },
  {
    id: "oped",
    label: "Op-ed",
    hint: "For a paper or a feed that still reads in full sentences.",
  },
  {
    id: "youth",
    label: "Youth call",
    hint: "From the next generation, without being spoken for.",
  },
  {
    id: "press",
    label: "Press remarks",
    hint: "Short, on-record, no fluff, no apology for existing.",
  },
] as const;

export type FormId = (typeof FORMS)[number]["id"];

export const LENGTHS = [
  { id: "brief", label: "90 seconds", words: "130 to 180 words" },
  { id: "council", label: "Council length", words: "400 to 550 words" },
  { id: "address", label: "Full address", words: "700 to 900 words" },
] as const;

export type LengthId = (typeof LENGTHS)[number]["id"];

export const ROLES = [
  "Citizen of a nation",
  "Elected or traditional leader",
  "Language keeper",
  "Youth",
  "Counsel / advocate",
  "Scientist or builder",
  "Artist",
  "Ally under instruction",
] as const;

export const ROOMS = [
  "A council or government of a nation",
  "A hearing or legislature",
  "A classroom or campus",
  "A newsroom or feed",
  "A language program",
  "A clinic, school, or housing authority",
  "A builders' table",
] as const;

export const OATH_DEFAULT = `I will not let a machine speak in a nation's name.
I will treat language as land, data as relation, and consent as law.
I will build so the unborn can refuse what I could not.`;

