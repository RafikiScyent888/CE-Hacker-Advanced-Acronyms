/* =========================================================
   CE Hacker Advanced: Acronyms — the card sets (31 December 2026)

   The owner wrote the tool deck: a list of tools pasted, as it is, into
   data/tools.txt. This script reads that file when a page opens and makes
   each numbered "Name: description" line a card. The line above a run of
   tools (a heading, with or without a number) is those tools' group,
   shown on the back of the flashcard. A list of sources at the end of a
   line ("[[1](https://...), [2](...)]") is left off, and so is any line
   that is neither a tool nor a heading (a question at the end, a note).
   Lines starting with # are notes for whoever edits the file.

   Until the file holds at least MIN_TOOLS tools, nothing changes: no
   picker, no Tools set, every game deals the acronyms as before. Once it
   does, the home page and every game offer three sets, Acronyms, Tools,
   and Acronyms and tools, and (as on the command site) a game deals
   nothing until one is chosen. The last pick is remembered and shown
   already chosen.

   Loaded after js/acronyms-data.js and js/common.js. The games call
   CardSet.start(run) in place of running at once: ACRONYMS is filled
   with the chosen set's cards (in place, so every page's code keeps
   reading ACRONYMS) and then run() is called. Best scores and the Test's
   history are kept per set; the acronyms keep the keys they always had.
   ========================================================= */
const CardSet = (() => {
  const SITE = "ce-hacker-advanced-acronyms";
  const KEY = SITE + ":set";
  const MIN_TOOLS = 8;
  const SETS = {
    acronyms: { label: "Acronyms", long: "Acronyms" },
    tools: { label: "Tools", long: "Tools" },
    all: { label: "Acronyms and tools", long: "Acronyms and tools together" },
  };
  const ORDER = ["acronyms", "tools", "all"];
  const ACR = typeof ACRONYMS !== "undefined" ? ACRONYMS.slice() : [];
  ACR.forEach((c) => { if (!c.kind) c.kind = "acronym"; });
  let TOOLS = [];
  let active = false;   /* true once data/tools.txt holds enough tools */
  let current = null;   /* the set being studied; null while a game waits for a choice */
  let isReady = false;
  const waiting = [];

  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[ch]);

  /* ---------- reading the owner's list ---------- */
  const STOP = new Set(["the", "a", "an", "and", "of"]);
  /* The names a tool goes by: "Shodan / Censys IoT" is Shodan and Censys; "Zeek (Bro)" is Zeek and Bro. Two tools that
     share one (Shodan on its own and "Shodan / Censys IoT") are twins: never dealt together, never each other's wrong answer. */
  function nameKeys(name) {
    const keys = new Set();
    const whole = name.toLowerCase().replace(/[^a-z0-9]/g, "");
    if (whole) keys.add(whole);
    name.split(/\s*\/\s*|\s*[()]\s*/).forEach((alt) => {
      const words = alt.trim().split(/\s+/).filter((w) => !STOP.has(w.toLowerCase()));
      const first = (words[0] || "").toLowerCase().replace(/[^a-z0-9]/g, "");
      if (first.length >= 2) keys.add(first);
    });
    return [...keys];
  }

  function parseTools(text) {
    const cards = [], skipped = [], ids = new Set();
    let group = "";
    const lines = String(text || "").replace(/^\uFEFF/, "").split(/\r\n|\r|\n/);
    for (const raw of lines) {
      const line = raw.replace(/\s*\[\[\d+\]\(.*$/, "").trim();   /* a list of sources at the end of a line */
      if (!line || line.charAt(0) === "#") continue;
      const m = /^(\d{1,3})[.)]\s+(.+?):\s+(\S.*)$/.exec(line);
      if (m && !/^https?$/i.test(m[2].trim())) {
        const name = m[2].trim(), what = m[3].trim();
        let id = "tool:" + (name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "tool");
        for (let k = 2; ids.has(id); k++) id = id.replace(/~\d+$/, "") + "~" + k;
        ids.add(id);
        cards.push({ id, kind: "tool", n: +m[1], acronym: name, expansion: "", definition: what, group, keys: nameKeys(name) });
        continue;
      }
      /* a heading: short, and not a sentence or a question */
      if (line.length <= 90 && !/[.?!:]$/.test(line)) group = line.replace(/^\d{1,3}[.)]\s+/, "").trim();
      else skipped.push(line);
    }
    return { cards, skipped };
  }

  /* ---------- the chosen set ---------- */
  function remembered() {
    try { const v = localStorage.getItem(KEY); return SETS[v] ? v : null; } catch (e) { return null; }
  }
  function remember(v) {
    if (!SETS[v]) return;
    try { localStorage.setItem(KEY, v); } catch (e) { /* blocked storage: nothing remembered */ }
  }
  function cardsFor(set) {
    if (set === "tools") return TOOLS.slice();
    if (set === "all") return ACR.concat(TOOLS);
    return ACR.slice();
  }
  /* "tools:" or "all:" in a key, so each set keeps its own bests; the acronyms keep the keys they always had */
  function prefix() { return active && current && current !== "acronyms" ? current + ":" : ""; }
  function keyFor(base) { const p = prefix(); return p ? base + ":" + p.slice(0, -1) : base; }

  /* the cards a wrong answer may come from: the same kind as the question's (an acronym's from acronyms, a tool's from tools) */
  function sameKind(item) { return ACRONYMS.filter((c) => (c.kind || "acronym") === ((item && item.kind) || "acronym")); }
  function isTool(item) { return !!item && item.kind === "tool"; }
  function askLine(item, quick) {
    if (isTool(item)) return quick ? "Quick! What does this tool do?" : "What does this tool do?";
    return quick ? "Quick! What does this acronym mean?" : "What does this acronym mean?";
  }
  /* the line on the back of a flashcard: where an acronym sits in the blueprint, or which group of the list a tool is in */
  function whereLine(item) {
    if (isTool(item)) return item.group ? `Tool group: ${item.group}.` : "";
    return typeof blueprintLine === "function" ? blueprintLine(item) : "";
  }
  /* the front of a flashcard in Acronyms and tools says which it is */
  function kindWord(item) {
    if (current !== "all") return "";
    return isTool(item) ? "Tool" : "Acronym";
  }

  function pageHref(set) {
    const p = location.pathname.split("/").pop() || "index.html";
    return set ? `${p}?set=${set}` : p;
  }
  function optionsHtml(selected) {
    return `<option value=""${selected ? "" : " selected"} disabled>Choose a set…</option>` +
      ORDER.map((k) => `<option value="${k}"${k === selected ? " selected" : ""}>${SETS[k].label} (${cardsFor(k).length})</option>`).join("");
  }

  function finish(text) {
    TOOLS = parseTools(text).cards;
    active = TOOLS.length >= MIN_TOOLS;
    if (!active) { TOOLS = []; current = "acronyms"; }
    else {
      const asked = new URLSearchParams(location.search).get("set");
      current = SETS[asked] ? asked : null;
      if (current) remember(current);
    }
    if (typeof ACRONYMS !== "undefined") {
      ACRONYMS.length = 0;
      if (current) cardsFor(current).forEach((c) => ACRONYMS.push(c));
    }
    isReady = true;
    document.documentElement.dataset.cardsReady = "1";
    waiting.splice(0).forEach((f) => f());
  }
  function ready(fn) { if (isReady) fn(); else waiting.push(fn); }

  /* ---------- a game page: run the game once its set is known; with tools and no set chosen, show the picker ---------- */
  function start(run) {
    ready(() => {
      if (!active) { run(); return; }
      if (current) { showBar(); run(); return; }
      showPicker();
    });
  }

  function showPicker() {
    document.body.classList.add("set-unchosen");
    const was = remembered();
    const game = ((document.querySelector(".game-title h1") || {}).textContent || "").trim();
    const sec = document.createElement("section");
    sec.id = "set-picker";
    sec.className = "set-picker";
    sec.setAttribute("aria-labelledby", "set-picker-title");
    sec.innerHTML = `
      <h1 id="set-picker-title">${game ? esc(game) + ": choose" : "Choose"} your cards</h1>
      <p>Study the acronyms, the tools, or both together. Nothing loads until you choose.</p>
      <div class="set-picker-row">
        <label for="set-select">Cards</label>
        <select id="set-select" class="set-select">${optionsHtml(was)}</select>
        <button type="button" class="btn btn-primary" id="set-start">Start</button>
      </div>
      <p class="set-note" id="set-note" role="alert" hidden></p>`;
    document.getElementById("topbar").insertAdjacentElement("afterend", sec);
    const sel = sec.querySelector("#set-select"), note = sec.querySelector("#set-note");
    sec.querySelector("#set-start").addEventListener("click", () => {
      if (!SETS[sel.value]) {
        note.hidden = false;
        note.textContent = "Choose a set first: Acronyms, Tools, or Acronyms and tools.";
        sel.focus();
        return;
      }
      remember(sel.value);
      location.href = pageHref(sel.value);
    });
    sel.addEventListener("change", () => { note.hidden = true; });
  }

  function showBar() {
    const bar = document.createElement("p");
    bar.className = "set-bar";
    bar.id = "set-bar";
    bar.innerHTML = `<span>Studying: <strong>${esc(SETS[current].long)}</strong> (${ACRONYMS.length})</span>
      <a class="set-change" href="${esc(pageHref(null))}">Change set</a>`;
    const head = document.querySelector(".game-header") || document.getElementById("topbar");
    head.insertAdjacentElement("afterend", bar);
  }

  const src = (document.currentScript && document.currentScript.src) || "";
  const url = src ? new URL("../data/tools.txt", src).href : "data/tools.txt";
  fetch(url, { cache: "no-cache" }).then((r) => (r.ok ? r.text() : "")).catch(() => "").then(finish, () => finish(""));

  return {
    SITE, KEY, MIN_TOOLS, SETS, ORDER, esc, parseTools, nameKeys, remembered, remember, cardsFor, prefix, keyFor,
    sameKind, isTool, askLine, whereLine, kindWord, optionsHtml, ready, start,
    get active() { return active; }, get current() { return current; }, get tools() { return TOOLS.slice(); },
  };
})();
