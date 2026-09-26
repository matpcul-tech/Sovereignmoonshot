import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, LoaderCircle } from "lucide-react";
import { useMemo, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Field, Label, Select, Textarea } from "@/components/ui/field";
import { fitPlan, type FittedPlan } from "@/lib/desk";
import { BENEFITS, DAILY, NOT_THIS, PATH, WEEKLY } from "@/lib/plan";
import { ROLES, ROOMS } from "@/lib/doctrine";
import { FIT_CAP, useChamber } from "@/lib/store";

export const Route = createFileRoute("/plan")({ component: PlanPage });

function PlanPage() {
  const bumpFit = useChamber((s) => s.bumpFit);
  const fitsToday = useChamber((s) => s.fitsToday);
  const fitted = useChamber((s) => s.fitted);
  const setFitted = useChamber((s) => s.setFitted);

  const [role, setRole] = useState<string>(ROLES[0]);
  const [room, setRoom] = useState<string>(ROOMS[0]);
  const [hours, setHours] = useState("5");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const remaining = useMemo(() => {
    const date = new Date().toISOString().slice(0, 10);
    const used = fitsToday.date === date ? fitsToday.count : 0;
    return Math.max(0, FIT_CAP - used);
  }, [fitsToday]);

  async function onFit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    if (!bumpFit()) {
      setError(`Three fittings a day. Return tomorrow.`);
      return;
    }
    setBusy(true);
    try {
      const res = await fitPlan({ data: { role, room, hours, note } });
      if (!res.ok) {
        setError(res.error);
        return;
      }
      setFitted(res.plan);
    } catch {
      setError("The pathfinder could not finish.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <article className="mx-auto max-w-6xl px-5 pb-24 pt-10 md:px-10 md:pt-16">
      <p className="text-xs font-medium uppercase tracking-[0.24em] text-muted">The path</p>
      <h1 className="mt-4 max-w-3xl font-display text-display font-medium tracking-[-0.03em]">
        How to become a voice of Sovereign AI.
      </h1>
      <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted">
        Not a following. A standing. Ninety days of work a nation can inspect, then a year of
        infrastructure. You do not speak for all tribal nations. You become useful to them.
      </p>

      <ol className="mt-16">
        {PATH.map((p) => (
          <li
            key={p.phase}
            className="grid gap-3 border-t border-border py-8 md:grid-cols-[9rem_1fr] md:gap-12"
          >
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">{p.phase}</p>
            <div>
              <h2 className="font-display text-title font-medium">{p.title}</h2>
              <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-relaxed text-muted md:text-base">
                {p.moves.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ol>
            </div>
          </li>
        ))}
      </ol>

      <section className="mt-8 grid gap-8 md:grid-cols-2">
        <div className="rounded-2xl bg-surface p-6 shadow-[var(--shadow-border)] md:p-8">
          <h2 className="font-display text-title font-medium">Each day</h2>
          <ul className="mt-5 flex flex-col gap-4">
            {DAILY.map((d) => (
              <li key={d.t}>
                <p className="text-xs uppercase tracking-[0.18em] text-accent">{d.t}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{d.d}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl bg-surface p-6 shadow-[var(--shadow-border)] md:p-8">
          <h2 className="font-display text-title font-medium">Each week</h2>
          <ul className="mt-5 list-disc space-y-3 pl-5 text-sm leading-relaxed text-muted">
            {WEEKLY.map((w) => (
              <li key={w}>{w}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-20">
        <p className="text-xs font-medium uppercase tracking-[0.24em] text-muted">If utilized</p>
        <h2 className="mt-3 max-w-3xl font-display text-display font-medium tracking-[-0.02em]">
          How this benefits nations without speaking for them.
        </h2>
        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted md:text-base">
          A shared protocol is not a shared mouthpiece. Templates travel. Records do not. The
          benefit compounds when many governments ask the same four questions of the same vendors
          and keep the right to refuse the answer.
        </p>
        <ol className="mt-12 divide-y divide-border border-y border-border">
          {BENEFITS.map((b) => (
            <li key={b.n} className="grid gap-4 py-8 md:grid-cols-[5rem_1fr] md:gap-10">
              <span className="font-display text-2xl tabular-nums text-accent">{b.n}</span>
              <div>
                <h3 className="font-display text-title font-medium">{b.title}</h3>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted md:text-base">
                  {b.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <aside className="mt-12 rounded-2xl bg-surface p-6 shadow-[var(--shadow-border)] md:p-10">
        <h2 className="font-display text-title font-medium">What this is not</h2>
        <ul className="mt-5 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted">
          {NOT_THIS.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      </aside>

      <section className="mt-20 grid gap-10 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:items-start">
        <form
          onSubmit={onFit}
          className="flex flex-col gap-5 rounded-2xl bg-surface p-5 shadow-[var(--shadow-border)] md:p-6"
        >
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted">Pathfinder</p>
            <h2 className="mt-2 font-display text-title font-medium">Fit the ninety days to you</h2>
            <p className="mt-2 text-sm text-muted">{remaining} fittings remain today.</p>
          </div>
          <Field>
            <Label htmlFor="role">You stand as</Label>
            <Select id="role" value={role} onChange={(e) => setRole(e.target.value)}>
              {ROLES.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </Select>
          </Field>
          <Field>
            <Label htmlFor="room">The room you will enter</Label>
            <Select id="room" value={room} onChange={(e) => setRoom(e.target.value)}>
              {ROOMS.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </Select>
          </Field>
          <Field>
            <Label htmlFor="hours">Hours each week</Label>
            <Select id="hours" value={hours} onChange={(e) => setHours(e.target.value)}>
              {["3", "5", "8", "12", "20"].map((h) => (
                <option key={h} value={h}>
                  {h} hours
                </option>
              ))}
            </Select>
          </Field>
          <Field>
            <Label htmlFor="note" hint="optional">
              What you will not claim
            </Label>
            <Textarea
              id="note"
              rows={4}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Mandate, nation, expertise you do not have."
            />
          </Field>
          <Button type="submit" size="lg" disabled={busy || remaining <= 0}>
            {busy ? (
              <>
                <LoaderCircle className="size-4 animate-spin" />
                Fitting
              </>
            ) : (
              "Write my 90 days"
            )}
          </Button>
          {error ? <p className="text-sm text-muted">{error}</p> : null}
        </form>

        <FittedCard plan={fitted} />
      </section>

      <div className="mt-16 flex flex-col gap-3 sm:flex-row">
        <Button asChild size="lg">
          <Link to="/shield">
            Run it through the Shield
            <ArrowRight className="size-4" />
          </Link>
        </Button>
        <Button asChild size="lg" variant="secondary">
          <Link to="/journal">Open today's Journal</Link>
        </Button>
      </div>
    </article>
  );
}

function FittedCard({ plan }: { plan: FittedPlan | null }) {
  if (!plan) {
    return (
      <div className="relative isolate min-h-80 overflow-hidden rounded-2xl">
        <img
          src="/images/dawn.jpg"
          alt="First light over prairie"
          className="absolute inset-0 size-full object-cover"
        />
        <div className="absolute inset-0 bg-bg/55" />
        <div className="relative flex min-h-80 flex-col justify-end p-6 md:p-8">
          <p className="max-w-sm font-display text-2xl font-medium leading-snug">
            The ninety days stay blank until they are yours.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-surface p-6 shadow-[var(--shadow-border)] md:p-8">
      <p className="text-xs uppercase tracking-[0.2em] text-accent">Your 90 days</p>
      <h3 className="mt-2 font-display text-title font-medium">{plan.title}</h3>
      {plan.stance ? <p className="mt-3 text-sm leading-relaxed text-muted">{plan.stance}</p> : null}
      <ol className="mt-6 flex flex-col gap-5">
        {plan.weeks.map((w) => (
          <li key={w.n} className="border-t border-border pt-4">
            <p className="text-xs tabular-nums text-accent">{w.n}</p>
            <h4 className="mt-1 font-medium">{w.title}</h4>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-muted">
              {w.moves.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      {plan.caution ? (
        <p className="mt-6 text-sm leading-relaxed text-muted">Caution: {plan.caution}</p>
      ) : null}
    </div>
  );
}
