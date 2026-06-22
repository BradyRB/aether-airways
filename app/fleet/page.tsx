import Image from "next/image";
import { Plane, Wind, Zap } from "lucide-react";
import { CtaSection } from "@/components/cta-section";
import { GalleryGrid } from "@/components/gallery-grid";
import { HeroReveal, Reveal, Stagger, StaggerItem } from "@/components/motion-primitives";
import { SectionHeading } from "@/components/section-heading";
import { fleet, fleetHeroImage, heroImage, loungeImage } from "@/lib/data";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Fleet Showcase | Aether Airways",
  description:
    "Discover the Aether Airways modern wide-body fleet, selected for cabin comfort, long-haul range, and refined travel experiences.",
  path: "/fleet"
});

const engineeringPriorities = [
  {
    icon: Wind,
    title: "Cabin Air",
    description: "Higher humidity and cleaner airflow support long-haul comfort."
  },
  {
    icon: Zap,
    title: "Quiet Power",
    description: "Lower cabin noise keeps work, rest, and service more composed."
  },
  {
    icon: Plane,
    title: "Global Reach",
    description: "Long-haul range links the collection without unnecessary stops."
  }
];

export default function FleetPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-graphite py-16 text-white sm:py-20 lg:py-28">
        <Image
          src={fleetHeroImage}
          alt="Modern wide-body aircraft flying through bright sky"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-graphite via-graphite/80 to-graphite/20" />
        <HeroReveal className="container relative min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-300">
            Fleet showcase
          </p>
          <h1 className="mt-5 max-w-4xl font-serif text-4xl font-medium leading-tight sm:text-7xl">
            <span className="block">Modern aircraft,</span>
            <span className="block">selected for quiet luxury.</span>
          </h1>
          <p className="mt-6 max-w-[19rem] text-base leading-7 text-white/78 sm:max-w-2xl sm:text-lg sm:leading-8">
            Aether&apos;s fleet focuses on long-haul range, lower cabin noise,
            cleaner air, generous windows, and smoother transitions between
            sleep, work, and arrival.
          </p>
        </HeroReveal>
      </section>

      <section className="aether-section">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="Aircraft"
              title="A precise fleet for extraordinary routes."
            />
          </Reveal>
          <Stagger className="mt-10 grid gap-6 lg:grid-cols-3">
            {fleet.map((aircraft) => (
              <StaggerItem key={aircraft.name}>
              <article className="overflow-hidden rounded-lg bg-white shadow-soft transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-gold">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={aircraft.image}
                    alt={`${aircraft.aircraft} aircraft view`}
                    fill
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    className="object-cover transition duration-1000 ease-out hover:scale-[1.04]"
                  />
                </div>
                <div className="p-6">
                  <p className="aether-kicker">{aircraft.aircraft}</p>
                  <h2 className="mt-3 font-serif text-4xl text-graphite">
                    {aircraft.name}
                  </h2>
                  <p className="mt-4 text-sm leading-6 text-muted-foreground">
                    {aircraft.description}
                  </p>
                  <dl className="mt-6 grid gap-4 text-sm">
                    <div className="flex justify-between gap-4 border-t border-border pt-3">
                      <dt className="text-muted-foreground">Range</dt>
                      <dd className="font-medium text-graphite">{aircraft.range}</dd>
                    </div>
                    <div className="flex justify-between gap-4 border-t border-border pt-3">
                      <dt className="text-muted-foreground">Cabins</dt>
                      <dd className="text-right font-medium text-graphite">
                        {aircraft.cabins}
                      </dd>
                    </div>
                  </dl>
                </div>
              </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="bg-white/55 py-16 sm:py-20 lg:py-28">
        <div className="container grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <Reveal>
            <SectionHeading
              eyebrow="Engineering priorities"
              title="Designed for the sensations passengers actually remember."
              description="The best aircraft decision is not always the loudest one. Aether chooses platforms that make long-haul travel feel quieter, cleaner, and easier to recover from."
            />
          </Reveal>
          <Stagger className="grid gap-5 sm:grid-cols-3">
            {engineeringPriorities.map((item) => (
              <StaggerItem key={item.title} className="rounded-lg border border-border bg-ivory p-5 transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-soft">
                <item.icon className="h-5 w-5 text-gold-700" aria-hidden="true" />
                <h2 className="mt-4 font-serif text-2xl text-graphite">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {item.description}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="aether-section">
        <div className="container">
          <Reveal>
            <SectionHeading eyebrow="Visual gallery" title="Aircraft, cabin, atmosphere." />
          </Reveal>
          <Reveal className="mt-10" variant="scale">
            <GalleryGrid
              images={[
                { image: fleetHeroImage, alt: "Aircraft in flight against bright sky" },
                { image: heroImage, alt: "Aircraft wing above soft clouds" },
                { image: loungeImage, alt: "Premium cabin interior detail" }
              ]}
            />
          </Reveal>
        </div>
      </section>

      <CtaSection
        title="Travel farther with less friction."
        description="Choose an Aether route and cabin, and let the aircraft become the quietest part of the experience."
      />
    </>
  );
}
