import clsx from "clsx";

interface LogoProps {
  className?: string;
  /** "full" — tam vordmark (diggiart + Baku.); "mark" — kompakt işarə (d.) */
  variant?: "full" | "mark";
  tone?: "ink" | "cream";
}

/**
 * Diggiart vordmarkı: "diggiart" kursiv serif + "Baku." qalın sans, iki
 * sətirli lockup. Ölçü valideynin font-size-ından (em-əsaslı) miras alınır.
 */
export function Logo({ className, variant = "full", tone = "ink" }: LogoProps) {
  const color = tone === "cream" ? "text-cream" : "text-ink";

  if (variant === "mark") {
    return (
      <span
        className={clsx(
          "flex aspect-square items-center justify-center rounded-[28%] bg-ink font-serif text-[0.55em] italic text-cream",
          className,
        )}
        style={{ width: "1.8em" }}
        aria-hidden="true"
      >
        d.
      </span>
    );
  }

  return (
    <span className={clsx("inline-flex flex-col leading-[0.85]", color, className)}>
      <span className="font-serif text-[1em] italic tracking-wide">diggiart</span>
      <span className="self-end font-sans text-[0.82em] font-extrabold tracking-tight">
        Baku.
      </span>
    </span>
  );
}
