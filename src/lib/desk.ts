import { createServerFn } from "@tanstack/react-start";
import { stripEmDash } from "@/lib/utils";

export const BENEFIT_TAGS = [
  "language",
  "land",
  "health",
  "governance",
  "economy",
  "youth",
  "life",
] as const;

export type BenefitTag = (typeof BENEFIT_TAGS)[number];

export type DeskItem = {
  title: string;
  news: string;
  why: string;
  benefit: BenefitTag;
  source: string;
  url: string;
};

export type DeskBriefing = {
  day: string;
  lede: string;
  items: DeskItem[];
  moonshot: string;
  horizon: string;
};

export type FittedPlan = {
  title: string;
  stance: string;
  weeks: { n: string; title: string; moves: string[] }[];
  caution: string;
};

function todayUtc() {
  return new Date().toISOString().slice(0, 10);
}

function isTag(v: string): v is BenefitTag {
  return (BENEFIT_TAGS as readonly string[]).includes(v);
}

function stripFences(text: string) {
  return text
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();
}

function extractText(body: unknown): string {
  const rec = body as {
    output_text?: string;
    output?: { type?: string; content?: { type?: string; text?: string }[] }[];
  };
  if (typeof rec.output_text === "string" && rec.output_text.trim()) {
    return rec.output_text;
  }
  const chunks: string[] = [];
  for (const o of rec.output ?? []) {
    for (const c of o.content ?? []) {
      if (c.type === "output_text" && c.text) chunks.push(c.text);
    }
  }
  return chunks.join("\n");
}

function parseBriefing(text: string, day: string): DeskBriefing | null {
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  const json = start >= 0 && end > start ? text.slice(start, end + 1) : stripFences(text);
  try {
    const parsed = JSON.parse(json) as Partial<DeskBriefing> & {
      watch?: string;
      refusal?: string;
    };
    const items = Array.isArray(parsed.items)
      ? parsed.items
          .map((raw) => {
            const it = raw as Partial<DeskItem>;
            const title = stripEmDash(String(it.title ?? ""));
            const news = stripEmDash(String(it.news ?? it.why ?? ""));
            const why = stripEmDash(String(it.why ?? ""));
            const url = String(it.url ?? "").trim();
            const source = stripEmDash(String(it.source ?? ""));
            const benefit = isTag(String(it.benefit ?? "")) ? (it.benefit as BenefitTag) : "life";
            if (!title || !why || !url.startsWith("http")) return null;
            return {
              title,
              news: news || why,
              why,
              url,
              source: source || new URL(url).hostname,
              benefit,
            };
          })
          .filter((x): x is DeskItem => x !== null)
          .slice(0, 7)
      : [];
    if (items.length < 3) return null;
    return {
      day,
      lede: stripEmDash(String(parsed.lede ?? "")) || "The future is already in the nations.",
      items,
      moonshot: stripEmDash(String(parsed.moonshot ?? parsed.watch ?? "")),
      horizon: stripEmDash(String(parsed.horizon ?? parsed.refusal ?? "")),
    };
  } catch {
    return null;
  }
}

async function readDay(day: string): Promise<DeskBriefing | null> {
  const { getSql } = await import("@/lib/db");
  const sql = await getSql();
  const rows = await sql.query<{ payload: DeskBriefing | string }>(
    "select payload from journal_editions where day = $1",
    [day],
  );
  const raw = rows[0]?.payload;
  if (!raw) return null;
  const briefing = typeof raw === "string" ? (JSON.parse(raw) as DeskBriefing) : raw;
  return {
    ...briefing,
    lede: stripEmDash(briefing.lede ?? ""),
    moonshot: stripEmDash(briefing.moonshot ?? ""),
    horizon: stripEmDash(briefing.horizon ?? ""),
    items: (briefing.items ?? []).map((it) => ({
      ...it,
      title: stripEmDash(it.title),
      news: stripEmDash(it.news || it.why),
      why: stripEmDash(it.why),
      source: stripEmDash(it.source),
    })),
  };
}

const JOURNAL_INSTRUCTIONS = `You are the editor of SOVEREIGN JOURNAL, a daily abundance report for tribal nations.

Voice. Write as Sovereign Journal. Civic. Lunar. Precise. Short sentences. Periods carry the turn. Name the nation. Never speak as a nation. Never use an em dash. Never use "we" for all Indigenous peoples. No TED cadence. No crush-it diction. No costume. No New Age. Abundance means what is now possible, not hype.

Form. Peter Diamandis exponential-tech briefing, applied to nations: firsts, working demos, 10x openings, tools a government can pick up. Each item is THE NEWS, then WHY IT MATTERS (what is now possible for life or sovereignty). Close with TODAY'S MOONSHOT (one capability on the table) and ON THE HORIZON (one near opening).

Filter. Print the best positive, verified news from the last 10 days on AI, data, compute, language technology, health, climate, energy, education, or digital infrastructure already serving Native nations, First Nations, Tribal Nations, Inuit, Métis, Māori, Sámi, Aboriginal and Torres Strait Islander peoples, and other Indigenous governments. Lead with what works. Languages returning. Youth building. Health access. Land and water instruments under nation control. Energy and broadband on the nation's terms. Data trusts stood up. Wins that expand the right to govern intelligence.

Do not lead with extraction, data-center fights, or harm unless the nation is winning, converting, or opening a new capability. This is a capability report, not a wound report. Only real stories. Drop anything without a live URL. Prefer nation-named reporting. 5 to 7 items.

JSON only, no fences, no em dashes anywhere in the strings:
{
  "lede": string,
  "items": [{"title": string, "news": string, "why": string, "benefit": "language"|"land"|"health"|"governance"|"economy"|"youth"|"life", "source": string, "url": string}],
  "moonshot": string,
  "horizon": string
}
lede is the editor's letter, two or three sentences. news is what happened. why is why it matters now.`;

export const getDesk = createServerFn({ method: "GET" }).handler(
  async (): Promise<{ ok: true; briefing: DeskBriefing | null } | { ok: false; error: string }> => {
    try {
      const briefing = await readDay(todayUtc());
      return { ok: true, briefing };
    } catch {
      return { ok: false, error: "The archive could not be opened." };
    }
  },
);

export const compileDesk = createServerFn({ method: "POST" }).handler(
  async (): Promise<{ ok: true; briefing: DeskBriefing } | { ok: false; error: string }> => {
    const day = todayUtc();
    try {
      const existing = await readDay(day);
      if (existing) return { ok: true, briefing: existing };
    } catch {
      // print anyway
    }

    const apiKey = process.env.XAI_API_KEY;
    if (!apiKey) return { ok: false, error: "The Journal is not available in this environment." };

    const res = await fetch("https://api.x.ai/v1/responses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "grok-4.5",
        instructions: JOURNAL_INSTRUCTIONS,
        input: [
          {
            role: "user",
            content: `Print Sovereign Journal for ${day} (UTC). Search the live web. Abundance. Firsts. What is now possible. No em dashes.`,
          },
        ],
        tools: [{ type: "web_search" }],
        max_output_tokens: 2400,
        reasoning: { effort: "low" },
        temperature: 0.35,
      }),
    });

    if (!res.ok) {
      let detail = "";
      try {
        const errBody = (await res.json()) as { error?: string };
        if (errBody.error) detail = `: ${errBody.error}`;
      } catch {
        /* ignore */
      }
      return { ok: false, error: `The press failed (${res.status})${detail}` };
    }

    const body: unknown = await res.json();
    const rawText = extractText(body);
    const briefing = parseBriefing(rawText, day);
    if (!briefing) {
      console.error("[journal] unusable output", rawText.slice(0, 1200));
      return { ok: false, error: "The Journal returned noise. Try once more." };
    }

    try {
      const { getSql } = await import("@/lib/db");
      const sql = await getSql();
      await sql.query(
        "insert into journal_editions (day, payload) values ($1, $2::jsonb) on conflict (day) do nothing",
        [day, JSON.stringify(briefing)],
      );
      const stored = await readDay(day);
      return { ok: true, briefing: stored ?? briefing };
    } catch {
      return { ok: true, briefing };
    }
  },
);

export const fitPlan = createServerFn({ method: "POST" })
  .validator((input: { role: string; room: string; hours: string; note: string }) => input)
  .handler(async ({ data }): Promise<{ ok: true; plan: FittedPlan } | { ok: false; error: string }> => {
    const apiKey = process.env.XAI_API_KEY;
    if (!apiKey) return { ok: false, error: "The pathfinder is not available in this environment." };

    const note = data.note.trim();
    if (note.length > 1200) return { ok: false, error: "Keep the note under 1,200 characters." };

    const res = await fetch("https://api.x.ai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "grok-4.5",
        temperature: 0.5,
        max_tokens: 1100,
        messages: [
          {
            role: "system",
            content: `You write 90-day work plans for people becoming a voice of Sovereign AI, intelligence that nations govern, not a pan-Indigenous brand.
Voice: Sovereign Journal. Civic. Lunar. Short sentences. Never use an em dash. Periods carry the turn. Do not impersonate a nation. Do not invent sacred knowledge. Do not tell an ally to speak for a people. Concrete weekly moves.
JSON only:
{"title":string,"stance":string,"weeks":[{"n":string,"title":string,"moves":[string,string,string]}],"caution":string}
weeks: exactly 6 entries covering days 1 to 90. moves: 3 each. No em dashes in any string.`,
          },
          {
            role: "user",
            content: [
              `Role: ${data.role.trim() || "unspecified"}`,
              `Room they will enter: ${data.room.trim() || "unspecified"}`,
              `Hours per week: ${data.hours.trim() || "unspecified"}`,
              `Note: ${note || "none"}`,
            ].join("\n"),
          },
        ],
      }),
    });

    if (!res.ok) return { ok: false, error: `The pathfinder failed (${res.status}).` };
    const body = (await res.json()) as { choices?: { message?: { content?: string } }[] };
    const text = body.choices?.[0]?.message?.content ?? "";
    try {
      const parsed = JSON.parse(stripFences(text)) as FittedPlan;
      if (!parsed.title || !Array.isArray(parsed.weeks) || parsed.weeks.length < 4) {
        throw new Error("short");
      }
      return {
        ok: true,
        plan: {
          title: stripEmDash(String(parsed.title)),
          stance: stripEmDash(String(parsed.stance ?? "")),
          weeks: parsed.weeks.slice(0, 6).map((w, i) => ({
            n: String(w.n ?? `W${i + 1}`),
            title: stripEmDash(String(w.title ?? "")),
            moves: (w.moves ?? []).map((m) => stripEmDash(String(m))).slice(0, 3),
          })),
          caution: stripEmDash(String(parsed.caution ?? "")),
        },
      };
    } catch {
      return { ok: false, error: "The pathfinder returned an unusable plan." };
    }
  });
