import { site } from "@/lib/data";

export function Footer() {
  const left = site.footer.left.replace("{year}", String(new Date().getFullYear()));

  return (
    <footer className="border-t border-ink">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-[11px] uppercase tracking-wider text-ink-soft">
          {left}
        </p>
        <p className="font-mono text-[11px] uppercase tracking-wider text-ink-faint">
          {site.footer.center}
        </p>
        <p className="font-mono text-[11px] uppercase tracking-wider text-ink-soft">
          {site.footer.right}
        </p>
      </div>
    </footer>
  );
}
