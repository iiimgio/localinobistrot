interface WordmarkProps {
  tone?: "light" | "dark";
  size?: "sm" | "md" | "lg";
}

/**
 * Wordmark tipografico temporaneo per Localino Bistrot.
 * Da sostituire con il file vettoriale del logo ufficiale in `public/logo/`
 * non appena fornito dal titolare.
 */
export function Wordmark({ tone = "dark", size = "md" }: WordmarkProps) {
  const colorClass = tone === "light" ? "text-white" : "text-espresso";
  const subColorClass = tone === "light" ? "text-cream/75" : "text-espresso-muted";

  const titleSize =
    size === "sm"
      ? "text-2xl"
      : size === "lg"
        ? "text-4xl sm:text-5xl"
        : "text-[1.75rem]";

  return (
    <span className={`inline-flex flex-col leading-none select-none ${colorClass}`}>
      <span className={`font-serif font-medium tracking-[0.02em] ${titleSize}`}>
        Localino
      </span>
      <span
        className={`mt-0.5 text-[0.6rem] font-medium uppercase tracking-[0.34em] ${subColorClass}`}
      >
        Bistrot · Ferrara
      </span>
    </span>
  );
}
