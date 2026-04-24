import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";

const page = readFileSync("src/app/page.tsx", "utf8");
const landingData = readFileSync("src/data/landing.ts", "utf8");

const expectedSections = [
  "Hero",
  "WorkManagement",
  "UseAsExtension",
  "Customize",
  "Pricing",
  "YourWork",
  "YourData",
  "Sponsors",
  "Apps",
  "Testimonials",
  "Cta",
  "Footer"
];

test("home page wires the Whitepace landing sections in order", () => {
  let previousIndex = -1;

  for (const section of expectedSections) {
    const index = page.indexOf(`<${section}`);
    assert.notEqual(index, -1, `${section} is missing from app/page.tsx`);
    assert.ok(index > previousIndex, `${section} appears out of order`);
    previousIndex = index;
  }
});

test("landing data contains pricing tiers, sponsor names, and testimonials", () => {
  for (const token of [
    "pricingPlans",
    "Free",
    "Personal",
    "Organization",
    "sponsors",
    "Apple",
    "Microsoft",
    "Slack",
    "Google",
    "testimonials"
  ]) {
    assert.match(landingData, new RegExp(token), `${token} is missing from landing data`);
  }
});
