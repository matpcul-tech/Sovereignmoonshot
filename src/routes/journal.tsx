import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Copy, LoaderCircle, Printer } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { compileDesk, getDesk, type DeskBriefing } from "@/lib/desk";

export const Route = createFileRoute("/journal")({ component: JournalPage });

function formatEdition(day: string) {
  return new Date(`${day}T12:00:00Z`).toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

function volumeOf(day: string) {
  const d = new Date(`${day}T12:00:00Z`);
  const start = Date.UTC(d.getUTCFullYear(), 0, 0);
  const doy = Math.floor((d.getTime() - start) / 86400000);
  return `Vol. ${d.getUTCFullYear()}.${String(doy).padStart(3, "0")}`;
}

function reportText(b: DeskBriefing) {
  const articles = b.items.map((item, i) =>
    [
      `${String(i + 1).padStart(2, "0")} · ${item.benefit.toUpperCase()}`,
      item.title,
      "",
      item.news,
      "",
      "Why it matters",
      item.why,
      "",
      item.source,
      item.url,
    ].join("\n"),
  );
  return [
    "SOVEREIGN MOONSHOT",
    "The Abundance Report",
    `${formatEdition(b.day)} · ${volumeOf(b.day)}`,
    "",
    b.lede,
    "",
    articles.join("\n\n"),
    b.moonshot ? `\nToday's moonshot\n${b.moonshot}` : "",
    b.horizon ? `\nOn the horizon\n${b.horizon}` : "",
  ].join("\n");
}

function postText(b: DeskBriefing) {
  const articles = b.items.map(
    (item, i) => `${i + 1}. ${item.title}\n${item.news}\nWhy it matters. ${item.why}`,
  );
  return [
    `Sovereign Moonshot. ${formatEdition(b.day)}.`,
    b.lede,
    "",
    articles.join("\n\n"),
    b.moonshot ? `\nToday's moonshot. ${b.moonshot}` : "",
  ].join("\n");
}

function JournalPage() {
  const [briefing, setBriefing] = useState<DeskBriefing | null>(null);
  const [compiling, setCompiling] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<"report" | "post" | null>(null);

  useEffect(() => {
    let alive = true;
    getDesk()
      .then((res) => {
        if (!alive) return;
        if (res.ok) {
          if (res.briefing) setBriefing(res.briefing);
        } else setError(res.error);
      })
      .catch(() => {
        if (alive) setError("The archive could not be opened.");
      });
    return () => {
      alive = false;
    };
  }, []);

  async function onCompile() {
    setError(null);
    setCompiling(true);
    try {
      const res = await compileDesk();
      if (!res.ok) {
        setError(res.error);
        return;
      }
      setBriefing(res.briefing);
    } catch {
      setError("The press could not be reached.");
    } finally {
      setCompiling(false);
    }
  }

  async function copy(kind: "report" | "post") {
    if (!briefing) return;
    const text = kind === "report" ? reportText(briefing) : postText(briefing);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(kind);
      window.setTimeout(() => setCopied(null), 2000);
    } catch {
      setError("The copy did not take. Select the edition and copy by hand.");
    }
  }

  return (
    <article className="mx-auto max-w-3xl px-5 pb-24 pt-10 md:px-10 md:pt-16">
      <header className="border-y-2 border-fg/20 py-8 text-center">
        <p className="text-xs font-medium uppercase tracking-[0.32em] text-muted">
          Moonshot press
        </p>
        <h1 className="mt-3 font-display text-display font-medium tracking-[-0.03em]">
          The Abundance Report
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-muted">
          What is now possible for life and sovereignty. Firsts. Working tools. Nations governing
          their own machines.
        </p>
      </header>

      {!briefing ? (
        <div className="mt-12 flex flex-col items-center gap-6 text-center">
          <p className="max-w-md font-display text-2xl font-medium leading-snug">
            Today's edition is not on the press yet.
          </p>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            One search of the live web. A positive report a government can use this week.
          </p>
          <Button type="button" size="lg" onClick={onCompile} disabled={compiling}>
            {compiling ? (
              <>
                <LoaderCircle className="size-4 animate-spin" />
                Printing
              </>
            ) : (
              "Put today's edition on the press"
            )}
          </Button>
          {error ? <p className="text-sm text-muted">{error}</p> : null}
        </div>
      ) : (
        <>
          <Edition briefing={briefing} />
          <div className="no-print mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button type="button" size="lg" onClick={() => void copy("report")}>
              <Copy className="size-4" />
              {copied === "report" ? "Copied" : "Copy the report"}
            </Button>
            <Button type="button" size="lg" variant="secondary" onClick={() => void copy("post")}>
              <Copy className="size-4" />
              {copied === "post" ? "Copied" : "Copy a short post"}
            </Button>
            <Button type="button" size="lg" variant="secondary" onClick={() => window.print()}>
              <Printer className="size-4" />
              Print on paper
            </Button>
          </div>
        </>
      )}

      {briefing && error ? <p className="mt-6 text-sm text-muted">{error}</p> : null}

      <div className="no-print mt-16 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <Button asChild size="lg">
          <Link to="/voice">
            Draft from this edition
            <ArrowRight className="size-4" />
          </Link>
        </Button>
        <Button asChild size="lg" variant="secondary">
          <Link to="/shield">Run a story through the Shield</Link>
        </Button>
      </div>
    </article>
  );
}

function Edition({ briefing }: { briefing: DeskBriefing }) {
  return (
    <div className="mt-10">
      <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-border pb-4 text-xs uppercase tracking-[0.18em] text-muted">
        <span>{formatEdition(briefing.day)}</span>
        <span className="tabular-nums text-accent">{volumeOf(briefing.day)}</span>
      </div>

      <p className="mt-8 font-display text-title font-medium leading-snug">{briefing.lede}</p>

      <ol className="mt-12">
        {briefing.items.map((item, i) => (
          <li key={item.url} className="border-t border-border py-10">
            <p className="text-xs uppercase tracking-[0.2em] text-accent">
              {String(i + 1).padStart(2, "0")} · {item.benefit}
            </p>
            <h2 className="mt-3 font-display text-2xl font-medium leading-snug md:text-title">
              <a
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="underline-offset-4 hover:underline"
              >
                {item.title}
              </a>
            </h2>
            <p className="mt-4 text-sm leading-relaxed md:text-base">{item.news}</p>
            <div className="mt-5 rounded-xl bg-surface p-5 shadow-[var(--shadow-border)]">
              <p className="text-xs uppercase tracking-[0.18em] text-accent">Why it matters</p>
              <p className="mt-2 text-sm leading-relaxed">{item.why}</p>
            </div>
            <p className="mt-4 text-xs text-subtle">{item.source}</p>
          </li>
        ))}
      </ol>

      <div className="mt-4 grid gap-6">
        {briefing.moonshot ? (
          <div className="rounded-2xl bg-surface p-6 shadow-[var(--shadow-border)] md:p-8">
            <p className="text-xs uppercase tracking-[0.18em] text-accent">Today's moonshot</p>
            <p className="mt-3 font-display text-title font-medium leading-snug">
              {briefing.moonshot}
            </p>
          </div>
        ) : null}
        {briefing.horizon ? (
          <div className="rounded-xl bg-surface p-6 shadow-[var(--shadow-border)]">
            <p className="text-xs uppercase tracking-[0.18em] text-accent">On the horizon</p>
            <p className="mt-3 text-sm leading-relaxed">{briefing.horizon}</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
