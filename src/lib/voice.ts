import { createServerFn } from "@tanstack/react-start";
import { FORMS, LAWS, type FormId, type LengthId } from "@/lib/doctrine";
import { stripEmDash } from "@/lib/utils";

export type DraftInput = {
  form: FormId;
  length: LengthId;
  role: string;
  occasion: string;
  mustSay: string;
  mustNot: string;
  nation: string;
};

export type DraftResult = {
  title: string;
  kicker: string;
  body: string;
  closing: string;
  notes: string[];
};

const LENGTH_HINT: Record<LengthId, string> = {
  brief: "130 to 180 words. Spoken in about ninety seconds. No preamble.",
  council: "400 to 550 words. A council address with a beginning, a turn, and a close.",
  address: "700 to 900 words. A full public address. Still no filler.",
};

function lawBlock() {
  return LAWS.map((law) => `${law.n}. ${law.title}: ${law.body}`).join("\n");
}

function formLabel(form: FormId) {
  return FORMS.find((f) => f.id === form)?.label ?? form;
}

const SYSTEM = `You are the chamber scribe for SOVEREIGN, a moonshot so tribal nations govern the intelligence built from their knowledge, language, and land.

You draft speeches and statements FOR a living speaker to deliver in their own name.

Write in the house voice of Sovereign Journal: civic, lunar, measured, short sentences. Periods carry the turn. Never use an em dash. No TED cadence. No corporate empowerment diction. No New Age diction. No "Great Spirit" pastiche. Concrete nouns only.

Hard rules:
- Never impersonate a nation, clan, tribe, First Nation, pueblo, village, or people.
- Never invent ceremony, song, prayer, sacred knowledge, origin stories, or language the speaker did not supply.
- Never claim a mandate, election, or authorization the speaker did not claim.
- Never flatten many nations into "Indigenous voice," "Native America," or "the tribes" as if they were one speaker.
- If the request asks you to speak as all Native people, all tribal nations, or a nation the speaker does not name as their own, refuse that framing in the notes and draft as one person, clearly.
- Do not decorate with feathers, drums, or other costume.
- Honor, without conflating: GIDA CARE principles (Collective benefit, Authority to control, Responsibility, Ethics); FNIGC OCAP® (Ownership, Control, Access, Possession) as First Nations-specific in Canada; UNDRIP, especially Article 31 on cultural heritage and traditional knowledge.
- Tone: civic, lunar, measured. The unborn are an audience, not a metaphor.

The seven laws of Sovereign AI:
${lawBlock()}

Return JSON only, no markdown fences, no em dashes in any string:
{
  "title": string,
  "kicker": string,
  "body": string,
  "closing": string,
  "notes": string[]
}
body is the spoken text, paragraphs separated by \\n\\n. closing is the last spoken line, not already inside body. notes are 2 to 4 private speaker notes, never spoken.`;

function stripFences(text: string) {
  return text
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();
}

function parseDraft(text: string): DraftResult {
  const raw = stripFences(text);
  try {
    const parsed = JSON.parse(raw) as Partial<DraftResult>;
    const body = (parsed.body ?? "").trim();
    if (!body) throw new Error("empty");
    return {
      title: stripEmDash((parsed.title ?? "Untitled address").trim()),
      kicker: stripEmDash((parsed.kicker ?? "").trim()),
      body: stripEmDash(body),
      closing: stripEmDash((parsed.closing ?? "").trim()),
      notes: Array.isArray(parsed.notes)
        ? parsed.notes.map((n) => stripEmDash(String(n).trim())).filter(Boolean).slice(0, 6)
        : [],
    };
  } catch {
    return {
      title: "Draft",
      kicker: "",
      body: stripEmDash(raw),
      closing: "",
      notes: ["The chamber returned prose instead of structured JSON. Edit freely."],
    };
  }
}

export const draftAddress = createServerFn({ method: "POST" })
  .validator((input: DraftInput) => input)
  .handler(async ({ data }): Promise<{ ok: true; draft: DraftResult } | { ok: false; error: string }> => {
    const apiKey = process.env.XAI_API_KEY;
    if (!apiKey) return { ok: false, error: "The chamber is not available in this environment." };

    const mustSay = data.mustSay.trim();
    if (mustSay.length < 12) {
      return { ok: false, error: "Tell the chamber what must be said. At least a sentence." };
    }
    if (mustSay.length > 4000) {
      return { ok: false, error: "Keep the brief under 4,000 characters." };
    }

    const user = [
      `Form: ${formLabel(data.form)}`,
      `Length: ${LENGTH_HINT[data.length]}`,
      `Speaker role: ${data.role.trim() || "unspecified"}`,
      `Occasion: ${data.occasion.trim() || "unspecified"}`,
      `Nation or community context (may be blank; if blank, do not invent one): ${data.nation.trim() || "none given"}`,
      `What must be said:\n${mustSay}`,
      `What must never be claimed:\n${data.mustNot.trim() || "none given"}`,
    ].join("\n\n");

    const res = await fetch("https://api.x.ai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "grok-4.5",
        temperature: 0.7,
        max_tokens: 2200,
        messages: [
          { role: "system", content: SYSTEM },
          { role: "user", content: user },
        ],
      }),
    });

    if (!res.ok) {
      return { ok: false, error: `The chamber could not be reached (${res.status}).` };
    }

    const body = (await res.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const text = body.choices?.[0]?.message?.content ?? "";
    if (!text.trim()) return { ok: false, error: "The chamber returned silence." };
    return { ok: true, draft: parseDraft(text) };
  });

const VOICES = new Set(["eve", "ara"]);
const TTS_CAP = 1800;

export const speakAddress = createServerFn({ method: "POST" })
  .validator((input: { text: string; voice: string }) => input)
  .handler(async ({ data }): Promise<{ ok: true; audio: string; truncated: boolean } | { ok: false; error: string }> => {
    const apiKey = process.env.XAI_API_KEY;
    if (!apiKey) return { ok: false, error: "Voice is not available in this environment." };

    const trimmed = data.text.replace(/\s+/g, " ").trim();
    if (trimmed.length < 8) return { ok: false, error: "There is nothing to speak yet." };

    const truncated = trimmed.length > TTS_CAP;
    const text = truncated ? trimmed.slice(0, TTS_CAP) : trimmed;
    const voice_id = VOICES.has(data.voice) ? data.voice : "eve";

    const res = await fetch("https://api.x.ai/v1/tts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        text,
        voice_id,
        language: "en",
      }),
    });

    if (!res.ok) {
      return { ok: false, error: `Voice failed (${res.status}).` };
    }

    const buf = Buffer.from(await res.arrayBuffer());
    return {
      ok: true,
      truncated,
      audio: `data:audio/mpeg;base64,${buf.toString("base64")}`,
    };
  });
