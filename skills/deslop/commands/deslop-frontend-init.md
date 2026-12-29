---
description: Ask five design questions and save the answers in DESIGN.md, so every page follows one look
argument-hint: "[folder for DESIGN.md, default: repo root]"
---

Set up the design of this project in `$ARGUMENTS/DESIGN.md` (repo root if empty). Looks are described in `references/frontend/looks.md`, in the deslop skill folder (the one with `SKILL.md`).

1. Read what exists first: `DESIGN.md`, tokens, Tailwind config, fonts, logo. Don't ask what the files already answer.
2. Ask these five together, each with a recommended default:
   1. What is it, and who uses it?
   2. Look: Modern (default), Classic, Technical, Playful or Bold?
   3. Background: white (default), light grey, dark, or their own color?
   4. Accent: their own color, or one of three you suggest for this subject?
   5. Buttons and corners: square, slightly rounded (default) or very rounded?
3. Check contrast: 4.5:1 for text, 3:1 for large text and control borders.
4. Write the file. If one exists, show what would change and ask first.

```
# Design
Subject: <what it is, who uses it>
Look: <name>

## Tokens
Background / soft background / text / quiet text / line / accent / error: <hex each>
Font: <family, weights>
Corners: <controls, panels>
Shadow: <value, and where it is used>
Spacing: <scale>

## Rules
- Accent only for actions, links and selection
- <anything the user asked for>

## Kept on purpose
- <slop-list number and place, when the user refused a fix>
```

Change no other file. End with the file path and one next step.
