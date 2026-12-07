# ArrAI growth, laid out on the table

A personal growth plan for ArrAI, from Abhinav to Rahul and Anshul. It isn't a deck. It's one screen holding eight objects; click any of them to read it. Start with the letter. A small illustrated sticker of me in the corner says one line about whatever is open; on narrower screens it moves to the top of each sheet.

**Not published.** It runs locally only.

## Run it

```bash
cd "/Users/abhinavmishra/ArrAI Growth Research/ArrAI_Growth_Table" && python3 -m http.server 8766 --bind 127.0.0.1
```

Then open http://localhost:8766. Every object has its own link: `#letter`, `#noticed`, `#options`, `#posts`, `#messages`, `#month`, `#measure`, `#notes`.

## What's on the table

| Object | What it holds | What you can do |
|---|---|---|
| Letter | The recommendation in about 350 words; the site outage is a separate p.s. | Underlined facts open an evidence slip; arrows open the object they mention |
| Polaroids ("what I found") | What the 21 case pages show: depth over count, three partner-routed cases (Lumina counted apart), and the habits that repeat | Open the source of each |
| Graph paper | Five growth options placed qualitatively: rows are the kind of evidence on the pages, columns are when we'd know enough to decide. Equal dots, no scores. A table gives each placement's reason and what would move it | Click a circle for the full case |
| Two proofs | Two finished LinkedIn posts: "No email address. Nowhere for the contact to go." (Rahul, one image, a recognisable problem) and "Copied, not moved." (Anshul, five-slide document, a complex job done reliably) | Read; images, PDF and captions are in `posts/`; claim ledgers are in the folded note |
| Envelope | Three drafts, one ask each: to Erik at Claritas, to the agency partner behind the lawn-care job, and to someone who has said they're planning a CRM change | Read |
| Calendar | The first 30 days: every task with its time for me (29 h 30), Rahul (4 h 40) and Anshul (3 h 50), shared meetings marked, deliverables and decisions | Read |
| Index card | A funnel per option with continue / improve / stop (proposed test criteria), the private data a forecast needs, and the $30K to $100K arithmetic | Type your own numbers; nothing is pre-filled |
| Folded note | Labels, claim-by-claim ledgers for both posts, sources and unknowns | Open each ledger |

## Files

- `index.html`: all content, as one page with templates for each object.
- `css/table.css`: the visual layer.
- `js/table.js`: opening and closing, the qualitative options chart, tabs, the guide's lines, calculator.
- `js/evidence.js`: every evidence slip, with its label and source.
- `assets/`: fonts (Kalam, Literata, Bricolage Grotesque, all OFL; subset to woff2) and five dated screenshots from 4 Dec 2026.
- `posts/`: the two posts as upload-ready files (`rahul_met-in-person-never-saved.png`, 1080×1350; `anshul_copied-not-moved_slide-1…5.png` and `anshul_copied-not-moved.pdf`). `posts/render.html?art=email|1…5|all-slides` renders them from the board's own markup, so re-export after editing the post templates.
- `recording/`: a 3½-minute walkthrough of the board and the finished posts.
- `notes/`: strategy note, directions, research and evidence, assumptions and unknowns, test report, fact sheet (06), case autopsy (07), content research notebook (08), what changed in the master revision (09), how the posts were chosen (10), the evidence log (11) and the workload calculation (12).

No framework, no build step, no external requests.


## Final revision (8 Dec 2026)
See `notes/13_Final_Revision_Change_Log.md`. Previous state is in `../ArrAI_Growth_Table_v3/`. The walkthrough video `recording/ArrAI_board_and_posts_walkthrough_v50.mp4` (3 min 7 s, 1440×900) shows this version; the v48 video is in `recording/previous/` and the v3 video in the v3 backup.
