interface WordmarkProps {
  tone?: "light" | "dark";
  size?: "sm" | "md" | "lg";
}

/**
 * Wordmark tipografico provvisorio per Localino Bistrot.
 * Da sostituire con il logo ufficiale in `public/logo/` una volta fornito dal titolare.
 */
export function Wordmark({ tone = "dark", size = "md" }: WordmarkProps) {
  const colorClass = tone === "light" ? "text-white" : "text-espresso";
  const subColorClass = tone === "light" ? "text-cream/70" : "text-espresso-muted";

  const titleSize =
    size === "sm"
      ? "text-[1.45rem]"
      : size === "lg"
        ? "text-4xl"
        : "text-[1.7rem]";

  return (
    <span className={`inline-flex flex-col leading-none select-none ${colorClass}`}>
      <span className={`font-serif font-medium tracking-[0.01em] ${titleSize}`}>
        Localino
      </span>
      <span
        className={`mt-1 text-[0.6rem] font-medium uppercase tracking-[0.3em] ${subColorClass}`}
      >
        Bistrot
      </span>
    </span>
  );
}
