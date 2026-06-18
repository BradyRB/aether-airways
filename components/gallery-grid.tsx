import Image from "next/image";

export function GalleryGrid({
  images
}: {
  images: Array<{ image: string; alt: string }>;
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {images.map((item, index) => (
        <div
          key={`${item.alt}-${index}`}
          className="relative aspect-[4/5] overflow-hidden rounded-lg bg-porcelain sm:aspect-[3/4]"
        >
          <Image
            src={item.image}
            alt={item.alt}
            fill
            sizes="(min-width: 768px) 33vw, 100vw"
            className="object-cover"
          />
        </div>
      ))}
    </div>
  );
}
