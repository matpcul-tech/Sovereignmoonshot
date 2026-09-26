import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const LINKS = [
  { to: "/plan", label: "Plan" },
  { to: "/journal", label: "Journal" },
  { to: "/shield", label: "Shield" },
  { to: "/moonshot", label: "Moonshot" },
  { to: "/doctrine", label: "Doctrine" },
] as const;

function Mark() {
  return (
    <span className="relative grid size-7 place-items-center" aria-hidden="true">
      <span className="size-[18px] rounded-full bg-fg" />
      <span className="absolute size-[18px] translate-x-1.5 rounded-full bg-bg" />
    </span>
  );
}

export function SiteChrome({ children }: { children: ReactNode }) {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);
  const isHome = path === "/";

  return (
    <div className="min-h-dvh bg-bg text-fg">
      <header
        className={cn(
          "z-40 flex items-center justify-between gap-4 px-5 py-4 md:px-10 print:hidden",
          isHome ? "absolute inset-x-0 top-0" : "sticky top-0 border-b border-border bg-bg/90 backdrop-blur-sm",
        )}
      >
        <Link to="/" className="flex items-center gap-2.5 text-fg" onClick={() => setOpen(false)}>
          <Mark />
          <span className="font-display text-lg tracking-wide">Sovereign</span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {LINKS.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={cn(
                "text-sm tracking-wide transition-opacity duration-150",
                path === l.to ? "text-fg" : "text-muted hover:text-fg",
              )}
            >
              {l.label}
            </Link>
          ))}
          <Button asChild size="sm" variant={isHome ? "primary" : "accent"}>
            <Link to="/voice">Enter the chamber</Link>
          </Button>
        </nav>

        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </Button>
      </header>

      {open ? (
        <div className="fixed inset-0 z-50 bg-bg lg:hidden">
          <div className="flex items-center justify-between px-5 py-4">
            <Link to="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
              <Mark />
              <span className="font-display text-lg tracking-wide">Sovereign</span>
            </Link>
            <Button variant="ghost" size="icon" aria-label="Close menu" onClick={() => setOpen(false)}>
              <X className="size-5" />
            </Button>
          </div>
          <nav className="flex flex-col gap-2 px-5 pt-8">
            {LINKS.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="border-b border-border py-4 font-display text-3xl"
              >
                {l.label}
              </Link>
            ))}
            <Button asChild size="lg" className="mt-8">
              <Link to="/voice" onClick={() => setOpen(false)}>
                Enter the chamber
              </Link>
            </Button>
          </nav>
        </div>
      ) : null}

      <main>{children}</main>

      <footer className="border-t border-border px-5 py-10 print:hidden md:px-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-2xl">Sovereign</p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
              The moonshot of the tribal nations. A chamber, not a mascot. CARE (GIDA) and OCAP®
              (FNIGC) are cited as distinct Indigenous-led standards, not as decoration.
            </p>
          </div>
          <p className="text-xs text-subtle">Voice of Sovereign AI · 2026</p>
        </div>
      </footer>
    </div>
  );
}
