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
    redirects: singleton({
      label: "Redirects",
      path: "content/redirects",
      format: { data: "json" },
      schema: {
        items: fields.array(
          fields.object({
            from: fields.text({
              label: "From path",
              description: "e.g. /old-page",
              validation: {
                pattern: {
                  regex: /^\/[\w\-/.]*$/,
                  message: "Starts with / ; letters, numbers, - . / only",
                },
              },
            }),
            to: fields.text({
              label: "To path or URL",
              description: "e.g. /services or https://…",
              validation: {
                pattern: {
                  regex: /^(\/|https?:\/\/)\S*$/,
                  message: "A path starting with / or a full URL",
                },
              },
            }),
            permanent: fields.checkbox({ label: "Permanent (301/308)", defaultValue: true }),
          }),
          { label: "Redirects", itemLabel: (p) => `${p.fields.from.value} → ${p.fields.to.value}` },
        ),
      },
    }),
  },
});
