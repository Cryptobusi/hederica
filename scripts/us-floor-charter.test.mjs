import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const page = readFileSync("src/site/html/us-floor-charter.html", "utf8");
const index = readFileSync("src/site/html/index.html", "utf8");
const study = readFileSync("src/site/html/study.html", "utf8");
const sitemap = readFileSync("public/sitemap.xml", "utf8");

const PASSAGES = [
  "The US Floor Charter",
  "An Economy That Beats Like a Heart—Not a Clenched Fist.",
  "Why Now: Ending the Era of the Clenched Fist",
  "The Five Articles of the Charter",
  "1. Floor-First Seniority",
  "The Daily Floor ($100.00/day outside Health; 100 Creos/day in the Health pilot)",
  "2. Sum = 0 Mutual Credit",
  "Every unit of Creo issued on the Public Tape is paired with an equal and opposite peer-attested deed or obligation (Sum = 0).",
  "3. Penny-Level Legibility",
  "usd_cents",
  "micro_creos",
  "4. Anti-Capture, Forced Relaxation, and Third Seat Refusal",
  "+2 Creo per co-signed deed, capped at 25/day",
  "5. Stewardship to Member DAO",
  "$1 = 100 Creo",
  "Risks and Safeguards",
  "Pre-DAO stewardship risk:",
  "Testnet-to-mainnet transition:",
  "Co-signing collusion:",
  "External legal limits:",
  "US Legal &amp; Tax FAQ",
  "Is Creo a security or an investment contract?",
  "Does Hederica or lgme.app hold or transmit my US dollars?",
  "How does this work with IRS barter and income tax rules?",
  "Why is the Floor framed as a utility instead of charity or UBI?",
  "What happens if I want to stop participating?",
  "Constitutional Notice:",
  "Every penny accounted. Every deed attested. Foundation first.",
];

test("the US Floor Charter page reproduces the revised wording", () => {
  assert.match(page, /<title>The US Floor Charter · Hederica<\/title>/);
  assert.match(page, /<h1>The US Floor Charter<\/h1>/);
  for (const passage of PASSAGES) assert.ok(page.includes(passage), passage);
  assert.equal(page.includes("\\sum"), false);
  assert.equal(page.includes("\\Sigma"), false);
  assert.ok(page.includes("Sum = 0"));
  assert.equal(page.includes("$Trust") || page.includes("$TRUST"), false);
});

test("the Charter links the Technical Spec and the live pilot", () => {
  assert.match(page, /href="\/technical"/);
  assert.match(page, /href="https:\/\/v2\.lgme\.app"/);
});

test("desk, study shelf, and sitemap link the US Floor Charter", () => {
  assert.match(index, /href="\/us-floor-charter"/);
  assert.match(study, /href="\/us-floor-charter"/);
  assert.match(sitemap, /https:\/\/hederica\.com\/us-floor-charter/);
  assert.equal(index.includes("$Trust") || study.includes("$Trust"), false);
});
