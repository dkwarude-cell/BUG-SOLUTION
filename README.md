# Q-Shift AI: AI-led left-shift quality engineering (Zensar client pitch)

**Problem:** use AI to bring better quality by shifting left. The client asks Zensar to propose how it will own delivery quality, start quality earlier, strengthen developer, API, integration and automation testing, make quality evidence visible with tool-agnostic tooling, baseline and report measures, state what Zensar needs from the client, and sustain and scale the approach after the PoC.

**Team Q-Shift:** Deepak Warude · Tejas Ghoti · Sharvil Barhanpure · Kishor · Abhishek

## Deliverables

| File | What it is |
|---|---|
| [Zensar_QShift_AI_Pitch.pptx](Zensar_QShift_AI_Pitch.pptx) | 19 slides + 2 appendix slides, light corporate theme. Slide 2 maps every client ask to its slide. Costs shown in USD and INR (₹88 = US$1). Speaker notes = script |
| [SCRIPT.md](SCRIPT.md) · [docs/QShift_Presentation_Script.pdf](docs/QShift_Presentation_Script.pdf) | Full speaker script with presenter and timing per slide (about 14:35) |
| [docs/QShift_Accuracy_and_CrossQuestions.pdf](docs/QShift_Accuracy_and_CrossQuestions.pdf) | Accuracy targets, prototype results, 23 cross-questions with answers |
| [prototype/index.html](prototype/index.html) | Working prototype: open it in any browser; offline, no install |
| [deck-src/](deck-src/) | Generator for the deck (`build.js`, `script.js`, assets) |

## The solution in one paragraph

Q-Shift is a governed multi-agent platform that embeds quality at every SDLC stage. Seven agents (Requirement, Design Review, Dev-Test, API & Integration, Automation, Release Gate and Learn-Right) are orchestrated by a LangGraph state machine reused from Tejas's [scale0](https://github.com/tejasghoti/scale0) AIOps engine. Every AI call passes a five-layer **Trust Layer**: PII/secret redaction, injection guard, grounding and citation check, policy and human gate, and audit. Every quality event is written to a SHA-256 hash-chained **Evidence Ledger** through tool-agnostic adapters. Production incidents feed back as regression tests, which closes the loop.

## How it works as a business

Land → expand → share gains:

1. **Free story audit** (1 day, 50 backlog stories) shows defects in the client's own backlog.
2. **Assessment** (2 weeks, $15K / ₹13 L fixed): maturity review and KPI baseline.
3. **Co-funded PoC** (8 weeks, $49K / ₹43 L, 50% Zensar): 2 squads, agreed exit criteria.
4. **Managed Quality Service** ($3.5K / ₹3.1 L per squad per month), with 10–15% of fees linked to KPIs.
5. **Enterprise CoE**: rollout and IP reuse across BFSI, retail and hi-tech accounts.

At 10 squads the client pays about $420K (₹3.7 Cr) a year, against a modelled benefit of about $914K (₹8.0 Cr), a net benefit of about $494K (₹4.35 Cr). Zensar earns about $159K (₹1.4 Cr) gross margin (≈38%) plus reusable IP.

## Work distribution

| Member | Presents (slides) | Owns during prep | Q&A owner for |
|---|---|---|---|
| **Deepak Warude** | 1–4 opening and problem statement, 17 business model, 18 competitive, 19 close (≈4:10) | Final deck check, timing rehearsal, business model | Commercials, competition, risk |
| **Tejas Ghoti** | 5 solution, 6 architecture, 7 speed (≈2:25) | Architecture slide, scale0 fixes, demo laptop setup | LangGraph, LLM choice, scaling |
| **Sharvil Barhanpure** | 8 requirements & design, 9 dev/API/integration/automation, 10 demo runs 1–2 (≈2:20) | Drives the live demo | Testing practices, onboarding |
| **Kishor** | 10 demo run 3 + ledger, 11 Trust Layer, 12 evidence (≈2:35) | Security story, accuracy PDF | AI security, hallucination, evidence |
| **Abhishek** | 13 measures, 14 ownership & needs, 15 roadmap, 16 cost (≈3:00) | Cost numbers sanity check | KPIs, cost, ROI |

### 45-minute prep plan

| Minutes | Everyone | Notes |
|---|---|---|
| 0–10 | Each person reads their slides and script in SCRIPT.md | Mark words you would say differently |
| 10–20 | Tejas and Sharvil open the prototype on the presenting laptop and dry-run the demo | Use the deep links below |
| 20–35 | Full run-through with a stopwatch | Target 14:35; cut words, not slides |
| 35–45 | Q&A drill from the PDF: each owner answers 3 questions out loud | Answer, give the proof, stop |

## Demo (slide 10)

Open `prototype/index.html` in Chrome or Edge. Deep links auto-run a sample:

- `prototype/index.html?sample=login&tab=tests` runs the good story: score 81 and 6 grounded tests.
- `prototype/index.html?sample=transfer&tab=req` runs the vague story: blocked at 18 with 10 PO questions.
- `prototype/index.html?sample=attack&tab=trust` runs the poisoned story: PII and the key are redacted, the injection is quarantined, and the hallucination is rejected.
- On the **Evidence ledger** tab, click **Simulate tampering**, then **Verify chain** to show tamper detection.

The prototype uses a deterministic rule engine in place of the LLM (it runs offline), and injects typical LLM hallucinations to show the gate working. Say so if asked; the PDF has the honest answer.

## scale0 assessment (Tejas's repo)

**Reused:** LangGraph state machine and routers, DoS and feasibility gates, Jira/e-mail human handoff, MongoDB audit tracker, Next.js dashboard, and the Aider PR worker (GitOps).

**Fix before or at the pitch:**
- The README describes a 3-strike retry, but `nodes.py` has `MAX_ATTEMPTS = 1` and `workflow.py` has no retry edge. Restore the 3-strike retry, or answer as in Q12 of the PDF.
- Rename Cummins-specific names if any of that code is shown to the client.

## Rebuilding the deck

```bash
cd deck-src
npm install pptxgenjs react react-dom react-icons sharp
SKILL=<pptx skill dir> NODE_PATH=./node_modules node build.js ../Zensar_QShift_AI_Pitch.pptx ./assets
```

All costs, baselines and competitor capabilities are indicative planning figures; verify them before any real client use.
