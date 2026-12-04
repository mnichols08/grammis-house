#!/usr/bin/env node
// Prints the look the calendar wants on a day, the way open.blog picks it: a look put up now
// (seasons.upNow) while it lasts, else the first season window that holds the day, else the
// site's own theme. Days are UTC, as open.blog reads them.
//
//   node scripts/season-check.mjs [openblog.json]     today's look
//   SEASON_DATE=2026-12-04 node scripts/season-check.mjs   another day
//
// The season job in .github/workflows/pages.yml uses this to decide when to put a new look up.

import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

// The look for `day` ("YYYY-MM-DD", UTC) given the parsed openblog.json.
export function lookOn(config, day) {
  const seasons = config.seasons ?? {};
  if (seasons.upNow && day <= seasons.upNow.until) {
    return seasons.upNow.theme;
  }
  if (!seasons.enabled) {
    return config.theme;
  }
  const monthDay = day.slice(5); // "MM-DD" sorts the same way as the calendar does
  const window = (seasons.windows ?? []).find((w) => holds(w, monthDay));
  return window ? window.theme : config.theme;
}

// Whether a window holds a month-day, counting both ends. A window that ends before it starts
// crosses the new year (12-01 to 01-06).
function holds(window, monthDay) {
  return window.start <= window.end
    ? window.start <= monthDay && monthDay <= window.end
    : monthDay >= window.start || monthDay <= window.end;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const config = JSON.parse(readFileSync(process.argv[2] ?? "openblog.json", "utf8"));
  const day = process.env.SEASON_DATE ?? new Date().toISOString().slice(0, 10);
  console.log(lookOn(config, day));
}
