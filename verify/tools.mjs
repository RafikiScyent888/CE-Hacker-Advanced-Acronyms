/* The Tools slot (31 December 2026): the owner's tool list, pasted as it is into data/tools.txt, read by js/card-sets.js.
   node verify/tools.mjs                  the checks
   node verify/tools.mjs --plant=NAME     must FAIL (a defect swapped into what the server sends); --plant=all runs each in turn
   node verify/tools.mjs --export=DIR     writes a copy of the site with the dummy list in it, for the AAA and layout sweeps

   Every check of how the slot behaves runs on a DUMMY list: invented names and placeholder descriptions, laid out the way the
   owner's list is (an unnumbered first heading, numbered headings, "N. Name: description" lines, a list of sources at the end
   of a group's last line, closing questions after the last tool, one tool listed twice: on its own and in "A / B IoT"). The
   real data/tools.txt is checked too: as it stands (notes only) the site must stay exactly as it was; once it holds the
   owner's list, every tool must read as a card (a name, a description that doesn't name its own tool, no two the same) and the
   games must deal it.
   The dummy list:
   - read: 120 tools in 10 groups, the heading numbers left off the group names, the sources left off, the closing lines
     neither tools nor headings; the same with Windows line ends; the notes-only file reads as no tools
   - twins: exactly the tool listed twice and its combined line ("Velkor", "Dastin", "Velkor / Dastin IoT")
   - the home page: the picker, nothing chosen until the student chooses, the tiles carrying the set, remembered
   - a game opened without a set: the picker, nothing dealt, Start with nothing chosen says so, the remembered set preselected,
     Start opens the set, the bar names it and Change set comes back
   - each game on Tools and on Acronyms and tools: wrong answers of the question's own kind, one right answer, no twins, the
     question's words ("What does this tool do?"), a tool's group on the back of its flash card, Memory's faces fitting at desk
     and phone width, what the owner wrote shown as written (a "<" and "&" in it)
   - the Know it and Study it lists kept across sets; Clear clears only the set on screen
   - bests and the Test's history kept per set, the acronyms on the keys they always had
   - fewer than 8 tools (or the notes-only file): no picker, no bar, the acronyms dealt as before */
import http from "node:http"; import fs from "node:fs"; import path from "node:path"; import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const arg = (process.argv.find((a) => a.startsWith("--plant=")) || "").slice(8);
const exportDir = (process.argv.find((a) => a.startsWith("--export=")) || "").slice(9);
const SITE = "ce-hacker-advanced-acronyms";

/* ---------- the dummy list, in the owner's layout (no real tool's name or description) ---------- */
function dummyList(count = 120) {
  const pre = ["Quor", "Brin", "Tal", "Vesk", "Orn", "Pell", "Dun", "Mire", "Strand", "Hollo", "Kest", "Varn"];
  const suf = ["vel", "dash", "meric", "ock", "ith", "ara", "umb", "eon", "isk", "ard"];
  const special = { 4: "Velkor", 5: "Dastin", 20: "Ostrel (OSX)", 60: "Brimsel Agent / Tavorkey", 77: "Cairn & Abbot",
    99: "Corvane (Harbour Exploitation Framework)", 101: "Quillon / Netharp (Invexa)", 112: "Velkor / Dastin IoT" };
  const lens = [44, 58, 71, 86, 97, 104, 112];
  const fill = " written only to try the layout of a long line of text on a small card or tile, and nothing else at all here";
  const lines = [];
  for (let n = 1; n <= count; n++) {
    const g = Math.floor((n - 1) / 12) + 1;
    if ((n - 1) % 12 === 0) {
      if (n > 1) lines.push("");
      lines.push(g === 1 ? "Sample Group One (Test)" : `${g}. Sample Group ${g} & More`);
      lines.push("");
    }
    const name = special[n] || pre[Math.floor((n - 1) / 10) % pre.length] + suf[(n - 1) % 10];
    let what = n === 33 ? "Placeholder text with <tags> & signs, shown as written, for test card 33." : `Placeholder text for test card ${n},`;
    if (n !== 33) { const L = lens[n % lens.length]; for (const w of fill.split(" ").filter(Boolean)) { if ((what + " " + w).length > L) break; what += " " + w; } what = what.replace(/,$/, "") + "."; }
    let line = `${n}. ${name}: ${what}`;
    if (n % 12 === 0 || n === count) line += " [[1](https://example.com/one), [2](https://example.com/two)]";
    lines.push(line);
  }
  lines.push("", "If you are getting ready for the exam, would you like to:",
    "Drill down into something longer than any heading would ever be, with no stop at the end of it, as the pasted text had",
    "", "Is this helpful?");
  return lines.join("\n");
}
const DUMMY = dummyList();
const REAL = fs.readFileSync(path.join(ROOT, "data/tools.txt"), "utf8");   /* the file as it is in the repo */
const NOTES = REAL.split("\n").filter((l) => /^\s*#/.test(l) || !l.trim()).join("\n");   /* its notes alone, the file as it was before the list */
const SEVEN = DUMMY.split("\n").filter((l) => !/^([89]|\d\d+)\. /.test(l)).join("\n");   /* tools 1 to 7 only */

if (exportDir) {
  const skip = new Set([".git", "node_modules"]);
  const copy = (from, to) => { fs.mkdirSync(to, { recursive: true }); for (const e of fs.readdirSync(from, { withFileTypes: true })) { if (skip.has(e.name)) continue;
    const a = path.join(from, e.name), b = path.join(to, e.name); if (e.isDirectory()) copy(a, b); else fs.copyFileSync(a, b); } };
  copy(ROOT, exportDir);
  fs.writeFileSync(path.join(exportDir, "data/tools.txt"), DUMMY);
  console.log("exported with the dummy list: " + exportDir); process.exit(0);
}

const C = "js/common.js", CS = "js/card-sets.js";
const PLANTS = {
  twinsoff: [[C, "if (ta) return a.definition === b.definition || (a.keys || []).some((k) => (b.keys || []).indexOf(k) >= 0);", "if (ta) return a.definition === b.definition;"]],
  oldtwins: [[C, '  if (ta !== tb) return false;   /* an acronym and a tool never read as the same answer */\n', ""], [C, "  if (ta) return a.definition === b.definition || (a.keys || []).some((k) => (b.keys || []).indexOf(k) >= 0);\n", ""]],
  mixkind: [["pages/blitz.html", "pickDistractors(item, CardSet.sameKind(item), OPTION_COUNT - 1)", "pickDistractors(item, ACRONYMS, OPTION_COUNT - 1)"]],
  testmix: [["pages/test.html", "shuffleArray(CardSet.sameKind(item))", "shuffleArray(ACRONYMS)"]],
  testtwins: [["pages/test.html", 'if (CardSet.isTool(item) && (twins(x, item) || out.some((o) => twins(o, x)))) continue;', ""]],
  nosources: [[CS, '.replace(/\\s*\\[\\[\\d+\\]\\(.*$/, "")', '.replace(/$^/, "")']],
  headingnum: [[CS, 'group = line.replace(/^\\d{1,3}[.)]\\s+/, "").trim();', "group = line;"]],
  junk: [[CS, "if (line.length <= 90 && !/[.?!:]$/.test(line)) group", "if (true) group"]],
  minimum: [[CS, "active = TOOLS.length >= MIN_TOOLS;", "active = TOOLS.length > 0;"]],
  nopicker: [[CS, "      showPicker();\n", "      run();\n"]],
  noremember: [[CS, "      if (current) remember(current);\n", ""]],
  wipelists: [["pages/flashcards.html", 'new Map(CardSet.cardsFor("all").map(', "new Map(ACRONYMS.map("], ["pages/flashcards.html", ' || /^tool:/.test(String(id))', ""]],
  clearall: [["pages/flashcards.html", "      ACRONYMS.forEach((a) => { lists.know.delete(a.id); lists.study.delete(a.id); });", "      lists.know.clear(); lists.study.clear();"]],
  sharedbest: [[C, "return `${this.site}:best:${set}${game}`;", "return `${this.site}:best:${game}`;"]],
  sharedhistory: [["pages/test.html", "localStorage.getItem(CardSet.keyFor(HISTORY_KEY))", "localStorage.getItem(HISTORY_KEY)"], ["pages/test.html", "localStorage.setItem(CardSet.keyFor(HISTORY_KEY),", "localStorage.setItem(HISTORY_KEY,"]],
  nogroup: [[CS, "return item.group ? `Tool group: ${item.group}.` : \"\";", 'return "";']],
  unescaped: [["pages/memory.html", "${CardSet.esc(card.label)}", "${card.label}"]],
  askline: [["pages/blitz.html", '      document.querySelector("#game-area .quiz-prompt-label").textContent = CardSet.askLine(item, true);\n', ""]],
  memoryfit: [["css/styles.css", "  .memory-face {\n    font-size: 0.62rem;\n  }", "  .memory-face {\n    font-size: 1.5rem;\n  }"]],   /* the phone's tiles: 117px wide */
  homeshows: [["index.html", "      if (!CardSet.active) return;\n", ""]],
};
if (arg === "all") {
  let missed = 0;
  for (const p of Object.keys(PLANTS)) {
    const r = spawnSync(process.execPath, [fileURLToPath(import.meta.url), "--plant=" + p], { encoding: "utf8" });
    const caught = r.status === 1; if (!caught) missed++;
    console.log((caught ? "caught " : "MISSED ") + p + ": " + ((r.stdout.match(/^FAIL .*/m) || [r.status === 2 ? r.stdout.trim() : "(no failure)"])[0]));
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

let fails = 0, checks = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; console.log("FAIL " + m); } };
let TOOLS_TXT = DUMMY;   /* what the server sends as data/tools.txt, scenario by scenario */
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".txt": "text/plain; charset=utf-8" };
const srv = http.createServer((q, r) => {
  const rel = decodeURIComponent(q.url.split("?")[0]).slice(1) || "index.html";
  let body;
  if (rel === "data/tools.txt") body = TOOLS_TXT;
  else { try { body = planted[rel] ?? fs.readFileSync(path.join(ROOT, rel)); } catch (e) { r.writeHead(404); return r.end(); } }
  r.writeHead(200, { "content-type": TYPES[path.extname(rel)] || "application/octet-stream", "cache-control": "no-store" }); r.end(body);
}).listen(0);
const base = "http://127.0.0.1:" + srv.address().port + "/";
const pw = await import("/opt/node22/lib/node_modules/playwright/index.mjs"); const { chromium } = pw.default || pw;
const br = await chromium.launch({ executablePath: process.env.CHROME || "/opt/pw-browsers/chromium", args: ["--headless=new", "--no-sandbox"] });
const errors = [];
async function open(url, { ctx, width = 1280, easier = false } = {}) {
  const c = ctx || await br.newContext({ viewport: { width, height: 900 } });
  if (easier && !ctx) await c.addInitScript(() => localStorage.setItem("cwp-easier-reading", "1"));
  const p = await c.newPage(); p.on("pageerror", (e) => errors.push(url + ": " + e.message));
  await p.goto(base + url); await p.waitForFunction(() => document.documentElement.dataset.cardsReady === "1");
  await p.waitForTimeout(60);
  return { p, ctx: c };
}
const shown = (p, sel) => p.evaluate((s) => { const e = document.querySelector(s); if (!e) return false; const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== "hidden"; }, sel);
const GAMES = ["flashcards", "match", "memory", "test", "blitz"];

/* ---------- the dummy list, read ---------- */
let { p, ctx } = await open("index.html");
const R = await p.evaluate(([d, notes, seven]) => {
  const a = CardSet.parseTools(d), crlf = CardSet.parseTools(d.replace(/\n/g, "\r\n"));
  const all = a.cards, tw = [];
  for (const x of all) for (const y of all) if (x.n < y.n && twins(x, y)) tw.push(x.acronym + " | " + y.acronym);
  return { n: all.length, nums: all.map((c) => c.n), groups: [...new Set(all.map((c) => c.group))], perGroup: all.map((c) => c.group),
    defs: all.map((c) => c.definition), names: all.map((c) => c.acronym), ids: all.map((c) => c.id), skipped: a.skipped,
    same: JSON.stringify(crlf) === JSON.stringify(a), notes: CardSet.parseTools(notes).cards.length, seven: CardSet.parseTools(seven).cards.length, tw };
}, [DUMMY, NOTES, SEVEN]);
ok(R.n === 120 && R.nums.every((n, i) => n === i + 1), `the dummy list reads as 120 tools, numbered 1 to 120 (read ${R.n})`);
const wantGroups = ["Sample Group One (Test)"].concat([2, 3, 4, 5, 6, 7, 8, 9, 10].map((g) => `Sample Group ${g} & More`));
ok(JSON.stringify(R.groups) === JSON.stringify(wantGroups), "10 groups, named by their headings with the numbers left off (read: " + R.groups.join(" / ") + ")");
ok(R.perGroup.every((g, i) => g === wantGroups[Math.floor(i / 12)]), "each tool in the group whose heading is above it");
ok(R.defs.every((d) => !/\[\[|https?:/.test(d)), "the lists of sources are left off the descriptions");
ok(R.skipped.length === 3, `the three closing lines are neither tools nor headings (skipped ${R.skipped.length}: ${R.skipped.map((s) => s.slice(0, 30)).join(" / ")})`);
ok(R.same, "Windows line ends read the same");
ok(R.notes === 0, `the notes in data/tools.txt, on their own, read as no tools (read ${R.notes})`);
ok(R.seven === 7, "a list of 7 reads as 7");
ok(new Set(R.ids).size === 120, "every tool has its own id");
ok(R.tw.sort().join(" ; ") === "Dastin | Velkor / Dastin IoT ; Velkor | Velkor / Dastin IoT", "the only twins are the tool listed twice and its combined line (found: " + (R.tw.join(" ; ") || "none") + ")");
await ctx.close();
const D = R.names.map((name, i) => ({ name, def: R.defs[i], group: R.perGroup[i] }));
const TWIN = new Set(["Velkor|Velkor / Dastin IoT", "Dastin|Velkor / Dastin IoT"]);
const twinIn = (names) => names.some((a) => names.some((b) => TWIN.has(a + "|" + b)));
const byDef = new Map(D.map((d) => [d.def, d]));

/* ---------- the home page ---------- */
({ p, ctx } = await open("index.html"));
ok(await shown(p, "#home-sets"), "home: the set picker shows once the tool list is in");
let home = await p.evaluate(() => ({ opts: [...document.querySelectorAll("#set-select option")].map((o) => o.value + "=" + o.textContent), v: document.getElementById("set-select").value,
  hrefs: [...document.querySelectorAll("#tile-grid .tile")].map((t) => t.getAttribute("href")), count: document.getElementById("flash-count").textContent }));
ok(home.opts.join() === "=Choose a set…,acronyms=Acronyms (250),tools=Tools (120),all=Acronyms and tools (370)", "home: the sets and their counts (" + home.opts.join(", ") + ")");
ok(home.v === "" && home.hrefs.every((h) => !h.includes("?")) && home.count === "Choose a set first", "home: nothing chosen until the student chooses; the tiles open each game's own picker");
await p.selectOption("#set-select", "tools");
home = await p.evaluate(() => ({ hrefs: [...document.querySelectorAll("#tile-grid .tile")].map((t) => t.getAttribute("href")), count: document.getElementById("flash-count").textContent, key: localStorage.getItem("ce-hacker-advanced-acronyms:set") }));
ok(home.hrefs.every((h) => h.endsWith("?set=tools")) && home.count === "120 cards" && home.key === "tools", "home: choosing Tools sends every tile to the tools, and is remembered");
await p.reload(); await p.waitForFunction(() => document.documentElement.dataset.cardsReady === "1");
ok(await p.$eval("#set-select", (s) => s.value) === "tools", "home: next visit, the set is already chosen");
await ctx.close();

/* ---------- a game opened without a set ---------- */
for (const g of GAMES) {
  ({ p, ctx } = await open(`pages/${g}.html`));
  const st = await p.evaluate(() => ({ unchosen: document.body.classList.contains("set-unchosen"), n: ACRONYMS.length, v: document.getElementById("set-select") && document.getElementById("set-select").value }));
  ok(await shown(p, "#set-picker") && st.unchosen && st.n === 0 && !(await shown(p, ".game-header")) && st.v === "", `${g}: opened without a set, it shows the picker and deals nothing`);
  await p.click("#set-start");
  ok(await shown(p, "#set-note") && /Choose a set first/.test(await p.textContent("#set-note")), `${g}: Start with nothing chosen says so`);
  await p.selectOption("#set-select", "all"); await p.click("#set-start");
  await p.waitForURL(/\?set=all$/); await p.waitForFunction(() => document.documentElement.dataset.cardsReady === "1");
  const bar = await p.evaluate(() => ({ t: (document.getElementById("set-bar") || {}).textContent || "", h: (document.querySelector("#set-bar .set-change") || { getAttribute: () => "" }).getAttribute("href"), n: ACRONYMS.length }));
  ok(/Studying: Acronyms and tools together \(370\)/.test(bar.t.replace(/\s+/g, " ")) && bar.h === `${g}.html` && bar.n === 370 && !(await shown(p, "#set-picker")), `${g}: Start opens the set; the bar names it, Change set comes back (bar "${bar.t.trim().replace(/\s+/g, " ")}")`);
  const p2 = await ctx.newPage(); await p2.goto(base + `pages/${g}.html`); await p2.waitForFunction(() => document.documentElement.dataset.cardsReady === "1");
  ok(await p2.$eval("#set-select", (s) => s.value) === "all" && await p2.evaluate(() => ACRONYMS.length) === 0, `${g}: back without a set, the last set is preselected and still nothing is dealt before Start`);
  await ctx.close();
}

/* a set reached straight from its address (a bookmark, a link with ?set=) is remembered too */
({ p, ctx } = await open("pages/match.html?set=tools"));
({ p } = await open("pages/memory.html", { ctx }));
ok(await p.$eval("#set-select", (s) => s.value) === "tools", "a set opened from its address (?set=tools) is remembered: the next game opened without one has it preselected");
await ctx.close();

/* ---------- Tools ---------- */
({ p, ctx } = await open("pages/match.html?set=tools"));
let m = await p.evaluate(() => ({ n: ACRONYMS.length, kinds: [...new Set(ACRONYMS.map((c) => c.kind))] }));
ok(m.n === 120 && m.kinds.join() === "tool", `Tools: 120 cards, all tools (${m.n}, ${m.kinds})`);
let bad = "";
for (let i = 0; i < 30 && !bad; i++) {
  const left = await p.$$eval("#col-acronyms .match-item", (b) => b.map((x) => x.textContent));
  const right = await p.$$eval("#col-definitions .match-item", (b) => b.map((x) => x.textContent));
  if (left.length !== 8 || new Set(left).size !== 8 || twinIn(left) || right.some((r) => !byDef.has(r))) bad = left.join(", ");
  await p.evaluate(() => startRound());
}
const forced = await p.evaluate(() => { const pick = (s) => ACRONYMS.find((c) => c.acronym === s); const pool = [pick("Velkor"), pick("Dastin"), pick("Velkor / Dastin IoT")].concat(ACRONYMS.slice(20, 30));
  let both = 0; for (let i = 0; i < 80; i++) { const d = sampleNoTwins(pool, 12).map((c) => c.acronym); if (d.includes("Velkor / Dastin IoT") && (d.includes("Velkor") || d.includes("Dastin"))) both++; } return both; });
ok(!bad && forced === 0, `Tools, Match: 8 tools a round, each with its own description, never both of a twin pair (${bad || forced + " forced rounds with both"})`);
await ctx.close();

for (const [width, easier] of [[1280, false], [390, false], [1280, true], [390, true]]) {
  ({ p, ctx } = await open("pages/memory.html?set=tools", { width, easier }));
  if (width === 1280 && !easier) {
    let mb = "";
    for (let i = 0; i < 20 && !mb; i++) {
      const items = await p.evaluate(() => cards.map((c) => ({ id: c.id, kind: c.kind, label: c.label })));
      const byId = {}; for (const it of items) (byId[it.id] = byId[it.id] || []).push(it);
      for (const pair of Object.values(byId)) { const nm = pair.find((x) => x.kind === "acronym"), ds = pair.find((x) => x.kind === "expansion"); const d = D.find((x) => x.name === (nm && nm.label));
        if (pair.length !== 2 || !d || !ds || ds.label !== d.def) { mb = JSON.stringify(pair).slice(0, 120); break; } }
      if (!mb && twinIn(items.filter((x) => x.kind === "acronym").map((x) => x.label))) mb = "twins dealt";
      await p.evaluate(() => startRound());
    }
    ok(!mb, "Tools, Memory: each board pairs 6 tools' names with their own descriptions (" + (mb || "20 boards") + ")");
  }
  /* the longest descriptions, and the one with "<" and "&" in it, on one board, every tile turned */
  const fit = await p.evaluate(() => {
    const long = ACRONYMS.slice().sort((a, b) => b.definition.length - a.definition.length).slice(0, 5).concat(ACRONYMS.filter((c) => c.n === 33));
    cards = []; long.forEach((c) => { cards.push({ id: c.id, kind: "acronym", label: c.acronym }); cards.push({ id: c.id, kind: "expansion", label: c.definition }); });
    renderGrid(); document.querySelectorAll(".memory-card").forEach((e) => e.classList.add("flipped"));
    return [...document.querySelectorAll(".memory-face.front")].map((f) => ({ t: f.textContent.trim(), over: f.scrollHeight - f.clientHeight, wide: f.scrollWidth - f.clientWidth, tags: f.querySelectorAll("tags").length }));
  });
  await p.waitForTimeout(500);
  const over = fit.filter((f) => f.over > 1 || f.wide > 1);
  ok(!over.length, `Tools, Memory at ${width}px${easier ? ", Easier reading on" : ""}: the longest descriptions fit their tiles (${over.map((f) => f.t.slice(0, 30) + " +" + f.over + "px").join("; ") || "all fit"})`);
  if (width === 1280 && !easier) ok(fit.some((f) => f.t.includes("<tags> & signs") && f.tags === 0), "Tools, Memory: what the list says is shown as written (a \"<\" and \"&\" in it)");
  await ctx.close();
}

({ p, ctx } = await open("pages/blitz.html?set=tools"));
await p.click("#start-btn"); await p.waitForTimeout(80);
bad = "";
for (let i = 0; i < 40 && !bad; i++) {
  if (i < 12) await p.evaluate((s) => { queue.push(ACRONYMS.find((c) => c.acronym === s)); renderQuestion(); }, ["Velkor", "Dastin", "Velkor / Dastin IoT"][i % 3]);
  else await p.evaluate(() => renderQuestion());
  const q = await p.evaluate(() => ({ lab: document.querySelector("#game-area .quiz-prompt-label").textContent, name: document.getElementById("quiz-acronym").textContent, opts: [...document.querySelectorAll("#quiz-options .quiz-option")].map((b) => b.textContent) }));
  const cs = q.opts.map((t) => byDef.get(t));
  if (q.lab !== "Quick! What does this tool do?" || cs.some((c) => !c) || cs.filter((c) => c.name === q.name).length !== 1 || twinIn([q.name].concat(cs.map((c) => c.name)))) bad = JSON.stringify(q).slice(0, 200);
}
ok(!bad, "Tools, Blitz: \"What does this tool do?\", four tools' descriptions, one right, never a twin (" + (bad || "40 questions") + ")");
await ctx.close();

({ p, ctx } = await open("pages/test.html?set=tools"));
const T = await p.evaluate(() => {
  let bad = "";
  for (let t = 0; t < 10 && !bad; t++) for (const q of buildQuestions()) {
    const names = [q.item.acronym].concat(q.options.filter((o) => o.id !== q.item.id).map((o) => o.acronym));
    if (q.options.some((o) => o.kind !== "tool") || q.options.filter((o) => o.id === q.item.id).length !== 1 || q.options.length !== 4) { bad = names.join(", "); break; }
    q._names = names;
  }
  const pick = (s) => ACRONYMS.find((c) => c.acronym === s); let tw = 0;
  const VD = "Velkor / Dastin IoT", isT = (a, b) => (a === VD && (b === "Velkor" || b === "Dastin")) || (b === VD && (a === "Velkor" || a === "Dastin"));
  for (let i = 0; i < 120; i++) for (const s of ["Velkor", "Dastin", VD]) { const ns = [s].concat(pickWrongOptions(pick(s), 3).map((o) => o.acronym)); if (ns.some((a) => ns.some((b) => isT(a, b)))) tw++; }
  const lab = document.querySelector("#game-area .quiz-prompt-label").textContent;
  questions = buildQuestions(); score = 0; missed = [ACRONYMS.find((c) => c.n === 33)]; qIndex = questions.length; finishQuiz();
  const rev = document.getElementById("review-list");
  return { bad, tw, lab, rev: rev.textContent, tags: rev.querySelectorAll("tags").length };
});
ok(!T.bad, "Tools, Test: 10 tests, four tools' descriptions a question, one right (" + (T.bad || "ok") + ")");
ok(T.tw === 0, `Tools, Test: a twin is never offered as a wrong answer (${T.tw} of 360 forced questions did)`);
ok(T.lab === "What does this tool do?", `Tools, Test: the question says "What does this tool do?" (says "${T.lab}")`);
ok(T.rev.includes("<tags> & signs") && T.tags === 0, "Tools, Test: the review list shows what the list says, as written");
await ctx.close();

({ p, ctx } = await open("pages/flashcards.html?set=tools"));
bad = "";
for (let i = 0; i < 12 && !bad; i++) {
  const f = await p.evaluate(() => ({ name: document.getElementById("face-acronym").textContent, exp: document.getElementById("face-expansion"), def: document.getElementById("face-definition").textContent,
    line: document.getElementById("face-blueprint").textContent, hint: document.querySelector(".flashcard-face.front .hint").textContent })).catch(() => null);
  const g = await p.evaluate(() => document.getElementById("face-expansion").hidden);
  const d = D.find((x) => x.name === f.name);
  if (!d || f.def !== d.def || f.line !== `Tool group: ${d.group}.` || !g || f.hint !== "Tap to reveal") bad = JSON.stringify({ name: f.name, line: f.line, hint: f.hint, hidden: g });
  await p.click("#next-btn");
}
ok(!bad, "Tools, Flashcards: the name, its description, and its group on the back (" + (bad || "12 cards") + ")");
await ctx.close();

/* ---------- Acronyms and tools ---------- */
({ p, ctx } = await open("pages/blitz.html?set=all"));
await p.click("#start-btn"); await p.waitForTimeout(80);
bad = ""; const seen = { tool: 0, acronym: 0 };
for (let i = 0; i < 60 && !bad; i++) {
  await p.evaluate(() => renderQuestion());
  const q = await p.evaluate(() => { const lab = document.querySelector("#game-area .quiz-prompt-label").textContent, name = document.getElementById("quiz-acronym").textContent;
    const opts = [...document.querySelectorAll("#quiz-options .quiz-option")].map((b) => ACRONYMS.find((c) => c.definition === b.textContent));
    const item = ACRONYMS.find((c) => c.acronym === name && opts.some((o) => o && o.id === c.id));
    return { lab, name, kind: item && item.kind, kinds: opts.map((o) => o && o.kind) }; });
  if (q.kind) seen[q.kind]++;
  const want = q.kind === "tool" ? "Quick! What does this tool do?" : "Quick! What does this acronym mean?";
  if (!q.kind || q.kinds.some((k) => k !== q.kind) || q.lab !== want) bad = JSON.stringify(q);
}
ok(!bad && seen.tool > 0 && seen.acronym > 0, `Acronyms and tools, Blitz: a tool's wrong answers are tools', an acronym's acronyms', and the question says which (${bad || seen.tool + " tools, " + seen.acronym + " acronyms"})`);
await ctx.close();

({ p, ctx } = await open("pages/test.html?set=all"));
const TA = await p.evaluate(() => {
  let bad = "", labs = {};
  for (let t = 0; t < 10 && !bad; t++) { questions = buildQuestions(); picks = [];
    questions.forEach((q, i) => { if (q.options.some((o) => o.kind !== q.item.kind) || q.options.filter((o) => o.id === q.item.id).length !== 1) bad = q.item.acronym;
      view = qIndex = i; renderQuestion(); labs[q.item.kind + ":" + document.querySelector("#game-area .quiz-prompt-label").textContent] = 1; }); }
  return { bad, labs: Object.keys(labs).sort() };
});
ok(!TA.bad && TA.labs.join() === "acronym:What does this acronym mean?,tool:What does this tool do?", `Acronyms and tools, Test: wrong answers of the question's own kind, and the question says which (${TA.bad || TA.labs.join(" / ")})`);
await ctx.close();

({ p, ctx } = await open("pages/flashcards.html?set=all"));
const fk = { tool: "", acronym: "" };
for (let i = 0; i < 40 && (!fk.tool || !fk.acronym); i++) {
  const f = await p.evaluate(() => { const name = document.getElementById("face-acronym").textContent; const c = ACRONYMS.find((x) => x.acronym === name);
    return { kind: c && c.kind, hint: document.querySelector(".flashcard-face.front .hint").textContent, line: document.getElementById("face-blueprint").textContent }; });
  if (f.kind && !fk[f.kind]) fk[f.kind] = f.hint + " | " + f.line.slice(0, 15);
  await p.click("#next-btn");
}
ok(/^Tool: tap to reveal \| Tool group: /.test(fk.tool) && /^Acronym: tap to reveal \| Blueprint v5.0/.test(fk.acronym), `Acronyms and tools, Flashcards: the front says Tool or Acronym; the back, the group or the blueprint (${fk.tool} ; ${fk.acronym})`);
await ctx.close();

({ p, ctx } = await open("pages/match.html?set=all"));
bad = "";
for (let i = 0; i < 30 && !bad; i++) { const left = await p.$$eval("#col-acronyms .match-item", (b) => b.map((x) => x.textContent)); if (new Set(left).size !== left.length || twinIn(left)) bad = left.join(", "); await p.evaluate(() => startRound()); }
ok(!bad, "Acronyms and tools, Match: never two cards with the same name or a twin pair (" + (bad || "30 rounds") + ")");
await ctx.close();

/* ---------- the lists across sets ---------- */
ctx = await br.newContext({ viewport: { width: 1280, height: 900 } });
const counts = async (q) => q.evaluate(() => [document.getElementById("hud-know").textContent, document.getElementById("hud-study").textContent].join(","));
({ p } = await open("pages/flashcards.html?set=acronyms", { ctx }));
await p.click("#know-btn");
({ p } = await open("pages/flashcards.html?set=tools", { ctx }));
const c1 = await counts(p); await p.click("#study-btn");
({ p } = await open("pages/flashcards.html?set=acronyms", { ctx }));
const c2 = await counts(p);
({ p } = await open("pages/flashcards.html?set=tools", { ctx }));
const c3 = await counts(p); await p.click("#clear-btn"); await p.click("#clear-yes"); const c4 = await counts(p);
({ p } = await open("pages/flashcards.html?set=acronyms", { ctx }));
const c5 = await counts(p);
ok(c1 === "0,0" && c2 === "1,0" && c3 === "0,1", `the lists: a tool marked in Tools leaves the acronyms' marks as they were (tools ${c1} then ${c3}; acronyms ${c2})`);
ok(c4 === "0,0" && c5 === "1,0", `the lists: Clear in Tools clears the tools only (tools ${c4}; acronyms ${c5})`);
await ctx.close();

/* ---------- bests and the Test's history per set ---------- */
ctx = await br.newContext();
const keys = {};
for (const s of ["acronyms", "tools", "all"]) { ({ p } = await open(`pages/test.html?set=${s}`, { ctx })); keys[s] = await p.evaluate(() => Scores.key("match-time")); }
const hist = await p.evaluate(() => Object.keys(localStorage).filter((k) => k.includes("test-history")).sort());
ok(keys.acronyms === SITE + ":best:match-time" && keys.tools === SITE + ":best:tools:match-time" && keys.all === SITE + ":best:all:match-time", `bests per set, the acronyms on the key they always had (${Object.values(keys).join(", ")})`);
ok(hist.join() === [SITE + ":test-history", SITE + ":test-history:all", SITE + ":test-history:tools"].join(), `the Test's history per set (${hist.join(", ")})`);
await ctx.close();

/* ---------- without enough tools: the site as it was ---------- */
for (const [label, txt] of [["the notes-only file", NOTES], ["a list of 7", SEVEN]]) {
  TOOLS_TXT = txt;
  ({ p, ctx } = await open("index.html"));
  ok(!(await shown(p, "#home-sets")), `${label}: no picker on the home page`);
  await ctx.close();
  for (const g of GAMES) {
    ({ p, ctx } = await open(`pages/${g}.html?set=tools`));
    const s = await p.evaluate(() => ({ n: ACRONYMS.length, kinds: [...new Set(ACRONYMS.map((c) => c.kind))].join(), picker: !!document.getElementById("set-picker"), bar: !!document.getElementById("set-bar"), key: Scores.key("x") }));
    ok(s.n === 250 && s.kinds === "acronym" && !s.picker && !s.bar && s.key === SITE + ":best:x", `${label}, ${g}: the 250 acronyms, no picker, no bar, the old keys (${JSON.stringify(s)})`);
    await ctx.close();
  }
}

/* ---------- the real data/tools.txt ---------- */
/* A description gives its answer away when it says the tool's name: the whole name, or any other name it goes by (each part split
   off by "/" or brackets: "Process Monitor (Procmon)" is "Process Monitor" and "Procmon"). A common word from the name
   ("process", "OSINT") is not the name. */
function selfNamed(name, what) {
  const alts = [name, ...name.split(/\s*\/\s*|\s*[()]\s*/)].map((a) => a.trim()).filter((a) => a.length >= 3);
  return alts.some((a) => new RegExp("(^|[^a-z0-9])" + a.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s+") + "([^a-z0-9]|$)", "i").test(what));
}
for (const [name, what, want] of [
  ["Process Monitor (Procmon)", "Tracks process activity in real time.", false],
  ["Process Monitor (Procmon)", "Procmon tracks process activity.", true],
  ["Process Monitor (Procmon)", "Like process monitor tools, it tracks activity.", true],
  ["OSINT Framework", "Organizes free OSINT tools by category.", false],
  ["OSINT Framework", "The OSINT framework sorts tools by category.", true],
  ["Velkor", "Velkor scans hosts.", true],
  ["Velkor", "Scans hosts for Velkorian services.", false],
  ["BeEF (Browser Exploitation Framework)", "Hooks browsers to run commands in them.", false],
  ["BeEF (Browser Exploitation Framework)", "A browser exploitation framework that hooks browsers.", true],
  ["Cairn & Abbot", "Recovers passwords; cairn & abbot also sniffs.", true],
]) ok(selfNamed(name, what) === want, `the own-name rule: "${name}" with "${what}" is ${want ? "" : "not "}a giveaway`);

TOOLS_TXT = REAL;
({ p, ctx } = await open("index.html"));
const real = await p.evaluate((t) => { const r = CardSet.parseTools(t), c = r.cards, tw = [];
  for (const x of c) for (const y of c) if (x.n < y.n && twins(x, y)) tw.push(x.acronym + " | " + y.acronym);
  const dup = c.filter((x, i) => c.findIndex((y) => y.definition === x.definition) !== i).map((x) => x.acronym);
  return { n: c.length, groups: [...new Set(c.map((x) => x.group))].length, empty: c.filter((x) => !x.acronym || x.definition.length < 8).map((x) => x.n), tw, dup, skipped: r.skipped, min: CardSet.MIN_TOOLS,
    names: c.map((x) => [x.acronym, x.definition]) }; }, REAL);
real.self = real.names.filter(([name, what]) => selfNamed(name, what)).map(([name]) => name);
await ctx.close();
if (real.n === 0) console.log("data/tools.txt: no tools in it yet, so the site shows the acronyms only (as it should)");
else {
  ok(real.n >= real.min, `data/tools.txt: ${real.n} tools; the Tools set needs ${real.min}`);
  ok(!real.empty.length, "data/tools.txt: every tool has a name and a description (not: " + real.empty.join(", ") + ")");
  ok(!real.self.length, "data/tools.txt: no description names its own tool (" + real.self.join(", ") + ")");
  ok(!real.dup.length, "data/tools.txt: no two descriptions the same (" + real.dup.join(", ") + ")");
  console.log(`data/tools.txt: ${real.n} tools in ${real.groups} groups; twins (never dealt together): ${real.tw.join(" ; ") || "none"}; lines left off: ${real.skipped.length}`);
  real.skipped.forEach((s) => console.log("  left off: " + s.slice(0, 100)));
  for (const [width, easier] of [[1280, false], [390, false], [1280, true], [390, true]]) {
    ({ p, ctx } = await open("pages/memory.html?set=tools", { width, easier }));
    const fit = await p.evaluate(() => { const long = ACRONYMS.slice().sort((a, b) => b.definition.length - a.definition.length).slice(0, 6);
      cards = []; long.forEach((c) => { cards.push({ id: c.id, kind: "acronym", label: c.acronym }); cards.push({ id: c.id, kind: "expansion", label: c.definition }); });
      renderGrid(); document.querySelectorAll(".memory-card").forEach((e) => e.classList.add("flipped"));
      return [...document.querySelectorAll(".memory-face.front")].filter((f) => f.scrollHeight - f.clientHeight > 1 || f.scrollWidth - f.clientWidth > 1).map((f) => f.textContent.trim().slice(0, 30)); });
    ok(!fit.length, `data/tools.txt, Memory at ${width}px${easier ? ", Easier reading on" : ""}: the longest descriptions fit their tiles (${fit.join("; ") || "all fit"})`);
    await ctx.close();
  }
  for (const g of GAMES) { ({ p, ctx } = await open(`pages/${g}.html?set=all`)); if (g === "blitz") await p.click("#start-btn"); await p.waitForTimeout(100); await ctx.close(); }
}

ok(errors.length === 0, "no page errors (" + errors.slice(0, 5).join(" | ") + ")");
await br.close(); srv.close();
console.log((arg ? "[plant " + arg + "] " : "") + checks + " checks; TOOLS FAILURES " + fails);
process.exit(fails ? 1 : 0);
