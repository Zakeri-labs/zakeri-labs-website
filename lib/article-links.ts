/**
 * Which articles belong together, and where a link inside an article body goes. Pure: no network and no
 * `@/` imports, so it can be tested with `node --test`.
 */

export type RelatedInput = { slug: string; title: string; date: string; links: string[] };

const SITE_HOSTS = new Set(["omanai.tech", "www.omanai.tech"]);

/** Path on this site ("/services/x") for a site link in any form, or null for another site. */
export function sitePath(href: string): string | null {
  if (href.startsWith("/") && !href.startsWith("//")) return href;
  try {
    const u = new URL(href);
    return /^https?:$/.test(u.protocol) && SITE_HOSTS.has(u.hostname)
      ? u.pathname + u.search + u.hash
      : null;
  } catch {
    return null;
  }
}

// Words nearly every article of this site has in its slug or title: they say nothing about the subject.
const COMMON = new Set(
  "oman omani muscat business businesses what which when should your with from into does need have that this them they ways guide how the and for you are can".split(
    " ",
  ),
);
const words = (s: string) =>
  new Set(
    s
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter((w) => w.length > 2 && !COMMON.has(w))
      .map((w) => (w.length > 4 ? w.replace(/s$/, "") : w)),
  );

const bare = (href: string) =>
  sitePath(href)
    ?.replace(/^\/ar(?=\/|$)/, "")
    .split(/[?#]/)[0] ?? "";
const targets = (a: RelatedInput) =>
  new Set(a.links.map(bare).filter((p) => /^\/(services|products|industries|articles)\/./.test(p)));

/**
 * The articles closest to `current`, best first: words shared in slug and title (a rare word counts more
 * than one half the articles use), service or product pages both link to, and a direct link between the
 * two. Equal scores: the newer one. Always fills `count` while there are other articles.
 */
export function relatedSlugs(current: RelatedInput, all: RelatedInput[], count: number): string[] {
  const others = all.filter((a) => a.slug !== current.slug);
  const wordsOf = new Map([current, ...others].map((a) => [a.slug, words(`${a.slug} ${a.title}`)]));
  const linksOf = new Map([current, ...others].map((a) => [a.slug, targets(a)]));
  const rarity = (of: Map<string, Set<string>>, key: string) => {
    const n = [...of.values()].filter((s) => s.has(key)).length;
    return Math.log(1 + of.size / n);
  };
  const shared = (of: Map<string, Set<string>>, slug: string) =>
    [...of.get(current.slug)!]
      .filter((k) => of.get(slug)!.has(k))
      .reduce((sum, k) => sum + rarity(of, k), 0);
  const linked = (a: string, b: string) => linksOf.get(a)!.has(`/articles/${b}`);

  return others
    .map((a) => ({
      a,
      score:
        shared(wordsOf, a.slug) +
        shared(linksOf, a.slug) / 2 +
        (linked(current.slug, a.slug) || linked(a.slug, current.slug) ? 1 : 0),
    }))
    .sort((x, y) => y.score - x.score || y.a.date.localeCompare(x.a.date))
    .slice(0, count)
    .map((x) => x.a.slug);
}
