import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { relatedSlugs, sitePath } from "../article-links.ts";

const a = (slug: string, date: string, links: string[] = []) => ({
  slug,
  title: slug.replaceAll("-", " "),
  date,
  links,
});

describe("article links", () => {
  it("reads links to this site in any form and leaves the others", () => {
    assert.equal(sitePath("https://omanai.tech/services/x#a"), "/services/x#a");
    assert.equal(sitePath("https://www.omanai.tech/ar/work"), "/ar/work");
    assert.equal(sitePath("/contact"), "/contact");
    assert.equal(sitePath("https://omanai.tech.evil.example/x"), null);
    assert.equal(sitePath("//evil.example/x"), null);
    assert.equal(sitePath("mailto:a@b.c"), null);
  });

  it("puts the closest articles first and never the article itself", () => {
    const all = [
      a("whatsapp-crm-oman", "2026-12-26"),
      a("whatsapp-automation-cost-oman", "2026-12-01"),
      a("ai-invoice-processing-oman", "2026-12-20"),
      a("oman-e-invoicing-erp-readiness", "2026-12-25"),
    ];
    assert.equal(relatedSlugs(all[0], all, 3)[0], "whatsapp-automation-cost-oman");
    assert.equal(relatedSlugs(all[0], all, 3).length, 3);
    assert.ok(!relatedSlugs(all[0], all, 9).includes("whatsapp-crm-oman"));
  });

  it("counts shared service pages in both languages and fills up with the newest", () => {
    const all = [
      a("one", "2026-01-01", ["https://omanai.tech/services/ai-agents"]),
      a("two", "2026-01-02"),
      a("three", "2026-01-03"),
      a("four", "2026-01-01", ["/ar/services/ai-agents"]),
    ];
    assert.deepEqual(relatedSlugs(all[0], all, 3), ["four", "three", "two"]);
    assert.deepEqual(relatedSlugs(all[0], [all[0]], 3), []);
  });
});
