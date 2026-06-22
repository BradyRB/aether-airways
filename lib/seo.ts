import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/utils";

const defaultTitle = "Aether Airways | Elevating the Art of Travel";
const defaultDescription =
  "Aether Airways is a modern luxury airline crafting refined cabin experiences, extraordinary destinations, and cinematic global journeys.";

export function createMetadata({
  title = defaultTitle,
  description = defaultDescription,
  path = "/",
  image = "/opengraph-image"
}: {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
} = {}): Metadata {
  const url = absoluteUrl(path);

  return {
    title,
    description,
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1
      }
    },
    alternates: {
      canonical: url
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "Aether Airways",
      type: "website",
      images: [
        {
          url: absoluteUrl(image),
          width: 1200,
          height: 630,
          alt: "Aether Airways premium cabin above the clouds"
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [absoluteUrl(image)]
    }
  };
}

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["Organization", "Airline"],
  name: "Aether Airways",
  url: absoluteUrl(),
  slogan: "Elevating the Art of Travel.",
  logo: absoluteUrl("/opengraph-image"),
  sameAs: [
    "https://www.instagram.com/aetherairways",
    "https://www.linkedin.com/company/aether-airways"
  ],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "Concierge",
    email: "concierge@aetherairways.example",
    areaServed: "Worldwide"
  }
};
