# CE Hacker Advanced: Acronyms — project context

Read with `/root/.claude/CLAUDE.md`, which sets the rules and wins over this file: push to GitHub after each verified change,
AAA contrast on painted pixels, the royal palette, the program footer, Easier reading everywhere. The site's name is "CE Hacker
Advanced" (no hyphens on the website; the repo keeps its name). It sits under the Supplementary Certs tile, with its own tile
(RafikiScyent888/CE-Hacker-Advanced). The whole CEH plan (acronyms, then the quiz bank, the sims, the pen-test lab) is in the
owner's private repo, `ceh/PLAN.md`.

## What this is (31 December 2026)

The owner, 30 December 2026: "Yes, 250 acronyms and 120 tools with AI cards", then, 31 December 2026, "Build with acronyms": this
first version had the 250 acronyms only. The tool deck has a slot that reads the owner's own list (below); the AI cards (marked
"v13 course") are still to come.
- **The engine** is RafikiScyent888/Security-Acronyms at `main` f51c6d2 (14 December 2026): flashcards with "Know it" and "Study it"
  lists, Match, Memory, Test (Back, answers marked three ways, no acronym from the last three tests), Blitz, pause on the timed
  games, light and dark on the program's `cwp:theme`, Easier reading on `cwp-easier-reading`, toasts placed clear of buttons.
- **Objectives:** EC-Council's CEH Exam Blueprint v5.0 (cert.eccouncil.org; read 30 December 2026 and again 31 December 2026,
  unchanged): 9 domains, 20 sub-domains (the course's 20 modules), 125 questions. The owner's objectives doc has no CEH section.
  `BLUEPRINT` in `js/acronyms-data.js` holds the domains, their weights and the sub-domains.
- **The cards** are written from scratch (the owner: "we need to make everything from scratch"). The course decks (EC-Council's
  instructor slides, MyComputerCareer's mastery course) were read only to see what is covered; nothing is copied, and none of
  that material is in this repo. `tools/acronyms.py` holds the 316 written and the 66 cut to reach 250 (niche laws, the smaller
  internet registries, plumbing such as XML and URL); `python3 tools/make-cards.py` makes the two data files (ids 1-250, A to Z).
  Each card has `domain`, `sub` and `subdomain`; the back of a flash card says "Blueprint v5.0, Domain N: ... Sub-domain: ...".
- **Twins:** MAC (Mandatory Access Control; a Media Access Control address) and SID (Security Identifier; Session ID). No round
  of Match or Memory deals both, and neither is ever offered as the other's wrong answer (`twins`, `sampleNoTwins` and
  `pickDistractors` in `js/common.js`; the Test already skipped a wrong option with the same acronym).
- **No definition gives its answer away:** none names its own acronym or says its whole full form (found while building: 24 named
  their acronym, IPID's said "IPID"; five said their full form; all rewritten).
- **Site keys:** `ce-hacker-advanced-acronyms:best:<game>`, `ce-hacker-advanced-acronyms:test-history`,
  `ce-hacker-advanced-acronyms:flashcards:lists`, `ce-hacker-advanced-acronyms:set` (the chosen set, once the tools are in).
- **The footer** carries the owner's wording for CEH: "... Not affiliated with, endorsed by, or sponsored by EC-Council. CEH and
  Certified Ethical Hacker are trademarks of EC-Council. All trademarks belong to their respective owners." The site's own
  disclaimer above it says the cards are written for the site and to use what is learned only on systems the student owns or has
  written permission to test.
- **Fixed from the engine:** the brand badge's bolt took the text colour, near-white in dark mode, on a badge that stays white (an
  empty white square). It keeps the dark ink now. Security-Acronyms has the same fault (not fixed there).

## The Tools slot (31 December 2026)

The owner asked for the 120-tool deck before the quiz bank. Writing the tool cards was stopped by a safety filter, so the owner
pasted their own list of 120 tools (in ten groups, from study sites); the owner chose "Build the slot": the site reads the list
from `data/tools.txt` exactly as pasted, and the card text is the owner's, never written or committed by Claude. The file in the
repo holds only notes (lines starting with #) until the owner pastes the list.
- **Reading the list** (`js/card-sets.js`, `CardSet.parseTools`): a line "N. Name: what it does" is a card (the first ": " splits
  name from description); the line above a run of tools is their group, its number left off ("2. Network Scanning &
  Enumeration"), shown on the back of the flash card as "Tool group: ...". A list of sources at the end of a line
  ("[[1](https://...), ...]") is left off. Any other line (the closing questions in the pasted text, a long sentence) is
  neither. Lines starting with # are notes. Windows line ends read the same.
- **Hidden until there are 8 tools** (`MIN_TOOLS`): with fewer (or only the notes) the site is exactly as before, the acronyms
  only, no picker, no bar, the old keys.
- **The sets**, as on the command site (RafikiScyent888/Windows-Linux-Commands): Acronyms, Tools, Acronyms and tools. The home
  page's dropdown (hidden until the list is in) sets `?set=` on every tile and is remembered under
  `ce-hacker-advanced-acronyms:set`; a game opened without `?set=` deals nothing and shows its picker (body.set-unchosen);
  Start with nothing chosen says so; the bar above a game names the set, with Change set. A set reached by its address is
  remembered too.
- **The games** keep reading `ACRONYMS`: `CardSet.start(run)` fills it in place with the chosen set's cards once the file is
  read, then starts the game. A tool card is `{ id: "tool:<name>", kind: "tool", acronym: <name>, expansion: "", definition:
  <description>, group, n, keys }`. Match pairs the name with its description, Memory likewise, Blitz and the Test ask "What does
  this tool do?" with four tools' descriptions (a question's wrong answers are always of its own kind, in Acronyms and tools too),
  the flash card's front says "Tool" or "Acronym" in Acronyms and tools. What the owner wrote is shown as written (escaped).
- **Twins among the tools:** two tools sharing a name (the first word of any name a tool goes by: "Shodan / Censys IoT" is Shodan
  and Censys; "Zeek (Bro)" is Zeek and Bro) or a description are never dealt together or offered as each other's wrong answer.
  The owner's list has Shodan and Censys on their own and again as "Shodan / Censys IoT". A tool and an acronym are never twins.
- **Per set:** bests (`...:best:tools:<game>`, `...:best:all:<game>`) and the Test's history (`...:test-history:tools`,
  `...:test-history:all`); the acronyms keep the keys they always had. The Know it and Study it lists stay one list by card id
  across sets; their counts and Clear cover only the set on screen.
- **Checks:** `verify/tools.mjs` (71 checks, 20 plants, `--plant=all`) drives all of it on a DUMMY list laid out as the owner's
  (invented names, placeholder descriptions, one tool listed twice), and checks the real `data/tools.txt`: notes only, the site
  unchanged; with the list in, every tool a name and a description, no description naming its own tool or the same as another,
  Memory's longest descriptions fitting their tiles at desk and phone width with Easier reading off and on. `verify/all.sh` also
  runs the program's sweeps on a copy of the site with the dummy list (`--export`, `verify/pages-tools.txt`). The checkers were
  brought to the program's latest copies (from the command site: a page may carry `?set=`, the 20 and 23 December contrast fixes).
  `cards.mjs` and `flashcards.mjs` wait for the set to be read before reading a page.
- **The owner's list went in, 31 December 2026** (`main` 0da682d, the owner's own commit: 120 tools in 10 groups, nothing left
  off, no twins). Checked on that tree, and the checkers corrected where they had assumed the file held notes only:
  - `tools.mjs` tests the notes-only case on the file's notes alone (it had read the whole file, so with the list in it found
    120 tools where it wanted none), and a description gives its answer away only when it says the tool's name: the whole name or
    another name it goes by ("Process Monitor (Procmon)" is "Process Monitor" and "Procmon"), not a common word from it (it had
    flagged "process" in Process Monitor's line and "OSINT" in OSINT Framework's). The rule is calibrated on ten sample cards each
    run, both ways. 89 checks pass; its 20 plants are caught.
  - The engine's checks (`cards`, `flashcards`, `pause`, `test-history`, `test-page`, `contrast`) open the games on
    `?set=acronyms`: with the list in, a game opened with no set shows the picker, as it should, so they found no cards (and
    `contrast.mjs` had measured the picker in place of each game). `theme.mjs` tests the switch on each page as it opens and
    needs no set.
  - `all.sh` runs the set sweeps (`verify/pages-tools.txt`) on the site itself as well as on the dummy copy.

## Checks: `verify/` (need Playwright and Chromium; not needed to run the site)

`bash verify/all.sh` runs every check on every page in `verify/pages.txt` and exits non-zero on any failure: the program's AAA
sweeps (as each page opens, after every press, both themes, a dark device, focus and hover), the footer, covers, overlap, width,
outside fetches, the theme key, then `cards.mjs` and the engine's own checks (contrast, flashcards, pause, test-history,
test-page, theme), each with its own plants.
- `cards.mjs` (31 December 2026): the 250 cards against the blueprint (ids, every field, each card's domain the one its sub-domain
  sits in, every sub-domain with cards, the two data files the same, no other exam's maker named, no definition naming its own
  acronym or full form, MAC and SID the only twins), then the games driven: Match 40 rounds and Memory 40 boards never deal both of
  a twin pair, Blitz 60 questions (every MAC and SID among them) and Test 10 tests never offer a twin or the card itself as a wrong
  answer, and the flash card's blueprint line. `--plant=all`: 12 plants, all caught.
