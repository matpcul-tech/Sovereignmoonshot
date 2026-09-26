import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PROGRAMS } from "@/lib/doctrine";

export const Route = createFileRoute("/moonshot")({ component: Moonshot });

function Moonshot() {
  return (
    <article className="mx-auto max-w-6xl px-5 pb-24 pt-10 md:px-10 md:pt-16">
      <p className="text-xs font-medium uppercase tracking-[0.24em] text-muted">2026 to 2033</p>
      <h1 className="mt-4 max-w-3xl font-display text-display font-medium tracking-[-0.03em]">
        A moonshot is a date, a machine, and a people.
      </h1>
      <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted">
        Apollo was not a slogan. It was a decade of unglamorous work under a hard deadline. Sovereign
        AI is the same shape: language models of the land, data trusts with teeth, compute a nation
        can house, and a generation that can refuse.
      </p>

      <div className="mt-12 overflow-hidden rounded-2xl">
        <img
          src="/images/territory.jpg"
          alt="River country at first stars"
          className="aspect-[16/7] w-full object-cover"
        />
      </div>

      <ol className="mt-16">
        {PROGRAMS.map((p, i) => (
          <li
            key={p.title}
            className="grid gap-3 border-t border-border py-8 md:grid-cols-[10rem_1fr] md:gap-12"
          >
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
              {p.year}
            </p>
            <div>
              <p className="text-xs tabular-nums text-subtle">0{i + 1}</p>
              <h2 className="mt-1 font-display text-title font-medium">{p.title}</h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted md:text-base">
                {p.body}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <aside className="mt-8 rounded-2xl bg-surface p-6 shadow-[var(--shadow-border)] md:p-10">
        <h2 className="font-display text-title font-medium">What this is not</h2>
        <ul className="mt-5 max-w-2xl list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted">
          <li>A single app that claims to represent 574 nations, or any number of nations.</li>
          <li>A model trained on unmarked archives and sold back as “Indigenous AI.”</li>
          <li>A diversity overlay on a product whose weights were already decided.</li>
          <li>A spiritual costume. The sacred is not a training set and not a brand system.</li>
        </ul>
      </aside>

      <div className="mt-12 flex flex-col gap-3 sm:flex-row">
        <Button asChild size="lg">
          <Link to="/shield">
            Test it in the Shield
            <ArrowRight className="size-4" />
          </Link>
        </Button>
        <Button asChild size="lg" variant="secondary">
          <Link to="/plan">The ninety days</Link>
        </Button>
      </div>
    </article>
  );
}
