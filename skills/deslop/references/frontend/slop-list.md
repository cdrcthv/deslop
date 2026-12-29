# Slop list

- **Always**: a fault whatever the look. Fix it.
- **Depends**: fine when `DESIGN.md` or the look calls for it, slop when it is only the default.

Each line: number, tell, then the fix.

## 1. Giveaways
1. Depends. Purple, indigo or blue-to-violet gradient: one flat accent
2. Always. Gradient-filled text: plain text color
3. Depends. Everything in identical rounded cards: lists, tables or plain sections; cards only for separate objects
4. Depends. Three feature cards with icon, title, two lines: a list, or show the feature itself
5. Always. Emojis as icons: remove, or use the project's icon set

## 2. Color
6. Depends. Cream, serif headline and terracotta together: change at least two
7. Depends. Near-black with one neon accent: the chosen background and a calmer accent
8. Depends. Tinted near-black by reflex: the token from `DESIGN.md`
9. Depends. Untouched Tailwind colors: project tokens
10. Always. Accent on everything: keep it for actions, links and selection

## 3. Typography
11. Depends. Inter, Roboto or system font by default: keep if chosen, else pick for the subject
12. Depends. Space Grotesk, Playfair, Instrument Serif, Fraunces as "distinctive": same
13. Always. One headline word in another style or color: one style
14. Always. Small all-caps spaced label above headings: remove, or sentence case if it informs
15. Depends. Monospace labels for a technical feel: body font

## 4. Type details
16. Depends. Huge headline, very tight tracking: smaller, tracking -0.02em at most
17. Always. Pale grey body text: at least 4.5:1 contrast
18. Always. Text of 12px or less: 13px minimum, 16px for body and inputs
19. Always. Too many sizes and weights: 5 or 6 sizes, 2 or 3 weights
20. Always. Lines over about 75 characters, awkward headline wraps: max-width in ch, `text-wrap: balance`

## 5. Layout
21. Depends. Everything centered: left align text
22. Depends. Hero, logos, features, testimonials, pricing, FAQ, CTA by rote: only sections with real content, in the visitor's order
23. Depends. Same padding and width in every section: spacing that follows importance
24. Depends. Bento grid with arbitrary tile sizes: size by importance, or a plain grid
25. Always. Cards inside cards: remove one level

## 6. Hero
26. Always. Pill badge above the title: remove, or put real news in the text
27. Depends. One filled and one outlined button: one main action, a plain link for the other
28. Depends. Full-screen height with little content: height from content
29. Always. Row of big stats by rote: remove unless real and useful
30. Depends. Fake browser, terminal or dashboard: a real screenshot, or the real control

## 7. Surfaces
31. Always. Same radius on every element: smaller for controls, larger for panels
32. Depends. Same soft shadow everywhere: only on what floats
33. Depends. Glass blur: solid background
34. Always. Colored left border on cards and callouts: remove, or a tinted background with meaning
35. Depends. 1px border on every element: spacing first, lines where they separate

## 8. Decoration
36. Always. Blurred color blobs: remove
37. Depends. Grid, dot or noise background: plain
38. Always. Glow on buttons and cards: remove
39. Always. Pulsing status dot: remove, or a still dot with text if live data is real
40. Always. 01 / 02 / 03 on things that aren't a sequence: remove

## 9. Icons and images
41. Depends. Icon on every heading and button: only where it helps recognition
42. Depends. Icon in a tinted rounded square: plain icon or none
43. Always. Sparkles, rocket, lightning for anything: remove or a literal icon
44. Always. Crude SVG illustration, grey placeholder: a real image, a careful drawing, or none
45. Always. Generic stock photos, initials as fake people: real photos or none

## 10. Motion
46. Always. Fade and slide up on every section: show content at once
47. Depends. Cards that lift or scale on hover: only if clickable, color change only
48. Always. `transition: all`: name the properties
49. Always. Endless float, pulse or marquee: remove
50. Always. Count-up numbers, typewriter text: show the final value

## 11. Copy
51. Always. Empty slogans: say what it is and for whom
52. Always. "Not just X, it's Y", triplets: one plain statement
53. Always. Seamless, effortless, powerful, unlock, elevate: the concrete fact
54. Always. "Get started", "Learn more", "Submit": name the action
55. Always. Subtitle repeating the title: new information or remove

## 12. Punctuation and labels
56. Always. Arrow at the end of buttons and links: remove
57. Depends. Middle dots joining metadata: separate elements or commas
58. Always. Em dashes everywhere in copy: comma, colon or two sentences
59. Depends. Title Case On Every Heading: sentence case, unless brand or language says otherwise
60. Always. Helper text for the obvious: remove

## 13. Fake content (ask the user, never invent a replacement)
61. Always. Invented stats
62. Always. Invented testimonials
63. Always. "Trusted by" with made-up logos
64. Always. Dead links (`href="#"`): real target or remove
65. Always. Meaningless badges and version numbers: remove

## 14. Apps and dashboards
66. Depends. Four KPI cards on top by rote: only numbers someone acts on
67. Always. Chart that answers no question: remove, or title it with its finding
68. Depends. Sidebar and top bar for a tiny tool: one simple header
69. Depends. Colored pill for every status: text, color only for what needs attention
70. Depends. Modal or toast where inline works: inline

## 15. Missing states
71. Always. No loading, empty or error state: add them
72. Always. Breaks with long, missing or many values: wrap, clamp or scroll
73. Always. Buttons and links that do nothing: connect or remove
74. Always. "Something went wrong": what happened and how to fix it, next to the field
75. Always. Every action with the same weight: one main action per view

## 16. Accessibility and mobile
76. Always. Focus outline removed: visible `:focus-visible`
77. Always. Clickable `div`: `button` or `a`
78. Always. Input without label, icon button without name: `label`, `aria-label`
79. Always. Mobile overflow, targets under 44px: fix at 360px wide
80. Always. `prefers-reduced-motion` ignored: respect it

## 17. CSS
81. Always. Hardcoded colors and spacing: tokens
82. Depends. Random values and endless class strings: scale values, extract the component
83. Always. `!important`, huge `z-index`: fix the cascade
84. Always. Rules that cancel out: remove the loser
85. Depends. Dark mode unasked or half broken: complete it, or ask before removing

## 18. Components
86. Depends. One giant file: `/deslop-split`
87. Always. Same button or card rewritten: `/deslop-dupes`
88. Always. Existing design system ignored: use it
89. Depends. shadcn/ui at its default look: apply the tokens
90. Depends. Library for something trivial: native code

## 19. Logic and leftovers
91. Always. Effects or state for computable values: compute them
92. Always. Comments restating the code: `/deslop-comments`
93. Always. Mock data left in components: ask for the source
94. Always. Unused abstractions and props: `/deslop-simplify`
95. Always. Layout jumps: image dimensions; errors that move a button on blur make the click miss
