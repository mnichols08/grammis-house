// Run with: node --test scripts/season-check.test.mjs
// Checks the real calendar in openblog.json against the look open.blog puts up on each day.

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { lookOn } from "./season-check.mjs";

const config = JSON.parse(readFileSync(new URL("../openblog.json", import.meta.url), "utf8"));

test("the calendar gives each day its season", () => {
  assert.equal(lookOn(config, "2026-11-01"), "thanksgiving");
  assert.equal(lookOn(config, "2026-11-30"), "thanksgiving");
  assert.equal(lookOn(config, "2026-12-01"), "christmas");
  assert.equal(lookOn(config, "2026-12-04"), "christmas");
  assert.equal(lookOn(config, "2027-01-06"), "christmas");
  assert.equal(lookOn(config, "2027-01-07"), "january");
});

test("a look put up now wins until its last day", () => {
  const up = { ...config, seasons: { ...config.seasons, upNow: { theme: "christmas-toyshelf", until: "2026-12-10" } } };
  assert.equal(lookOn(up, "2026-12-04"), "christmas-toyshelf");
  assert.equal(lookOn(up, "2026-12-10"), "christmas-toyshelf");
  assert.equal(lookOn(up, "2026-12-11"), "christmas");
});

test("with seasons off, the site keeps its own theme", () => {
  const off = { ...config, seasons: { ...config.seasons, enabled: false } };
  assert.equal(lookOn(off, "2026-12-04"), "grammis");
});

test("a day no window holds falls back to the site's theme", () => {
  const gap = { ...config, seasons: { enabled: true, windows: [{ theme: "christmas", start: "12-01", end: "01-06" }] } };
  assert.equal(lookOn(gap, "2026-03-01"), "grammis");
});
