"use strict";

const test = require("node:test");
const assert = require("node:assert");
const nextConfig = require("../next.config.js");

test("dev ignore list has no Windows drive root and no backslash", () => {
  const config = {};
  nextConfig.webpack(config, { dev: true });
  const ignored = config.watchOptions.ignored;
  assert.ok(Array.isArray(ignored));
  assert.ok(ignored.length >= 5);
  for (const item of ignored) {
    assert.equal(typeof item, "string");
    assert.ok(!item.includes("\\"), item);
    assert.ok(!/^[A-Za-z]:\/$/.test(item), item);
  }
});
