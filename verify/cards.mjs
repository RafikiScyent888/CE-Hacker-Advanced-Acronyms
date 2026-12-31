/* The CE Hacker Advanced cards, checked against EC-Council's CEH Exam Blueprint v5.0, and the games driven to show no round
   deals two twins (MAC and MAC, SID and SID) and no question offers a twin as a wrong answer.
   node verify/cards.mjs                  the checks
   node verify/cards.mjs --plant=NAME     must FAIL (a defect swapped into what the server sends): count | domain | nosub | dupid |
                                          blank | comptia | giveaway | fullform | match | memory | blitz | noline     --plant=all runs each in turn

   The data: exactly 250 acronyms (the owner, 30 December 2026: "250 acronyms"), ids 1 to 250, every field filled; every card's
   domain is the one its sub-domain sits in, as the blueprint has it (sub-domains 1-20, domains 1-9); every sub-domain has cards;
   the two data files agree; no card names CompTIA; the only twins are MAC and SID.
   The pages: Match (40 rounds) and Memory (40 boards) never deal both of a twin pair; Blitz (60 questions) and Test (10 tests)
   never offer a twin, or the card itself, as a wrong answer; the back of a flash card says where the acronym sits in the blueprint. */
import http from "node:http"; import fs from "node:fs"; import path from "node:path"; import vm from "node:vm"; import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const arg = (process.argv.find((a) => a.startsWith("--plant=")) || "").slice(8);
const DATA = "js/acronyms-data.js", COMMON = "js/common.js";
const PLANTS = {
  count: [[DATA, /,\n  \{\n    "id": 250,[\s\S]*?\n  \}\n\];/, "\n];"]],
  domain: [[DATA, '"acronym": "ARP",\n    "expansion": "Address Resolution Protocol",', '"acronym": "ARP",\n    "expansion": "Address Resolution Protocol",\n    "domainWas": 4,'], [DATA, /("acronym": "ARP",[\s\S]*?"domain": )4/, "$17"]],
  nosub: [[DATA, /"sub": 9,/g, '"sub": 8,'], [DATA, /"subdomain": "Social Engineering"/g, '"subdomain": "Sniffing"']],
  dupid: [[DATA, '"id": 2,', '"id": 1,']],
  blank: [[DATA, /("acronym": "CVE",\n    "expansion": "[^"]*",\n    "definition": )"[^"]*"/, '$1""']],
  comptia: [[DATA, /("acronym": "CVE",\n    "expansion": "[^"]*",\n    "definition": ")/, "$1As on the CompTIA exam: "]],
  giveaway: [[DATA, /("acronym": "IPID",\n    "expansion": "[^"]*",\n    "definition": ")/, "$1The IPID field: "]],
  fullform: [[DATA, /("acronym": "FTP",\n    "expansion": "[^"]*",\n    "definition": ")/, "$1The File Transfer Protocol: "]],
  match: [["pages/match.html", "pairs = sampleNoTwins(ACRONYMS, ROUND_SIZE);", "pairs = sampleArray(ACRONYMS.filter((a) => a.acronym === \"MAC\" || a.acronym === \"SID\").concat(sampleArray(ACRONYMS, 4)), ROUND_SIZE);"]],
  memory: [["pages/memory.html", "const pairs = sampleNoTwins(ACRONYMS, PAIR_COUNT);", "const pairs = shuffleArray(ACRONYMS.filter((a) => a.acronym === \"MAC\").concat(sampleArray(ACRONYMS.filter((a) => a.acronym !== \"MAC\"), PAIR_COUNT - 2)));"]],
  blitz: [[COMMON, "return sampleNoTwins(pool.filter((item) => item.id !== correct.id && !twins(item, correct)), count);", "const tw = pool.filter((item) => twins(item, correct)); return tw.concat(sampleNoTwins(pool.filter((item) => item.id !== correct.id && !twins(item, correct)), count - tw.length));"]],
  noline: [["pages/flashcards.html", '$("face-blueprint").textContent = CardSet.whereLine(item);', '$("face-blueprint").textContent = "";']]
};
if (arg === "all") {
  let missed = 0;
  for (const p of Object.keys(PLANTS)) {
    const r = spawnSync(process.execPath, [fileURLToPath(import.meta.url), "--plant=" + p], { encoding: "utf8" });
    const caught = r.status !== 0; if (!caught) missed++;
    console.log((caught ? "caught " : "MISSED ") + p + ": " + ((r.stdout.match(/^FAIL .*/m) || ["(no failure)"])[0]));
  }
  console.log("PLANTS MISSED " + missed); process.exit(missed ? 1 : 0);
}
if (arg && !PLANTS[arg]) { console.log("no plant called " + arg); process.exit(2); }
const planted = {};
for (const [file, from, to] of arg ? PLANTS[arg] : []) {
  const t = planted[file] ?? fs.readFileSync(path.join(ROOT, file), "utf8"), n = t.replace(from, to);
  if (n === t) { console.log("plant " + arg + " found nothing to change in " + file); process.exit(2); }
  planted[file] = n;
}
const read = (f) => planted[f] ?? fs.readFileSync(path.join(ROOT, f), "utf8");
let fails = 0, checks = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; console.log("FAIL " + m); } };

/* ---- the data ---- */
const ctx = {}; vm.createContext(ctx); vm.runInContext(read(DATA) + "\nthis.A = ACRONYMS; this.B = BLUEPRINT;", ctx);
const A = ctx.A, B = ctx.B;
ok(A.length === 250, `250 acronyms (has ${A.length})`);
ok(B.version === "CEH Exam Blueprint v5.0" && Object.keys(B.domains).length === 9 && Object.keys(B.subdomains).length === 20, "the blueprint: v5.0, 9 domains, 20 sub-domains");
const ids = A.map((a) => a.id);
ok(new Set(ids).size === A.length && ids.every((id, i) => id === i + 1), "ids 1 to 250, each once");
for (const a of A) {
  ok(["acronym", "expansion", "definition", "subdomain"].every((k) => typeof a[k] === "string" && a[k].trim().length > 1), `${a.acronym || a.id}: every field filled`);
  const s = B.subdomains[a.sub];
  ok(!!s && a.domain === s.domain && a.subdomain === s.name, `${a.acronym}: domain ${a.domain}, sub-domain ${a.sub} "${a.subdomain}" as the blueprint has it`);
  ok(!/CompTIA/i.test(a.acronym + a.expansion + a.definition), `${a.acronym}: names no other exam's maker`);
  /* Match, Test and Blitz show the definition as the answer: a definition that names its own acronym, or says its whole full
     form, hands the answer over (found 31 December 2026: IPID's said "IPID", FTP's said "file transfer protocol") */
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\&]/g, "\\$&");
  ok(!new RegExp("(^|[^A-Za-z0-9])" + esc(a.acronym) + "([^A-Za-z0-9]|$)").test(a.definition), `${a.acronym}: the definition doesn't name its own acronym`);
  ok(!a.definition.toLowerCase().includes(a.expansion.toLowerCase()), `${a.acronym}: the definition doesn't say its own full form ("${a.expansion}")`);
}
for (let s = 1; s <= 20; s++) ok(A.filter((a) => a.sub === s).length >= 4, `sub-domain ${s} (${B.subdomains[s].name}) has at least 4 cards (has ${A.filter((a) => a.sub === s).length})`);
const json = JSON.parse(fs.readFileSync(path.join(ROOT, "data/acronyms.json"), "utf8"));
ok(arg ? true : JSON.stringify(json) === JSON.stringify(A), "data/acronyms.json and js/acronyms-data.js hold the same cards");
const twinPairs = [];
for (const a of A) for (const b of A) if (a.id < b.id && (a.acronym === b.acronym || a.expansion === b.expansion || a.definition === b.definition)) twinPairs.push(a.acronym);
ok(twinPairs.sort().join() === "MAC,SID", `the only twins are MAC and SID (found: ${twinPairs.join(", ") || "none"})`);
const isTwin = (x, y) => x.id !== y.id && (x.acronym === y.acronym || x.expansion === y.expansion || x.definition === y.definition);

/* ---- the pages ---- */
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml" };
const srv = http.createServer((q, r) => {
  const rel = decodeURIComponent(q.url.split("?")[0]).slice(1) || "index.html";
  let body; try { body = planted[rel] ?? fs.readFileSync(path.join(ROOT, rel)); } catch (e) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { "content-type": TYPES[path.extname(rel)] || "application/octet-stream" }); r.end(body);
}).listen(0);
const base = "http://127.0.0.1:" + srv.address().port + "/";
const pw = await import("/opt/node22/lib/node_modules/playwright/index.mjs"); const { chromium } = pw.default || pw;
const br = await chromium.launch({ executablePath: process.env.CHROME || "/opt/pw-browsers/chromium", args: ["--headless=new", "--no-sandbox"] });
const page = await br.newPage();
const errors = []; page.on("pageerror", (e) => errors.push(e.message));
const ready = () => page.waitForFunction(() => document.documentElement.dataset.cardsReady === "1");   /* the card set is read when a page opens (js/card-sets.js) */
const byAcr = (s) => A.filter((a) => a.acronym === s);
const byText = new Map(); for (const a of A) { byText.set("d:" + a.definition, a); byText.set("e:" + a.expansion, a); }

/* Match: 40 rounds; no acronym twice on the left (two "MAC" buttons can't be told apart) */
await page.goto(base + "pages/match.html?set=acronyms"); await ready();
let worst = "";
for (let i = 0; i < 40; i++) {
  const left = await page.$$eval("#col-acronyms .match-item", (b) => b.map((x) => x.textContent.trim()));
  if (new Set(left).size !== left.length) { worst = left.join(" "); break; }
  await page.evaluate(() => startRound());
}
ok(!worst, "Match: 40 rounds, never two cards with the same acronym" + (worst ? " (dealt: " + worst + ")" : ""));

/* Memory: 40 boards; no twin pair (two MAC tiles and two expansions make a board that can't be solved by reading) */
await page.goto(base + "pages/memory.html?set=acronyms"); await ready();
worst = "";
for (let i = 0; i < 40; i++) {
  const ids2 = await page.evaluate(() => [...new Set(cards.map((c) => c.id))]);
  const dealt = ids2.map((id) => A[id - 1]);
  if (dealt.some((x) => dealt.some((y) => isTwin(x, y)))) { worst = dealt.map((d) => d.acronym).join(" "); break; }
  await page.evaluate(() => startRound());
}
ok(!worst, "Memory: 40 boards, never both of a twin pair" + (worst ? " (dealt: " + worst + ")" : ""));

/* Blitz: 60 questions, including every MAC and SID; the wrong answers are never the card itself, its twin, or each other's twin */
await page.goto(base + "pages/blitz.html?set=acronyms"); await ready();
await page.click("#start-btn"); await page.waitForTimeout(150);
const qs = [...byAcr("MAC"), ...byAcr("SID")];
let blitzBad = "";
for (let i = 0; i < 60; i++) {
  const forced = qs[i % qs.length];
  if (i < 16) await page.evaluate((id) => { queue.push(ACRONYMS.find((a) => a.id === id)); renderQuestion(); }, forced.id);
  else await page.evaluate(() => renderQuestion());
  const shown = await page.evaluate(() => ({ acr: document.getElementById("quiz-acronym").textContent, opts: [...document.querySelectorAll("#quiz-options .quiz-option")].map((b) => b.textContent) }));
  const cards = shown.opts.map((t) => byText.get("d:" + t));
  if (cards.some((c) => !c)) { blitzBad = "an option that is no card's definition"; break; }
  const right = cards.filter((c) => c.acronym === shown.acr);
  if (right.length !== 1 || cards.some((x) => cards.some((y) => isTwin(x, y)))) { blitzBad = shown.acr + ": " + cards.map((c) => c.acronym + " (" + c.expansion + ")").join(", "); break; }
}
ok(!blitzBad, "Blitz: 60 questions, every MAC and SID among them, one right answer and no twin offered" + (blitzBad ? " (" + blitzBad + ")" : ""));

/* Test: 10 tests of 15; one right answer per question, no twin among the options */
await page.goto(base + "pages/test.html?set=acronyms"); await ready();
let testBad = "";
for (let t = 0; t < 10 && !testBad; t++) {
  const qq = await page.evaluate(() => { questions = buildQuestions(); return questions.map((q) => ({ id: q.item.id, opts: q.options.map((o) => o.id) })); });
  for (const q of qq) {
    const opts = q.opts.map((id) => A[id - 1]);
    if (opts.filter((o) => o.id === q.id).length !== 1 || opts.some((x) => opts.some((y) => isTwin(x, y)))) { testBad = A[q.id - 1].acronym + ": " + opts.map((o) => o.acronym).join(", "); break; }
  }
}
ok(!testBad, "Test: 10 tests, one right answer and no twin among the options" + (testBad ? " (" + testBad + ")" : ""));

/* Flashcards: the back of the card names the card's domain and sub-domain */
await page.goto(base + "pages/flashcards.html?set=acronyms"); await ready();
const fc = await page.evaluate(() => ({ acr: document.getElementById("face-acronym").textContent, line: document.getElementById("face-blueprint").textContent }));
const card = A.find((a) => a.acronym === fc.acr);
ok(!!card && fc.line === `Blueprint v5.0, Domain ${card.domain}: ${B.domains[card.domain]}. Sub-domain: ${card.subdomain}.`, `Flashcards: the back says where ${fc.acr} sits in the blueprint (shows "${fc.line}")`);
ok(errors.length === 0, "no page errors (" + errors.join(" | ") + ")");

await br.close(); srv.close();
console.log((arg ? "[plant " + arg + "] " : "") + checks + " checks; CARD FAILURES " + fails);
process.exit(fails ? 1 : 0);
