import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion-primitives";
import { ButtonLink } from "@/components/ui/button";

export function CtaSection({
  eyebrow = "Begin with intention",
  title = "A journey composed around the way you want to arrive.",
  description = "From cabin selection to arrival rituals, Aether Concierge shapes every detail with calm precision.",
  href = "/booking",
  label = "Book a Journey"
}: {
  eyebrow?: string;
  title?: string;
  description?: string;
  href?: string;
  label?: string;
}) {
  return (
    <section className="aether-section">
      <div className="container">
        <Reveal variant="scale">
          <div className="relative overflow-hidden rounded-lg bg-graphite px-6 py-14 text-ivory shadow-gold transition-transform duration-500 ease-out hover:-translate-y-1 sm:px-10 lg:px-16 lg:py-20">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(212,181,116,0.28),transparent_32%),linear-gradient(135deg,rgba(255,255,255,0.10),transparent_45%)]" />
            <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-300">
                  {eyebrow}
                </p>
                <h2 className="mt-4 font-serif text-4xl font-medium leading-tight sm:text-5xl lg:text-6xl">
                  {title}
                </h2>
                <p className="mt-5 max-w-2xl text-base leading-7 text-ivory/72">
                  {description}
                </p>
              </div>
              <ButtonLink href={href} variant="secondary" size="lg">
                {label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
