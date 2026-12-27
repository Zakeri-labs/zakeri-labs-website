import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { COMMON } from "@/lib/content/common";
import { ARTICLES_COPY } from "@/lib/content/articles";
import Link from "next/link";
import { Fragment } from "react";

import { Container, Cta, PageHero, Section } from "@/components/site/blocks";
import Markdoc from "@markdoc/markdoc";
import React from "react";

import { type Article, renderBody } from "@/lib/articles";
import { localizePathname, type Lang } from "@/lib/locales";
import { absoluteUrl, getBreadcrumbJsonLd, jsonLdScript } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

export { ARTICLES_COPY };

const dateFmt = (d: string, lang: Lang) =>
  new Date(d).toLocaleDateString(lang === "ar" ? "ar-OM-u-nu-latn" : "en-GB", {
    dateStyle: "long",
    timeZone: "UTC",
  });

/** Cover, date, title: the card of an article in the list and under another article. */
function ArticleCard({
  article,
  lang,
  heading: Heading = "h2",
  featured = false,
}: {
  article: Article;
  lang: Lang;
  heading?: "h2" | "h3";
  featured?: boolean;
}) {
  const c = article[lang];
  const t = ARTICLES_COPY[lang];
  return (
    <article
      className={cn(
        "group card-surface overflow-hidden rounded-3xl transition duration-300 hover:-translate-y-1 hover:border-primary/40",
        featured && "sm:col-span-2 lg:col-span-3",
      )}
    >
      <Link
        href={localizePathname(`/articles/${article.slug}`, lang)}
        className={cn(
          "h-full rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
          featured ? "grid lg:grid-cols-[1.5fr_1fr]" : "flex flex-col",
        )}
      >
        <div className="overflow-hidden">
          <Image
            src={article.image}
            alt={c.imageAlt}
            width={1200}
            height={800}
            priority={featured}
            sizes={
              featured
                ? "(min-width: 1024px) 60vw, 100vw"
                : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            }
            className="aspect-[3/2] h-full w-full object-cover transition duration-500 group-hover:scale-[1.03] motion-reduce:transform-none"
          />
        </div>
        <div className={cn("flex flex-1 flex-col p-6", featured && "justify-center lg:p-10")}>
          <time className="text-xs text-muted-foreground" dateTime={article.date}>
            {dateFmt(article.date, lang)}
          </time>
          <Heading
            className={cn(
              "mt-2 font-bold leading-snug",
              featured ? "text-2xl lg:text-3xl" : "text-lg",
            )}
          >
            {c.title}
          </Heading>
          <p
            className={cn(
              "mt-3 text-sm leading-relaxed text-muted-foreground",
              featured ? "sm:text-base" : "line-clamp-3",
            )}
          >
            {c.description}
          </p>
          <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-cyan">
            {t.read}
            <Arrow />
          </span>
        </div>
      </Link>
    </article>
  );
}

const Arrow = () => (
  <ArrowRight
    aria-hidden
    className="h-4 w-4 shrink-0 transition group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
  />
);

/** The link to another article in the middle of the text. */
function ReadNextCard({ article, lang }: { article: Article; lang: Lang }) {
  return (
    <Link
      href={localizePathname(`/articles/${article.slug}`, lang)}
      className="group card-surface my-10 flex items-center gap-4 overflow-hidden rounded-2xl p-3 transition hover:border-primary/40 sm:gap-6"
    >
      <Image
        src={article.image}
        alt=""
        width={480}
        height={320}
        sizes="(min-width: 640px) 192px, 112px"
        className="aspect-[3/2] w-28 shrink-0 rounded-xl object-cover sm:w-48"
      />
      <span className="min-w-0 flex-1 py-1 pe-3">
        <span className="block text-xs font-semibold text-cyan">
          {ARTICLES_COPY[lang].readNext}
        </span>
        <span className="mt-1 block font-bold leading-snug text-foreground sm:text-lg">
          {article[lang].title}
        </span>
      </span>
      <span className="hidden pe-4 text-cyan sm:block">
        <Arrow />
      </span>
    </Link>
  );
}

// next/image only takes the hosts in next.config.ts; an editor may paste a picture from another one.
const OPTIMIZED = /^\/(?!\/)|\/storage\/v1\/object\/public\/site-(?:articles|images)\//;

/** A picture in the text: wider than the text on a large screen. */
function ArticleImage({ src = "", alt = "" }: { src?: string; alt?: string }) {
  const cls =
    "my-10 h-auto w-full rounded-3xl border border-border lg:-mx-16 lg:w-[calc(100%+8rem)] lg:max-w-none";
  return OPTIMIZED.test(src) ? (
    <Image
      src={src}
      alt={alt}
      width={1536}
      height={1024}
      sizes="(min-width: 1024px) 900px, 100vw"
      className={cls}
    />
  ) : (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} loading="lazy" decoding="async" className={cls} />
  );
}

export function ArticlesList({ lang, articles: list }: { lang: Lang; articles: Article[] }) {
  const t = ARTICLES_COPY[lang];
  return (
    <>
      {jsonLdScript(
        getBreadcrumbJsonLd(
          [
            { name: t.home, path: "/" },
            { name: t.title, path: "/articles" },
          ],
          lang,
        ),
      )}
      <PageHero eyebrow={t.eyebrow} title={t.title} intro={t.intro} />
      <Section className="pt-0 lg:pt-0">
        {list.length === 0 ? (
          <div className="card-surface rounded-3xl p-8 text-center sm:p-10">
            <p className="text-lg text-foreground/80">{t.empty}</p>
            <div className="mt-6">
              <Cta href="/contact">{t.cta}</Cta>
            </div>
          </div>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((a, i) => (
              <ArticleCard key={a.slug} article={a} lang={lang} featured={i === 0} />
            ))}
          </div>
        )}
      </Section>
    </>
  );
}

export function ArticleView({
  article,
  related,
  lang,
}: {
  article: Article;
  /** Closest first: the first one is also linked in the middle of the text. */
  related: Article[];
  lang: Lang;
}) {
  const t = ARTICLES_COPY[lang];
  const c = article[lang];
  const path = `/articles/${article.slug}`;
  const [next, ...rest] = related;
  const crumbs = [
    { name: t.home, path: "/" },
    { name: t.title, path: "/articles" },
    { name: c.title, path },
  ];
  return (
    <>
      {jsonLdScript({
        "@context": "https://schema.org",
        "@type": "Article",
        headline: c.title,
        description: c.description,
        image: absoluteUrl(article.image),
        datePublished: article.date,
        dateModified: article.date,
        inLanguage: lang,
        mainEntityOfPage: absoluteUrl(localizePathname(path, lang)),
        author: { "@type": "Person", name: SITE.founder },
        publisher: { "@id": `${SITE.url}/#organization` },
      })}
      {jsonLdScript(getBreadcrumbJsonLd(crumbs, lang))}
      <Container className="pt-10 lg:pt-14">
        <nav aria-label={COMMON[lang].breadcrumb} className="text-sm text-muted-foreground">
          {crumbs.slice(0, -1).map((b) => (
            <Fragment key={b.path}>
              <Link href={localizePathname(b.path, lang)} className="hover:text-primary">
                {b.name}
              </Link>
              <span className="mx-2 [&:nth-last-child(2)]:hidden sm:[&:nth-last-child(2)]:inline">
                /
              </span>
            </Fragment>
          ))}
          <span aria-current="page" className="hidden text-foreground/80 sm:inline">
            {c.title}
          </span>
        </nav>
      </Container>
      <article>
        <Container className="max-w-5xl pt-8">
          <div className="mx-auto max-w-3xl">
            {article.status === "draft" && (
              <p className="mb-6 rounded-xl border border-amber-400/40 bg-amber-400/10 px-4 py-3 text-sm text-amber-200">
                {t.draft}
              </p>
            )}
            <time className="text-sm text-muted-foreground" dateTime={article.date}>
              {dateFmt(article.date, lang)}
            </time>
            <h1 className="mt-3 text-4xl font-extrabold leading-[1.2] sm:text-5xl">{c.title}</h1>
            <p className="mt-5 text-lg leading-relaxed text-foreground/80">{c.description}</p>
          </div>
          <Image
            src={article.image}
            alt={article[lang].imageAlt}
            width={1536}
            height={1024}
            priority
            sizes="(min-width: 1024px) 960px, 100vw"
            className="mt-10 aspect-[3/2] w-full rounded-3xl border border-border object-cover sm:aspect-[16/9]"
          />
        </Container>
        <Container className="max-w-3xl pb-16">
          {/* Body from the admin editor: headings, paragraphs, lists, links, images, tables. */}
          <div className="mt-12 text-[17px] leading-8 text-foreground/75 article-body [&_h2]:mb-3 [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-foreground [&_h3]:mb-2 [&_h3]:mt-8 [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-foreground [&_li]:ms-6 [&_ol]:mb-4 [&_ol]:list-decimal [&_ol]:space-y-2 [&_p]:mb-4 [&_strong]:text-foreground [&_.article-table]:my-6 [&_.article-table]:overflow-x-auto [&_.article-table]:rounded-2xl [&_.article-table]:border [&_.article-table]:border-border [&_table]:w-full [&_table]:min-w-[560px] [&_table]:border-collapse [&_table]:text-sm [&_table]:leading-6 [&_thead]:bg-muted/60 [&_th]:px-4 [&_th]:py-3 [&_th]:text-start [&_th]:text-sm [&_th]:font-bold [&_th]:text-foreground [&_td]:border-t [&_td]:border-border [&_td]:px-4 [&_td]:py-3 [&_td]:text-start [&_td]:align-top [&_td]:text-foreground/80 [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:space-y-2">
            {Markdoc.renderers.react(renderBody(c.body, lang, !!next), React, {
              components: {
                ArticleImage,
                ReadNext: () => <ReadNextCard article={next} lang={lang} />,
              },
            })}
          </div>
          {article.related.length > 0 && (
            <aside className="mt-14 border-t border-border pt-8">
              <h2 className="text-lg font-bold">{t.related}</h2>
              <ul className="mt-4 flex flex-wrap gap-3">
                {article.related.map((r) => (
                  <li key={r.href}>
                    <Link
                      href={localizePathname(r.href, lang)}
                      className="inline-block rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm transition hover:bg-primary/20"
                    >
                      {r.label[lang]}
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          )}
          <div className="card-surface mt-10 rounded-3xl p-8 text-center">
            <p className="text-lg font-semibold">{t.ctaTitle}</p>
            <div className="mt-5">
              <Cta href="/contact">{t.cta}</Cta>
            </div>
          </div>
        </Container>
      </article>
      {rest.length > 0 && (
        <Container className="pb-20 lg:pb-28">
          <h2 className="border-t border-border pt-10 text-2xl font-bold sm:text-3xl">
            {t.keepReading}
          </h2>
          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((a) => (
              <ArticleCard key={a.slug} article={a} lang={lang} heading="h3" />
            ))}
          </div>
        </Container>
      )}
    </>
  );
}
