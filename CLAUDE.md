# CE Hacker Advanced: Acronyms — project context

Read with `/root/.claude/CLAUDE.md`, which sets the rules and wins over this file: push to GitHub after each verified change,
AAA contrast on painted pixels, the royal palette, the program footer, Easier reading everywhere. The site's name is "CE Hacker
Advanced" (no hyphens on the website; the repo keeps its name). It sits under the Supplementary Certs tile, with its own tile
(RafikiScyent888/CE-Hacker-Advanced). The whole CEH plan (acronyms, then the quiz bank, the sims, the pen-test lab) is in the
owner's private repo, `ceh/PLAN.md`.

## What this is (31 December 2026)

The owner, 30 December 2026: "Yes, 250 acronyms and 120 tools with AI cards", then, 31 December 2026, "Build with acronyms": this
first version has the 250 acronyms only. The tool deck and the AI cards (marked "v13 course") are still to come.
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
  `ce-hacker-advanced-acronyms:flashcards:lists`.
- **The footer** carries the owner's wording for CEH: "... Not affiliated with, endorsed by, or sponsored by EC-Council. CEH and
  Certified Ethical Hacker are trademarks of EC-Council. All trademarks belong to their respective owners." The site's own
  disclaimer above it says the cards are written for the site and to use what is learned only on systems the student owns or has
  written permission to test.
- **Fixed from the engine:** the brand badge's bolt took the text colour, near-white in dark mode, on a badge that stays white (an
  empty white square). It keeps the dark ink now. Security-Acronyms has the same fault (not fixed there).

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
