# zenB-0: AI-led left-shift quality engineering (Zensar client pitch)

**Problem:** use AI to bring better quality by shifting left. The client asks Zensar to propose how it will own delivery quality, start quality earlier, strengthen developer, API, integration and automation testing, make quality evidence visible with tool-agnostic tooling, baseline and report measures, state what Zensar needs from the client, and sustain and scale the approach after the PoC.

**Team zenB-0:** Deepak Warude · Tejas Ghoti · Sharvil Barhanpure · Kishor · Abhishek

## Deliverables

| File | What it is |
|---|---|
| [Zensar_zenB-0_Pitch.pptx](Zensar_zenB-0_Pitch.pptx) | 10-slide deck in a light corporate theme. Slide 2 maps every client ask to the slide that answers it. Costs are in INR and USD (₹88 = US$1), year 1 ≈ ₹50 L. Speaker notes = script |
| [docs/zenB-0_Presentation_Script.pdf](docs/zenB-0_Presentation_Script.pdf) · [SCRIPT.md](SCRIPT.md) | 10-minute script (10:00, balanced across all five) with presenter and timing per slide |
| [docs/zenB-0_Accuracy_and_CrossQuestions.pdf](docs/zenB-0_Accuracy_and_CrossQuestions.pdf) | Accuracy targets, prototype results, 23 cross-questions with answers |
| [docs/zenB-0_Project_Flow.pdf](docs/zenB-0_Project_Flow.pdf) | One-page project flow: work-item pipeline, engagement flow, client needs, key numbers |
| [prototype/index.html](prototype/index.html) | Working prototype: open it in any browser; offline, no install |
| [deck-src/](deck-src/) | Deck generator (`build.js`, `script.js`, screenshots) |

## Deck and who presents

| # | Slide | Presenter | Time |
|---|---|---|---|
| 1 | Title | Deepak | 0:15 |
| 2 | Problem statement and answer map | Deepak | 0:50 |
| 3 | Solution: 7 agents across the SDLC | Sharvil | 1:05 |
| 4 | Architecture | Tejas | 1:25 |
| 5 | Live demo and speed | Sharvil (0:55) → Kishor (0:40) | 1:35 |
| 6 | Trust Layer (AI security, hallucination) | Kishor | 0:55 |
| 7 | Evidence and measures | Kishor (0:25) → Abhishek (0:35) | 1:00 |
| 8 | Ownership, client needs, roadmap | Abhishek (0:35) → Tejas (0:35) | 1:10 |
| 9 | Cost (₹/$) and business model | Abhishek | 1:00 |
| 10 | Competition, the ask, closing quote | Deepak | 0:45 |

Speaking time: Deepak 1:50 · Sharvil 2:00 · Tejas 2:00 · Kishor 2:00 · Abhishek 2:10 (total 10:00).

**Q&A owners:** Tejas (architecture, LLM, scaling) · Kishor (AI security, hallucination) · Sharvil (testing, onboarding) · Abhishek (KPIs, cost) · Deepak (business, competition, risk).

### Prep plan

1. Each person reads their slides and script (10 min).
2. Tejas and Sharvil dry-run the demo on the presenting laptop (10 min).
3. Full run-through with a stopwatch, targeting 10:00 (10 min).
4. Q&A drill from the PDF: each owner answers 3 questions out loud (10 min).

## The solution in one paragraph

zenB-0 is a governed multi-agent platform that adds quality at every SDLC stage. Seven agents (Requirement, Design Review, Dev-Test, API & Integration, Automation, Release Gate and Learn-Right) are orchestrated by a LangGraph state machine reused from Tejas's [scale0](https://github.com/tejasghoti/scale0) AIOps engine. A Trust Layer wraps every model call: redaction, injection guard, grounding check, run-to-verify, policy, audit. A human approves every output. Evidence goes into a SHA-256 hash-chained ledger through tool-agnostic adapters, and production incidents feed back as new regression tests.

## Business model

Free story audit (1 day) → assessment (₹5 L / $5.7K) → co-funded PoC (₹15 L / $17K, 50/50) → managed service (₹40K / $455 per squad per month, 10–15% of fees tied to KPIs) → enterprise CoE. At 10 squads the client pays about ₹48 L a year and keeps about ₹1.21 Cr of net benefit; Zensar's gross margin is about 27%.

## Demo links

- `prototype/index.html?sample=login&tab=tests`: the good story (score 81, 6 traced tests)
- `prototype/index.html?sample=transfer&tab=req`: the vague story (blocked at 18, 10 PO questions)
- `prototype/index.html?sample=attack&tab=trust`: the poisoned story (PII hidden, injection and fake test blocked)
- On the Evidence ledger tab, click Simulate tampering, then Verify chain.

The prototype uses a deterministic rule engine in place of the LLM, and injects typical hallucinations to show the gate working. Say so if asked.

## Cost assumptions (indicative, ₹88 = US$1)

- **PoC (8 weeks, 2 squads):** India delivery team of 1 architect (₹2.5 L/month) + 2 AI QE engineers (₹1.25 L/month each) for 2 months = ₹10 L, plus ₹1.5 L LLM usage, ₹1.5 L cloud and ₹2 L contingency = **₹15 L** ($17K). Client pays half (₹7.5 L).
- **Run cost, months 3–12 at 10 squads:** shared lead + engineer ₹2.5 L/month × 10 = ₹25 L, + ₹4 L LLM (small-model routing) + ₹4 L cloud + ₹2 L training = **₹35 L**.
- **Year-1 total investment:** ₹15 L + ₹35 L = **₹50 L** ($57K).
- **Benefit / year:** 160 defects caught earlier × ₹40K + 15 production incidents avoided × ₹2 L + 30% of QA effort (25 QA × ₹10 L) = ₹64 L + ₹30 L + ₹75 L = **₹1.69 Cr**. Net ₹1.19 Cr, 3.4×, payback ≈ 3.5 months.

## scale0 assessment (Tejas's repo)

Its README describes a 3-strike retry, but `nodes.py` has `MAX_ATTEMPTS = 1` and `workflow.py` has no retry edge. Restore the retry, or answer as in Q12 of the PDF.
