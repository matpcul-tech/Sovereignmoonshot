import { createFileRoute } from "@tanstack/react-router";
import { AudioLines, Copy, LoaderCircle, Square, Trash2 } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Field, Input, Label, Select, Textarea } from "@/components/ui/field";
import { FORMS, LENGTHS, ROLES, type FormId, type LengthId } from "@/lib/doctrine";
import { DAY_CAP, useChamber, type SavedDraft } from "@/lib/store";
import { draftAddress, speakAddress, type DraftResult } from "@/lib/voice";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/voice")({ component: VoiceChamber });

function spokenText(d: DraftResult) {
  return [d.body, d.closing].filter(Boolean).join("\n\n");
}

function VoiceChamber() {
  const saveDraft = useChamber((s) => s.saveDraft);
  const drafts = useChamber((s) => s.drafts);
  const removeDraft = useChamber((s) => s.removeDraft);
  const bumpGen = useChamber((s) => s.bumpGen);
  const gensToday = useChamber((s) => s.gensToday);

  const [form, setForm] = useState<FormId>("council");
  const [length, setLength] = useState<LengthId>("council");
  const [role, setRole] = useState<string>(ROLES[0]);
  const [occasion, setOccasion] = useState("");
  const [nation, setNation] = useState("");
  const [mustSay, setMustSay] = useState("");
  const [mustNot, setMustNot] = useState(
    "Do not claim to speak for all tribal nations or invent sacred knowledge.",
  );
  const [voice, setVoice] = useState("eve");

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("sovereign-brief");
      if (!raw) return;
      sessionStorage.removeItem("sovereign-brief");
      const brief = JSON.parse(raw) as {
        form?: FormId;
        occasion?: string;
        mustSay?: string;
        mustNot?: string;
      };
      if (brief.form) setForm(brief.form);
      if (brief.occasion) setOccasion(brief.occasion);
      if (brief.mustSay) setMustSay(brief.mustSay);
      if (brief.mustNot) setMustNot(brief.mustNot);
    } catch {
      /* ignore a bad brief */
    }
  }, []);

  const [draft, setDraft] = useState<DraftResult | null>(null);
  const [busy, setBusy] = useState<"draft" | "speak" | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [truncated, setTruncated] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  const remaining = useMemo(() => {
    const date = new Date().toISOString().slice(0, 10);
    const used = gensToday.date === date ? gensToday.count : 0;
    return Math.max(0, DAY_CAP - used);
  }, [gensToday]);

  async function onDraft(e: FormEvent) {
    e.preventDefault();
    setError(null);
    if (!bumpGen()) {
      setError(`The chamber holds ${DAY_CAP} drafts a day. Return tomorrow.`);
      return;
    }
    setBusy("draft");
    try {
      const res = await draftAddress({
        data: { form, length, role, occasion, mustSay, mustNot, nation },
      });
      if (!res.ok) {
        setError(res.error);
        return;
      }
      setDraft(res.draft);
      saveDraft(res.draft, form);
    } catch {
      setError("The chamber could not finish the draft.");
    } finally {
      setBusy(null);
    }
  }

  async function onSpeak() {
    if (!draft) return;
    setError(null);
    setBusy("speak");
    setTruncated(false);
    audioRef.current?.pause();
    try {
      const res = await speakAddress({ data: { text: spokenText(draft), voice } });
      if (!res.ok) {
        setError(res.error);
        return;
      }
      setTruncated(res.truncated);
      const audio = new Audio(res.audio);
      audioRef.current = audio;
      audio.onended = () => setPlaying(false);
      await audio.play();
      setPlaying(true);
    } catch {
      setError("The voice could not be raised.");
    } finally {
      setBusy(null);
    }
  }

  function onStop() {
    audioRef.current?.pause();
    audioRef.current = null;
    setPlaying(false);
  }

  async function onCopy() {
    if (!draft) return;
    const text = [draft.title, draft.kicker, spokenText(draft)].filter(Boolean).join("\n\n");
    await navigator.clipboard.writeText(text);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  function loadSaved(s: SavedDraft) {
    onStop();
    setDraft(s);
    setForm(s.form);
    setError(null);
  }

  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-10 md:px-10 md:pt-16">
      <p className="text-xs font-medium uppercase tracking-[0.24em] text-muted">Voice Chamber</p>
      <h1 className="mt-4 max-w-3xl font-display text-display font-medium tracking-[-0.03em]">
        Become the voice. Do not borrow one.
      </h1>
      <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted">
        Brief the chamber. It will draft in your name, then speak the words so you can hear whether
        they will stand in a room. It will not invent a nation. {remaining} drafts remain today.
      </p>

      <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:items-start">
        <form
          onSubmit={onDraft}
          className="flex flex-col gap-5 rounded-2xl bg-surface p-5 shadow-[var(--shadow-border)] md:p-6 lg:sticky lg:top-24"
        >
          <Field>
            <Label htmlFor="form">Form</Label>
            <Select id="form" value={form} onChange={(e) => setForm(e.target.value as FormId)}>
              {FORMS.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.label}
                </option>
              ))}
            </Select>
            <p className="text-xs text-muted">{FORMS.find((f) => f.id === form)?.hint}</p>
          </Field>
          <Field>
            <Label htmlFor="length">Length</Label>
            <Select
              id="length"
              value={length}
              onChange={(e) => setLength(e.target.value as LengthId)}
            >
              {LENGTHS.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.label} · {l.words}
                </option>
              ))}
            </Select>
          </Field>
          <Field>
            <Label htmlFor="role">You are speaking as</Label>
            <Select id="role" value={role} onChange={(e) => setRole(e.target.value)}>
              {ROLES.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </Select>
          </Field>
          <Field>
            <Label htmlFor="occasion" hint="optional">
              Occasion
            </Label>
            <Input
              id="occasion"
              value={occasion}
              onChange={(e) => setOccasion(e.target.value)}
              placeholder="Council session, hearing, gathering…"
            />
          </Field>
          <Field>
            <Label htmlFor="nation" hint="optional">
              Nation or community
            </Label>
            <Input
              id="nation"
              value={nation}
              onChange={(e) => setNation(e.target.value)}
              placeholder="Only if it is yours to name"
            />
          </Field>
          <Field>
            <Label htmlFor="must">What must be said</Label>
            <Textarea
              id="must"
              required
              minLength={12}
              value={mustSay}
              onChange={(e) => setMustSay(e.target.value)}
              placeholder="The one true thing this room needs to hear."
            />
          </Field>
          <Field>
            <Label htmlFor="mustnot">What must never be claimed</Label>
            <Textarea
              id="mustnot"
              rows={3}
              value={mustNot}
              onChange={(e) => setMustNot(e.target.value)}
            />
          </Field>
          <Button type="submit" size="lg" disabled={busy !== null || remaining <= 0}>
            {busy === "draft" ? (
              <>
                <LoaderCircle className="size-4 animate-spin" />
                Writing
              </>
            ) : (
              "Draft the address"
            )}
          </Button>
          {error ? <p className="text-sm text-muted">{error}</p> : null}
        </form>

        <section className="min-w-0">
          {!draft && busy !== "draft" ? (
            <EmptyChamber />
          ) : null}

          {busy === "draft" ? (
            <div className="flex flex-col gap-3" aria-hidden="true">
              <div className="shimmer h-8 w-2/3 rounded-md" />
              <div className="shimmer h-4 w-1/3 rounded-md" />
              <div className="shimmer mt-4 h-40 rounded-lg" />
              <div className="shimmer h-24 rounded-lg" />
            </div>
          ) : null}

          {draft && busy !== "draft" ? (
            <article>
              <p className="text-xs uppercase tracking-[0.2em] text-accent">
                {FORMS.find((f) => f.id === form)?.label}
              </p>
              <h2 className="mt-2 font-display text-title font-medium">{draft.title}</h2>
              {draft.kicker ? (
                <p className="mt-2 text-sm italic text-muted">{draft.kicker}</p>
              ) : null}

              <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:gap-3">
                <div className="sm:w-44">
                  <Field>
                    <Label htmlFor="voice">Voice</Label>
                    <Select
                      id="voice"
                      value={voice}
                      onChange={(e) => setVoice(e.target.value)}
                    >
                      <option value="eve">Eve · chamber</option>
                      <option value="ara">Ara · clear</option>
                    </Select>
                  </Field>
                </div>
                <div className="flex flex-wrap gap-2">
                  {playing ? (
                    <Button type="button" variant="secondary" onClick={onStop}>
                      <Square className="size-3.5 fill-current" />
                      Stop
                    </Button>
                  ) : (
                    <Button type="button" onClick={onSpeak} disabled={busy !== null}>
                      {busy === "speak" ? (
                        <LoaderCircle className="size-4 animate-spin" />
                      ) : (
                        <AudioLines className="size-4" />
                      )}
                      Speak it
                    </Button>
                  )}
                  <Button type="button" variant="secondary" onClick={onCopy}>
                    <Copy className="size-4" />
                    {copied ? "Copied" : "Copy"}
                  </Button>
                </div>
              </div>
              {truncated ? (
                <p className="mt-3 text-xs text-muted">
                  Spoken from the opening. The full text is below.
                </p>
              ) : null}

              <div className="mt-8 space-y-4 text-base leading-relaxed">
                {draft.body.split("\n\n").map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
                {draft.closing ? (
                  <p className="font-display text-xl font-medium">{draft.closing}</p>
                ) : null}
              </div>

              {draft.notes.length > 0 ? (
                <aside className="mt-10 rounded-xl bg-raised p-5 shadow-[var(--shadow-border)]">
                  <p className="text-xs uppercase tracking-[0.2em] text-muted">Speaker notes</p>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted">
                    {draft.notes.map((n) => (
                      <li key={n}>{n}</li>
                    ))}
                  </ul>
                </aside>
              ) : null}
            </article>
          ) : null}

          {drafts.length > 0 ? (
            <div className="mt-14 border-t border-border pt-8">
              <p className="text-xs uppercase tracking-[0.2em] text-muted">Library</p>
              <ul className="mt-4 flex flex-col gap-2">
                {drafts.map((s) => (
                  <li key={s.id}>
                    <div className="flex items-stretch gap-1">
                      <button
                        type="button"
                        onClick={() => loadSaved(s)}
                        className={cn(
                          "min-h-11 flex-1 rounded-lg px-3 py-2 text-left transition-colors duration-150 hover:bg-raised",
                          draft?.title === s.title ? "bg-raised" : "",
                        )}
                      >
                        <span className="block text-sm">{s.title}</span>
                        <span className="block text-xs text-muted">
                          {FORMS.find((f) => f.id === s.form)?.label} ·{" "}
                          {new Date(s.createdAt).toLocaleDateString()}
                        </span>
                      </button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="size-11 shrink-0"
                        aria-label={`Remove ${s.title}`}
                        onClick={() => removeDraft(s.id)}
                      >
                        <Trash2 className="size-4" />
                      </Button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </section>
      </div>
    </div>
  );
}

function EmptyChamber() {
  return (
    <div className="relative isolate overflow-hidden rounded-2xl min-h-[28rem]">
      <img
        src="/images/chamber.jpg"
        alt="Empty council chamber in moonlight"
        className="absolute inset-0 size-full object-cover"
      />
      <div className="absolute inset-0 bg-bg/55" />
      <div className="relative flex min-h-[28rem] flex-col justify-end p-6 md:p-8">
        <p className="max-w-sm font-display text-2xl font-medium leading-snug">
          The chairs are empty until you fill the brief.
        </p>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-fg/75">
          Write the one true thing. The chamber will not speak for a people you did not name.
        </p>
      </div>
    </div>
  );
}
