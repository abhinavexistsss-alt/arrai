# Content research notebook (internal)

Researched 7 Dec 2026. Read-only, not signed in to anything.

## 1. What the platforms themselves say

**LinkedIn, "How LinkedIn Is Improving the Feed…", 12 Mar 2026** (news.linkedin.com/2026/ImprovingTheFeed)
- Ranking now uses LLM-based "Generative Recommenders" to understand what a post is about and who it's relevant to.
- Acting against engagement pods, comment automation, recycled and click-driven posts, "comment to agree" prompts, video that doesn't match its text.
- Says nothing public about dwell time, links, or weights. So I don't claim any.

**Takeaway I can defend:** write about one subject clearly enough that a model can tell who it's for; don't bait; don't recycle. Everything else people say about "the algorithm" is a guess.

**X.** Left out. Rahul has 78 followers there and the buyers in ArrAI's cases (transformation leads, ops leads, business systems leads, owners) are on LinkedIn. I didn't spend time on X's ranking docs because no recommendation depends on them.

## 2. Buyer research

**2026 Edelman–LinkedIn B2B Thought Leadership Impact Report** (fieldwork 4–21 Sept 2026; 1,135 executives, 7 countries; online + phone). Read via PPC Land's summary (14 Nov 2026); Edelman's own page refused the request (403). Sponsors sell content services and feed ads.
- 56% say what most builds trust is content showing a clear understanding of their challenges, priorities and constraints. Product strength: 14%.
- 59% of final decision-makers say poor or absent thought leadership contributed to removing a vendor (44% across all decision-makers in other coverage; different bases).
- 89% of those who share thought leadership share it privately (email, DMs, chats, meetings). The report itself says engagement metrics may have limited value.
- What gets shared: useful data or research 73%, practical guidance 61%, relevance to a live decision 57%.
- 7 in 10 say continued thought leadership matters more for existing vendors than for prospects; 36% of those with a chosen vendor say it supported expansion.
- 78% rate a customer with first-hand experience as credible.

**What it changes:** the posts should show understanding of a specific operational problem (not ArrAI's capability), be forwardable in a DM, and count for existing clients as much as new ones. Reactions are a poor measure; private sharing and "I saw your post" are the signal.

## 3. Vendor research on LinkedIn posts

**Flypost, "How Does the LinkedIn Algorithm Work in 2026? 116,000+ Posts"** (verified 17 Oct 2026; Oct 2025–Sep 2026; ~2,100–2,500 B2B creators; each creator compared with their own posts; reactions and comments only, no impressions). Flypost sells AI-assisted LinkedIn writing software.
- Image attached +35% reactions (1,047 creators, 73% benefited). Concrete detail (number, named tool, example) +15%. Personal story +33% (AI-labelled, 6 months only).
- Carousel/document +11%, but only 224 creators.
- Opening with a question −17%; writing at the reader ("you") −10%; ending with a question −7% reactions (but about half a comment more); links −13%; "comment KEYWORD" −24% since July; hashtags no help; polls −58% (47 creators, thin).
- Separate Flypost/Pangram study (21 Oct 2026, 336 creators, 2,016 posts): posts judged mostly AI-written got about 24% fewer reactions than the same people's own writing. Not independently reviewed; selection effects possible.

**Limits I keep in mind:** vendor-run, reactions not reach, AI-labelled categories, inconsistent creator counts on its own page. I use it as "probably true direction", never as a forecast.

**Practical rules I took:** one real image beats no image; numbers and named specifics help; don't open with a question or a lecture at "you"; no links in the post; no engagement bait; write it yourself.

## 4. What I studied in real posts (patterns, not copied)

I looked at how practitioners who became references wrote, choosing people whose posts got forwarded inside companies rather than people with big follower counts:
- **37signals' cloud-exit posts (2022–23):** their own receipts, numbers they could defend, a position that cost them something.
- **Hamel Husain, "Your AI Product Needs Evals" (2024):** names a practice from client work and shows the failure first.
- **Simon Willison, "the lethal trifecta" (2025):** gave a risk a short name that people could repeat in meetings.
- **Lavender's email teardowns:** teach by marking up real work.
- **Generic AI-agency posts** (searched DEV Community, Hashnode, agency blogs on "silent failure", "demo to production"): the topic is crowded with listicles ("7 reasons AI agents fail in production") built on unsourced percentages. None show a real system's before and after.

### Ten questions I asked of each example
1. Who exactly is it for?
2. What does the first line promise, and does the post keep the promise?
3. Is the evidence first-hand, and could a stranger check it?
4. Could a competitor post the same thing unchanged?
5. What does the image do that the text can't?
6. What would a reader forward, and to whom?
7. What conversation does it start, without asking for one?
8. What does it cost the author to say (an admission, a stopped job, a number)?
9. How does it connect to what the author sells, without a pitch?
10. Would it still be true in a year?

### Saturated patterns to avoid
- "AI agents fail in production, here are 7 reasons" listicles.
- "Most companies don't need AI, they need process" (true, everywhere, said by everyone).
- Before/after time-saved claims ("40 hours a week saved!") without a measured basis.
- Human-in-the-loop as a slogan.
- Hook lines like "Unpopular opinion:", "Here's what nobody tells you", one-sentence-per-line broetry, "Agree?" endings.
- Screenshots of fake dashboards and stock robot imagery.

## 5. Where ArrAI's material is unusual

Most agencies publish outcomes. ArrAI's own pages publish **how it avoided damage**: a health check that "fails loudly", a booking that fired three times unseen, a generic error replaced with the real reason, a rehearsal that found the bug, a rollback kept, a prediction written down first, 26 approvals before the first unattended post, a workstream the client ended and why. That's the territory nobody else in the feed can copy, because it's their receipts.

The second unusual thread is **before the build**: "the people were the integration", contracts in one person's spreadsheet, business development in a founder's notebook, eleven mapping deliverables signed off before any code.

## 6. Concepts I considered

| # | Concept | Verdict |
|---|---|---|
| 1 | **"It said it worked."** Automations that report success while failing; three published examples; one test question | **Picked (Rahul)** |
| 2 | **"The person who is the integration."** Before automating, find the human cable between systems | **Picked (Anshul)** |
| 3 | "Who owns the layer underneath?" Burnham: non-developers shipping with AI | Strong, but too close to #1 (both reliability). Kept for later; it's the base of a focused offer |
| 4 | "Claritas didn't buy seven tools." The expansion story | Rejected for public posting: it speaks for a client and reads as a brag. Belongs in client conversations and the expansion plan |
| 5 | "Write the prediction down first" (3 → 1 unresolved, landed at 1) | Good habit, too narrow for a buyer; good as a line inside other posts |
| 6 | "26 approvals before the first unattended post" | Strong visual; the human-in-the-loop topic is saturated. A later post |
| 7 | "The job the client stopped" (builder ended the tracker when wrap insurance covered projects) | Honest but easy to misread as a loss. Needs the founders' judgement |

### Editorial rejection test (internal only)

**Post 1, "It said it worked"**
- Generic version: "5 reasons your AI automations fail silently (and how to fix them)."
- Why it's weak: unsourced, interchangeable, lectures the reader, no proof the author has fixed one.
- What's different: three failures ArrAI actually fixed, each on its public case page, shown as a ledger of "what it reported" vs "what was happening". One test question at the end. No list of tips.
- Supporting facts: the.garage silent skip (Sept, fixed, health check fails loudly, rollback script); clinic booking fired three times in under a second, clinic couldn't see it; engineering consultancy integration now shows the real reason when the project system refuses.
- Skeptic: "This admits your systems failed." Answer: two of the three were systems ArrAI was hired to rebuild; the third was found and fixed by ArrAI, and the page already says so publicly. Rahul decides whether he's comfortable with the.garage example.
- Skeptic 2: "Buyers want results, not bugs." Answer: Edelman's 56% says the opposite for trust; and the post's buyer is the ops lead who already suspects their automations.

**Post 2, "The person who is the integration"**
- Generic version: "Fix your process before you automate it."
- Why it's weak: everyone says it; it's advice without a picture.
- What's different: gives the reader a way to spot it in their own firm (the human cable between systems), with three published shapes it takes, and says what ArrAI does first (map it, signed off, before building). The visual is the map itself.
- Supporting facts: engineering consultancy (four systems, people re-typing, lead typed three times, 11 signed-off deliverables and 66 rounds of comments before building); 250-person consultancy (71 supplier contracts, 43 fields, in one person's spreadsheet); a founder's business development in notebooks, phone and memory.
- Skeptic: "Mapping for 66 rounds sounds slow and expensive." Answer: the post doesn't hide it; the point is that the map is what let them change it safely. Anshul decides whether to keep that number.
- Skeptic 2: "Isn't this just process consulting?" Answer: the closing line separates it: the goal is to stop the person being the cable, not to replace them, and then build.

## 7. Content audit checklist (run before handover)
- Every number in the post copy and artwork traces to a case page in the fact sheet.
- No client named in a post (anonymised); the margin notes say naming needs the client's agreement.
- No invented first-hand stories, quotes, feelings or practices put in a founder's mouth; lines that describe their habits are flagged for them to keep or cut.
- No question opener, no "comment X", no link in the post, no hashtags.
- Two posts differ in idea (after the build / before the build), structure (single ledger image / six-slide carousel) and voice (Rahul / Anshul).
