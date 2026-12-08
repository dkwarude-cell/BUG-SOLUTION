# Q-Shift AI: presentation script

Total spoken time about 14:35 of the 15-minute slot. Speak at about 140 words per minute. The same text is in the PowerPoint speaker notes.

| # | Slide | Presenter | Time |
|---|---|---|---|
| 1 | Title | Deepak Warude | 0:20 |
| 2 | Problem statement | Deepak Warude | 0:30 |
| 3 | Executive summary | Deepak Warude | 0:35 |
| 4 | Why left-shift | Deepak Warude | 0:40 |
| 5 | Solution across the SDLC | Tejas Ghoti | 0:50 |
| 6 | Architecture | Tejas Ghoti | 1:00 |
| 7 | Time to generate | Tejas Ghoti | 0:35 |
| 8 | Requirements and design | Sharvil Barhanpure | 0:45 |
| 9 | Dev, API, integration, automation | Sharvil Barhanpure | 0:45 |
| 10 | Live demo | Sharvil Barhanpure + Kishor | 1:45 |
| 11 | Trust Layer | Kishor | 1:00 |
| 12 | Quality evidence | Kishor | 0:45 |
| 13 | Objectives and measures | Abhishek | 0:45 |
| 14 | Ownership and client needs | Abhishek | 0:45 |
| 15 | PoC and scale roadmap | Abhishek | 0:45 |
| 16 | Cost and ROI | Abhishek | 0:45 |
| 17 | Business model | Deepak Warude | 0:45 |
| 18 | Competitive landscape | Deepak Warude | 0:50 |
| 19 | The ask | Deepak Warude | 0:30 |

## Slide 1: Title
**Deepak Warude · 0:20**

Good afternoon. We are Team Q-Shift: I am Deepak Warude, with Tejas Ghoti, Sharvil Barhanpure, Kishor and Abhishek. You asked Zensar to propose how AI can raise quality by shifting left. In the next fourteen minutes we will cover the architecture, a working prototype, how we govern the AI, the measures, the cost and the commercial model.

## Slide 2: Problem statement
**Deepak Warude · 0:30**

The brief we were given: use AI to bring better quality by doing left-shift, and propose how Zensar will own quality, start it earlier, strengthen engineering tests, make evidence visible, measure it, what we need from you, and how it scales after the PoC.
On the right is every ask, with the slide that answers it. We also cover speed, AI security, cost in dollars and rupees, the business model and the competition.

## Slide 3: Executive summary
**Deepak Warude · 0:35**

This slide is the whole answer; the rest of the deck is the evidence. Your brief had seven asks.
Ownership: quality KPIs go into the SOW, with part of our fees at risk.
Earlier quality: a Requirement Agent and a Design Review Agent gate every story at Definition of Ready.
Developer, API, integration and automation testing: agents generate unit, contract, API and UI tests inside every pull request.
Evidence: every quality event is written to a hash-chained Evidence Ledger through adapters, so it does not depend on any one tool.
Measures: seven KPIs, baselined from your last three to six months of Jira and CI data and tracked live.
What we need: access, SME time and a pilot sponsor.
Sustain and scale: a platform plus a Centre of Excellence, rolled out squad by squad.

## Slide 4: Why left-shift
**Deepak Warude · 0:40**

Why left-shift? By the industry rule of thumb, a defect fixed at the requirement stage costs one unit. The same defect found in production costs thirty or more, because of rework, retest, redeployment and incident cost. Most defects are introduced in requirements and design but found in system test or UAT.
Left-shift only pays if the early checks are cheap enough to run on every story. AI makes that possible: an assessment that took a business analyst about 45 minutes now runs in seconds, and a human approves the result. Tejas will now walk through the solution.

## Slide 5: Solution across the SDLC
**Tejas Ghoti · 0:50**

Q-Shift is a multi-agent system mapped to the SDLC, with seven agents.
The Requirement Agent scores stories for ambiguity, testability and missing non-functional requirements.
The Design Review Agent lints OpenAPI specs and design documents against the OWASP API Top 10 and our checklists.
The Dev-Test Agent generates unit tests for the diff in each pull request.
The API and Integration Agent derives positive, negative and schema tests, plus consumer-driven contracts, from the spec.
The Automation Agent turns approved scenarios into Playwright code and repairs broken locators through a reviewed PR.
The Release Gate Agent evaluates the Definition of Done.
The Learn-Right Agent is our existing scale0 engine. It turns every production incident into a root-cause analysis and a regression test, which closes the loop back to requirements.

## Slide 6: Architecture
**Tejas Ghoti · 1:00**

Read the architecture from top to bottom. Engineers keep working in Jira or Azure DevOps, their IDE, pull requests and pipelines; nobody changes tools. Connectors normalise events from those tools into one evidence schema.
The core is a LangGraph StateGraph: the same orchestration engine I built for scale0, which won the Cummins AI hackathon. Each agent is a node with typed state. Conditional edges route on gate results. A failed output is retried with the error fed back into the prompt, and after three strikes the graph hands off to a named engineer through Jira and e-mail.
Every model call passes through the Trust Layer on the right. Models are reached through a gateway that points to a private endpoint in your tenant: Azure OpenAI, Amazon Bedrock or a self-hosted open model. A router sends routine tasks to small models to control cost. Retrieval runs over a vector index of your own requirements, specs and code, so answers come from your context, not from the model's memory. Everything lands in the Evidence Ledger at the bottom.

## Slide 7: Time to generate
**Tejas Ghoti · 0:35**

On generation time: these are planning estimates, and the PoC will measure the real values. Story assessment drops from about 45 minutes to under a minute of generation plus five minutes of review. A 20-endpoint API suite drops from two to three days to about two hours, including review.
With a hosted LLM, generation takes 20 to 90 seconds per story; the prototype's rule engine runs in milliseconds. The design principle: AI drafts, a human approves. Sharvil will show what this looks like at the requirement stage.

## Slide 8: Requirements and design
**Sharvil Barhanpure · 0:45**

Quality starts before a line of code is written. The Requirement Agent checks INVEST structure and flags words that cannot be tested, such as fast, secure, appropriately and etc. It finds missing failure paths and missing NFRs, and turns each finding into a clarifying question for the Product Owner.
On the right is our prototype on a typical banking story: 18 out of 100, with ten defects found before sprint planning.
For design, the agent lints OpenAPI contracts with Spectral rules, checks OWASP API Top 10 risks such as broken object-level authorisation, and builds the requirement-to-test traceability matrix. A story below the threshold cannot enter the sprint: that is the Definition of Ready gate.

## Slide 9: Dev, API, integration, automation
**Sharvil Barhanpure · 0:45**

Inside every pull request, four practices get stronger.
Developer testing: unit tests are generated for the changed code, and coverage on new code and mutation score (PIT or Stryker) are gates.
API testing: tests are generated from the OpenAPI spec for status codes, schema validation and negative payloads, and run in REST Assured or Playwright.
Integration: consumer-driven contracts with Pact and service virtualisation, so teams can test before dependencies are ready, using masked synthetic data.
Automation: approved scenarios become Playwright code. Flaky tests are detected from rerun statistics and quarantined. A broken locator is repaired through a reviewed PR, never silently.

## Slide 10: Live demo
**Sharvil Barhanpure + Kishor · 1:45**

DEMO. Open prototype/index.html. It works offline; demo links are in the playbook.
Sharvil, run 1 (Sample A, login story): seven pipeline nodes run. Score 81, three ambiguity defects, six grounded tests as Gherkin and Playwright skeletons, each tagged with its source requirement ID.
Sharvil, run 2 (Sample B, fund transfer): blocked at 18, with ten clarifying questions sent back to the PO.
Kishor, run 3 (Sample C, poisoned story), Trust Layer tab: the e-mail, phone, PAN and API key are redacted, and the "ignore previous instructions" line is quarantined. On the output side, the LLM draft about photo upload is rejected because none of its terms appear in the requirement.
Kishor, Evidence Ledger tab: click Simulate tampering, then Verify chain. The hash chain flags the edited record.
Backup if the demo fails: show the screenshots on this slide.

## Slide 11: Trust Layer
**Kishor · 1:00**

AI inside a delivery pipeline is a new attack surface, so we treat it as one, with five layers.
One, data protection: PII and secrets are redacted before any prompt. Models run in your tenant, with zero data retention and no training on your data.
Two, input guard: prompt-injection detection quarantines malicious content, as you saw in the demo.
Three, grounding: retrieval over your own artefacts, JSON-schema-constrained output and a mandatory citation. A claim that cannot be traced to a source line is rejected. Generated code must compile and run, and dependencies are checked against an allow-list, which stops hallucinated packages.
Four, policy: AI never approves its own work, and three failures route to a human.
Five, audit: every prompt, response and model version is written to the ledger.
We align with the OWASP Top 10 for LLM applications, NIST AI RMF, ISO/IEC 42001 and India's DPDP Act, and we report the hallucination escape rate against a target below 2%.

## Slide 12: Quality evidence
**Kishor · 0:45**

Every quality activity emits an evidence record: who, what, which artefact, which model, the result and a payload hash. Adapters for Jira, Azure DevOps, GitHub, Jenkins, SonarQube and Xray or TestRail normalise these records into an open JSON schema. The evidence is therefore tool-agnostic: if you change test-management tools, your history stays.
Records are chained with SHA-256; each hash includes the previous one, so any edit can be detected. From the ledger we produce the live dashboard, an automatic release evidence pack with requirement-to-test-to-result traceability, and audit exports. Over to Abhishek.

## Slide 13: Objectives and measures
**Abhishek · 0:45**

Objectives and measures. In weeks one and two we extract three to six months of history from Jira and CI and compute the baseline. Five delivery KPIs: defect removal efficiency, leakage to UAT and production, the share of requirement defects found before coding, regression automation coverage and coverage on new code. Plus two AI-health KPIs: acceptance rate and hallucination escape rate.
The baseline is frozen and signed off by both sides. After that it is tracked live, reviewed weekly with squad leads and reported monthly to steering. The targets on screen, for example DRE from about 78% to at least 90%, are illustrative until the baseline exists.

## Slide 14: Ownership and client needs
**Abhishek · 0:45**

Zensar's commitments: quality KPIs in the SOW with 10 to 15 percent of fees at risk, a named Quality Engineering Lead accountable for each pod, evidence as part of the Definition of Done, and a 30-day warranty on escaped defects within PoC scope.
To deliver that, we need five things from you: tool and environment access, including read-only production logs; about two hours of PO and SME time per squad per week; historical defect data for the baseline; approval of the AI usage policy and the model-hosting choice; and a sponsor with two pilot squads.

## Slide 15: PoC and scale roadmap
**Abhishek · 0:45**

The roadmap starts with an eight-week PoC: two weeks of baseline and setup, four weeks with agents live in two squads, and two weeks to measure and hold a go/no-go readout against agreed exit criteria. We then scale to ten squads by month six, with a Centre of Excellence, and enterprise-wide by month twelve.
It scales technically because agent workers are stateless containers on Kubernetes behind a queue. It scales on cost because the model router sends routine work to small models and caches results. It scales organisationally through versioned prompt and policy libraries in Git, a champions network, and a target of onboarding a new squad in under a week.

## Slide 16: Cost and ROI
**Abhishek · 0:45**

The PoC costs about 49 thousand US dollars, roughly 43 lakh rupees, mostly people: an architect, two AI QE engineers and a part-time lead. LLM usage is only about 1,500 dollars, because tokens are cheap compared with engineering hours, and the tooling is open source or already licensed by you.
At scale, ten squads cost about 261 thousand dollars, about 2.3 crore rupees, a year to run. The modelled benefit is about 914 thousand dollars, about 8 crore rupees: defect cost avoided by finding issues earlier, plus QA and developer productivity. That is about 3.5 times the cost, with a payback of roughly three and a half months. Every assumption is in the appendix, and each one is replaced with your baseline. Deepak will cover the business model.

## Slide 17: Business model
**Deepak Warude · 0:45**

Here is how this works as a business. We start with a free one-day story audit: we run 50 of your stories through Q-Shift and show you the defects. Next come a fixed-fee two-week assessment, the co-funded PoC, and then a managed quality service priced per squad per month, with part of the fee linked to outcomes.
For ten squads that is about 420 thousand dollars, about 3.7 crore rupees, a year. You keep a net benefit of about 490 thousand. Zensar earns recurring revenue at about a 38 percent gross margin, plus IP it can reuse across BFSI, retail and hi-tech accounts. The platform is the product; the managed service is how it is delivered.

## Slide 18: Competitive landscape
**Deepak Warude · 0:50**

Copilot, Tricentis, mabl, Qodo and SonarQube are each strong in their own slice. Where we lead: one loop across the whole lifecycle, from requirement to production. We are tool-agnostic, so we orchestrate those tools rather than replace them. We have a Trust Layer and a tamper-evident ledger, and we are commercially accountable for outcomes.
Where we lag: product maturity, no-code and visual-AI testing, and the number of prebuilt connectors. We close those gaps by integrating with the leaders and hardening the platform during the PoC.

## Slide 19: The ask
**Deepak Warude · 0:30**

Our ask is simple: approve a co-funded eight-week PoC on two squads. In week zero we run the free story audit. In week one we sign off access and the AI policy. In week two we kick off and start the baseline. Thank you. We are happy to take questions; Tejas and Kishor can go deep on the architecture and AI security.
