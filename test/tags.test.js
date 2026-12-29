import assert from "node:assert/strict";
import { test } from "node:test";
import { groupByTag, tagSlug } from "../src/lib/tags.js";

test("slugs are URL safe", () => {
  assert.equal(tagSlug("Node.js"), "node-js");
  assert.equal(tagSlug("Bayanihan Scrum"), "bayanihan-scrum");
});

test("groups posts by tag, most used first", () => {
  const groups = groupByTag([{ tags: ["Rust", "Java"] }, { tags: ["Java"] }]);
  assert.deepEqual(groups.map((g) => [g.slug, g.posts.length]), [["java", 2], ["rust", 1]]);
});
