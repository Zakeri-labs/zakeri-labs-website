import { config, fields, singleton } from "@keystatic/core";

/**
 * Content panel at /keystatic. Locally it edits files on disk; in production
 * it commits to the GitHub repo (which redeploys the site). Editors need a
 * GitHub account with write access to Zakeri-labs/zakeri-labs-website.
 */
const PAGES = {
  home: "Home",
  services: "Services",
  products: "Products",
  industries: "Industries",
  work: "Work",
  about: "About",
  "how-we-work": "How We Work",
  contact: "Contact",
  privacy: "Privacy Policy",
  terms: "Terms",
  deletion: "Data Deletion",
} as const;

const seoFields = (lang: string) =>
  fields.object(
    {
      title: fields.text({
        label: `SEO title (${lang})`,
        description: "Leave empty to keep the default.",
      }),
      description: fields.text({
        label: `Meta description (${lang})`,
        multiline: true,
        description: "Leave empty to keep the default.",
      }),
    },
    { label: lang },
  );

export default config({
  storage:
    process.env.NODE_ENV === "production"
      ? { kind: "github", repo: "Zakeri-labs/zakeri-labs-website" }
      : { kind: "local" },
  ui: { brand: { name: "IDRAK SEO panel" } },
  // Articles moved to the CRM Supabase (site_articles); edit them at admin.omanai.tech/admin/articles.
  singletons: {
    seo: singleton({
      label: "Page SEO",
      path: "content/seo",
      format: { data: "json" },
      schema: {
        pages: fields.object(
          Object.fromEntries(
            Object.entries(PAGES).map(([key, label]) => [
              key,
              fields.object(
                {
                  en: seoFields("English"),
                  ar: seoFields("Arabic"),
                  noindex: fields.checkbox({ label: "noindex", defaultValue: false }),
                },
                { label },
              ),
            ]),
          ),
          { label: "Pages" },
        ),
      },
    }),
    // Redirects moved to the CRM Supabase (site_content), edited at admin.omanai.tech.
  },
});
