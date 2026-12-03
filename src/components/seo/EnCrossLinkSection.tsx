import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";
import type { EnCrossLinkItem } from "@/lib/seo/enCrossLinkMesh";

interface EnCrossLinkSectionProps {
  title?: string;
  subtitle?: string;
  links: EnCrossLinkItem[];
}

/**
 * Shared React Server Component rendering a bidirectional internal link mesh
 * across English healthcare routes (`/en/symptoms`, `/en/tests`, `/en/health-tools`,
 * `/en/medicines`, `/en/consultants/department/*`, `/en/blog/*`, `/en/partner-hospitals`).
 * Uses `prefetch={false}` strictly per Vercel Fast Origin Transfer rules.
 */
export function EnCrossLinkSection({
  title = "Connected Clinical Guides & Tools",
  subtitle = "Explore related symptoms, lab tests, health calculators, medicines & verified Feni Sadar specialists.",
  links,
}: EnCrossLinkSectionProps) {
  if (!links.length) return null;

  return (
    <section
      aria-label={title}
      className="rounded-3xl border border-border/80 bg-card/60 p-5 sm:p-6 space-y-4"
    >
      <div className="space-y-1">
        <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-wider">
          <Compass className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Explore Connected Care</span>
        </div>
        <h2 className="font-heading text-lg sm:text-xl font-bold text-foreground">
          {title}
        </h2>
        <p className="text-xs sm:text-sm text-muted-foreground">{subtitle}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {links.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            prefetch={false}
            className="group rounded-2xl border border-border/80 bg-card hover:border-primary/45 hover:shadow-xs p-4 flex flex-col justify-between gap-2.5 transition-all"
          >
            <div className="space-y-1.5">
              <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-primary/10 text-primary text-[11px] font-bold">
                {item.badge}
              </span>
              <h3 className="font-heading text-sm font-bold text-foreground group-hover:text-primary transition-colors leading-snug">
                {item.label}
              </h3>
              <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                {item.description}
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary">
              <span>Explore</span>
              <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
