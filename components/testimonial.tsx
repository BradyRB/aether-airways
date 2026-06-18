export function Testimonial({
  quote,
  author,
  title
}: {
  quote: string;
  author: string;
  title: string;
}) {
  return (
    <figure className="border-l border-gold-300 pl-6">
      <blockquote className="font-serif text-2xl font-medium leading-snug text-graphite sm:text-3xl">
        &ldquo;{quote}&rdquo;
      </blockquote>
      <figcaption className="mt-5 text-sm text-muted-foreground">
        <span className="font-semibold text-graphite">{author}</span>
        <span aria-hidden="true"> / </span>
        {title}
      </figcaption>
    </figure>
  );
}
