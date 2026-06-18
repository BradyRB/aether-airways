import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="aether-section">
      <div className="container max-w-2xl text-center">
        <p className="aether-kicker">Route not found</p>
        <h1 className="mt-4 font-serif text-5xl font-medium text-graphite">
          This journey is not on the route map.
        </h1>
        <p className="mt-5 text-base leading-7 text-muted-foreground">
          Return to the Aether experience and choose a destination, cabin, or
          private itinerary.
        </p>
        <ButtonLink href="/" className="mt-8">
          Back to Home
        </ButtonLink>
      </div>
    </section>
  );
}
