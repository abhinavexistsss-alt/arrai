# Master revision (7 Dec 2026, evening)

Design kept; thinking, evidence and content rebuilt. The previous version is preserved, untouched, in `../ArrAI_Growth_Table_v1/`.

Internal workings: `06_Master_Fact_Sheet.md` (every number, its source and label), `07_Case_Autopsy.md` (all 21 pages), `08_Content_Research_Notebook.md` (platform and buyer research, concepts, the editorial rejection test).

## What changed in the argument

| Before | Now | Why |
|---|---|---|
| "Four of 21 cases came through an agency" | Three partner-routed cases; Lumina Growth Lab counted separately as an agency-type client; one platform-routed builder | Only three pages say "through its agency partner". Lumina hired ArrAI directly |
| "Existing clients first" (referrals) | **Expansion** first: find the next Claritas | 6 of 21 pages come from two relationships; the commercial evidence is depth, not count |
| Posts as a channel | Posts as support for expansion and referrals, tested in parallel | Edelman–LinkedIn 2026: about 7 in 10 say ongoing thought leadership matters more for existing vendors |
| Partners from week 3 incl. 10 new agencies | One conversation with the existing partner; new agencies only in month two, if at all | Size of the channel is unknown; it may be one relationship |
| Options card: what / why / test / wrong / when | Why, evidence, unknowns, time to learn, founder involvement, complexity, commercial relevance, what I'd do next, plus a side-by-side table and a decision (prioritise / test in parallel / hold back / don't pursue) | Brief |
| Two posts built on Claritas and the lawn-care migration | Rebuilt from scratch: "It said it worked" (Rahul, single image) and "The person who is the integration" (Anshul, six-slide document) | Old posts were case-study announcements. New ones teach something a buyer can check in their own firm, using material only ArrAI has |
| Calendar by colour-coded task | Lanes: what I do, from Rahul, from Anshul, runs without you, deliverable, then we decide | Brief: separate my time from founder time |
| One measurement ledger | Four funnels with continue / improve / stop, labelled proposed test criteria, plus the private data a forecast would need | Brief: activity is not results |

## Decisions

- **Prioritise:** expansion inside existing clients.
- **Test in parallel:** founder content; the existing agency partner.
- **Hold back:** outbound volume (audit only).
- **Don't pursue yet:** the supplier-contracts offer. A second focused offer worth watching is the Burnham shape (making AI-built internal tools safe to rely on).

## New on the board

- **The guide**, a small illustrated sticker of me in the bottom-right corner with a speech bubble. Redrawn on 8 Dec from my photo as a flat 2D illustration (curly hair, brows, heavy-lidded eyes, stubble, black blazer), with a paper die-cut edge so it belongs to the desk. Not photoreal, and the photo itself isn't stored in the project. One line per context (table, each object, each option, each return to the table), 24 lines, none repeated. Below 1420px wide, while reading, it moves inline to the top of each sheet so it never covers content. On phones it sits at the top of the pile. Checked at 1440, 1500 (reading), 1280 (inline) and 375.
- **Options visuals** that change with the selected circle: Claritas customer journey (expansion), relationship map (partners; a list on phones), audit sequence (outbound), why-not-now (contracts), and a link to the posts (content).
- **Finished post files** in `posts/`: `rahul_it-said-it-worked.png` (1080×1350), `anshul_carousel_slide-1…6.png` and `anshul_carousel.pdf` (six pages, the format LinkedIn takes for document posts). They're rendered from the board's own markup by `posts/render.html`, so the files and the board can't drift apart.

## Fact checks that changed copy

- the.garage's September bug: the page says a "silent skip" was found, not which contacts were skipped. The post says "skipped some contacts", not "anyone without an email".
- The engineering firm's generic-error line is a design choice ArrAI made, not a past failure; the post says so.
- "Two client relationships", not "two clients", for the 6 of 21 count (the builder is the platform's end client).
- Burnham is energy infrastructure, so Kimia is "the closest manufacturer case", not "the only".
- Flypost's 116,000-post study measures reactions, not reach, and Flypost sells LinkedIn writing software. Edelman's page refused the fetch (403), so figures come from PPC Land's summary. Both labelled.

## Test report

Tested 7 Dec 2026, Chromium (the app's browser pane and headless Chrome).

| What | Result |
|---|---|
| All nine objects open and close (click, Esc); guide line changes on open, on close and per option | Pass |
| Options: circle selection updates card, visual panel and guide line; "show me what you'd pick" = 8.5 h | Pass |
| Evidence slips: every `data-ev` key used in a template exists in `evidence.js` | Pass (0 missing) |
| Message check: default 10, generic 3.9 (parity with the V2 Python tool) | Pass |
| Gap calculator: $12,000 → 5.8 projects | Pass |
| Images load | 3 of 3 |
| Console errors | 0 |
| 1440×900 and 1280×800: no overlap between guide and objects; inline guide at 1280 while reading | Pass (screenshots) |
| 375×812: no horizontal overflow on any of the nine sheets; inline guide on every sheet | Pass |
| Language audit: banned phrases, em dashes, "four agency" | 0 hits |
| Text contrast (WCAG AA, every visible text element on the table and on each sheet) | Pass after fix: red on the envelope was 2.1:1 and red on yellow 3.9:1; both darkened. Polaroid dates over the green mat measured as a false positive (the mat is an image) |

Found and fixed during testing: the guide didn't change lines on open (a replacement hadn't applied); the letter preview clipped on phones; slide 3 and 5 drawings were unclear; closing could lag when the browser throttles animation, so close now has a 420 ms fallback; the letter preview's last line fell into its fade after a wording fix, so the preview is two units taller.

Not tested: a real phone, Safari, Firefox, screen readers, the OS reduced-motion setting (simulated with a Chrome flag).

## What still needs the founders

Fees, win rates, how Claritas's second tool started, which clients are active, whether the three partner cases are one partner, outbound numbers, how /contracts has done, headcount, and real hours. Naming or recognisable details in posts (the.garage, Claritas) need the clients' OK.
