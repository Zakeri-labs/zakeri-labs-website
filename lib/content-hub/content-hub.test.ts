import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  ArticleSchema,
  articleProblem,
  contentHash,
  imageExt,
  panelImages,
  toArticleFile,
  toMarkdoc,
} from "./article.ts";
import { bodyHash, signature, verify } from "./signing.ts";

const MEDIA = "https://panel.supabase.co";
const article = ArticleSchema.parse({
  engine_article_id: "11111111-2222-4333-8444-555555555555",
  language: "en",
  slug: "whatsapp-ai-for-clinics",
  title: "WhatsApp AI for Clinics in Oman",
  excerpt: "How clinics answer every message.",
  body_markdown:
    "# WhatsApp AI for Clinics in Oman\n\nIntro.\n\n## Why it matters\n\nText.\n\n| Plan | Price |\n|---|---|\n| A | 1 |\n\n## How to start\n\n![x](https://evil.example/x.png)\n\nDone.",
  meta_title: "WhatsApp AI for Clinics | IDRAK",
  meta_description: "Answer every patient message.",
  faq: [{ q: "Is it safe?", a: "Yes." }],
  cover: { url: `${MEDIA}/c.webp`, alt: "Clinic reception" },
  inline_images: [{ url: `${MEDIA}/i.webp`, alt: "Chat", after_heading: "How to start" }],
  translations: {
    ar: {
      title: "واتساب للعيادات",
      body_markdown: "## لماذا\n\nنص.\n\n## كيف تبدأ\n\nتم.",
      faq: [{ q: "آمن؟", a: "نعم." }],
    },
  },
});

describe("content-hub article → Keystatic file", () => {
  it("needs English with an Arabic translation and a panel cover", () => {
    assert.equal(articleProblem(article, MEDIA), null);
    assert.equal(
      articleProblem({ ...article, language: "fa" }, MEDIA)?.code,
      "unsupported_language",
    );
    assert.equal(
      articleProblem({ ...article, translations: {} }, MEDIA)?.code,
      "translation_missing",
    );
    assert.equal(articleProblem(article, "https://other.example")?.code, "image_host");
  });

  it("only takes panel images", () => {
    assert.deepEqual(panelImages(article, MEDIA), [`${MEDIA}/c.webp`, `${MEDIA}/i.webp`]);
  });

  it("builds both languages with images, tables and FAQ", () => {
    const stored = new Map([
      [`${MEDIA}/c.webp`, "/images/articles/s/image.webp"],
      [`${MEDIA}/i.webp`, "/images/articles/s/img-1.webp"],
    ]);
    const f = toArticleFile(article, { status: "published", date: "2026-11-29", stored });
    assert.equal(f.status, "published");
    assert.equal(f.image, "/images/articles/s/image.webp");
    assert.equal(f.en.seoTitle, "WhatsApp AI for Clinics | IDRAK");
    assert.ok(!f.en.body.includes("# WhatsApp AI"), "H1 dropped");
    assert.ok(f.en.body.includes("{% table %}\n* Plan\n* Price\n---\n* A\n* 1\n{% /table %}"));
    assert.ok(f.en.body.includes("## How to start\n\n![Chat](/images/articles/s/img-1.webp)"));
    assert.ok(!f.en.body.includes("evil.example"));
    assert.ok(f.en.body.endsWith("## Frequently asked questions\n\n### Is it safe?\n\nYes."));
    assert.ok(f.ar.body.includes("## كيف تبدأ\n\n![كيف تبدأ](/images/articles/s/img-1.webp)"));
    assert.ok(f.ar.body.includes("## الأسئلة الشائعة"));
  });

  it("keeps body images stored at a public URL, whether after_heading has ## or not", () => {
    const stored = new Map([
      [`${MEDIA}/c.webp`, "https://crm.supabase.co/storage/s/image.webp"],
      [`${MEDIA}/i.webp`, "https://crm.supabase.co/storage/s/img-1.webp"],
    ]);
    for (const after_heading of ["How to start", "## How to start"]) {
      const f = toArticleFile(
        { ...article, inline_images: [{ url: `${MEDIA}/i.webp`, alt: "Chat", after_heading }] },
        { status: "draft", date: "2026-12-31", stored },
      );
      assert.ok(
        f.en.body.includes("![Chat](https://crm.supabase.co/storage/s/img-1.webp)"),
        after_heading,
      );
      assert.ok(f.ar.body.includes("(https://crm.supabase.co/storage/s/img-1.webp)"));
      assert.ok(!f.en.body.includes("evil.example"));
    }
  });

  it("drops the H1 only", () => {
    assert.equal(
      toMarkdoc("# T\n\n## A\n\ntext", () => null),
      "## A\n\ntext",
    );
  });

  it("keeps code fences, escapes Markdoc tags, splits only unescaped pipes", () => {
    const md = toMarkdoc(
      "```bash\n# comment\n{% raw %}\n```\n\nUse {% x %} and `{% y %}`.\n\n| a \\| b | c |\n|---|---|\n| 1 | 2 |",
      () => null,
    );
    assert.ok(md.startsWith("```bash {% process=false %}\n# comment\n{% raw %}\n```"), md);
    assert.ok(md.includes("Use \\{% x %} and `{% y %}`."), md);
    assert.ok(md.includes("* a \\| b\n* c\n---"), md);
  });

  it("filters FAQ images like the body and keeps the question on one line", () => {
    const f = toArticleFile(
      {
        ...article,
        faq: [{ q: "Two\nlines?", a: "![e](https://evil.example/e.png) ok" }],
      },
      {
        status: "draft",
        date: "2026-11-29",
        stored: new Map([[`${MEDIA}/c.webp`, "/images/articles/s/image.webp"]]),
      },
    );
    assert.ok(!f.en.body.includes("evil.example"));
    assert.ok(f.en.body.includes("### Two lines?\n\n"));
  });

  it("stays linear on crafted image syntax", () => {
    const t = Date.now();
    toMarkdoc("![](".repeat(50_000), () => null);
    assert.ok(Date.now() - t < 2000);
  });

  it("hashes row content regardless of jsonb key order, and sees an edit", () => {
    const f = toArticleFile(article, {
      status: "draft",
      date: "2026-11-29",
      stored: new Map([
        [
          `${MEDIA}/c.webp`,
          "https://x.supabase.co/storage/v1/object/public/site-articles/s/c.webp",
        ],
      ]),
    });
    const reordered = Object.fromEntries(Object.entries(f).reverse()) as typeof f;
    reordered.en = Object.fromEntries(Object.entries(f.en).reverse()) as typeof f.en;
    assert.equal(contentHash(reordered), contentHash(f));
    assert.notEqual(contentHash({ ...f, en: { ...f.en, title: "Edited" } }), contentHash(f));
  });

  it("recognises image bytes", () => {
    assert.equal(imageExt(Buffer.from([0xff, 0xd8, 0xff, 0x00])), "jpg");
    assert.equal(imageExt(Buffer.from("RIFF0000WEBPVP8 ")), "webp");
    assert.equal(imageExt(Buffer.from("<svg></svg>")), null);
  });
});

describe("signing", () => {
  it("accepts the panel's signature once", async () => {
    const keys = [{ keyId: "site-webhook-1", secret: "s3cret" }];
    const ts = String(Math.floor(Date.now() / 1000));
    const headers = new Headers({
      "x-engine-key-id": "site-webhook-1",
      "x-engine-timestamp": ts,
      "x-engine-nonce": "n1",
      "x-engine-signature": signature("s3cret", "POST", "/api/content-hub/webhook", ts, "n1", "{}"),
    });
    const seen = new Set<string>();
    const claimNonce = async (_k: string, n: string) => !seen.has(n) && Boolean(seen.add(n));
    const req = {
      method: "POST",
      url: "https://omanai.tech/api/content-hub/webhook",
      headers,
      body: "{}",
      keys,
      claimNonce,
    };
    assert.deepEqual(await verify(req), { ok: true, keyId: "site-webhook-1" });
    assert.deepEqual(await verify(req), { ok: false, reason: "replayed" });
    assert.equal(bodyHash("").length, 64);
  });

  it("rejects a wrong signature, a stale time, an unknown key and a changed query", async () => {
    const keys = [{ keyId: "k", secret: "s3cret" }];
    const ts = String(Math.floor(Date.now() / 1000));
    const base = (
      h: Record<string, string>,
      url = "https://omanai.tech/api/content-hub/articles?page=1",
    ) => ({
      method: "GET",
      url,
      headers: new Headers({
        "x-engine-key-id": "k",
        "x-engine-timestamp": ts,
        "x-engine-nonce": "n",
        "x-engine-signature": signature(
          "s3cret",
          "GET",
          "/api/content-hub/articles?page=1",
          ts,
          "n",
          "",
        ),
        ...h,
      }),
      body: "",
      keys,
      claimNonce: async () => true,
    });
    const reason = async (r: ReturnType<typeof base>) => {
      const v = await verify(r);
      return v.ok ? "ok" : v.reason;
    };
    assert.equal(await reason(base({})), "ok");
    assert.equal(await reason(base({ "x-engine-signature": "v1=00" })), "bad_signature");
    assert.equal(await reason(base({ "x-engine-timestamp": String(Number(ts) - 301) })), "stale");
    assert.equal(await reason(base({ "x-engine-key-id": "other" })), "unknown_key");
    assert.equal(
      await reason(base({}, "https://omanai.tech/api/content-hub/articles?page=2")),
      "bad_signature",
    );
    assert.equal(await reason(base({ "x-engine-nonce": "" })), "missing_headers");
  });
});
