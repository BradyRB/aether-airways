import { BookingForm } from "@/components/booking-form";
import { ImagePanel } from "@/components/image-panel";
import { HeroReveal, Reveal, Stagger, StaggerItem } from "@/components/motion-primitives";
import { SectionHeading } from "@/components/section-heading";
import { cabins, destinations, heroImage } from "@/lib/data";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Book a Journey | Aether Airways",
  description:
    "Request a refined Aether Airways journey with destination, dates, guests, and cabin preferences through an elegant simulated booking experience.",
  path: "/booking"
});

export default function BookingPage() {
  return (
    <>
      <section className="bg-aether-radial py-16 sm:py-20 lg:py-28">
        <div className="container grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <HeroReveal className="min-w-0">
            <p className="aether-kicker">Book a journey</p>
            <h1 className="mt-5 font-serif text-4xl font-medium leading-tight text-graphite sm:text-7xl">
              <span className="block">A simpler way</span>
              <span className="block">to begin.</span>
            </h1>
            <p className="mt-6 max-w-[19rem] text-base leading-7 text-muted-foreground sm:max-w-xl sm:text-lg sm:leading-8">
              Share the few details that matter. Aether Concierge will shape
              the cabin, route, arrival, and destination rhythm around you.
            </p>
          </HeroReveal>
          <HeroReveal delay={0.12}>
            <ImagePanel
              src={heroImage}
              alt="Aircraft wing above bright clouds"
              priority
              className="aspect-[4/5] lg:aspect-[16/12]"
              sizes="(min-width: 1024px) 55vw, 100vw"
            />
          </HeroReveal>
        </div>
      </section>

      <section className="aether-section">
        <div className="container grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">
          <Reveal>
            <SectionHeading
              eyebrow="Journey request"
              title="Elegant enough to stay out of the way."
              description="This front-end form validates the essentials, simulates a successful concierge request, and avoids the clutter of fare calendars or transactional booking portals."
            />
            <div className="mt-8 space-y-4 text-sm leading-6 text-muted-foreground">
              <p>
                Suggested destinations include {destinations.slice(0, 4).map((item) => item.name).join(", ")}.
              </p>
              <p>
                Cabin selections include {cabins.map((item) => item.name).join(", ")}.
              </p>
            </div>
          </Reveal>
          <Reveal variant="scale">
            <BookingForm />
          </Reveal>
        </div>
      </section>

      <section className="bg-white/55 py-16 sm:py-20 lg:py-28">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="What happens next"
              title="Aether Concierge prepares the journey."
            />
          </Reveal>
          <Stagger className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              ["01", "Route and cabin", "We match cabin, aircraft, and timing to the style of travel you prefer."],
              ["02", "Arrival design", "Transfers, hosts, hotels, and moments are composed into one calm sequence."],
              ["03", "Final itinerary", "Your private proposal arrives with options, refinements, and concierge notes."]
            ].map(([step, title, description]) => (
              <StaggerItem key={step} className="border-t border-border pt-6">
                <p className="text-sm font-semibold text-gold-700">{step}</p>
                <h2 className="mt-3 font-serif text-3xl text-graphite">{title}</h2>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {description}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  );
}
