// Run against a deployed preview, never against live production:
// node scripts/check-captain-pause.mjs https://<preview-host>
import assert from "node:assert/strict";

const base = new URL(process.argv[2] || "http://localhost:3000");
assert(!["fishwithlocals.me", "www.fishwithlocals.me"].includes(base.hostname), "This check is preview/local only.");

const htmlOf = async (path) => {
  const response = await fetch(new URL(path, base), { redirect: "error" });
  assert.equal(response.status, 200, path);
  return (await response.text())
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "");
};

for (const locale of ["en", "cg"]) {
  const lang = locale === "cg" ? "?lang=cg" : "";
  const home = await htmlOf("/" + lang);
  assert.match(home, /href="\/captains\/feta(?:\?lang=cg)?"/i);
  assert.match(home, /href="\/captains\/backo(?:\?lang=cg)?"/i);
  assert.doesNotMatch(home, /Verified profile|Provjeren profil|Otvoren za upite|Open for inquiries|href="\/inquiry\?/i);
  for (const slug of ["feta", "backo"]) {
    const profile = await htmlOf("/captains/" + slug + lang);
    assert.match(profile, locale === "cg" ? /Ponude i upiti za ture su privremeno pauzirani/ : /Trip offers and inquiries are temporarily paused/);
    assert.doesNotMatch(profile, /Cijena po turi|Price per trip|Ribolovna tura<|Fishing trip<|Otvoren za upite|Open for inquiries|href="\/inquiry\?/i);
  }
  for (const name of ["Feta", "Baćko — Petar Radulović", ""]) {
    const params = new URLSearchParams({ captain: name, ...(locale === "cg" ? { lang: "cg" } : {}) });
    const page = await htmlOf("/inquiry?" + params);
    assert.match(page, locale === "cg" ? /Ponude i upiti za ture su privremeno pauzirani/ : /Trip offers and inquiries are temporarily paused/);
    assert.doesNotMatch(page, /name="guestName"|name="phone"|name="date"/);
  }
}

// Empty body contains no personal data and cannot create an inquiry even if
// the pause is accidentally absent (the normal route requires many fields).
const apiResponse = await fetch(new URL("/api/inquiries", base), {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: "{}",
  redirect: "error",
});
assert.equal(apiResponse.status, 503);
assert.equal((await apiResponse.json()).code, "CAPTAIN_TRIPS_PAUSED");
console.log("Captain publication pause smoke test passed for EN/CG and API.");
