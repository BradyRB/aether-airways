import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  ShieldCheck,
  Sparkles
} from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { CtaSection } from "@/components/cta-section";
import { DestinationCard } from "@/components/destination-card";
import { ImagePanel } from "@/components/image-panel";
import {
  FloatIn,
  HeroReveal,
  Reveal,
  Stagger,
  StaggerItem
} from "@/components/motion-primitives";
import { SectionHeading } from "@/components/section-heading";
import { Testimonial } from "@/components/testimonial";
import {
  cabins,
  destinations,
  fleet,
  heroImage,
  loungeImage,
  testimonials
} from "@/lib/data";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  path: "/"
});

const serviceNotes = [
  {
    title: "Concierge Before Takeoff",
    description:
      "Every journey begins with a human planning rhythm, from suite preferences to arrival rituals.",
    icon: Sparkles
  },
  {
    title: "Quiet Cabin Rituals",
    description:
      "Service appears only when it should, with dining, lighting, and rest paced around you.",
    icon: ShieldCheck
  },
  {
    title: "Seamless Arrival",
    description:
      "Private transfers and destination hosts make the final mile feel as considered as the flight.",
    icon: BadgeCheck
  }
];

export default function HomePage() {
  return (
    <>
      <section className="relative isolate min-h-[calc(100vh-5rem)] overflow-hidden bg-aether-radial">
        <div className="container grid min-h-[calc(100vh-5rem)] gap-10 py-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:py-16">
          <HeroReveal className="z-10 min-w-0 max-w-2xl">
            <p className="aether-kicker">Aether Airways</p>
            <h1 className="mt-5 max-w-full font-serif text-4xl font-medium leading-[0.98] text-graphite sm:text-7xl lg:text-8xl">
              <span className="block">Elevating the</span>
              <span className="block">Art of Travel.</span>
            </h1>
            <p className="mt-6 max-w-[19rem] text-base leading-7 text-muted-foreground sm:max-w-xl sm:text-lg sm:leading-8">
              A modern luxury airline for travelers who value privacy, serene
              cabins, exceptional service, and extraordinary global arrivals.
            </p>
            <div className="mt-8 flex max-w-full flex-col gap-3 sm:flex-row">
              <ButtonLink
                href="/destinations"
                size="lg"
                className="w-[calc(100vw-2rem)] max-w-full sm:w-auto"
              >
                Explore Destinations
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink
                href="/cabins"
                variant="outline"
                size="lg"
                className="w-[calc(100vw-2rem)] max-w-full sm:w-auto"
              >
                Cabin Experience
              </ButtonLink>
            </div>
          </HeroReveal>

          <div className="relative min-h-[520px] min-w-0 lg:min-h-[680px]">
            <FloatIn>
              <div className="absolute left-6 top-8 z-10 rounded-full border border-white/70 bg-white/72 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-graphite shadow-soft backdrop-blur">
                First Class Suite / Cloud Level
              </div>
              <div className="relative h-[520px] overflow-hidden rounded-lg shadow-soft lg:h-[680px]">
                <Image
                  src={heroImage}
                  alt="Aircraft wing above clouds in luminous morning light"
                  fill
                  priority
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  className="object-cover transition duration-1000 ease-out hover:scale-[1.02]"
                />
              </div>
              <div className="absolute -bottom-8 right-0 hidden w-72 rounded-lg bg-white/84 p-5 shadow-soft backdrop-blur transition-transform duration-500 ease-out hover:-translate-y-1 md:block">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-700">
                  Next Arrival
                </p>
                <p className="mt-2 font-serif text-3xl text-graphite">Kyoto</p>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Private gardens, kaiseki dining, and temple access arranged by
                  Aether Concierge.
                </p>
              </div>
            </FloatIn>
          </div>
        </div>
      </section>

      <section className="aether-section">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="Featured destinations"
              title="Global arrivals, composed like private invitations."
              description="Each route is shaped around atmosphere: where you land, who welcomes you, and how the city opens once the door closes behind you."
            />
          </Reveal>
          <Stagger className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {destinations.slice(0, 4).map((destination, index) => (
              <StaggerItem key={destination.slug}>
                <DestinationCard
                  destination={destination}
                  priority={index < 2}
                />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="bg-white/55 py-16 sm:py-20 lg:py-28">
        <div className="container grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <Reveal variant="scale">
            <ImagePanel
              src={cabins[0].image}
              alt={cabins[0].alt}
              className="aspect-[4/5] lg:aspect-[5/6]"
            />
          </Reveal>
          <Reveal>
            <SectionHeading
              eyebrow="Cabin experience"
              title="A cabin designed around calm, not spectacle."
              description="First Class, Business Class, and Premium Economy share one philosophy: more space, quieter service, refined materials, and fewer interruptions."
            />
            <Stagger className="mt-8 grid gap-4 sm:grid-cols-3">
              {cabins.map((cabin) => (
                <StaggerItem key={cabin.name}>
                  <Link
                    href="/cabins"
                    className="block rounded-lg border border-border bg-ivory p-5 transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-soft"
                  >
                    <cabin.icon className="h-5 w-5 text-gold-700" aria-hidden="true" />
                    <h3 className="mt-4 font-serif text-2xl text-graphite">
                      {cabin.name}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {cabin.kicker}
                    </p>
                  </Link>
                </StaggerItem>
              ))}
            </Stagger>
          </Reveal>
        </div>
      </section>

      <section className="aether-section">
        <div className="container grid gap-10 lg:grid-cols-[1fr_0.95fr] lg:items-center">
          <Reveal>
            <SectionHeading
              eyebrow="The Aether rhythm"
              title="Luxury is the absence of friction."
              description="The most memorable journeys rarely announce themselves. They unfold through timing, silence, service, and the feeling that every transition has already been considered."
            />
            <Stagger className="mt-8 space-y-6">
              {serviceNotes.map((note) => (
                <StaggerItem key={note.title} className="flex gap-4">
                  <div className="mt-1 flex h-10 w-10 flex-none items-center justify-center rounded-full bg-gold-50 text-gold-700">
                    <note.icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-graphite">
                      {note.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {note.description}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </Reveal>
          <Reveal variant="scale">
            <ImagePanel
              src={loungeImage}
              alt="Premium aircraft cabin interior with soft daylight"
              className="aspect-[4/5] lg:aspect-[5/6]"
            />
          </Reveal>
        </div>
      </section>

      <section className="bg-graphite py-16 text-ivory sm:py-20 lg:py-28">
        <div className="container">
          <Reveal className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-300">
                Fleet showcase
              </p>
              <h2 className="mt-4 font-serif text-4xl font-medium leading-tight sm:text-5xl lg:text-6xl">
                Aircraft selected for serenity at altitude.
              </h2>
            </div>
            <p className="max-w-2xl text-base leading-7 text-ivory/70">
              Aether&apos;s wide-body fleet prioritizes cleaner air, lower cabin
              noise, generous proportions, and long-haul comfort across every
              class of service.
            </p>
          </Reveal>
          <Stagger className="mt-10 grid gap-5 lg:grid-cols-3">
            {fleet.map((aircraft) => (
              <StaggerItem key={aircraft.name}>
                <article className="overflow-hidden rounded-lg border border-white/12 bg-white/[0.06] transition-all duration-500 ease-out hover:-translate-y-1 hover:bg-white/[0.09]">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={aircraft.image}
                      alt={`${aircraft.aircraft} in flight`}
                      fill
                      sizes="(min-width: 1024px) 33vw, 100vw"
                      className="object-cover transition duration-1000 ease-out hover:scale-[1.04]"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-serif text-3xl">{aircraft.name}</h3>
                    <p className="mt-1 text-sm text-gold-300">{aircraft.aircraft}</p>
                    <p className="mt-4 text-sm leading-6 text-ivory/68">
                      {aircraft.description}
                    </p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="aether-section">
        <Stagger className="container grid gap-8 lg:grid-cols-2">
          {testimonials.map((testimonial) => (
            <StaggerItem key={testimonial.author}>
              <Testimonial {...testimonial} />
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <CtaSection />
    </>
  );
}
