import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { customService, orderServices } from "./custom-services.ts";

const side = { name: "N", summary: "S", body: "text" };

describe("services from the database", () => {
  it("needs both languages with name, summary and body, and hides hidden ones", () => {
    const e = customService("new-one", { en: side, ar: side, faq: 1 });
    assert.equal(e?.en.seo.title, "N | IDRAK Oman");
    assert.equal(e?.en.hero.intro, "S");
    for (const bad of [null, {}, { en: side }, { en: side, ar: side, hidden: true }])
      assert.equal(customService("new-one", bad), null);
    assert.equal(customService("Bad Slug", { en: side, ar: side }), null);
  });

  it("puts the ordered ones first and keeps the rest", () => {
    const list = [{ slug: "a" }, { slug: "b" }, { slug: "c" }];
    assert.deepEqual(
      orderServices(list, ["c", "a", "gone"]).map((x) => x.slug),
      ["c", "a", "b"],
    );
    assert.deepEqual(orderServices(list, undefined), list);
  });
});
