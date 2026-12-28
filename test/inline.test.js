import assert from "node:assert/strict";
import { test } from "node:test";
import { POSTS } from "../src/data/posts.js";
import { inline } from "../src/lib/inline.js";

test("escapes HTML and renders code and links", () => {
  assert.equal(inline("<b> `a<b`"), "&#60;b&#62; <code>a&#60;b</code>");
  assert.equal(inline("[x](/blog/y)"), '<a href="/y">x</a>');
  assert.equal(
    inline("[x](/contact)"),
    '<a href="https://www.getjoe.dev/contact">x</a>',
  );
});

test("post slugs are unique", () => {
  assert.equal(new Set(POSTS.map((p) => p.slug)).size, POSTS.length);
});
