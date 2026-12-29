---
description: Find everything that looks AI-made in an existing frontend, list small fixes, apply the ones you accept
argument-hint: "[files or folders, default: the frontend folder]"
---

Find AI-looking design in `$ARGUMENTS` (if empty, find the frontend folder and say which one). This is many small fixes, **not a redesign**: keep the layout, brand, features and content that work.

**Phase 1: list (no edits).**
1. Read `DESIGN.md` if there is one. What it asks for, or lists under "Kept on purpose", is not slop here.
2. Run `node scripts/frontend_scan.mjs <paths>` from the deslop skill folder (the one with `SKILL.md`), with absolute paths. No Node? Search for the same patterns with your own tools.
3. Read every file in scope against all 19 groups of `references/frontend/slop-list.md`. The scanner only knows patterns: it misses layout, hierarchy, copy, missing states, and text split across tags.
4. If you can render the page, look at it at phone and desktop width.
5. Drop false positives. "Depends" items count only when they are a default, not a choice.

Show **every** finding, one numbering, same fix in several places = one item:

```
24 fixes in 6 files. Nothing changed yet.

Safe (layout and content stay the same)
1. Button.vue:12 focus outline removed → visible 2px accent outline (#76)
2. styles/*.css, 9 places: transition: all → color only (#48)

Visible (you will see a difference)
3. Hero.vue:8 gradient on "Reimagined" → plain text color (#2)
4. Hero.vue:9 "Your Bike, Reimagined." → "Bike repairs while you're at work" (#51)

Needs your answer
5. Stats.vue "10k+ happy riders": is this real? If not → remove the block (#61)

Not checked: <files or states, and why>
Reply: all | safe | 1-3, 5 | all except 4
```

- Give the exact new text, value or element. One item = one decision.
- `(#n)` is the slop-list number.
- "Needs your answer" is for facts only the user has. `all` doesn't include it; never fill the gap yourself.
- Few findings is a good result. If it really needs a redesign, say so in one line after the list.

**Phase 2: apply only what was accepted.**
- Smallest diff, existing tokens and components, no new dependency.
- Then run build + tests and the scanner again. Submit changed forms empty, correct them, submit again.
- Offer once to add refused items to "Kept on purpose" in `DESIGN.md`.

Safety: clean git tree, branch `deslop/frontend-<area>`, < ~300 changed lines per step, one commit per step, hand-off summary with the item numbers done and still open, then stop.
