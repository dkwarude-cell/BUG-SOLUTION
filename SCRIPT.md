# zenB-0: presentation script (10 minutes)

10 slides, about 9:50 spoken. Speak at about 130 words per minute. The same text is in the PowerPoint speaker notes.

| # | Slide | Presenter | Time |
|---|---|---|---|
| 1 | Title | Deepak Warude | 0:15 |
| 2 | Problem statement | Deepak Warude | 0:45 |
| 3 | Solution | Sharvil Barhanpure | 1:00 |
| 4 | Architecture | Tejas Ghoti | 1:15 |
| 5 | Live demo and speed | Sharvil → Kishor | 1:45 |
| 6 | Trust Layer | Kishor | 1:00 |
| 7 | Evidence and measures | Abhishek | 1:00 |
| 8 | Ownership, needs and roadmap | Abhishek | 1:00 |
| 9 | Cost and business model | Abhishek → Deepak | 1:00 |
| 10 | Competition and the ask | Deepak Warude | 0:50 |

## Slide 1: Title
**Deepak Warude · 0:15**

Good afternoon. We are Team zenB-0: Deepak, Tejas, Sharvil, Kishor and Abhishek. In ten minutes we will show how AI can shift quality left, safely and measurably.

## Slide 2: Problem statement
**Deepak Warude · 0:45**

The brief: use AI to bring better quality by doing left-shift. Why it matters: a defect found in production costs about thirty times more than the same defect found at the requirement stage.
The table answers your seven asks. We own quality with KPIs in the SOW. An AI gate checks every story, AI-generated tests run in every pull request, evidence sits in a tamper-proof ledger, and we scale from two squads to the enterprise in a year. The right column shows where each answer is proven. Sharvil.

## Slide 3: Solution
**Sharvil Barhanpure · 1:00**

zenB-0 puts one AI agent at every SDLC stage.
The Requirement Agent scores each story for ambiguity and missing NFRs and sends questions to the Product Owner before the sprint starts. The Design Review Agent checks OpenAPI specs against the OWASP API Top 10. The Dev-Test Agent writes unit tests for every pull request. The Integration Agent generates API and Pact contract tests. The Automation Agent produces Playwright scripts and quarantines flaky tests. The Release Gate Agent makes the go/no-go call with evidence. The Learn-Right Agent turns every production incident into a new test, which closes the loop.
The rule along the bottom: every AI output passes the Trust Layer and a human approval before it is accepted. Tejas.

## Slide 4: Architecture
**Tejas Ghoti · 1:15**

Read it left to right. The inputs are what teams already produce: stories, code and PRs, API specs and production telemetry.
In the centre is a LangGraph state machine, the engine from my scale0 project, which won the Cummins AI hackathon. Agents are nodes with typed state. A failure is retried with the error fed back, and after three strikes it goes to a human.
The Trust Layer wraps every model call: on the way in it redacts PII and blocks prompt injection; on the way out it checks grounding and runs the generated code. Below, the model gateway uses a private LLM in your tenant and sends routine work to small models to control cost.
A human approves the work, and the results land in quality gates, the Evidence Ledger and dashboards. The dashed loop feeds production learning back into tests. Agents run statelessly on Kubernetes, so it scales horizontally.

## Slide 5: Live demo and speed
**Sharvil → Kishor · 1:45**

SHARVIL (1:00): This is our working prototype; it runs offline. Run one, a good login story: it scores 81, and six tests are generated in Gherkin and Playwright, each linked to its requirement line. Run two, a vague fund-transfer story: it is blocked at 18 out of 100, and ten questions go back to the PO before any code is written. The table shows the speed gain: story review drops from 45 minutes to 6, test design from 3 hours to 17 minutes, and the API suite from days to about 2 hours, including human review.
KISHOR (0:45): Run three, a poisoned story. The e-mail, phone, PAN and API key are hidden before the AI sees them, the "ignore previous instructions" line is quarantined, and a made-up test about photo upload is rejected because nothing in the requirement supports it. Last, I edit one ledger record, click Verify, and the hash chain catches the tampering.
BACKUP: if the demo fails, talk over the screenshot.

## Slide 6: Trust Layer
**Kishor · 1:00**

We control AI risk with five layers. One, data protection: PII and secrets are removed, and the model runs privately and never trains on your data. Two, the input guard quarantines prompt-injection attempts. Three, grounding: every output must cite a source line and must actually run, so hallucinations are rejected automatically. Four, AI never approves its own work, and after three failures a human takes over. Five, every prompt and decision is logged.
Our targets are on the right: under 2% of hallucinations escaping the gate, over 80% of AI output accepted by reviewers, and 100% of outputs with a citation. This is aligned with the OWASP LLM Top 10, NIST AI RMF, ISO 42001 and the DPDP Act.

## Slide 7: Evidence and measures
**Abhishek · 1:00**

Evidence flows down the left. Events from Jira, GitHub, Jenkins, SonarQube or Xray pass through adapters into one open format, so there is no tool lock-in. Each ledger record is chained with SHA-256, so any edit is detectable. Out come the dashboard, the release evidence pack and audit exports.
On the right are the KPIs: defect removal efficiency, leakage, requirement defects caught before code, automation, coverage and hallucination escape. The baselines shown are illustrative. We compute the real ones from your last three to six months of data in the first two weeks, then track live, review weekly and report monthly.

## Slide 8: Ownership, needs and roadmap
**Abhishek · 1:00**

Ownership first. 10 to 15 percent of our fees are tied to these KPIs, one QE lead owns each pod, no story closes without evidence, escaped defects are fixed at our cost for 30 days, and Zensar co-funds half the PoC.
From you we need tool access, two hours of PO time per squad per week, defect history, AI policy sign-off, and a sponsor with two pilot squads.
The roadmap is a baseline in weeks one and two, live in two squads by week six, and a go/no-go at week eight. Then ten squads with a CoE by month six, and enterprise rollout by month twelve.

## Slide 9: Cost and business model
**Abhishek → Deepak · 1:00**

ABHISHEK (0:30): The PoC is about 49 thousand dollars, or 43 lakh rupees, and you pay half. At ten squads we run at about 2.3 crore rupees a year against about 8 crore of benefit. That is 3.5 times the cost, a net of 5.75 crore, with payback in about three and a half months.
DEEPAK (0:30): How we sell it: a free story audit, a short assessment, the co-funded PoC, then a managed service at about 3.1 lakh rupees per squad per month, with fees tied to outcomes. You keep the net benefit; Zensar earns recurring revenue and reusable IP.

## Slide 10: Competition and the ask
**Deepak Warude · 0:50**

Copilot, Tricentis, mabl, Qodo and SonarQube are each strong in one slice. zenB-0 covers the full loop from requirement to production, and it orchestrates those tools rather than replacing them. Where we lag, product maturity and the number of connectors, we will close the gap during the PoC.
Our ask: approve a co-funded eight-week PoC on two squads, starting with a free story audit. Thank you. We are happy to take questions.
