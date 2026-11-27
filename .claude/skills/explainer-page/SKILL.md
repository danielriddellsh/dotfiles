---
name: explainer-page
description: House style for explainer pages published as artifacts — why a tool exists, how a subsystem works, what changed and why, or a set of improvement ideas framed as questions. Use whenever making or restyling a page like "Why Talos exists", "Admin and debug servers" or "Orpheus quality engineering": a single-file HTML explainer for a mixed audience of engineers and non-engineers. Also use after changing a service, API, portal or design that a published explainer page describes, to bring that page back in step. Load alongside artifact-design; this skill decides the writing, structure and visual system.
---

# Explainer pages

Single-file HTML pages that explain why a tool exists, how a subsystem works, or what changed and why. Readers are mixed: engineers, plus support, product and finance people who don't read code. The page must work for both without talking down to either.

Reference pages: "Why Talos exists" (https://claude.ai/artifact/9ch8iSCi97AypNybKmfsGQ, green accent) and "Admin and debug servers" (https://claude.ai/artifact/QRmqKzfvnNzkmVVW777fKc, PostgreSQL blue accent). For a proposal page with guided demos, see "Orpheus release tags" (https://claude.ai/artifact/1SDevoxnhjnsegwBsV29Pw, GitHub palette). For an ideas page with a stage map, one tab template for every idea and an order of work, see "Dan's bucket list (Orpheus quality engineering)" (https://claude.ai/artifact/7auh73jXXycx7qhGW277nD, teal accent). For a decision demo with a pros and cons drawer, see "Recollecting missed payments" (https://claude.ai/artifact/KmkgeqTCUmKgYEEA4U1nuL, indigo accent). Read one with the Artifact tool when unsure how a component should look.

## Writing

- Plain British English (prioritised, colour, behaviour). Short sentences, one idea each.
- Lead with the consequence, then the mechanism: say what goes wrong and for whom before saying how it is fixed.
- Be concrete. Use real numbers, thresholds, ports, limits, paths and names ("at most 5 files and 200 lines", "0.75 or above", "port 8090"). Never use "various", "robust", "seamless", "powerful", "leverage" or "simply".
- Calm, confident, slightly dry. No marketing, no exclamation marks, no emoji, no hedging, no recap or conclusion.
- Define a term in the same sentence where a non-engineer would first trip on it.
- Say what something does not do as clearly as what it does. Use "only" and "never" precisely and truthfully. Before writing a safety promise ("never submits a real payment"), check what production already does. If something already exists, such as a penny test in production, build the idea on it and move the open part to "Still to work out".
- Ground every claim in evidence: code (`file:line`), real data, or a named outside source. Describe an option by what it does and costs, never by who prefers it. A judgement word (simplest, better, correct) stays only with its evidence beside it.
- Show only concepts the team has adopted. A scenario still under discussion stays off the page until it is agreed.
- Name a system by what it is, not by the tool used to look at it. Telemetry goes into the OpenTelemetry (OTEL) stack; Grafana is only where people view it.
- Identifiers, routes, env vars, metrics and file names go in `<code>`. Everything else is prose.
- Every example is either real or labelled. Put a short faint caption above it: "Real output from the audit service running locally with DB_MAX_OPEN_CONNS=25." or "An example, based on the real Mandates page in the playbook." Keep the caption to one short line. Any explanation goes in the prose beside the picture, not above it.
- Headings are plain, sentence-case phrases a reader would ask: "The problems it solves", "What each health check means", "Why it is safe to trust", "What it doesn't do". Problem titles state the problem as a fact: "A database blip restarted every instance".
- The page title is a 2–4 word name ("Why Talos exists", "Admin and debug servers"). Use it for both `<title>` and `<h1>`.
- Problem cards are short: one or two sentences, then a one-line fix. State the consequence, not a missing feature: "A late release ships other changes", not "Nonprod has no versions".
- Give each idea, tool or component one name and use it everywhere: card, tab, heading, diagram labels, Read more. Before publishing, search the file for every older or alternative name.
- A draft or proposal gets one quiet line under the lede ("Draft for discussion. Nothing here is decided yet."). Don't use a badge, and don't mix in other caveats. A practical detail such as "6 of 31 modules shown" goes next to the thing it describes.

## Page structure

Use these sections in this order and leave out any that don't fit. Bands alternate between tinted and plain, starting with tinted.

1. **Hero** (tinted). Two columns. Left: an optional 64px logo, the h1, and a lede of 2–3 sentences saying what it is and why it matters. Right: a "jobs" card with one row per job, route or component. Each row has a bold name (mono if it's a route), a right-aligned accent label for when it happens or who uses it ("Every new issue", "Prometheus", "A person"), and one sentence below. Optional grey group rows split the card ("Admin server on :8090 · always on"). Use the jobs card for up to 4 parts of one system. For more items, or for separate ideas, use the ideas page layout.
2. **The problems it solves** (plain). An intro paragraph naming the one root cause the problems share. Then a 2×2 grid of cards, each with an h3 problem, a paragraph on why it hurts, and a left-ruled paragraph starting with a bold accent label ("Fix:" or "<Name>:") that gives the answer. Use the grid only for exactly 4 problems. For any other count, stack the same cards in one column.
3. **How it works** (tinted). One picture: an inline SVG diagram, a realistic example such as a comment thread, or a step sequence. When there is explanatory text, use the split layout: on the left a heading, paragraph and bullets with bold lead-ins; on the right the picture.
4. **Detail sections** (alternating), as many as needed, built from the components below: a two-column "You do / It does" table card, numbered failure walkthroughs (failing step in red), terminal blocks with copy buttons and real output, and query or idea cards.
5. **Trust or safety** (tinted). Show thresholds as a segmented bar with a scale underneath, then 3–4 guard columns. Each guard has an accent top rule (amber for warnings), an h3, and 1–2 sentences.
6. **Closing** (plain). Two columns: a "What it doesn't do" bullet list, and a "Read more" grid of link cards. Each link card has a bold accent title and a one-line faint description of the question it answers. Link only to companion pages that go deeper on the subject, such as related proposal artifacts and design docs. Leave out supporting tools, report readers and raw workflow or source files, even when the page quotes them; cite those inline next to the claim instead. Two link cards are enough.
7. **Footer**. One quiet line. A small human touch is fine.

A proposal page (today against a change) swaps sections 3–6 for: an interactive demo of today, the proposal cards, an interactive demo of the proposal, a tool comparison and, last before the footer, "Still to work out". When the proposal is a choice between options rather than a change over time, use an option switcher in "How it works" instead of the two demos; when it is several independent choices, use a decision demo with a pros and cons drawer. The components are below.

An ideas page (several separate improvements, each framed by the question it answers) uses: a one-column hero with a status count, a stage map, one tabbed band holding every idea, "Order of work", then the closing. Order ideas by a real sequence (the life of a change, a customer journey) and keep that order in the map and the tabs. Each idea's problem lives in its own tab, beside its fix, never in a separate band of question cards.

When you add or remove a band, re-check the tinted and plain alternation of every band after it, closing included.

## Proposal components

- **Guided demo.** A scripted story, not free buttons. On top, a strip of stage pills ("Code review › Merge › Pre-release › …") with the current stage in accent and automatic stages dashed. Under it, a caption bar with "Step N of M", an h3 title and one sentence, plus Back, Next and Restart. Under that, the picture and a row of counters. Build each step's state from scratch up to its index, so Back always works. Before and after demos tell the same story, so the counters at the end compare directly. Keep demos tool-neutral. Model the real sequence even when it adds steps: review, merge and "checks pass" are separate steps.
- **Option switcher.** For 2–4 alternatives that exist side by side (profiles, modes, deployment targets), where a guided demo would invent a sequence that isn't there. On top, a row of pill buttons with `aria-pressed`, the default option pressed on load. Under it, a caption card with an h3 and one sentence for the chosen option. Then one diagram drawn once for every option: the parts that run in the chosen one use `.on`, the rest get a page-level `.off` class (dimmed, dashed), and each option has its own arrow showing how the reader's work reaches the parts, with only the chosen one visible. Under the diagram, a row of fact pills ("Infra: docker compose") and a terminal block with that option's commands and a copy button. Mark anything not built yet in the caption and the commands. See "Orpheus dev profiles" (https://claude.ai/artifact/6ASfdF1kdEh7q4wc2A96DP).
- **Decision demo.** When a proposal is two or more independent choices (how a payment finds its debt; where a breakdown comes from), give each choice its own labelled row of numbered pills ("1 Back-reference fields", "2 Retry with attempts") above one guided demo that applies every selection together. The step stays put when a pick changes, so the same moment compares directly. Lead each step with the state picture (cards, a ledger table) and fold request and response code into a `<details>` "API calls this step". Captions are one sentence.
- **Pros and cons drawer.** The decision demo's comparison lives in a drawer, not in bands below it. It slides over the page from the right without resizing it, `width:max(24rem, 33.333vw)` capped at `92vw`, opened from a fixed edge tab and a button in the first pill row, closed by its Close button or Escape. It starts closed and remembers its state in `localStorage` (wrapped in try/catch). For each selected option: a one-line summary, **Impact** (which services and screens change, and how much), **Industry standard** with a chip that says *Follows* (accent), *Partly follows* (amber) or *Goes against* (red) and names the precedent (GoCardless, Stripe, SAP clearing), then two or three pros and cons about consequences for people and systems, not code.
- **Trunk timeline** (SVG). A horizontal trunk. Each change is a short git-style branch below it, with a dot labelled `type(scope)`. It hangs open with "in review" until merged, then curves back into a trunk commit. Tags sit above as flags: dashed tint for a pre-release, filled accent for stable. Flags for the same commit stack upwards. Keep branches below and flags above so they never collide.
- **Environment lanes.** One bordered box per environment (plus "Newest image" where useful), each with a chip per component showing its version in mono. A chip lights up (tint fill, accent border) when it changed this step, has a dashed border when it's a pre-release, and turns amber when it has a new version with no code change. Four lanes, then two at 1000px and one at 520px. Put a swatch legend beside the counters.
- **Counters.** Small bordered pills ("93 images built"). Turn one amber when it counts waste.
- **Proposal cards.** Two cards side by side, numbered by the real order of the change. Each has a paragraph, one small picture (an SVG or an anatomy strip that splits an identifier into labelled parts), bullets with bold lead-ins, and a "Who else does this" footer. The footer has 3–4 outside references, each a link plus a real example (a tag, a version or a quote). Check each example exists before publishing. Link books to a shop page by ISBN.
- **Tool comparison.** A table in a bordered, scrolling wrapper. Our own tool goes first, in a tint row with a one-line subtitle. Score each column as Yes (accent), Partial (amber) or No (red), each with a few words. End with a notes column. Include DIY.
- **Still to work out.** The last band before the footer. Split layout: on the left, the h2, the question as an h3, a paragraph and a faint "Not investigated yet" note. On the right, 2–4 stacked risks, each with an amber top rule, an h3 and one sentence.

## Ideas page components

- **Status.** Every idea carries exactly one of three statuses, shown as a chip on its map card and its tab and counted in the hero ("1 done · 2 in progress · 6 ideas"): **Idea** (faint, neutral), **In progress · n of m** (amber, with the real count of steps or jobs done) and **Done** (an `--ok` green token, light about `#1d7a3e` on `#e2f3e7`, dark about `#6fd38f` on `#16301f`, kept separate from the accent). Finished and in-progress ideas stay in the set with their own card, tab and place in every diagram, never in a separate strip.
- **Stage map.** The page's only overview of the ideas. One bordered table, one row per stage of the real sequence: on the left the stage name and a faint detail ("Review · pull request"); in the middle that stage's idea cards; on the right "Who finds it today", with the worst row boxed in red ("A customer or support"). Each idea card links to its tab and holds a thumbnail, a status chip, the name and one sentence. At 1000px the cards stack inside the row; at 640px the whole row stacks.
- **Thumbnails.** A 200×72 SVG in a bordered box that pictures the idea's own mechanism (a profile switch over a laptop and a cluster, jobs riding a conveyor belt into a worker, a trend line drawing itself), drawn only from tokens. Avoid a row of labelled boxes. The thumbnail shows the idea, never its progress: status lives in the chip. A thumbnail may loop a small animation of its mechanism; it plays only on hover or focus, its still frame is the complete picture, and reduced motion stops it.
- **Idea tab template.** Every panel uses the same sections in this order, so readers learn the layout once:
  1. A strip with a stage chip ("Deploy · every deploy") and the status chip, then the idea's name as an h3 with class `ph`.
  2. Two boxes side by side: "The problem today" (red tint) holding the question as a person on the team would ask it and 1–2 sentences on why it hurts, and "The idea" (accent tint; "What's done" in green for a finished idea) in one sentence.
  3. "Evidence": 2–3 stat tiles of real numbers, with one tag saying where they came from and when ("Real data · 8 Nov 2026").
  4. "How it works": exactly four short cards, a bold lead-in and one sentence each.
  5. The pictures: one main visual, or two side by side, each tagged "Example" (dashed) or "Real data" (green). A wide diagram goes full width above any pair.
  6. A footer with "Still to work out" (amber rule, the idea's own open question or risk) beside "Deep dive" (the companion page callout, or "No deep dive yet").
  
  Back and Next buttons, generated in script from the tab titles, close every panel.
- **Tabbed idea detail.** One band, "Each idea in detail", with a tab per idea in the map's order. Each tab is a stage label above the idea's name, with a `3/4` or ✓ mark for in-progress and done ideas. The tab row stays on one line and scrolls sideways with a thin scrollbar; selecting a tab out of view scrolls it into view. Follow the ARIA tabs pattern (roles, `aria-selected`, roving `tabindex`, arrow keys plus Home and End). Links to an idea from the map, and a matching `#id` in the URL, open its tab and scroll to the band. The panel's id is that hash name: ASCII letters, digits and hyphens only. Only the first panel shows on load; the rest carry `hidden`. A minimal set of rules:
  ```css
  .tabs { position:relative; display:flex; flex-wrap:nowrap; gap:0.5rem; overflow-x:auto; padding:4px 4px 0.75rem; margin:-4px -4px 0; scrollbar-width:thin; }
  .tab { flex:none; white-space:nowrap; display:grid; gap:0.05rem; text-align:left; font:inherit; background:var(--surface); border:1px solid var(--line); border-radius:12px; padding:0.55rem 1rem; cursor:pointer; }
  .tab .stage { font-size:0.74rem; font-weight:500; letter-spacing:0.04em; text-transform:uppercase; color:var(--faint); }
  .tab b { color:var(--ink); font-weight:500; }
  .tab[aria-selected="true"] { background:var(--tint); border-color:var(--accent); }
  .tab[aria-selected="true"] .stage, .tab[aria-selected="true"] b { color:var(--accent); }
  .tabpanel { padding-top:2.5rem; } .tabpanel .ph { font-size:clamp(1.4rem,2.6vw,1.8rem); }
  .panel-nav { display:flex; justify-content:space-between; gap:1rem; margin-top:2.5rem; padding-top:1.25rem; border-top:1px solid var(--line); }
  ```
- **Order of work.** The band after the tabs, replacing "Still to work out" on an ideas page. One sentence naming which ideas can start now and which wait on another, then an SVG with one box per idea in its status colour, solid arrows for "needed first" and dashed for "helps, not blocking". Cross-cutting risks go here; every other risk lives in its idea's tab.
- **Architecture as a moving picture.** When an idea is a running system (a bot, a pipeline, a queue), its main visual shows work flowing through it: event sources on the left, a receiver, the queue drawn as a conveyor belt carrying job tokens, the worker, then the outputs, with any hand-off to a person in amber. The belt may move; nothing else should.
- **Companion page content and callout.** When an idea already has its own page (a proposal artifact or an explainer), bring its content into the panel, not only a link. Carry over its main picture, redrawn with this page's tokens and `.dg` classes (its real diagram, not a list of routes), plus its key points and any real output. Then end the panel with a callout card: a 1px accent border, the page's name as a bold accent title, and one line on what it covers. List it in Read more as well. Find such pages with the Artifact tool's `list` action before writing, and read each one so the panel's summary matches it.
- **A picture in every idea panel.** Text and a table alone read as thin. Give each panel at least one: a diagram, a mock-up, an example run or real terminal output.
- **Mock-ups.** Build these from tokens, never screenshots:
  - Dashboard: a row of status tiles (accent for ok, amber for warning), a div table with state chips, a trend against a dashed baseline ("same weekday last week"), and a services table with small trend lines.
  - PR comment: a grey header naming the bot and PR, pass and fail tags in mono, the reason under a failure in red, and a red footer ("Merge blocked: 1 check failed.").
  - Run grid: one row per journey and one cell per run, accent for pass, amber for slow, red for fail and dashed for not run yet, with an hour axis underneath. Build it in a short script from a data array.
  - Gate flow: one artifact fanning out to a check per environment, then the environment. A failed check is red, its arrow is dashed red, and the environment it protects is dashed "unchanged".

## Visual system

- Fonts: Figtree (400, 500, 700, italic 400) and IBM Plex Mono 400, loaded from Google Fonts.
- Use one accent hue per page, chosen to suit the subject. Amber and red are reserved for warning and failure states. Nothing else is coloured. Neutrals are tinted slightly towards the accent.
- No shadows, gradients or icons. Separate things with 1px borders, band tints and whitespace. Motion is allowed only where it shows a mechanism (a belt moving, a check ticking in), under `prefers-reduced-motion` control.
- Content goes up to 76rem wide. Any block of prose is capped at 46rem (about 60 characters a line).
- Radii are 14px for cards, 12px for small cards and 10px for links and bars.
- Breakpoints are 1000, 820 and 520px. Grids go from 4 to 2 to 1 columns, splits stack, and band side padding drops to 1rem. No horizontal page scroll at phone width.
- Light and dark themes both work through tokens.
- Diagrams are inline SVG. Every colour comes from `var(--…)` so the diagram follows the theme. Text is 12–14px. Containers are dashed in faint. The primary part uses tint fill with an accent stroke, optional parts use amber-tint with an amber stroke, and arrows are accent with a marker. Put a swatch legend underneath. The SVG has a `<title>` and `<desc>`. Wrap it in a scrolling figure with min-width 600px. Style diagrams through the shared `.dg` classes in the base stylesheet rather than per-diagram `#id` rules. Arrow markers have document-wide ids, so define each one once and reuse it.
- Accessibility: segmented bars get `role="img"` and an `aria-label`, div tables get ARIA table roles, focus-visible outlines use the accent, and reduced motion is respected.
- JavaScript only when needed, for example copy buttons that fall back to selecting the text.

## Base stylesheet

Use this as-is and change only the palette tokens. Repeat the dark values in both the media-query block and the `[data-theme="dark"]` block. The side padding uses `max()` with the safe-area insets, so put `<meta name="claude:viewport-fit-sides" content="cover">` beside the `<title>`.

```css
:root {
  /* Light palette. Talos green shown; PostgreSQL blue alternative in comments. */
  --bg:#f7f9f8;      /* #f6f8fb */
  --band:#edf4f0;    /* #ebf0f6 */
  --surface:#ffffff;
  --ink:#18261f;     /* #162232 */
  --soft:#44564d;    /* #44526a */
  --faint:#6b7d74;   /* #6a7890 */
  --line:#dde6e1;    /* #dbe2ec */
  --accent:#1f6f4a;  /* #2f5f8f */
  --tint:#e3f0e8;    /* #e4edf7 */
  --code-bg:#eef4f0; /* #eef2f8 */
  --amber:#8a5a10; --amber-tint:#f8f0e0;
  --red:#9b2f2a;   --red-tint:#f8e8e6;
  --sans:"Figtree","Avenir Next","Segoe UI",system-ui,sans-serif;
  --mono:"IBM Plex Mono",ui-monospace,"SF Mono",Menlo,monospace;
}
@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) {
  --bg:#111814; --band:#15201a; --surface:#1a251f; --ink:#e6eee9; --soft:#b6c6bd; --faint:#8a9c92; --line:#29372f;
  --accent:#6ccb9a; --tint:#1c3226; --code-bg:#15201a;
  /* blue: #10151d #141b25 #19212d #e5ebf3 #b4c0d0 #8794a8 #273244 accent #84b3e6 tint #1b2a3d */
  --amber:#e3b56b; --amber-tint:#30260f; --red:#ef948d; --red-tint:#361d1b; color-scheme:dark; } }
:root[data-theme="dark"] { /* same values as the dark block above */ }

* { box-sizing:border-box; }
body { margin:0; background:var(--bg); color:var(--soft); font-family:var(--sans); font-size:1.0625rem; line-height:1.65; }
.band { padding-block:4.5rem; padding-left:max(1.5rem, env(safe-area-inset-left, 0px)); padding-right:max(1.5rem, env(safe-area-inset-right, 0px)); }
.band.tinted { background:var(--band); }
.inner { max-width:76rem; margin:0 auto; }
h1,h2,h3 { color:var(--ink); line-height:1.2; text-wrap:balance; margin:0; font-weight:700; }
h1 { font-size:clamp(2.4rem,5vw,3.6rem); letter-spacing:-0.025em; }
h2 { font-size:clamp(1.6rem,3vw,2.1rem); letter-spacing:-0.015em; }
h3 { font-size:1.2rem; }
p { margin:0; } strong { color:var(--ink); }
a { color:var(--accent); text-underline-offset:0.2em; }
a:focus-visible, button:focus-visible { outline:2px solid var(--accent); outline-offset:3px; border-radius:2px; }
code { font-family:var(--mono); font-size:0.88em; color:var(--ink); overflow-wrap:anywhere; }
.head { display:grid; gap:0.85rem; max-width:46rem; margin-bottom:2.5rem; } .head p { font-size:1.125rem; }
.note { font-size:0.88rem; color:var(--faint); }

/* Hero + jobs card */
.hero { display:grid; grid-template-columns:minmax(0,1.25fr) minmax(0,1fr); gap:4rem; align-items:center; }
.hero-text { display:grid; gap:1.25rem; }
.lede { font-size:1.3rem; line-height:1.6; color:var(--ink); max-width:36rem; }
.jobs { display:grid; background:var(--surface); border:1px solid var(--line); border-radius:14px; overflow:hidden; }
.jobs-group { padding:0.75rem 1.35rem; font-size:0.82rem; color:var(--faint); background:var(--bg); border-top:1px solid var(--line); }
.job { display:grid; grid-template-columns:minmax(0,1fr) auto; gap:0.15rem 1rem; padding:1.1rem 1.35rem; }
.job + .job { border-top:1px solid var(--line); }
.job b { color:var(--ink); font-size:1.1rem; }
.job .when { font-size:0.85rem; color:var(--accent); font-weight:500; text-align:right; align-self:center; }
.job p { grid-column:1/-1; font-size:0.98rem; }

/* Problem cards */
.problems { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:1.5rem; }
.problem { background:var(--surface); border:1px solid var(--line); border-radius:14px; padding:1.75rem; display:grid; gap:0.85rem; align-content:start; }
.fix { border-left:3px solid var(--accent); padding-left:1rem; } .fix-label { color:var(--accent); font-weight:700; }

/* Split, points, steps */
.split { display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1.2fr); gap:4rem; align-items:start; }
.split .head { margin-bottom:0; }
.points { margin:0.5rem 0 0; padding-left:1.2rem; display:grid; gap:0.5rem; } .points li::marker { color:var(--accent); }
.steps { display:grid; gap:0.75rem; }
.step { background:var(--surface); border:1px solid var(--line); border-radius:12px; padding:1rem 1.25rem; display:grid; grid-template-columns:2rem minmax(0,1fr); gap:0.75rem; }
.step .n { width:1.75rem; height:1.75rem; border-radius:50%; background:var(--tint); color:var(--accent); font-weight:700; display:grid; place-items:center; font-size:0.9rem; }
.step.bad .n { background:var(--red-tint); color:var(--red); }

/* Terminal */
.term { background:var(--surface); border:1px solid var(--line); border-radius:12px; overflow:hidden; }
.term-bar { display:flex; justify-content:space-between; align-items:center; gap:1rem; padding:0.6rem 1rem; border-bottom:1px solid var(--line); font-size:0.85rem; color:var(--faint); }
.term pre { margin:0; padding:1rem 1.1rem; overflow-x:auto; font:0.86rem/1.6 var(--mono); color:var(--ink); background:var(--code-bg); }
.copy { font:500 0.82rem var(--sans); border:1px solid var(--line); background:var(--surface); color:var(--accent); border-radius:8px; padding:0.25rem 0.7rem; cursor:pointer; }

/* Threshold bar + guards */
.bar { display:grid; height:3rem; border-radius:10px; overflow:hidden; font-weight:700; } /* set grid-template-columns per page, e.g. 55fr 20fr 25fr */
.bar div { display:flex; align-items:center; padding:0 1rem; min-width:0; white-space:nowrap; overflow:hidden; }
.b-ok { background:var(--tint); color:var(--accent); } .b-warn { background:var(--amber-tint); color:var(--amber); } .b-bad { background:var(--red-tint); color:var(--red); }
.scale { position:relative; height:1.4rem; font-size:0.85rem; color:var(--faint); font-variant-numeric:tabular-nums; margin-top:0.4rem; }
.scale span { position:absolute; top:0; transform:translateX(-50%); } .scale span:first-child { transform:none; } .scale span:last-child { transform:translateX(-100%); }
.guards { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:2rem; }
.guard { display:grid; gap:0.5rem; align-content:start; padding-top:1.1rem; border-top:2px solid var(--accent); } .guard.warn { border-top-color:var(--amber); }

/* Figure */
.figure { background:var(--surface); border:1px solid var(--line); border-radius:14px; padding:1.5rem; overflow-x:auto; }
.figure svg { display:block; width:100%; min-width:600px; height:auto; } .figure svg text { font-family:var(--sans); }
.legend { display:flex; flex-wrap:wrap; gap:0.5rem 1.5rem; font-size:0.88rem; color:var(--faint); margin-top:1rem; }
.sw { width:12px; height:12px; border-radius:3px; border:1.5px solid; display:inline-block; }
.legend span { display:inline-flex; gap:0.45rem; align-items:center; }

/* Shared diagram classes: add class="dg" to the <svg> */
.dg .stg { fill:var(--surface); stroke:var(--line); stroke-width:1.5; }
.dg .on { fill:var(--tint); stroke:var(--accent); stroke-width:1.5; }
.dg .dash { fill:none; stroke:var(--faint); stroke-width:1.5; stroke-dasharray:5 4; }
.dg .bad { fill:var(--red-tint); stroke:var(--red); stroke-width:1.5; }
.dg .t-ink { fill:var(--ink); } .dg .t-soft { fill:var(--soft); } .dg .t-faint { fill:var(--faint); } .dg .t-acc { fill:var(--accent); } .dg .t-red { fill:var(--red); }
.dg .mono { font-family:var(--mono); }
.dg .arrow { stroke:var(--accent); stroke-width:2; fill:none; }
.dg .arrow-red { stroke:var(--red); stroke-width:2; fill:none; stroke-dasharray:5 4; }

/* Closing + footer */
.closing { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:4rem; }
.closing > div { display:grid; gap:1rem; align-content:start; }
.closing ul { margin:0; padding-left:1.2rem; display:grid; gap:0.55rem; } .closing li::marker { color:var(--accent); }
.links { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:0.75rem; }
.links a { display:grid; gap:0.1rem; padding:0.9rem 1rem; background:var(--surface); border:1px solid var(--line); border-radius:10px; text-decoration:none; }
.links a b { color:var(--accent); } .links a span { font-size:0.92rem; color:var(--faint); } .links a:hover { border-color:var(--accent); }
footer { padding-block:2rem 3rem; padding-left:max(1.5rem, env(safe-area-inset-left, 0px)); padding-right:max(1.5rem, env(safe-area-inset-right, 0px)); }
footer .inner { border-top:1px solid var(--line); padding-top:1.5rem; font-size:0.95rem; color:var(--faint); }

@media (max-width:1000px) { .guards { grid-template-columns:repeat(2,minmax(0,1fr)); } }
@media (max-width:820px) {
  .band { padding-block:3.25rem; padding-left:max(1rem, env(safe-area-inset-left, 0px)); padding-right:max(1rem, env(safe-area-inset-right, 0px)); }
  footer { padding-block:1.5rem 2.5rem; padding-left:max(1rem, env(safe-area-inset-left, 0px)); padding-right:max(1rem, env(safe-area-inset-right, 0px)); }
  .hero, .split, .closing, .problems { grid-template-columns:minmax(0,1fr); gap:2.5rem; } }
@media (max-width:520px) { .guards, .links { grid-template-columns:minmax(0,1fr); } .lede { font-size:1.15rem; } .problem { padding:1.35rem; } }
@media (prefers-reduced-motion: reduce) { * { transition:none !important; } }
```

## New accent palette

Pick a hue H. Light theme: bg is H at about 98% lightness and low saturation, band about 94%, surface white, ink about 12%, soft about 30%, faint about 45%, line about 88%, accent about 30–35% at moderate saturation, tint about 92%. Dark theme: bg about 8%, band about 11%, surface about 14%, ink about 92%, soft about 75%, faint about 58%, line about 20%, accent about 68%, tint about 17%. Accent text must reach 4.5:1 contrast on surface in both themes.

## GitHub palette

For pages about GitHub workflows (releases, PRs, CI), use GitHub's Primer colours and keep Figtree and IBM Plex Mono.

- Light: bg `#ffffff`, band `#f6f8fa`, surface `#ffffff`, ink `#1f2328`, soft `#424a53`, faint `#59636e`, line `#d1d9e0`, accent `#0969da`, tint `#ddf4ff`, code-bg `#f6f8fa`, amber `#9a6700` on `#fff8c5`, red `#d1242f` on `#ffebe9`.
- Dark: bg `#0d1117`, band `#151b23`, surface `#0d1117`, ink `#f0f6fc`, soft `#c9d1d9`, faint `#9198a1`, line `#3d444d`, accent `#4493f8`, tint `#121d2f`, code-bg `#151b23`, amber `#d29922` on `#272115`, red `#f85149` on `#25171c`.

## Before publishing

Check every number and name against its source. Make sure every example is real or labelled. Cut any sentence that repeats another.

Then look at it the way readers will: load the `claude-for-safari` skill, open the published artifact URL in the user's Safari (it is signed in to claude.ai, so it renders the real page), and screenshot it at desktop width, at 375px and in dark mode. Click every tab, switcher and demo step once. Fix what you see, republish, and look again. Fall back to a local headless browser only when Safari is unavailable, and say so.

## Working on the page together

- For a change to colour or how something is shown, offer 3–4 named options with a one-line trade-off each, then build the one picked. Don't build a guess.
- Read "this isn't how it works" as a correction to the model, not the wording. Change the demo's steps to match the real sequence.
- When a later finding contradicts the page, fix the page and say what changed.
- Keep the page in step with every system it describes. After any change to one of them (a service, job, API, portal or design decision the page names), open the page and say in one line what is now out of step. Once the user confirms, update and republish it, check it in Safari, and give the new version number. This is part of finishing the change, not a follow-up.
- When the work behind the page moves on (commands renamed, parts added, a question settled), update it in one pass. Old names hide in the script's option data, SVG labels, step lists and the delivery phases as well as the prose, so search the file for each old name and republish only when none is left. Take a settled question out of "Still to work out" and put the risk that's now open in its place.
- When the user asks to put sections "on tabs" or "in one section", merge those bands into one tabbed band. Don't make a new page. Back up the file first, then move the bands with a short script rather than retyping them.
- For a comment sent to Claude on the page: re-read the part it's anchored to, make the change, republish, then reply in that thread with what changed and the new version number. Leave resolving to people. Apply a removal to everything the comment names ("same for e2e.yml"), and nothing it doesn't.
