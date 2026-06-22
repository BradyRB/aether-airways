import Image from "next/image";
import { CtaSection } from "@/components/cta-section";
import { DestinationCard } from "@/components/destination-card";
import { HeroReveal, Reveal, Stagger, StaggerItem } from "@/components/motion-primitives";
import { SectionHeading } from "@/components/section-heading";
import { destinations } from "@/lib/data";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Luxury Destinations | Aether Airways",
  description:
    "Explore Aether Airways' curated destination collection, from Kyoto and Paris to the Maldives, Santorini, Dubai, and New York.",
  path: "/destinations"
});

export default function DestinationsPage() {
  const featured = destinations[0];
  const supporting = destinations.slice(1, 3);

  return (
    <>
      <section className="bg-aether-radial py-16 sm:py-20 lg:py-28">
        <div className="container">
          <HeroReveal>
            <SectionHeading
              eyebrow="Destination collection"
              title="The world, edited for travelers who move with intention."
              description="Aether destinations are chosen for atmosphere and access: private gardens, exceptional rooms, rare dining, and arrivals that feel considered from runway to suite."
            />
          </HeroReveal>
        </div>
      </section>

      <section className="pb-16 sm:pb-20 lg:pb-28">
        <div className="container -mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal variant="scale">
            <article className="overflow-hidden rounded-lg bg-white shadow-soft transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-gold">
            <div className="relative aspect-[16/10] min-h-[360px]">
              <Image
                src={featured.image}
                alt={featured.alt}
                fill
                priority
                sizes="(min-width: 1024px) 65vw, 100vw"
                className="object-cover transition duration-1000 ease-out hover:scale-[1.025]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-graphite/70 via-graphite/10 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/78">
                  Featured arrival
                </p>
                <h2 className="mt-3 font-serif text-4xl font-medium sm:text-6xl">
                  {featured.name}, {featured.country}
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-7 text-white/82">
                  {featured.longDescription}
                </p>
              </div>
            </div>
            </article>
          </Reveal>

          <Stagger className="grid gap-6">
            {supporting.map((destination) => (
              <StaggerItem key={destination.slug}>
              <article className="grid overflow-hidden rounded-lg bg-white shadow-soft transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-gold sm:grid-cols-[0.9fr_1fr] lg:grid-cols-1">
                <div className="relative min-h-[220px]">
                  <Image
                    src={destination.image}
                    alt={destination.alt}
                    fill
                    sizes="(min-width: 1024px) 35vw, 100vw"
                    className="object-cover transition duration-1000 ease-out hover:scale-[1.035]"
                  />
                </div>
                <div className="p-5">
                  <p className="aether-kicker">{destination.country}</p>
                  <h3 className="mt-3 font-serif text-3xl text-graphite">
                    {destination.name}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    {destination.description}
                  </p>
                </div>
              </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="aether-section bg-white/55">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="Six signature escapes"
              title="Each place is curated for texture, privacy, and a sense of arrival."
              description="The collection balances cultural capitals, coastal stillness, architectural drama, and refined city energy."
            />
          </Reveal>
          <Stagger className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {destinations.map((destination, index) => (
              <StaggerItem key={destination.slug}>
                <DestinationCard
                  destination={destination}
                  priority={index < 3}
                />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="aether-section">
        <Stagger className="container grid gap-8 lg:grid-cols-3">
          {[
            ["Cultural Access", "Private openings, atelier visits, and guided rituals arranged beyond public schedules."],
            ["Room and Route", "Hotels, transfers, and cabin details coordinated into one calm sequence."],
            ["Seasonal Timing", "Journeys shaped around blossom, light, festivals, table culture, and weather."]
          ].map(([title, description]) => (
            <StaggerItem key={title} className="border-t border-border pt-6">
              <h2 className="font-serif text-3xl text-graphite">{title}</h2>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                {description}
              </p>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <CtaSection
        title="Choose the destination. Let Aether compose the journey."
        description="A private concierge can shape cabin, arrival, suite, and experience details around the atmosphere you want."
      />
    </>
  );
}
