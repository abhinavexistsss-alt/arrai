# Case autopsy (internal)

Read from ArrAI's 21 case pages (captured 4 Dec 2026). Everything here is ArrAI's own claim unless marked. Inferences are marked **inference**.

## What ArrAI sells, read from the work

Not "AI automation". Read across the pages, the work splits into three shapes:

1. **Operations partner inside one firm** (Claritas, the construction-tech platform). Many workflows, months long, a named internal owner, tools on the client's own accounts. 6 of 21 pages belong to these two relationships.
2. **Making something that already exists reliable** (Burnham, clinic voice agent, the.garage silent skip, subcontractor tracker, lawn-care migration). Rescue, hardening, tests, rollbacks.
3. **A single build for a small business** (pharmacy, dental, CourtsApp, real estate, CliniQ, newsletter, ENDY). Mostly 2024 to early 2026.

**Inference:** the newer pages lean towards shapes 1 and 2. The 2024–25 pages are almost all shape 3.

## Who the customers are (don't conflate)

| Kind | Cases |
|---|---|
| Direct client | Claritas (2 pages), Burnham RNG, Kimia Biosciences, the.garage, nor.dental, ENDY, CliniQ, CourtsApp, pharmacy, real-estate firm, newsletter operator, construction-tech platform (umbrella + 2 tool pages) |
| Partner-routed end client ("working through its agency partner") | engineering consultancy, lawn-care company, wellness clinic. **Three.** Partner unnamed on the pages; the lawn-care page carries a quote from Bree Moss, founder of Workflow Minds: work "across many of my clients". Whether all three came through Workflow Minds: **unknown** |
| Agency-type client (buys for its own client) | Lumina Growth Lab (2026), Aementum (2024). Not partner-routed |
| Platform-routed end client | custom home builder, through the construction-tech platform |

Visible relationship links: nor.dental's founder is also listed as a co-founder of the.garage; ENDY's site carries Rahul as a customer; Aementum lists ArrAI as an outbound client. **Inference:** at least some work moves through people who already know the founders.

## Patterns across the pages (the voice ArrAI already has)

- **Failing loudly.** the.garage's health check reported success while skipping contacts; now it "fails loudly". The clinic agent fired bookings three times and "the clinic could not see any of this". Burnham: "a change that quietly moves a number is the expensive kind of bug."
- **The people were the integration.** Engineering consultancy (four systems, people re-typing); Claritas (contracts in one person's spreadsheet); the.garage (BD in one founder's notebooks).
- **Prediction written down first.** Construction platform; estimating fix predicted 3 → 1 unresolved, landed at 1.
- **Human approval before autonomy.** 26 of 26 posts approved before the first unattended one; every certificate chase released by a named person.
- **Rollback kept.** Lawn-care old pipeline kept; the.garage one-command rollback.
- **Status says so.** Claritas page shows two tools not yet rolled out. The builder ended a workstream and the page says why.
- **Documentation praised by clients.** the.garage founder: "I really appreciate the way that you guys document things." Clinic handover doc. Engineering consultancy's 11 signed-off deliverables.

These are unusual for an AI agency. Most publish outcomes; ArrAI publishes how it avoided damage.

## Case by case

### Claritas (two pages)
- **Problem:** hand-run back office; the default answer was another software seat. The register: 71 contracts in one person's spreadsheet, 39 auto-renew.
- **Buyer:** Erik Young, Business Transformation Officer. Mandate: tools the firm owns instead of seats. He built some prototypes himself.
- **Bottleneck:** not ideas, finishing. "We hardened them, finished them, loaded the real data and put them behind the company login."
- **What changed:** 7 tools, 3 in use, 2 live, 2 rolling out. 4 stand where a purchase would have been.
- **Commercial interest:** the register (July page) became seven tools by the September page. **Inference:** the first job was small and visible to the COO and procurement; speed (12 feedback items, 11 live next day) earned the next ones.
- **Visual:** the seven-tool status list; the register's renewal calendar.
- **Safe to say:** the seven tools and their published statuses; "four stand where a purchase would have been" as ArrAI's framing; Erik's quote.
- **Unsupported:** money saved; whether ArrAI proposed the next tools or Erik pulled them; fees; whether the engagement is a retainer.
- **Can it be repeated deliberately?** Only if the conditions repeat: an internal owner with a mandate across several workflows, a first job small enough to finish fast, and a habit of shipping feedback quickly. Founders need to know how the second Claritas tool came about, which other clients have someone like Erik, and whether those clients were ever shown the Claritas story.

### Burnham RNG
- **Problem:** non-developers shipping financial tools with AI assistants; nobody owned tests, checks or review.
- **Buyer:** business systems lead.
- **What was built:** severity-ranked audit, CI with 4 checks, automated PR and security review, a rules file for the AI assistants, regression tests on the financial calculators, follow-up audit. Merged June, all green.
- **Commercial interest:** a repeatable, scoped offer for a growing situation. **Inference:** every firm letting non-developers ship with AI coding tools eventually has this problem.
- **Point of view for nervous buyers:** "keep shipping at your speed; someone owns the layer underneath." It is a yes-and answer, not "stop using AI".
- **Visual:** the layer diagram, tool on top, six things underneath.
- **Unsupported:** company size, phase two, fee.

### Construction-tech platform (four pages)
- **Problem:** tools needed inside a live product while the platform's engineers were leaving.
- **What was built:** six tools over about four months; tests 3,734 → 7,975; predictions written first; 26 of 26 approved before unattended publishing.
- **Operations partner vs isolated automation:** this is a stand-in engineering team, not an automation. The certificate tracker ended when wrap insurance covered most projects: a relationship that also includes stopping work.
- **Unsupported:** platform name, whether work continues, fee.

### The three partner-routed cases
- Engineering consultancy: mapped first (11 deliverables, 66 rounds), lead typed 3 → 1, 832 tests, the error shows the real reason.
- Lawn care: 2,727 deals in a weekend, rehearsal found the ordering bug, rollback kept, 0 skipped.
- Clinic voice agent: 3 → 1 booking fires, taken slots re-checked, handover document for the front desk.
- **Pattern:** the agency holds the client; ArrAI does the part with real failure risk (migrations, integrations, voice agents). **Inference:** a partner sends ArrAI the jobs it doesn't want to get wrong.
- **Unknown:** one partner or several, fee split, how the partnership started.

### Lumina Growth Lab (separate)
An agency buying a research-heavy outreach pipeline for its own consulting client. It shows ArrAI can build outbound engines, which matters for the outbound audit. It is not a partner referral.

## What this means for growth

- The strongest commercial evidence is depth inside one client, not number of clients.
- The strongest content material is the reliability habit: fail loudly, rollback, prediction first, approval before autonomy.
- The partner channel is real but its size is unknown; it might be one person.
- The /contracts page targets manufacturers and OEMs of 200 to 1,000 people; Kimia is the only manufacturer case, and it is in India. **Inference:** the campaign is ahead of its evidence.
