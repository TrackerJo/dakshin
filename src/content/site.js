// ─────────────────────────────────────────────────────────────────────────
//  DAKSHIN — site content
//
//  Editable content lives in /src/content/data/*.json and is managed by the
//  owner through the Decap CMS dashboard at /admin. This file reads those JSON
//  files and assembles the shapes the components expect, plus the LOCKED
//  content (brand voice, layout copy, nav) that the owner should not change.
//
//  Want to make something editable? Move it into a data/*.json file and add a
//  matching field in /public/admin/config.yml. Want to lock something? Keep it
//  here and don't add a CMS field for it.
// ─────────────────────────────────────────────────────────────────────────

import siteData from "./data/site.json";
import contactData from "./data/contact.json";
import menuData from "./data/menu.json";
import reviewsData from "./data/reviews.json";

// ── LOCKED — brand identity (not owner-editable) ──
export const brand = {
  name: "DAKSHIN",
  tagline: siteData.tagline,
  logoIsWordmark: true,
};

// ── EDITABLE — hero (Site Info) ──
export const hero = {
  ...siteData.hero,
  primaryCta: { label: "Get Directions", kind: "directions" },
  secondaryCta: { label: siteData.hero.secondaryCtaLabel || "See the menu", href: "#menu" },
};

// ── EDITABLE — announcement banner (Site Info) ──
export const announcement = siteData.announcement || { enabled: false };

// ── LOCKED — the trust strip ──
export const highlights = [
  { label: "Halal meats", icon: "halal" },
  { label: "Vegetarian-friendly", icon: "veg" },
  { label: "Spice, your way", icon: "spice" },
  { label: "Student-friendly prices", icon: "price" },
];

// ── EDITABLE — menu (Menu collection) ──
export const menu = menuData;

// ── LOCKED — the "why" story (brand voice) ──
export const story = {
  heading: "Why everyone keeps coming back",
  body:
    "DAKSHIN is small on purpose. A tight room, a counter, and food that tastes like someone's actually cooking it. Order at the kiosk, grab a seat, and share a few plates the way South Indian food is meant to be eaten: together.",
  points: [
    {
      title: "Order at the kiosk",
      text: "Walk up, tap through the menu, and your food comes out hot. No fuss, no waiting on a table.",
    },
    {
      title: "Made for sharing",
      text: "Get a curry, a biryani and a stack of naan for the table. More dishes, more variety, more fun.",
    },
    {
      title: "Spice on your terms",
      text: "Mild to fire-breathing. Tell us your level and we'll cook to it.",
    },
  ],
};

// ── EDITABLE — reviews (Reviews collection) ──
export const reviews = {
  heading: "Word on campus",
  items: reviewsData.items,
};

// ── EDITABLE — visit / hours / contact (Contact & Hours) ──
export const visit = {
  heading: "Find us",
  address: contactData.address,
  near: contactData.near,
  mapQuery: contactData.mapQuery,
  storefrontImage: contactData.storefrontImage,
  phone: contactData.phone,
  hours: contactData.hours,
};

// ── footer: blurb LOCKED, address/phone/socials come from Contact & Hours ──
export const footer = {
  blurb: "Bold South Indian cooking, halal and vegetarian-friendly, a short walk from Purdue.",
  socials: contactData.socials,
};

// ── LOCKED — navigation ──
export const nav = [
  { label: "Menu", href: "#menu" },
  { label: "Why DAKSHIN", href: "#story" },
  { label: "Reviews", href: "#reviews" },
  { label: "Visit", href: "#visit" },
];

// Built once so every "directions" button stays in sync.
export const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${visit.mapQuery}`;
