import {
  ArrowRight,
  Bot,
  Clapperboard,
  Globe,
  Layers,
  Megaphone,
  MessageCircle,
  Search,
  Sparkles,
  Target,
  UserPlus,
  Workflow,
  type LucideIcon,
} from "lucide-react";

import { Reveal } from "@/components/site/blocks";
import { LocalizedLink } from "@/components/site/LocalizedLink";
import type { DetailLink } from "@/lib/content/detail";
import { cn } from "@/lib/utils";

const ICONS: Record<string, LucideIcon> = {
  "custom-software-development": Layers,
  "ai-business-automation": Workflow,
  "ai-agents": Bot,
  "whatsapp-ai-automation": MessageCircle,
  "ai-video-production": Clapperboard,
  "content-social-media": Megaphone,
  "web-design": Globe,
  "seo-geo": Search,
  "meta-ads": Target,
  "lead-generation": UserPlus,
};

/** Services added from the admin MCP have no icon of their own. */
export const serviceIcon = (href: string) => ICONS[href.split("/").pop() ?? ""] ?? Sparkles;

/** The services as cards; the first `featured` ones (the menu order's main services) are larger. */
export function ServiceCards({
  links,
  cta,
  featured = 0,
}: {
  links: DetailLink[];
  cta: string;
  featured?: number;
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
      {links.map((l, i) => {
        const Icon = serviceIcon(l.href);
        const big = i < featured;
        return (
          <Reveal key={l.href} className="h-full lg:col-span-2">
            <LocalizedLink
              href={l.href}
              className={cn(
                "group card-surface relative flex h-full flex-col overflow-hidden p-4 sm:p-6 transition hover:-translate-y-1 motion-reduce:hover:translate-y-0 hover:border-primary/40 hover:shadow-[var(--shadow-lift)]",
                big && "border-primary/30 lg:p-8",
              )}
            >
              <span
                aria-hidden
                className={cn(
                  "pointer-events-none absolute -end-16 -top-16 h-44 w-44 rounded-full bg-brand blur-3xl transition-opacity duration-500 group-hover:opacity-30",
                  big ? "opacity-20" : "opacity-0",
                )}
              />
              <span
                className={cn(
                  "relative grid place-items-center rounded-xl bg-brand text-white",
                  big ? "h-14 w-14" : "h-11 w-11",
                )}
              >
                <Icon className={big ? "h-7 w-7" : "h-5 w-5"} />
              </span>
              <h3
                className={cn("relative mt-5 font-bold leading-snug", big ? "text-2xl" : "text-lg")}
              >
                {l.name}
              </h3>
              <p
                className={cn(
                  "relative mt-2 flex-1 text-sm leading-relaxed text-muted-foreground",
                  !big && "line-clamp-2 sm:line-clamp-none",
                )}
              >
                {l.summary}
              </p>
              <span className="relative mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                {cta}
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1 rtl:group-hover:-translate-x-1 motion-reduce:group-hover:translate-x-0 motion-reduce:rtl:group-hover:translate-x-0" />
              </span>
            </LocalizedLink>
          </Reveal>
        );
      })}
    </div>
  );
}
