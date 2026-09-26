import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Trash2 } from "lucide-react";
import { useMemo, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Field, Input, Label, Select, Textarea } from "@/components/ui/field";
import {
  ANSWERS,
  GATES,
  KINDS,
  STACK,
  VENDOR,
  briefFrom,
  emptyForm,
  judge,
  type AnswerId,
  type KindId,
  type SavedShield,
  type ShieldForm,
} from "@/lib/shield";
import { useChamber } from "@/lib/store";

export const Route = createFileRoute("/shield")({ component: ShieldPage });

function ShieldPage() {
  const navigate = useNavigate();
  const shields = useChamber((s) => s.shields);
  const saveShield = useChamber((s) => s.saveShield);
  const removeShield = useChamber((s) => s.removeShield);

  const [form, setForm] = useState<ShieldForm>(emptyForm);
  const [saved, setSaved] = useState<SavedShield | null>(null);

  const live = useMemo(() => judge(form), [form]);

  function setAnswer(id: string, value: AnswerId) {
    setForm((f) => ({ ...f, answers: { ...f.answers, [id]: value } }));
  }

  function onSave(e: FormEvent) {
    e.preventDefault();
    const next: SavedShield = {
      ...form,
      id: crypto.randomUUID(),
      at: new Date().toISOString(),
      verdict: judge(form),
    };
    saveShield(next);
    setSaved(next);
  }

  function onSpeak(record: SavedShield) {
    const brief = briefFrom(record);
    sessionStorage.setItem("sovereign-brief", JSON.stringify(brief));
    void navigate({ to: "/voice" });
  }

  return (
    <article className="mx-auto max-w-6xl px-5 pb-24 pt-10 md:px-10 md:pt-16">
      <p className="text-xs font-medium uppercase tracking-[0.24em] text-muted">The gate</p>
      <h1 className="mt-4 max-w-3xl font-display text-display font-medium tracking-[-0.03em]">
        Sovereign Shield.
      </h1>
      <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted">
        The Journal finds what is now possible. The Shield decides what may enter. The Plan is who
        you are while you build. The Moonshot is the decade of infrastructure under the words.
      </p>

      <ol className="mt-14 grid gap-6 md:grid-cols-2">
        {STACK.map((s) => (
          <li key={s.name} className="rounded-2xl bg-surface p-6 shadow-[var(--shadow-border)]">
            <p className="text-xs uppercase tracking-[0.18em] text-accent">{s.job}</p>
            <h2 className="mt-2 font-display text-title font-medium">
              <Link to={s.href} className="underline-offset-4 hover:underline">
                {s.name}
              </Link>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">{s.body}</p>
          </li>
        ))}
      </ol>

      <section className="mt-16 rounded-2xl bg-surface p-6 shadow-[var(--shadow-border)] md:p-10">
        <h2 className="font-display text-title font-medium">How you run a week</h2>
        <ol className="mt-5 list-decimal space-y-3 pl-5 text-sm leading-relaxed text-muted md:text-base">
          <li>Read the Journal. Circle one capability a nation could pick up.</li>
          <li>Open the Shield on that capability. Answer until you can hold, lease, or refuse.</li>
          <li>Do one act from the ninety-day Plan. A call. A sentence. A meeting with someone who can stop a project.</li>
          <li>Map the finding to a Moonshot year. Trusts. Language. Compute. Youth. Consent. Observatory.</li>
          <li>Take a Hold, a Lease, or a Refuse into the Voice Chamber. Speak it to the room it was for.</li>
        </ol>
      </section>

      <form
        onSubmit={onSave}
        className="mt-16 grid gap-10 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:items-start"
      >
        <div className="flex flex-col gap-5 rounded-2xl bg-surface p-5 shadow-[var(--shadow-border)] md:p-6">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted">Test</p>
            <h2 className="mt-2 font-display text-title font-medium">Name what wants to enter</h2>
            <p className="mt-2 text-sm text-muted">Stays on this device. Not a filing. A spine.</p>
          </div>
          <Field>
            <Label htmlFor="instrument">Instrument</Label>
            <Input
              id="instrument"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              placeholder="Vendor, tool, deal, archive, clinic system"
              required
            />
          </Field>
          <Field>
            <Label htmlFor="kind">Kind</Label>
            <Select
              id="kind"
              value={form.kind}
              onChange={(e) => setForm((f) => ({ ...f, kind: e.target.value as KindId }))}
            >
              {KINDS.map((k) => (
                <option key={k} value={k}>
                  {k}
                </option>
              ))}
            </Select>
          </Field>
          <Field>
            <Label htmlFor="nation" hint="optional">
              Nation context
            </Label>
            <Input
              id="nation"
              value={form.nation}
              onChange={(e) => setForm((f) => ({ ...f, nation: e.target.value }))}
              placeholder="Only if you have standing to name it"
            />
          </Field>
          <Field>
            <Label htmlFor="note" hint="optional">
              What you will not claim
            </Label>
            <Textarea
              id="note"
              rows={4}
              value={form.note}
              onChange={(e) => setForm((f) => ({ ...f, note: e.target.value }))}
              placeholder="Mandate you do not have. Data you have not seen."
            />
          </Field>
        </div>

        <div className="flex flex-col gap-8">
          <GatesBlock
            kicker="Seven laws"
            items={GATES}
            answers={form.answers}
            onChange={setAnswer}
          />
          <GatesBlock
            kicker="Four vendor questions"
            items={VENDOR}
            answers={form.answers}
            onChange={setAnswer}
          />

          <div className="rounded-2xl bg-surface p-6 shadow-[var(--shadow-border)] md:p-8">
            <p className="text-xs uppercase tracking-[0.18em] text-accent">{live.grade}</p>
            <h3 className="mt-2 font-display text-title font-medium">{live.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">{live.body}</p>
            <p className="mt-5 text-sm leading-relaxed">
              Infrastructure this maps to. {live.moonshot}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button type="submit" size="lg">
                Keep this finding
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link to="/moonshot">Open the decade</Link>
              </Button>
            </div>
          </div>
        </div>
      </form>

      {saved ? (
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Button type="button" size="lg" onClick={() => onSpeak(saved)}>
            Draft this in the chamber
            <ArrowRight className="size-4" />
          </Button>
        </div>
      ) : null}

      {shields.length ? (
        <section className="mt-20">
          <h2 className="font-display text-title font-medium">Findings on this device</h2>
          <ul className="mt-8 divide-y divide-border border-y border-border">
            {shields.map((s) => (
              <li key={s.id} className="flex flex-col gap-4 py-6 md:flex-row md:items-start md:justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-accent">{s.verdict.title}</p>
                  <h3 className="mt-1 font-medium">{s.name}</h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">{s.verdict.body}</p>
                </div>
                <div className="flex gap-2">
                  <Button type="button" size="sm" variant="secondary" onClick={() => onSpeak(s)}>
                    Speak
                  </Button>
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    aria-label="Remove finding"
                    onClick={() => removeShield(s.id)}
                  >
                    <Trash2 className="size-4" />
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </article>
  );
}

function GatesBlock({
  kicker,
  items,
  answers,
  onChange,
}: {
  kicker: string;
  items: readonly { id: string; title: string; ask: string; law?: string }[];
  answers: Record<string, AnswerId>;
  onChange: (id: string, value: AnswerId) => void;
}) {
  return (
    <div>
      <p className="text-xs uppercase tracking-[0.2em] text-muted">{kicker}</p>
      <ul className="mt-4 flex flex-col gap-4">
        {items.map((g) => (
          <li key={g.id} className="rounded-xl bg-surface p-5 shadow-[var(--shadow-border)]">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <p className="font-medium">
                {g.law ? <span className="mr-2 tabular-nums text-accent">{g.law}</span> : null}
                {g.title}
              </p>
              <Select
                aria-label={g.title}
                value={answers[g.id] ?? "unknown"}
                onChange={(e) => onChange(g.id, e.target.value as AnswerId)}
                className="max-w-64"
              >
                {ANSWERS.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.label}
                  </option>
                ))}
              </Select>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-muted">{g.ask}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
