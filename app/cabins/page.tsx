import Image from "next/image";
import { CtaSection } from "@/components/cta-section";
import { ImagePanel } from "@/components/image-panel";
import { HeroReveal, Reveal, Stagger, StaggerItem } from "@/components/motion-primitives";
import { SectionHeading } from "@/components/section-heading";
import { cabins, loungeImage } from "@/lib/data";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Cabin Experience | Aether Airways",
  description:
    "Explore Aether Airways First Class, Business Class, and Premium Economy cabins designed around calm, privacy, and refined long-haul comfort.",
  path: "/cabins"
});

export default function CabinsPage() {
  return (
    <>
      <section className="bg-aether-radial py-16 sm:py-20 lg:py-28">
        <div className="container grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <HeroReveal className="min-w-0">
            <p className="aether-kicker">Cabin experience</p>
            <h1 className="mt-5 font-serif text-4xl font-medium leading-tight text-graphite sm:text-7xl">
              <span className="block">A quieter way</span>
              <span className="block">to cross the world.</span>
            </h1>
            <p className="mt-6 max-w-[19rem] text-base leading-7 text-muted-foreground sm:max-w-xl sm:text-lg sm:leading-8">
              Aether cabins are built around proportion, privacy, material
              warmth, and the rare luxury of being left to your own rhythm.
            </p>
          </HeroReveal>
          <HeroReveal delay={0.12}>
            <ImagePanel
              src={loungeImage}
              alt="Refined premium cabin interior with warm daylight"
              priority
              className="aspect-[4/5] lg:aspect-[16/12]"
              sizes="(min-width: 1024px) 55vw, 100vw"
            />
          </HeroReveal>
        </div>
      </section>

      <section className="aether-section">
        <div className="container space-y-16 lg:space-y-24">
          {cabins.map((cabin, index) => (
            <Reveal key={cabin.name}>
              <article
                id={cabin.slug}
                className="grid gap-8 lg:grid-cols-2 lg:items-center"
              >
              <div className={index % 2 === 1 ? "lg:order-2" : undefined}>
                <p className="aether-kicker">{cabin.name}</p>
                <h2 className="mt-4 font-serif text-4xl font-medium leading-tight text-graphite sm:text-5xl">
                  {cabin.kicker}
                </h2>
                <p className="mt-5 text-base leading-7 text-muted-foreground">
                  {cabin.description}
                </p>
                <Stagger className="mt-8 grid gap-3 sm:grid-cols-3">
                  {cabin.details.map((detail) => (
                    <StaggerItem key={detail} className="rounded-lg border border-border bg-white p-4 transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-soft">
                      <p className="text-sm font-semibold text-graphite">
                        {detail}
                      </p>
                    </StaggerItem>
                  ))}
                </Stagger>
              </div>
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-porcelain shadow-soft lg:aspect-[5/6]">
                <Image
                  src={cabin.image}
                  alt={cabin.alt}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover transition duration-1000 ease-out hover:scale-[1.035]"
                />
              </div>
            </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-white/55 py-16 sm:py-20 lg:py-28">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="Service philosophy"
              title="Every cabin shares one service language."
              description="Aether service is observant without crowding the moment: precise meal timing, pre-set rest preferences, considered lighting, and crews trained to protect quiet."
            />
          </Reveal>
          <Stagger className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              ["Dine When Ready", "Restaurant-led menus available when your body clock asks for them."],
              ["Rest by Design", "Lighting, bedding, and cabin temperature tuned for long-haul recovery."],
              ["Privacy First", "Service cues and suite details designed to reduce interruptions."]
            ].map(([title, description]) => (
              <StaggerItem key={title} className="border-t border-border pt-6">
                <h2 className="font-serif text-3xl text-graphite">{title}</h2>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {description}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CtaSection
        title="Choose the cabin that matches your rhythm."
        description="Aether Concierge can recommend the right suite, service timing, and arrival flow for your journey."
      />
    </>
  );
}
