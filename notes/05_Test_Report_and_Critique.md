# Test report and critique

> Master revision (7 Dec, evening): the latest test results are in `09_Master_Revision.md`. The table below is the earlier round; the calendar filter it mentions was replaced by lanes, and "clients and posts, then partners from week three" became expansion first, with content and the existing partner tested in parallel.

Tested 7 Dec 2026 in the app's built-in browser (Chromium), served from `python3 -m http.server` on localhost.

## Tested, and passing

| What | How | Result |
|---|---|---|
| Table layout at 1440×900 | Screenshots, several rounds | Nine objects, no overlaps covering text |
| Every object opens and closes | Clicked each; deep links `#letter` … `#notes` | All nine open; "put it back", "back to the table" and Esc close; focus returns to the object |
| "Next on the table" chain | Followed from letter to notes | Works; last links back to the letter |
| Evidence slips | Opened from the letter; Esc and "close" | Show label, text and source; close correctly |
| Options chart | Clicked circles (mouse) | Card updates; selected circle highlights |
| Hours budget | Slider, toggles, "show me what you'd pick" | Meter and message update; over-budget turns red with advice |
| Message check | Default draft scores 10; generic draft 3.9 | Both match the V2 Python tool's recorded scores |
| Message tabs | Click | Switch correctly |
| Gap calculator | Empty, then $12,000 / 3 / 5, then cleared | 5.8 projects, 19 proposals, 39 meetings; resets to the prompt when cleared |
| Keyboard | Tab to objects, Enter to open, Tab cycles inside the sheet, Esc | Works; table is inert while a sheet is open |
| Reduced motion | Forced the media query in JS and opened an object | No animations run. The CSS rule also removes transitions. Not tested with the OS setting itself |
| Mobile, 375×812 | Screenshots of the pile and of every sheet; overflow check on all nine | No horizontal overflow; chart labels readable after a fix |
| Images | Checked all `<img>` | 3 of 3 load |
| Console | Read errors after the full run | None |

## Not tested

- A real phone (touch scrolling, iOS Safari).
- Screen readers.
- Firefox and Safari.
- The OS-level reduced-motion setting (simulated only).

## Critique, four readers

**Rahul, two minutes.** First version made him open the letter to find the answer. Fixed: the letter on the table now shows the four-line recommendation, so the answer is readable without clicking.

**Anshul, is it grounded?** Every number comes from a case page and opens a slip with its source and date. The client message uses Claritas and Erik by name, which is presumptuous; it's labelled as an example built from the public page, and the notes say a real post needs Claritas's agreement.

**Creative director.** Risk: a desk flat-lay is a known trope. What keeps it honest is the real material: dated screenshots, real numbers in the artwork, actual drafts. Weakest object: the envelope preview is plain. Polaroid thumbnails are small but the opened versions are cropped to readable parts. No cards, no gradients, no caps labels, no numbered sections; the only big type lives in ArrAI's post artwork.

**Growth operator.** "Qualified opportunity" was undefined in the measurement card. Fixed: a named client need, in scope, with a scoping call booked. Each experiment has a stop condition. Still missing by design: any volume or revenue target, because there is no baseline.

## Acceptance questions

1. Fundamentally different from the deck? Yes: one screen, no sequence, no slides.
2. Mistaken for generic AI output? Less likely: the material is specific and the visual world is a cutting mat, not a template. Judge for yourself.
3. Main recommendation in under two minutes? Yes, on the letter preview.
4. Grounded in ArrAI's work? Yes, with slips.
5. Real examples? Two finished posts, three messages, a live message check.
6. Clear what comes first? Yes: clients and posts, then partners from week three.
7. Honest results? Thresholds, stop conditions, no forecast, user-entered arithmetic.
8. Every section necessary? Nine objects; I cut tools, campaigns and the Ops Index.
