import { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function Section({
  id,
  number,
  kicker,
  title,
  intro,
  children,
  className = "",
}: {
  id: string;
  number?: string;
  kicker?: string;
  title?: string;
  intro?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`mx-auto w-full max-w-6xl scroll-mt-20 px-6 py-20 sm:py-28 ${className}`}
    >
      {(title || kicker) && (
        <Reveal>
          <div className="mb-12 border-t border-ink pt-4">
            <div className="flex items-baseline justify-between gap-4">
              <span className="mono-label text-ink">
                {kicker}
              </span>
              {number && (
                <span className="font-mono text-[12px] tabular-nums text-ink-faint">
                  § {number}
                </span>
              )}
            </div>
            {title && (
              <h2 className="mt-3 max-w-3xl font-display text-4xl font-medium leading-[0.95] tracking-mega text-ink sm:text-6xl">
                {title}
              </h2>
            )}
            {intro && (
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink-soft">
                {intro}
              </p>
            )}
          </div>
        </Reveal>
      )}
      {children}
    </section>
  );
}
