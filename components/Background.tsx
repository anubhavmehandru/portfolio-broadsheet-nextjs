// Faint vertical column rules.
export function Background() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 mx-auto flex max-w-6xl justify-between px-6 opacity-[0.5]"
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="h-full w-px bg-rule/60" />
      ))}
    </div>
  );
}
