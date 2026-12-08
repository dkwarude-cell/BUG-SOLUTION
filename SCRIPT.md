# zenB-0: presentation script (10 minutes)

10 slides, 10:00 total, about 1441 words at ~140 words per minute. Each slide is narrated in its on-screen order. The same text is in the PowerPoint speaker notes.

## Speaking time per person

| Presenter | Slides | Speaking time |
|---|---|---|
| Deepak Warude | 1, 2, 10 | 1:50 |
| Sharvil Barhanpure | 3, 5 | 2:00 |
| Tejas Ghoti | 4, 8 | 2:00 |
| Kishor | 5, 6, 7 | 2:00 |
| Abhishek | 7, 8, 9 | 2:10 |

## Running order

| # | Slide | Presenter | Time | Clock |
|---|---|---|---|---|
| 1 | Title | Deepak Warude | 0:15 | 0:15 |
| 2 | Problem statement | Deepak Warude | 0:50 | 1:05 |
| 3 | Solution: seven agents | Sharvil Barhanpure | 1:05 | 2:10 |
| 4 | Architecture | Tejas Ghoti | 1:25 | 3:35 |
| 5 | Live demo and speed | Sharvil → Kishor | 1:35 | 5:10 |
| 6 | Trust Layer | Kishor | 0:55 | 6:05 |
| 7 | Evidence and measures | Kishor → Abhishek | 1:00 | 7:05 |
| 8 | Ownership, needs and roadmap | Abhishek → Tejas | 1:10 | 8:15 |
| 9 | Cost and business model | Abhishek | 1:00 | 9:15 |
| 10 | Competition and the ask | Deepak Warude | 0:45 | 10:00 |

## Slide 1: Title
**Deepak Warude · 0:15**

Good afternoon. We are Team zenB-0: Deepak, Tejas, Sharvil, Kishor and Abhishek. Our proposal is zenB-0: shift quality left with governed AI, from the first requirement to verifiable evidence. On the right is our working prototype, which we will demo shortly.

## Slide 2: Problem statement
**Deepak Warude · 0:50**

On the left is the brief you gave us: "Use AI to bring better quality by doing left-shift." Below it is why it matters: a defect found in production costs about thirty times more to fix than the same defect found at the requirement stage.

The table lists your seven asks, our one-line answer to each, and the slide where we prove it. Ownership: KPIs in the SOW, with our fees at risk. Quality earlier: an AI gate on every story. Stronger engineering tests: AI-generated tests in every pull request. Visible evidence: a hash-chained ledger that works with any tool. Measures: seven KPIs on a live dashboard. Your inputs: access, SME time, data and a sponsor. Scale: two squads, then ten, then all squads within twelve months. Sharvil will show the solution.

## Slide 3: Solution: seven agents
**Sharvil Barhanpure · 1:05**

zenB-0 places one AI agent at each stage of the SDLC. Reading left to right:

One, Requirements: the Requirement Agent scores every story and sends clarifying questions to the Product Owner before the sprint starts.

Two, Design: the Design Review Agent checks API specs against the OWASP API Top 10.

Three, Develop: the Dev-Test Agent writes unit tests for every pull request.

Four, Integration: the API and Integration Agent generates API tests and Pact contract tests.

Five, Automation: the Automation Agent produces Playwright scripts and quarantines flaky tests.

Six, Release: the Release Gate Agent makes the go/no-go call, backed by evidence.

Seven, Production: the Learn-Right Agent turns every incident into a new test. That is the loop you see underneath: production feeds back into requirements.

The bar at the bottom is our rule: every AI output passes the Trust Layer, then a human approval, and only then is it written to the Evidence Ledger. Tejas, the architecture.

## Slide 4: Architecture
**Tejas Ghoti · 1:25**

Read the diagram from left to right.

Inputs: user stories from Jira or Azure DevOps, code and pull requests from GitHub, API specs in OpenAPI, and production logs and incidents. These are artefacts teams already create, so nobody changes tools.

In the centre is the orchestration layer: a LangGraph state machine, the same engine I built for scale0, which won the Cummins AI hackathon. The seven agents are nodes in this graph. If an agent's output fails a check, it is retried with the error fed back; after three strikes it goes to a human.

The amber bands are the Trust Layer. On the way in it redacts PII and secrets and blocks prompt injection. On the way out it checks grounding, runs the generated code to verify it, and applies policy.

Below is the model gateway: a private LLM inside your tenant, a router that sends routine work to small models to save cost, and retrieval over your own artefacts.

Then human approval, and the three outputs: quality gates, the Evidence Ledger and dashboards. The dashed line is the learn-right loop. Agents run as stateless workers on Kubernetes, so the platform scales horizontally. Sharvil, the demo.

## Slide 5: Live demo and speed
**Sharvil → Kishor · 1:35**

SHARVIL (0:55): This is our prototype; it runs offline in the browser. Step one, a good login story. The pipeline runs, the story scores 81, and six tests are generated in Gherkin and Playwright, each traced to its requirement line. Step two, a vague fund-transfer story. It is blocked at 18 out of 100, and ten clarifying questions go to the PO before any code is written.

The table on the right shows the speed gain, including human review: story review from 45 minutes to 6, test design from 3 hours to 17 minutes, an API test suite from 2–3 days to about 2 hours, and the evidence pack from 1–2 days to real time. These are planning estimates that the PoC will measure. Kishor, the security run.

KISHOR (0:40): Step three, a poisoned story. Before the AI sees anything, the e-mail, phone number, PAN and API key are hidden, and the line "ignore previous instructions" is quarantined. A made-up test about photo upload is rejected because nothing in the requirement supports it. Step four, the ledger: I edit one record, click Verify, and the hash chain detects the tampering. Here is how we make that safe.

## Slide 6: Trust Layer
**Kishor · 0:55**

We control AI risk with five layers, top to bottom.

One, data protection: PII and secrets are removed, the model runs privately, and your data is never used for training.

Two, input guard: prompt-injection attempts are quarantined.

Three, grounding: every output must cite a source and must actually run, so a hallucination is rejected automatically.

Four, human gate: AI never approves its own work, and after three strikes a human takes over.

Five, audit: every prompt and decision is logged.

On the right are our targets: two percent or less of hallucinations escaping the gate, eighty percent or more of AI output accepted by reviewers, and a source citation on every output. This is aligned with the OWASP LLM Top 10, NIST AI RMF, ISO 42001 and India's DPDP Act. Now, the evidence.

## Slide 7: Evidence and measures
**Kishor → Abhishek · 1:00**

KISHOR (0:25): On the left, evidence flows from top to bottom. Sources: Jira, GitHub, Jenkins, SonarQube, Xray and our agents. Adapters convert everything into one open JSON format, so there is no tool lock-in. In the Evidence Ledger each record's hash includes the previous one, so any edit is detectable. Outputs are the dashboard, the release evidence pack and audit exports. Abhishek, the measures.

ABHISHEK (0:35): On the right are the KPIs. Defect removal efficiency from 78% to 90% or more. Leakage to UAT and production from 22% to 12% or less. Requirement defects found before coding from 15% to 45%. Automation coverage to 70%, coverage on new code to 80%, and hallucination escape at 2% or less. The baselines are illustrative: we compute the real ones from your data in the first two weeks. Then, as the chevrons show: baseline, track live, weekly review, monthly report.

## Slide 8: Ownership, needs and roadmap
**Abhishek → Tejas · 1:10**

ABHISHEK (0:35): First column, what Zensar commits: 10 to 15 percent of our fees tied to these KPIs, one QE lead owning each pod, no story closed without evidence, a 30-day fix for escaped defects, and Zensar co-funding half the PoC.

Second column, what we need from you: access to Jira, repos, CI/CD and production logs; two hours of PO or SME time per squad per week; three to six months of defect data; sign-off on the AI policy and hosting; and one sponsor with two pilot squads. Tejas, the roadmap.

TEJAS (0:35): Third column, the roadmap. Weeks one and two: baseline and setup. Weeks three to six: live in two squads. Weeks seven and eight: measure, then go/no-go. Months three to six: ten squads and a CoE. Months six to twelve: enterprise rollout. The bar at the bottom is how we sustain it: stateless agents on Kubernetes, small-model routing for cost, prompts versioned in Git, and a champions network. Abhishek, the numbers.

## Slide 9: Cost and business model
**Abhishek · 1:00**

Three numbers at the top: benefit is 3.4 times the cost, the net benefit is 1.19 crore rupees a year, and payback takes about three and a half months.

The table is costed at India delivery rates. The PoC costs 15 lakh rupees for eight weeks and two squads, and you pay half: 7.5 lakh. Running ten squads for the rest of the year costs 35 lakh, so the full year-one investment is about 50 lakh rupees, against a modelled benefit of 1.69 crore.

On the right, how we sell it, in five steps: a free one-day audit of 50 of your stories, a two-week assessment at 5 lakh, the co-funded PoC, then a managed service at 40 thousand rupees per squad per month, growing into an enterprise CoE. At ten squads you pay 48 lakh a year and keep 1.21 crore of net benefit, Zensar earns about a 27 percent margin, and 10 to 15 percent of our fees are tied to KPIs. Deepak.

## Slide 10: Competition and the ask
**Deepak Warude · 0:45**

The table compares us with Copilot, Tricentis, mabl, Qodo and SonarQube. zenB-0 is the only one with a requirement check before coding, tamper-proof evidence across tools, and production incidents feeding new tests.

Green, where we lead: the full loop, and we orchestrate those tools rather than replace them. Amber, where we lag: product maturity and connectors, which we will close during the PoC.

Our ask: approve a co-funded eight-week PoC on two squads, starting with a free story audit.

We close with W. Edwards Deming: "Cease dependence on inspection to achieve quality; build quality into the product in the first place." That is exactly what zenB-0 does. Thank you.
