"use client";

import { Globe } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { COMMON } from "@/lib/content/common";
import { useCopy, useI18n } from "@/lib/i18n";
import { localizePathname } from "@/lib/locales";

/**
 * Two languages, so a single toggle instead of a menu. A real link, so search engines can reach the
 * other language of every page; a plain click goes through setLang, which keeps the query and hash.
 */
export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { lang, setLang } = useI18n();
  const c = useCopy(COMMON);
  const pathname = usePathname();
  const other = lang === "en" ? "ar" : "en";
  return (
    <Link
      href={localizePathname(pathname || "/", other)}
      prefetch={false}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; // new tab or window
        e.preventDefault();
        setLang(other);
      }}
      lang={other}
      hrefLang={other}
      aria-label={`${c.language}: ${c.switchTo}`}
      className={`inline-flex h-11 items-center gap-1.5 sm:h-9 rounded-full border border-border bg-surface px-3 text-sm font-medium text-foreground/80 transition hover:border-primary/40 hover:text-primary ${className}`}
    >
      <Globe className="h-4 w-4" />
      {c.switchTo}
    </Link>
  );
}
