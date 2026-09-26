import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LAWS, PILLARS } from "@/lib/doctrine";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <div>
      <section className="relative isolate min-h-[100svh] overflow-hidden">
        <img
          src="/images/moon-mesa.jpg"
          alt="A full moon over a dark mesa and still river"
          className="absolute inset-0 size-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/55 to-bg/25" />
        <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-5 pb-16 pt-28 md:px-10 md:pb-24">
          <p className="hero-rise text-xs font-medium uppercase tracking-[0.28em] text-fg/80">
            The voice of Sovereign AI
          </p>
          <h1 className="hero-rise hero-rise-2 mt-5 max-w-4xl font-display text-hero font-medium leading-[0.92] tracking-[-0.03em]">
            The moonshot of the tribal nations.
          </h1>
          <p className="hero-rise hero-rise-3 mt-6 max-w-xl text-base leading-relaxed text-fg/85 md:text-lg">
            Not a chatbot. A chamber. Nations speaking for themselves in language, in data, in
            the machines that will outlive us.
          </p>
          <div className="hero-rise hero-rise-4 mt-10 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link to="/voice">
                Enter the chamber
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link to="/plan">The plan</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 md:px-10 md:py-28">
        <p className="text-xs font-medium uppercase tracking-[0.24em] text-muted">Manifesto</p>
        <blockquote className="mt-6 max-w-3xl font-display text-display font-medium leading-snug tracking-[-0.02em]">
          Sovereign AI is the right of a people to govern the intelligence built from their
          knowledge, their language, and their land, and to refuse the rest.
        </blockquote>
        <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted">
          There is no single Native voice. There are nations. This chamber exists so each can
          speak in its own name. Not as a dataset. Not as a mascot. Not as a prompt.
        </p>
      </section>

      <section className="border-y border-border">
        <div className="mx-auto grid max-w-6xl md:grid-cols-2">
          {PILLARS.map((p) => (
            <Link
              key={p.href}
              to={p.href}
              className="group flex h-full min-h-64 flex-col justify-between gap-10 border-border p-6 transition-colors duration-200 hover:bg-surface md:p-10 md:even:border-l md:[&:nth-child(-n+4)]:border-b"
            >
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-muted">{p.kicker}</p>
                <h2 className="mt-3 font-display text-title font-medium">{p.title}</h2>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">{p.body}</p>
              </div>
              <span className="inline-flex items-center gap-2 text-sm text-fg">
                Open
                <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="relative isolate overflow-hidden">
        <img
          src="/images/chamber.jpg"
          alt="Moonlight in an empty contemporary council chamber"
          className="absolute inset-0 size-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-bg/70" />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-[1.1fr_0.9fr] md:px-10 md:py-28">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-muted">
              Seven laws
            </p>
            <h2 className="mt-4 font-display text-display font-medium tracking-[-0.02em]">
              Intelligence that answers to the unborn.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">
              The doctrine is short on purpose. A moonshot that cannot be remembered cannot be
              kept.
            </p>
            <Button asChild variant="secondary" className="mt-8">
              <Link to="/doctrine">
                Full doctrine
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
          <ol className="flex flex-col gap-6">
            {LAWS.slice(0, 3).map((law) => (
              <li key={law.n} className="border-t border-border pt-5">
                <p className="text-xs tabular-nums text-accent">{law.n}</p>
                <h3 className="mt-1 font-display text-xl font-medium">{law.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{law.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 md:px-10 md:py-28">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <img
            src="/images/dawn.jpg"
            alt="First light over prairie and mountains"
            className="aspect-[3/2] w-full rounded-xl object-cover"
          />
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-muted">
              Become the voice
            </p>
            <h2 className="mt-4 font-display text-display font-medium tracking-[-0.02em]">
              Walk in with language that is yours.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-muted">
              The Voice Chamber drafts and speaks. The Journal scouts what is now possible. The
              Shield decides what may enter. The Plan and the Moonshot are the ninety days and
              the decade of infrastructure.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link to="/voice">
                  Open the Voice Chamber
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link to="/shield">Open the Shield</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
