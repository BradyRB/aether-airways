import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, CalendarDays, Clock } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { CtaSection } from "@/components/cta-section";
import { GalleryGrid } from "@/components/gallery-grid";
import { HeroReveal, Reveal, Stagger, StaggerItem } from "@/components/motion-primitives";
import { SectionHeading } from "@/components/section-heading";
import { destinations } from "@/lib/data";
import { createMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/utils";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return destinations.map((destination) => ({
    slug: destination.slug
  }));
}

export async function generateMetadata({
  params
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const destination = destinations.find((item) => item.slug === slug);

  if (!destination) {
    return createMetadata({
      title: "Destination Not Found | Aether Airways",
      path: "/destinations"
    });
  }

  return createMetadata({
    title: `${destination.name}, ${destination.country} | Aether Airways`,
    description: destination.longDescription,
    path: `/destinations/${destination.slug}`
  });
}

export default async function DestinationDetailsPage({ params }: PageProps) {
  const { slug } = await params;
  const destination = destinations.find((item) => item.slug === slug);

  if (!destination) {
    notFound();
  }

  const schema = {
    "@context": "https://schema.org",
    "@type": "TouristDestination",
    name: `${destination.name}, ${destination.country}`,
    description: destination.longDescription,
    image: destination.image,
    url: absoluteUrl(`/destinations/${destination.slug}`)
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <section className="relative min-h-[72vh] overflow-hidden bg-graphite text-white">
        <Image
          src={destination.image}
          alt={destination.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-graphite via-graphite/35 to-graphite/10" />
        <div className="container relative flex min-h-[72vh] items-end pb-14 pt-28">
          <HeroReveal className="max-w-4xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-300">
              {destination.country}
            </p>
            <h1 className="mt-4 font-serif text-6xl font-medium leading-none sm:text-7xl lg:text-8xl">
              {destination.name}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/80">
              {destination.longDescription}
            </p>
          </HeroReveal>
        </div>
      </section>

      <section className="border-b border-border bg-white/60 py-8">
        <Stagger className="container grid gap-5 sm:grid-cols-3">
          <StaggerItem className="flex items-center gap-3">
            <Clock className="h-5 w-5 text-gold-700" aria-hidden="true" />
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                Flight time
              </p>
              <p className="font-medium text-graphite">{destination.flightTime}</p>
            </div>
          </StaggerItem>
          <StaggerItem className="flex items-center gap-3">
            <CalendarDays className="h-5 w-5 text-gold-700" aria-hidden="true" />
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                Best season
              </p>
              <p className="font-medium text-graphite">{destination.season}</p>
            </div>
          </StaggerItem>
          <StaggerItem className="flex items-center gap-3">
            <ArrowRight className="h-5 w-5 text-gold-700" aria-hidden="true" />
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                Concierge style
              </p>
              <p className="font-medium text-graphite">Private, paced, personal</p>
            </div>
          </StaggerItem>
        </Stagger>
      </section>

      <section className="aether-section">
        <div className="container grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <SectionHeading
              eyebrow="Overview"
              title={destination.eyebrow}
              description={destination.longDescription}
            />
            <ButtonLink
              href={`/booking?destination=${destination.slug}`}
              className="mt-8"
            >
              Plan This Journey
            </ButtonLink>
          </Reveal>
          <Stagger className="grid gap-4 sm:grid-cols-3">
            {destination.highlights.map((highlight) => (
              <StaggerItem key={highlight} className="rounded-lg border border-border bg-white p-5 shadow-soft transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-gold">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-700">
                  Highlight
                </p>
                <h2 className="mt-3 font-serif text-2xl text-graphite">
                  {highlight}
                </h2>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="bg-white/55 py-16 sm:py-20 lg:py-28">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="Travel experiences"
              title="Moments selected for atmosphere, access, and memory."
            />
          </Reveal>
          <Stagger className="mt-10 grid gap-6 md:grid-cols-3">
            {destination.experiences.map((experience) => (
              <StaggerItem key={experience.title} className="border-t border-border pt-6">
                <experience.icon
                  className="h-6 w-6 text-gold-700"
                  aria-hidden="true"
                />
                <h2 className="mt-5 font-serif text-3xl text-graphite">
                  {experience.title}
                </h2>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {experience.description}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="aether-section">
        <div className="container">
          <Reveal>
            <SectionHeading eyebrow="Gallery" title={`A quieter view of ${destination.name}.`} />
          </Reveal>
          <Reveal className="mt-10" variant="scale">
            <GalleryGrid images={destination.gallery} />
          </Reveal>
        </div>
      </section>

      <section className="bg-white/55 py-16 sm:py-20 lg:py-28">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="Recommended itineraries"
              title="Two ways to arrive with intention."
            />
          </Reveal>
          <Stagger className="mt-10 grid gap-6 md:grid-cols-2">
            {destination.itineraries.map((itinerary) => (
              <StaggerItem key={itinerary.title} className="rounded-lg border border-border bg-ivory p-6 shadow-soft transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-gold">
                <p className="aether-kicker">{itinerary.duration}</p>
                <h2 className="mt-3 font-serif text-3xl text-graphite">
                  {itinerary.title}
                </h2>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {itinerary.description}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CtaSection
        title={`Let Aether compose ${destination.name} around you.`}
        description="Choose your cabin, dates, and travel rhythm. A private concierge will shape the rest."
        href={`/booking?destination=${destination.slug}`}
        label="Request This Journey"
      />
    </>
  );
}
