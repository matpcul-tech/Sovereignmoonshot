import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CARE, LAWS, OCAP } from "@/lib/doctrine";

export const Route = createFileRoute("/doctrine")({ component: Doctrine });

function Doctrine() {
  return (
    <article className="mx-auto max-w-6xl px-5 pb-24 pt-10 md:px-10 md:pt-16">
      <p className="text-xs font-medium uppercase tracking-[0.24em] text-muted">Doctrine</p>
      <h1 className="mt-4 max-w-3xl font-display text-display font-medium tracking-[-0.03em]">
        Seven laws for Sovereign AI.
      </h1>
      <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted">
        This is not a brand story. It is a standard a nation can hold a vendor to, and a speaker
        can hold themselves to. It sits beside, and does not replace, work Indigenous scholars and
        governments already did.
      </p>

      <ol className="mt-16 divide-y divide-border border-y border-border">
        {LAWS.map((law) => (
          <li key={law.n} className="grid gap-4 py-8 md:grid-cols-[5rem_1fr] md:gap-10">
            <span className="font-display text-2xl tabular-nums text-accent">{law.n}</span>
            <div>
              <h2 className="font-display text-title font-medium">{law.title}</h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted md:text-base">
                {law.body}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <section className="mt-20 grid gap-12 md:grid-cols-2">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.24em] text-muted">GIDA, 2019</p>
          <h2 className="mt-3 font-display text-title font-medium">CARE principles</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Collective benefit, Authority to control, Responsibility, Ethics. Drafted by the Global
            Indigenous Data Alliance to sit beside FAIR: people and purpose, not only pipes.
          </p>
          <ul className="mt-8 flex flex-col gap-5">
            {CARE.map((c) => (
              <li key={c.letter} className="rounded-xl bg-surface p-5 shadow-[var(--shadow-border)]">
                <p className="text-xs tabular-nums text-accent">{c.letter}</p>
                <h3 className="mt-1 font-medium">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{c.body}</p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.24em] text-muted">
            FNIGC · OCAP®
          </p>
          <h2 className="mt-3 font-display text-title font-medium">OCAP is not CARE</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Ownership, Control, Access, Possession. Articulated in 1998 by the First Nations
            Information Governance Centre. A registered standard for First Nations in Canada, not
            a nickname for the global CARE principles, and not a costume for a product.
          </p>
          <ul className="mt-8 flex flex-col gap-5">
            {OCAP.map((c) => (
              <li key={c.letter} className="rounded-xl bg-surface p-5 shadow-[var(--shadow-border)]">
                <p className="text-xs tabular-nums text-accent">{c.letter}</p>
                <h3 className="mt-1 font-medium">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{c.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-20 overflow-hidden rounded-2xl">
        <div className="relative isolate min-h-72">
          <img
            src="/images/territory.jpg"
            alt="Aerial dusk over river country"
            className="absolute inset-0 size-full object-cover"
          />
          <div className="absolute inset-0 bg-bg/55" />
          <div className="relative px-6 py-12 md:px-12 md:py-16">
            <p className="text-xs uppercase tracking-[0.24em] text-fg/80">UNDRIP Article 31</p>
            <p className="mt-4 max-w-2xl font-display text-2xl font-medium leading-snug md:text-3xl">
              Indigenous peoples have the right to maintain, control, protect and develop their
              cultural heritage, traditional knowledge, and traditional cultural expressions,
              including their sciences and technologies.
            </p>
          </div>
        </div>
      </section>

      <div className="mt-16 flex flex-col gap-3 sm:flex-row">
        <Button asChild size="lg">
          <Link to="/voice">
            Take it into the chamber
            <ArrowRight className="size-4" />
          </Link>
        </Button>
        <Button asChild size="lg" variant="secondary">
          <Link to="/moonshot">See the seven-year moonshot</Link>
        </Button>
      </div>
    </article>
  );
}
