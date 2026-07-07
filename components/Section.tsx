import { cn } from "@/lib/utils";

export function Section({
  id,
  eyebrow,
  title,
  children,
  className
}: {
  id: string;
  eyebrow?: string;
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("mx-auto w-full max-w-7xl px-5 py-20 sm:px-8", className)}>
      <div className="mb-10 max-w-3xl">
        {eyebrow ? <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-aqua">{eyebrow}</p> : null}
        <h2 className="font-display text-3xl font-semibold text-white light:text-ink sm:text-5xl">{title}</h2>
      </div>
      {children}
    </section>
  );
}
