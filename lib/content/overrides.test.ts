import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { flatten, pageMeta, setSnapshot, withOverrides } from "./overrides.ts";

const code = {
  en: { hero: { title: "Hello" }, faq: [{ q: "Q1", a: "A1" }], href: "/contact" },
  ar: { hero: { title: "مرحبا" }, faq: [{ q: "س1", a: "ج1" }], href: "/contact" },
};

describe("page copy follows the snapshot", () => {
  const live = withOverrides("t-page", code);

  it("is the code's copy (same object) with no snapshot", () => {
    setSnapshot({});
    assert.equal(live.en, code.en);
  });

  it("applies edits, list rows and settings, and goes back", () => {
    setSnapshot({
      "t-page": {
        en: { "hero.title": "Hi", "faq.1.q": "Q2", "faq.1.a": "A2", "no.such": "x" },
        ar: { "faq.1.q": "س2", "faq.1.a": "ج2" },
        rows: { faq: 2 },
        noindex: true,
      },
    });
    assert.equal(live.en.hero.title, "Hi");
    assert.deepEqual(live.en.faq, [
      { q: "Q1", a: "A1" },
      { q: "Q2", a: "A2" },
    ]);
    assert.equal(live.ar.faq.length, 2);
    assert.equal(live.ar.hero.title, "مرحبا");
    assert.equal(code.en.hero.title, "Hello", "the code's copy is never changed");
    assert.equal(pageMeta("t-page").noindex, true);
    assert.equal({ ...live }.en.hero.title, "Hi", "a spread reads the current copy");
    setSnapshot({ "t-page": { rows: { faq: 1 } } });
    assert.equal(live.en.faq.length, 1);
    setSnapshot({});
    assert.equal(live.en.hero.title, "Hello");
  });

  it("flattens every string by path", () => {
    assert.deepEqual(flatten(code.en), {
      "hero.title": "Hello",
      "faq.0.q": "Q1",
      "faq.0.a": "A1",
      href: "/contact",
    });
  });
});
