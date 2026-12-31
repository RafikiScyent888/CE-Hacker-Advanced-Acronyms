# CE Hacker Advanced: Acronyms

Flashcards and four study games (Match, Memory, Test, Blitz) for 250 acronyms from the Certified Ethical Hacker (CEH) exam,
filed under the nine domains and 20 sub-domains of EC-Council's public CEH Exam Blueprint v5.0. Part of the Cyber Warrior
Program. Static HTML, CSS and JavaScript: no build step, nothing loaded from outside the site.

- `index.html`: the dashboard. `pages/`: the five games.
- `js/acronyms-data.js` and `data/acronyms.json`: the cards, made by `python3 tools/make-cards.py` from `tools/acronyms.py`.
  Every definition was written for this site.
- `js/common.js`: shared helpers (scores, toasts, dealing without twins, the blueprint line on each card).
- `data/tools.txt` and `js/card-sets.js`: the tool deck. Paste the tool list into `data/tools.txt` (on GitHub: open the file, the
  pencil, paste, Commit changes). Each numbered line written "Name: what it does" becomes a card; the line above a run of tools is
  their group. With 8 or more tools the home page and every game offer three sets: Acronyms, Tools, and Acronyms and tools. With
  fewer, the site shows the acronyms only.
- `js/theme.js`: light and dark, shared across the program under `cwp:theme`. `cwp-easier-reading.js`: Easier reading.
- `verify/`: the checks (`bash verify/all.sh`; they need Playwright and Chromium, not needed to run the site).

Cyber Warrior Program — built by an instructor, for students, to make certification study more interactive. For educational
purposes only. Not affiliated with, endorsed by, or sponsored by EC-Council. CEH and Certified Ethical Hacker are trademarks of
EC-Council. All trademarks belong to their respective owners.
