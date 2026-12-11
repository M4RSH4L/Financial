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
import {
  CASES_CONTENT,
  FINAL_CTA_CONTENT,
  SERVICES_CONTENT,
  METRICS_CONTENT,
  PROBLEMS_CONTENT,
  METHODOLOGY_CONTENT,
} from "../data/site-content";
import { getDictionary } from "../data/translations";
import { OPERATIONAL_PINS, WORLD_COUNTRY_PATHS } from "../data/world-map-paths";
import { getNextLocale, resolveInitialLocale } from "./i18n";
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
  assert.equal(validateEmailAddress("ceo@empresa.com"), null);
});

test("validateContactForm validates B2B qualification fields cleanly", () => {
  const invalid = validateContactForm({
    name: "A",
    role: "",
    email: "bad",
    company: "",
    industry: "",
    monthlyRevenue: "",
    primaryChallenge: "",
    channels: [],
    message: "hi",
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.role);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.company);
  assert.ok(invalid.errors.industry);
  assert.ok(invalid.errors.monthlyRevenue);
  assert.ok(invalid.errors.primaryChallenge);
  assert.ok(invalid.errors.channels);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm({
    name: "Martín Gómez",
    role: "CEO",
    email: "martin@empresa.com",
    company: "Grupo Sur",
    website: "https://gruposur.com",
    industry: "ecommerce-d2c",
    monthlyRevenue: "25k-80k",
    primaryChallenge: "owner-dependency",
    channels: ["ecommerce", "mercadolibre"],
    message: "Buscamos ordenar canales y mejorar conversión y recompra.",
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test("SEO helpers and content structures reflect Ronan Lavorato positioning", () => {
  const meta = buildPageMetadata({
    title: "Servicios y Metodología",
    description: "Cinco áreas de intervención en Revenue Growth.",
    path: "/features",
  });
  assert.equal(meta.title, "Servicios y Metodología");
  assert.ok(meta.alternates?.canonical?.toString().endsWith("/features"));

  const person = buildOrganizationJsonLd();
  assert.equal(person["@type"], "Person");
  assert.equal(person.name, "Ronan Lavorato");

  const serviceSchema = buildSoftwareApplicationJsonLd();
  assert.equal(serviceSchema["@type"], "ProfessionalService");
  assert.equal(serviceSchema.hasOfferCatalog.itemListElement.length, 5);

  const postLd = buildBlogPostingJsonLd(BLOG_POSTS[0]);
  assert.equal(postLd["@type"], "BlogPosting");
  assert.equal(postLd.headline, BLOG_POSTS[0].title);

  assert.equal(SERVICES_CONTENT.items.length, 5);
  for (const svc of SERVICES_CONTENT.items) {
    assert.equal(svc.capabilities.length, 3);
  }
  assert.equal(METRICS_CONTENT.stats.length, 4);
  assert.equal(METHODOLOGY_CONTENT.steps.length, 6);
  assert.equal(METHODOLOGY_CONTENT.process.phases.length, 4);
  assert.ok(METHODOLOGY_CONTENT.realities.humanLimitation.highlight.length > 10);
  assert.ok(METHODOLOGY_CONTENT.realities.familyBusiness.highlight.length > 10);
  assert.equal(CASES_CONTENT.items.length, 5);
  assert.equal(FINAL_CTA_CONTENT.qualificationBullets.length, 5);
  assert.equal(getDictionary("es").methodology.steps.length, 6);
  assert.equal(getDictionary("en").methodology.steps.length, 6);
  assert.equal(getDictionary("es").methodology.process.phases.length, 4);
  assert.equal(getDictionary("en").methodology.process.phases.length, 4);
  assert.equal(getDictionary("es").cases.items.length, 5);
  assert.equal(getDictionary("en").cases.items.length, 5);
  assert.ok(getDictionary("es").footer.manifesto.signature.includes("Growth Sepia"));
  assert.ok(getDictionary("en").footer.manifesto.signature.includes("Growth Sepia"));
  assert.equal(PROBLEMS_CONTENT.items.length, 4);
  assert.deepEqual(
    PROBLEMS_CONTENT.items.map((i) => i.company),
    ["Lo Que Mastica Tu Mascota", "Kodland", "Rocket Tech School", "Algonova"]
  );
  assert.equal(getDictionary("es").services.items.length, 5);
  assert.equal(getDictionary("en").services.items.length, 5);

  const expectedCountryCodes = [
    "AR",
    "MX",
    "CL",
    "UY",
    "CO",
    "PE",
    "PY",
    "US",
    "ES",
    "EC",
    "CR",
  ];
  assert.equal(OPERATIONAL_PINS.length, 11);
  for (const code of expectedCountryCodes) {
    assert.ok(OPERATIONAL_PINS.some((pin) => pin.code === code));
    assert.ok(WORLD_COUNTRY_PATHS.some((path) => path.activeCode === code));
  }
  const uniqueIds = new Set(WORLD_COUNTRY_PATHS.map((p) => p.id));
  assert.equal(uniqueIds.size, WORLD_COUNTRY_PATHS.length);
  assert.equal(uniqueIds.has("undefined"), false);
});

test("theme helpers default natively to light mode and toggle cleanly", () => {
  assert.equal(resolveInitialTheme("dark", false), "dark");
  assert.equal(resolveInitialTheme("light", true), "light");
  assert.equal(resolveInitialTheme(null, true), "light");
  assert.equal(resolveInitialTheme(null, false), "light");
  assert.equal(resolveInitialTheme("invalid", true), "light");
  assert.equal(getNextTheme("light"), "dark");
  assert.equal(getNextTheme("dark"), "light");
});

test("i18n helpers default to Spanish and toggle cleanly between ES and EN", () => {
  assert.equal(resolveInitialLocale("es"), "es");
  assert.equal(resolveInitialLocale("en"), "en");
  assert.equal(resolveInitialLocale(null), "es");
  assert.equal(resolveInitialLocale("fr"), "es");
  assert.equal(getNextLocale("es"), "en");
  assert.equal(getNextLocale("en"), "es");
});
