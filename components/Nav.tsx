"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/data";
import { ThemeToggle } from "./ThemeToggle";

function LiveClock() {
  const [time, setTime] = useState<string>("");
  useEffect(() => {
    const fmt = () =>
      new Intl.DateTimeFormat("en-CA", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
        timeZone: site.clock.timezone,
      }).format(new Date());
    setTime(fmt());
    const id = setInterval(() => setTime(fmt()), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="font-mono text-[11px] tabular-nums tracking-tight text-ink-soft">
      {time || "--:--:--"} {site.clock.label}
    </span>
  );
}

export function Nav() {
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > 140 && y > last);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b border-rule bg-paper/85 backdrop-blur-sm transition-transform duration-500 ease-editorial ${
        hidden ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <a href="#top" className="group flex items-baseline gap-2">
          <span className="font-display text-lg font-semibold italic leading-none">
            {site.brand}
          </span>
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {site.nav.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group flex items-baseline gap-1.5 font-mono text-[12px] tracking-tight text-ink transition-colors hover:text-signal"
            >
              <span className="text-[9px] text-ink-faint">{l.n}</span>
              <span className="link-underline">{l.label}</span>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden sm:block">
            <LiveClock />
          </span>
          <a
            href={site.resume.href}
            download
            className="group hidden items-center gap-1.5 font-mono text-[12px] uppercase tracking-tight text-ink transition-colors hover:text-signal sm:inline-flex"
          >
            <span className="link-underline">{site.resume.label}</span>
            <span className="transition-transform group-hover:translate-y-0.5">↓</span>
          </a>
          <ThemeToggle />
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className="font-mono text-[12px] uppercase tracking-widest text-ink md:hidden"
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {/* Mobile sheet */}
      {menuOpen && (
        <nav className="border-t border-rule bg-paper px-6 py-4 md:hidden">
          <ul className="flex flex-col divide-y divide-rule">
            {site.nav.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-baseline justify-between py-3"
                >
                  <span className="font-display text-2xl">{l.label}</span>
                  <span className="font-mono text-[11px] text-ink-faint">
                    {l.n}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <a
            href={site.resume.href}
            download
            onClick={() => setMenuOpen(false)}
            className="mt-3 flex items-baseline justify-between border-t border-rule pt-3"
          >
            <span className="font-display text-2xl">{site.resume.label}</span>
            <span className="font-mono text-[12px] text-ink-faint">↓ PDF</span>
          </a>
          <div className="mt-3 flex items-center justify-between">
            <LiveClock />
            <span className="mono-label">{site.masthead.center}</span>
          </div>
        </nav>
      )}
    </header>
  );
}
