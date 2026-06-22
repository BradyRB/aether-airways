import Link from "next/link";
import { Stagger, StaggerItem } from "@/components/motion-primitives";
import { navItems } from "@/lib/data";

const footerLinks = [
  { label: "Concierge", href: "/booking" },
  { label: "Cabin Journal", href: "/cabins" },
  { label: "Fleet Notes", href: "/fleet" },
  { label: "Destination Collection", href: "/destinations" }
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-white/52">
      <Stagger className="container grid gap-10 py-12 lg:grid-cols-[1.2fr_1fr_1fr] lg:py-16">
        <StaggerItem>
          <div>
            <Link href="/" className="inline-flex items-center gap-3 transition-transform duration-300 hover:-translate-y-0.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-300 text-sm font-semibold text-gold-700">
                AA
              </span>
              <span className="font-serif text-2xl font-semibold text-graphite">
                Aether Airways
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-6 text-muted-foreground">
              Elevating the Art of Travel through refined cabins, extraordinary
              destinations, and quietly exacting service.
            </p>
          </div>
        </StaggerItem>
        <StaggerItem>
          <div>
            <h2 className="text-sm font-semibold text-graphite">Explore</h2>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition-colors duration-300 hover:text-graphite">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </StaggerItem>
        <StaggerItem>
          <div>
            <h2 className="text-sm font-semibold text-graphite">Aether Notes</h2>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              {footerLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition-colors duration-300 hover:text-graphite">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </StaggerItem>
      </Stagger>
      <div className="border-t border-border">
        <div className="container flex flex-col gap-3 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 Aether Airways. All rights reserved.</p>
          <p>Frontend-only luxury airline concept for portfolio use.</p>
        </div>
      </div>
    </footer>
  );
}
