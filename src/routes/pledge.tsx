import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Field, Input, Label, Select, Textarea } from "@/components/ui/field";
import { OATH_DEFAULT, ROLES } from "@/lib/doctrine";
import { useChamber } from "@/lib/store";

export const Route = createFileRoute("/pledge")({ component: PledgePage });

function PledgePage() {
  const pledge = useChamber((s) => s.pledge);
  const setPledge = useChamber((s) => s.setPledge);
  const clearPledge = useChamber((s) => s.clearPledge);

  const [name, setName] = useState(pledge?.name ?? "");
  const [nation, setNation] = useState(pledge?.nation ?? "");
  const [role, setRole] = useState(pledge?.role ?? ROLES[0]);
  const [oath, setOath] = useState(pledge?.oath ?? OATH_DEFAULT);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setPledge({
      name: name.trim(),
      nation: nation.trim(),
      role,
      oath: oath.trim() || OATH_DEFAULT,
      at: new Date().toISOString(),
    });
  }

  return (
    <article className="mx-auto max-w-6xl px-5 pb-24 pt-10 md:px-10 md:pt-16">
      <p className="text-xs font-medium uppercase tracking-[0.24em] text-muted">Pledge</p>
      <h1 className="mt-4 max-w-3xl font-display text-display font-medium tracking-[-0.03em]">
        An oath is not a newsletter.
      </h1>
      <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted">
        This stays on your device. No account. No blast. If you cannot keep it, do not take it.
      </p>

      <div className="mt-12 grid gap-10 md:grid-cols-[1fr_1fr] md:items-start">
        <form onSubmit={onSubmit} className="flex flex-col gap-5">
          <Field>
            <Label htmlFor="name" hint="optional">
              Your name
            </Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="How you will be addressed"
              autoComplete="name"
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
              placeholder="Only if you choose to name it"
            />
          </Field>
          <Field>
            <Label htmlFor="role">Standing</Label>
            <Select id="role" value={role} onChange={(e) => setRole(e.target.value)}>
              {ROLES.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </Select>
          </Field>
          <Field>
            <Label htmlFor="oath">The oath</Label>
            <Textarea
              id="oath"
              rows={6}
              value={oath}
              onChange={(e) => setOath(e.target.value)}
            />
          </Field>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button type="submit" size="lg">
              Take the oath
            </Button>
            {pledge ? (
              <Button type="button" variant="secondary" size="lg" onClick={clearPledge}>
                Release it
              </Button>
            ) : null}
          </div>
        </form>

        <aside className="relative isolate overflow-hidden rounded-2xl bg-surface min-h-[28rem]">
          <img
            src="/images/dawn.jpg"
            alt=""
            className="absolute inset-0 size-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-bg/50" />
          <div className="relative flex h-full flex-col justify-between p-6 md:p-8">
            <p className="text-xs uppercase tracking-[0.22em] text-fg/70">Sovereign</p>
            {pledge ? (
              <div>
                <p className="font-display text-2xl font-medium leading-snug whitespace-pre-wrap">
                  {pledge.oath}
                </p>
                <p className="mt-8 text-sm text-fg/80">
                  {[pledge.name || "Unnamed", pledge.role, pledge.nation]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
                <p className="mt-1 text-xs tabular-nums text-muted">
                  {new Date(pledge.at).toLocaleDateString(undefined, {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>
            ) : (
              <p className="max-w-sm font-display text-2xl font-medium leading-snug text-fg/80">
                The card stays blank until you mean it.
              </p>
            )}
          </div>
        </aside>
      </div>
    </article>
  );
}
