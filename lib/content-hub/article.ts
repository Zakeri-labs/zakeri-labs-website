import { createHash } from "node:crypto";
import { z } from "zod";

/**
 * content-hub article (contract §7) → a row of site_articles in the CRM Supabase (the same object
 * shape the site's Keystatic files had, see supabase/migrations). Pure: no network,
 * no `@/` imports, so it can be tested with `node --test`.
 *
 * The site has two languages: the article is English and the Arabic version
 * comes from `translations.ar`; both are required.
 */

const nullableText = (max: number) => z.string().max(max).nullish();
const image = z.object({ url: z.string().url(), alt: nullableText(500) });
const faq = z
  .array(z.object({ q: z.string().max(1000), a: z.string().max(5000) }))
  .max(50)
  .nullish();

const Translation = z.object({
  slug: z.string().max(140).nullish(),
  title: z.string().trim().min(1).max(300),
  excerpt: nullableText(2000),
  body_markdown: z.string().min(1).max(500_000),
  meta_title: nullableText(300),
  meta_description: nullableText(1000),
  faq,
  cover_alt: nullableText(500),
});

export const ArticleSchema = z.object({
  engine_article_id: z.string().uuid(),
  language: z.string().min(2).max(5),
  slug: z
    .string()
    .min(1)
    .max(140)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: z.string().trim().min(1).max(300),
  excerpt: nullableText(2000),
  body_markdown: z.string().min(1).max(500_000),
  meta_title: nullableText(300),
  meta_description: nullableText(1000),
  focus_keyword: nullableText(200),
  faq,
  cover: image.nullish(),
  inline_images: z
    .array(image.extend({ after_heading: z.string().max(300) }))
    .max(20)
    .nullish(),
  translations: z
    .record(Translation)
    .refine((t) => Object.keys(t).length <= 5, "at most 5 translations")
    .nullish(),
});

export type HubArticle = z.infer<typeof ArticleSchema>;

export type Copy = {
  title: string;
  description: string;
  seoTitle: string;
  imageAlt: string;
  body: string;
};

/** The content columns of a site_articles row. */
export type ArticleFile = {
  status: "draft" | "published";
  date: string;
  image: string;
  canonical: string | null;
  noindex: boolean;
  related: { href: string; en: string; ar: string }[];
  en: Copy;
  ar: Copy;
};

export const sha256 = (s: string | Buffer) => createHash("sha256").update(s).digest("hex");

export const sameOrigin = (url: string, origin: string) => {
  try {
    const u = new URL(url);
    return u.protocol === "https:" && u.origin === new URL(origin).origin;
  } catch {
    return false;
  }
};

const norm = (s: string) => s.trim().toLowerCase().replace(/\s+/g, " ");
const headingText = (line: string) =>
  line
    .trim()
    .replace(/^#{2,6}\s+/, "")
    .replace(/\s+#+\s*$/, "")
    .replace(/[*_`]/g, "")
    .trim();
const headings = (md: string) =>
  md
    .replace(/\r\n?/g, "\n")
    .split("\n")
    .filter((l) => /^#{2,6}\s/.test(l.trim()))
    .map(headingText);

/** Puts each image after the heading with the same position (translations keep the outline). */
export function placeImages(
  md: string,
  images: { src: string; alt: string; index: number }[],
): string {
  if (!images.length) return md;
  const out: string[] = [];
  let n = -1;
  for (const line of md.replace(/\r\n?/g, "\n").split("\n")) {
    out.push(line);
    if (!/^#{2,6}\s/.test(line.trim())) continue;
    n++;
    for (const img of images.filter((i) => i.index === n))
      out.push("", `![${img.alt.replace(/[[\]\n]/g, " ")}](${img.src})`, "");
  }
  return out.join("\n");
}

/**
 * Markdown → the Markdoc this site renders: the H1 is dropped (the page has its own), pipe tables become
 * Markdoc {% table %} blocks (Markdoc has no pipe tables), and image URLs go through `image` (panel URL →
 * the copy in the site-articles bucket; others are dropped).
 */
export function toMarkdoc(md: string, image: (url: string) => string | null): string {
  const lines = md.replace(/\r\n?/g, "\n").split("\n");
  const out: string[] = [];
  const cells = (l: string) =>
    l
      .trim()
      .replace(/^\|/, "")
      .replace(/(?<!\\)\|$/, "")
      .split(/(?<!\\)\|/)
      .map((c) => escapeTags(c.trim()));
  let fence: string | null = null;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    // Code fences are copied as they are; process=false stops Markdoc reading {% %} inside them.
    const marker = /^\s*(`{3,}|~{3,})/.exec(line)?.[1];
    if (fence) {
      out.push(line);
      if (
        marker &&
        marker[0] === fence[0] &&
        marker.length >= fence.length &&
        !line.trim().slice(marker.length).trim()
      )
        fence = null;
      continue;
    }
    if (marker) {
      fence = marker;
      out.push(line.includes("{%") ? line : `${line} {% process=false %}`);
      continue;
    }
    if (/^#\s/.test(line.trim())) continue;
    const sep = lines[i + 1];
    if (/^\s*\|.*\|\s*$/.test(line) && sep && /^\s*\|?\s*:?-{3,}/.test(sep)) {
      const rows = [cells(line)];
      i += 2;
      while (i < lines.length && /^\s*\|.*\|\s*$/.test(lines[i])) rows.push(cells(lines[i++]));
      i--;
      out.push("{% table %}");
      rows.forEach((r, n) => {
        if (n > 0) out.push("---");
        for (const c of r) out.push(`* ${c || " "}`);
      });
      out.push("{% /table %}");
      continue;
    }
    out.push(
      escapeTags(
        line.replace(
          // Bounded so a crafted line cannot make the match quadratic.
          /!\[([^\]\n]{0,500})\]\(\s*<?([^)\s>]{1,2048})>?(?:\s+"[^"\n]{0,300}")?\s*\)/g,
          (_m, alt: string, url: string) => {
            const src = image(url);
            return src ? `![${alt}](${src})` : "";
          },
        ),
      ),
    );
  }
  return out
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/** `{%` outside inline code would open a Markdoc tag; `\{%` is literal text. */
const escapeTags = (line: string) =>
  line
    .split(/(`[^`]*`)/)
    .map((part, i) => (i % 2 ? part : part.replace(/(?<!\\)\{%/g, "\\{%")))
    .join("");

const FAQ_TITLE = { en: "Frequently asked questions", ar: "الأسئلة الشائعة" } as const;

function withFaq(
  md: string,
  items: { q: string; a: string }[] | null | undefined,
  lang: "en" | "ar",
) {
  const qa = (items ?? []).filter((f) => f.q.trim() && f.a.trim());
  if (!qa.length) return md;
  return `${md}\n\n## ${FAQ_TITLE[lang]}\n\n${qa.map((f) => `### ${f.q.replace(/\s+/g, " ").trim()}\n\n${f.a.trim()}`).join("\n\n")}`;
}

const cut = (s: string, max: number) => (s.length <= max ? s : s.slice(0, max - 1).trimEnd() + "…");

export type Problem = { status: number; code: string; message: string };

/** What a delivered article misses for this site, or null. */
export function articleProblem(a: HubArticle, mediaOrigin: string): Problem | null {
  if (a.language !== "en")
    return {
      status: 422,
      code: "unsupported_language",
      message: "The main language of an article for this site must be English (en).",
    };
  if (!a.translations?.ar)
    return {
      status: 422,
      code: "translation_missing",
      message: "This site needs English and Arabic; the Arabic translation (ar) is missing.",
    };
  if (!a.cover?.url)
    return { status: 422, code: "cover_missing", message: "The article has no cover image." };
  if (!sameOrigin(a.cover.url, mediaOrigin))
    return {
      status: 422,
      code: "image_host",
      message: "Images are only accepted from the panel storage.",
    };
  return null;
}

/** Panel image URLs the article uses: cover first, then inline images, then images inside the bodies. */
export function panelImages(a: HubArticle, mediaOrigin: string): string[] {
  const urls = new Set<string>();
  if (a.cover?.url && sameOrigin(a.cover.url, mediaOrigin)) urls.add(a.cover.url);
  for (const i of a.inline_images ?? []) if (sameOrigin(i.url, mediaOrigin)) urls.add(i.url);
  for (const b of [
    a.body_markdown,
    ...Object.values(a.translations ?? {}).map((t) => t.body_markdown),
  ])
    for (const m of b.matchAll(/!\[[^\]\n]{0,500}\]\(\s*<?([^)\s>]{1,2048})>?/g))
      if (sameOrigin(m[1], mediaOrigin)) urls.add(m[1]);
  return [...urls];
}

/**
 * The row content. `stored` maps a panel image URL to its public URL in the site-articles bucket
 * (…/site-articles/<slug>/…). `related` carries over what an editor may set and the site keeps (related links, date).
 */
export function toArticleFile(
  a: HubArticle,
  input: {
    status: "draft" | "published";
    date: string;
    stored: Map<string, string>;
    related?: ArticleFile["related"];
  },
): ArticleFile {
  const ar = a.translations!.ar!;
  const enHeadings = headings(a.body_markdown).map(norm);
  const inline = (a.inline_images ?? [])
    .filter((i) => input.stored.has(i.url))
    .map((i) => ({
      url: i.url,
      alt: i.alt?.trim() || "",
      // The panel may send the heading with or without its "##".
      index: enHeadings.indexOf(norm(headingText(i.after_heading))),
    }))
    .filter((i) => i.index >= 0);
  // placeImages writes the stored copy's URL into the body, so that URL passes too.
  const copies = new Set(input.stored.values());
  const image = (url: string) =>
    input.stored.get(url) ?? (copies.has(url) || url.startsWith("/images/") ? url : null);

  const copy = (lang: "en" | "ar"): Copy => {
    const src =
      lang === "en"
        ? {
            title: a.title,
            excerpt: a.excerpt,
            meta: a.meta_description,
            seo: a.meta_title,
            body: a.body_markdown,
            faq: a.faq,
            alt: a.cover?.alt,
          }
        : {
            title: ar.title,
            excerpt: ar.excerpt,
            meta: ar.meta_description,
            seo: ar.meta_title,
            body: ar.body_markdown,
            faq: ar.faq,
            alt: ar.cover_alt,
          };
    const langHeadings = headings(src.body);
    const imgs = inline.map((i) => ({
      src: input.stored.get(i.url)!,
      index: i.index,
      alt: (lang === "en" ? i.alt : "") || langHeadings[i.index] || src.title,
    }));
    return {
      title: cut(src.title.trim(), 200),
      description: cut((src.meta || src.excerpt || "").trim(), 300),
      seoTitle: cut((src.seo || "").trim(), 200),
      imageAlt: cut((src.alt || src.title).trim(), 200),
      // FAQ first, so its answers go through the same image filter and escaping as the body.
      body: toMarkdoc(withFaq(placeImages(src.body, imgs), src.faq, lang), image),
    };
  };

  return {
    status: input.status,
    date: input.date,
    image: input.stored.get(a.cover!.url)!,
    canonical: null,
    noindex: false,
    related: input.related ?? [],
    en: copy("en"),
    ar: copy("ar"),
  };
}

/** JSON with sorted keys: jsonb does not keep key order, so hashes must not depend on it. */
const stable = (v: unknown): string =>
  Array.isArray(v)
    ? `[${v.map(stable).join(",")}]`
    : v && typeof v === "object"
      ? `{${Object.keys(v)
          .sort()
          .map((k) => `${JSON.stringify(k)}:${stable((v as Record<string, unknown>)[k])}`)
          .join(",")}}`
      : JSON.stringify(v ?? null);

/** Hash of a row's content columns; any edit (admin, SQL) changes it. */
export const contentHash = (f: ArticleFile) =>
  sha256(
    stable({
      status: f.status,
      date: f.date,
      image: f.image,
      canonical: f.canonical ?? null,
      noindex: f.noindex,
      related: f.related ?? [],
      en: f.en,
      ar: f.ar,
    }),
  );

/** Image bytes → extension, or null when the bytes are not JPEG, PNG or WebP. */
export function imageExt(b: Buffer): "jpg" | "png" | "webp" | null {
  if (b.length > 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "jpg";
  if (
    b.length > 8 &&
    b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))
  )
    return "png";
  if (
    b.length > 12 &&
    b.toString("ascii", 0, 4) === "RIFF" &&
    b.toString("ascii", 8, 12) === "WEBP"
  )
    return "webp";
  return null;
}
