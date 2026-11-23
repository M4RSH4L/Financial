import test from "node:test";
import assert from "node:assert/strict";
import { calculatePlanPrice, formatCurrency } from "./pricing";
import { validateContactForm, validateEmailAddress } from "./validators";
import {
  buildBlogPostingJsonLd,
  buildOrganizationJsonLd,
  buildPageMetadata,
  buildSoftwareApplicationJsonLd,
} from "./seo";
import { BLOG_POSTS } from "../data/blog-posts";
import { getNextTheme, resolveInitialTheme } from "./theme";

test("calculatePlanPrice applies monthly and annual 20% discount accurately", () => {
  assert.equal(calculatePlanPrice(50, "monthly"), 50);
  assert.equal(calculatePlanPrice(50, "annual"), 40);
  assert.equal(calculatePlanPrice(90, "annual"), 72);
  assert.equal(calculatePlanPrice(150, "annual"), 120);
  assert.equal(formatCurrency(90), "$90.00");
});

test("validateEmailAddress rejects empty or malformed emails and accepts valid ones", () => {
  assert.ok(validateEmailAddress("") !== null);
  assert.ok(validateEmailAddress("invalid-email") !== null);
  assert.equal(validateEmailAddress("claire@catalis.app"), null);
});

test("validateContactForm validates name, email, and message length", () => {
  const invalid = validateContactForm({
    name: "A",
    email: "bad",
    message: "hi",
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm({
    name: "Elena Rostova",
    email: "elena@northwind.io",
    company: "Northwind",
    message: "We would like a demo of multi-entity reporting.",
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test("SEO helpers generate canonical metadata and Schema.org JSON-LD", () => {
  const meta = buildPageMetadata({
    title: "Pricing",
    description: "Transparent plans for finance teams.",
    path: "/pricing",
  });
  assert.equal(meta.title, "Pricing");
  assert.ok(meta.alternates?.canonical?.toString().endsWith("/pricing"));

  const org = buildOrganizationJsonLd();
  assert.equal(org["@type"], "Organization");
  assert.equal(org.name, "Catalis");

  const software = buildSoftwareApplicationJsonLd();
  assert.equal(software["@type"], "SoftwareApplication");
  assert.equal(software.offers.length, 3);

  const postLd = buildBlogPostingJsonLd(BLOG_POSTS[0]);
  assert.equal(postLd["@type"], "BlogPosting");
  assert.equal(postLd.headline, BLOG_POSTS[0].title);
});

test("theme helpers resolve stored/system preferences and toggle cleanly", () => {
  assert.equal(resolveInitialTheme("dark", false), "dark");
  assert.equal(resolveInitialTheme("light", true), "light");
  assert.equal(resolveInitialTheme(null, true), "dark");
  assert.equal(resolveInitialTheme(null, false), "light");
  assert.equal(resolveInitialTheme("invalid", false), "light");
  assert.equal(getNextTheme("light"), "dark");
  assert.equal(getNextTheme("dark"), "light");
});
