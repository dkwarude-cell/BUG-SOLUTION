// Builds Zensar_QShift_AI_Pitch.pptx (light corporate theme, speaker notes = script.js)
const pptxgen = require("pptxgenjs");
const React = require("react");
const RDS = require("react-dom/server");
const sharp = require("sharp");
const fa = require("react-icons/fa");
const { applyTheme } = require(process.env.SKILL + "/scripts/apply_theme.js");
const SCRIPT = require("./script.js").sort((a,b)=>a.n-b.n); SCRIPT.forEach((x,i)=>x.n=i+1);
const FX = 88; // assumed INR per USD
const INR = usd => { const r = usd * FX; return r >= 1e7 ? "₹" + (r / 1e7).toFixed(2) + " Cr" : "₹" + (r / 1e5).toFixed(1) + " L"; };

const OUT = process.argv[2];
const SHOTS = process.argv[3];

const THEME = {
  name: "Q-Shift Corporate",
  headFontFace: "Calibri", bodyFontFace: "Calibri",
  colors: { dk1: "1B2A41", lt1: "FFFFFF", dk2: "3A4A5F", lt2: "F3F5F8",
    accent1: "0E7C86", accent2: "B7791F", accent3: "2E7D4F", accent4: "B23A3A", accent5: "5B6678", accent6: "9CC9CD",
    hlink: "0E7C86", folHlink: "5B6678" }
};
// hex mirrors for hex-only options and tints
const HX = { navy:"1B2A41", teal:"0E7C86", amber:"B7791F", green:"2E7D4F", red:"B23A3A", slate:"5B6678",
  panel:"F3F5F8", line:"D5DBE3", tealT:"E4F1F2", amberT:"FBF2E2", greenT:"E5F2EA", redT:"F8E6E6", navyT:"E8EDF4" };

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13.333 x 7.5
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
pres.title = "Q-Shift AI: AI-led left-shift quality engineering";
pres.author = "Team Q-Shift";
pres.company = "Zensar Technologies";
const C = pres.SchemeColor;

async function icon(Comp, hex, size = 256) {
  const svg = RDS.renderToStaticMarkup(React.createElement(Comp, { color: "#" + hex, size }));
  const buf = await sharp(Buffer.from(svg)).resize(size, size).png().toBuffer();
  return "image/png;base64," + buf.toString("base64");
}

/* ------------------------------------------------------------- layouts */
const FOOT = { x: 0.6, y: 7.0, w: 9, h: 0.3, fontSize: 9, color: C.accent5, margin: 0 };
pres.defineSlideMaster({
  title: "TITLE", background: { color: C.background1 },
  objects: [],
});
pres.defineSlideMaster({
  title: "CONTENT", background: { color: C.background1 },
  margin: [0.5, 0.6, 0.6, 0.6],
  objects: [
    { placeholder: { options: { name: "kicker", type: "body", x: 0.6, y: 0.32, w: 9, h: 0.3, fontSize: 11, bold: true, color: C.accent1, charSpacing: 1, margin: 0, valign: "top" }, text: "" } },
    { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 0.62, w: 12.1, h: 0.85, fontSize: 24, bold: true, color: C.text1, margin: 0, valign: "top", align: "left" }, text: "" } },
    { text: { text: "Zensar Technologies  |  Q-Shift AI proposal  |  Confidential", options: FOOT } },
  ],
  slideNumber: { x: 12.2, y: 7.0, w: 0.5, h: 0.3, fontSize: 9, color: C.accent5, align: "right" },
});

let S = 0;
function content(section, kicker, title) {
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: section });
  s.addText(kicker.toUpperCase(), { placeholder: "kicker" });
  s.addText(title, { placeholder: "title" });
  S++; const note = SCRIPT.find(x => x.n === S);
  if (note) s.addNotes(`[${note.who} · ${note.t}]\n\n${note.text}`);
  return s;
}
const T = (s, text, o) => s.addText(text, Object.assign({ isTextBox: true, fontSize: 14, color: C.text1, margin: 0, valign: "top" }, o));
const box = (s, o) => s.addShape(pres.shapes.RECTANGLE, Object.assign({ line: { color: HX.line, width: 0.75 }, fill: { color: "FFFFFF" } }, o));
const rbox = (s, o) => s.addShape(pres.shapes.ROUNDED_RECTANGLE, Object.assign({ rectRadius: 0.06, line: { color: HX.line, width: 0.75 }, fill: { color: "FFFFFF" } }, o));
const shadow = () => ({ type: "outer", color: "000000", opacity: 0.12, blur: 6, offset: 2, angle: 90 });
const src = (s, text, y = 6.62) => T(s, text, { x: 0.6, y, w: 12.1, h: 0.3, fontSize: 9, color: C.accent5, italic: true });
function cell(text, o = {}) { return { text, options: Object.assign({ fontSize: 11, color: HX.navy, valign: "middle", margin: [3, 5, 3, 5] }, o) }; }
const hdr = (t, o = {}) => cell(t, Object.assign({ bold: true, color: "FFFFFF", fill: { color: HX.navy } }, o));

(async () => {
  const I = {};
  const ic = { req: fa.FaClipboardCheck, design: fa.FaDraftingCompass, dev: fa.FaCode, api: fa.FaPlug, auto: fa.FaRobot,
    gate: fa.FaFlagCheckered, learn: fa.FaSyncAlt, shield: fa.FaShieldAlt, link: fa.FaLink, chart: fa.FaChartLine,
    hand: fa.FaHandshake, users: fa.FaUsers, lock: fa.FaUserLock, search: fa.FaSearch, layers: fa.FaLayerGroup };
  for (const [k, v] of Object.entries(ic)) I[k] = await icon(v, HX.teal);
  I.shieldW = await icon(fa.FaShieldAlt, "FFFFFF");

  /* ============ 1. TITLE ============ */
  pres.addSection({ title: "Opening" });
  {
    const s = pres.addSlide({ masterName: "TITLE", sectionTitle: "Opening" }); S++;
    s.addShape(pres.shapes.RECTANGLE, { x: 7.35, y: 0, w: 5.983, h: 7.5, fill: { color: HX.panel }, line: { color: HX.panel } });
    T(s, "CLIENT PROPOSAL  ·  AI-LED QUALITY ENGINEERING", { x: 0.7, y: 1.2, w: 6.4, h: 0.35, fontSize: 12, bold: true, color: C.accent1, charSpacing: 1 });
    T(s, "Q-Shift AI", { x: 0.7, y: 1.7, w: 6.4, h: 1.0, fontSize: 54, bold: true, color: C.text1, fontFace: "Calibri" });
    T(s, "Shifting quality left with governed AI: from the first requirement to verifiable production evidence", { x: 0.7, y: 2.85, w: 6.2, h: 1.1, fontSize: 20, color: C.text2 });
    T(s, [
      { text: "Presented by", options: { bold: true, color: C.accent5, fontSize: 11, breakLine: true } },
      { text: "Deepak Warude  ·  Tejas Ghoti  ·  Sharvil Barhanpure  ·  Kishor  ·  Abhishek", options: { fontSize: 14, color: C.text1, breakLine: true } },
      { text: " ", options: { fontSize: 8, breakLine: true } },
      { text: "Zensar Technologies  ·  December 2026", options: { fontSize: 12, color: C.accent5 } },
    ], { x: 0.7, y: 4.75, w: 6.4, h: 1.3 });
    s.addImage({ path: SHOTS + "/deck-login-tests.png", x: 7.75, y: 2.0, w: 5.2, h: 3.19, shadow: shadow(), altText: "Q-Shift AI prototype: generated tests with requirement traceability" });
    T(s, "Working prototype: requirement → grounded tests → quality gate → evidence ledger", { x: 7.75, y: 5.35, w: 5.2, h: 0.5, fontSize: 11, color: C.accent5, italic: true });
    const n = SCRIPT[0]; s.addNotes(`[${n.who} · ${n.t}]\n\n${n.text}`);
  }

  /* ============ 1b. PROBLEM STATEMENT ============ */
  {
    const s = content("Opening", "Problem statement", "Problem statement and where we answer each ask");
    box(s, { x: 0.6, y: 1.65, w: 4.6, h: 4.95, fill: { color: HX.panel }, line: { color: HX.panel } });
    T(s, "What the client asked Zensar to propose", { x: 0.85, y: 1.85, w: 4.1, h: 0.35, fontSize: 14, bold: true, color: C.accent1 });
    T(s, "“Use AI to bring better quality by doing left-shift.”", { x: 0.85, y: 2.3, w: 4.1, h: 0.9, fontSize: 18, bold: true, italic: true });
    T(s, [
      { text: "Our answer", options: { bold: true, breakLine: true } },
      { text: "Q-Shift AI: governed AI agents, a Trust Layer and a tamper-evident Evidence Ledger.", options: { color: C.text2 } },
    ], { x: 0.85, y: 3.5, w: 4.1, h: 2.0, fontSize: 15 });
    const asks = [
      ["How Zensar will take greater ownership of delivery quality", "14, 17"],
      ["How quality starts earlier: requirements, design and development", "5, 8"],
      ["How developer, API, integration testing and automation will be strengthened", "9"],
      ["How quality evidence is recorded and made visible using agnostic tooling", "12"],
      ["How objectives and measures are baselined, tracked and reported", "13"],
      ["What Zensar needs from the client", "14"],
      ["How the approach is sustained and scaled after the PoC", "15"],
    ];
    const extra = [["Working prototype (live demo)", "10"], ["Time to generate and speed", "7"], ["AI security and hallucination control", "11"], ["Cost analysis (USD and INR)", "16"], ["Business model", "17"], ["Competitive analysis: where we lead and lag", "18"]];
    const row = (t, sl, i, b) => [cell(t, { fontSize: 11.5, bold: b, fill: { color: i % 2 ? HX.panel : "FFFFFF" } }), cell("Slide " + sl, { fontSize: 11.5, bold: true, color: HX.teal, align: "center", fill: { color: i % 2 ? HX.panel : "FFFFFF" } })];
    s.addTable([[hdr("Client ask (from the brief)"), hdr("Answered on", { align: "center" })]].concat(asks.map((a, i) => row(a[0], a[1], i))),
      { x: 5.5, y: 1.65, w: 7.2, colW: [5.8, 1.4], rowH: 0.36, border: { type: "solid", pt: 0.5, color: HX.line } });
    s.addTable([[hdr("Also covered", { fill: { color: HX.teal } }), hdr("Slide", { align: "center", fill: { color: HX.teal } })]].concat(extra.map((a, i) => row(a[0], a[1], i))),
      { x: 5.5, y: 4.7, w: 7.2, colW: [5.8, 1.4], rowH: 0.27, border: { type: "solid", pt: 0.5, color: HX.line } });
  }

  /* ============ 2. EXEC SUMMARY ============ */
  {
    const s = content("Opening", "Executive summary", "One governed AI platform answers all seven client asks");
    const rows = [
      ["1", "Ownership", "KPIs in the SOW, fees at risk"],
      ["2", "Start quality earlier", "AI gate on every story"],
      ["3", "Stronger engineering tests", "AI tests in every pull request"],
      ["4", "Visible, tool-agnostic evidence", "Hash-chained Evidence Ledger"],
      ["5", "Baseline, track, report", "7 KPIs, live dashboard"],
      ["6", "What we need", "Access, SME time, data, sponsor"],
      ["7", "Sustain and scale", "2 → 10 → all squads in 12 months"],
    ];
    const data = [[hdr("#", { align: "center", fontSize: 13 }), hdr("Client ask", { fontSize: 13 }), hdr("Q-Shift answer", { fontSize: 13 })]].concat(
      rows.map((r, i) => [cell(r[0], { bold: true, color: HX.teal, align: "center", fontSize: 16 }), cell(r[1], { fontSize: 16 }), cell(r[2], { bold: true, fontSize: 16 })]
        .map(c => (i % 2 ? (c.options.fill = { color: HX.panel }, c) : c))));
    s.addTable(data, { x: 0.6, y: 1.6, w: 12.1, colW: [0.7, 5.0, 6.4], rowH: 0.62, border: { type: "solid", pt: 0.5, color: HX.line } });
  }

  /* ============ 3. WHY LEFT SHIFT ============ */
  {
    const s = content("Opening", "The problem", "A defect costs roughly 30× more to fix in production than at the requirement stage");
    s.addChart(pres.charts.BAR, [{ name: "Relative cost to fix", labels: ["Requirements", "Design", "Build", "System test", "Production"], values: [1, 3, 5, 15, 30] }], {
      x: 0.6, y: 1.65, w: 7.0, h: 4.8, barDir: "col", chartColors: [HX.slate, HX.slate, HX.slate, HX.amber, HX.red],
      showTitle: true, title: "Relative cost to fix one defect, by phase found", titleFontSize: 13, titleColor: HX.navy, titleFontFace: "+mn-lt",
      showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: '0"×"', dataLabelFontSize: 12, dataLabelColor: HX.navy, dataLabelFontFace: "+mn-lt",
      catAxisLabelColor: HX.slate, catAxisLabelFontSize: 12, catAxisLabelFontFace: "+mn-lt", valAxisHidden: true,
      valGridLine: { style: "none" }, catGridLine: { style: "none" }, showLegend: false, barGapWidthPct: 60,
    });
    const pts = [
      ["Defects start early, are found late", "Vague stories surface as SIT/UAT failures."],
      ["Late = expensive", "Rework, retest, redeploy, incidents."],
      ["AI makes early checks cheap", "Seconds of AI + minutes of review per story."],
    ];
    pts.forEach((p, i) => {
      const y = 1.75 + i * 1.55;
      T(s, String(i + 1).padStart(2, "0"), { x: 8.1, y, w: 0.6, h: 0.5, fontSize: 22, bold: true, color: C.accent1 });
      T(s, p[0], { x: 8.75, y, w: 3.95, h: 0.6, fontSize: 15, bold: true });
      T(s, p[1], { x: 8.75, y: y + 0.62, w: 3.95, h: 0.8, fontSize: 12.5, color: C.text2 });
    });
    src(s, "Source: industry rule of thumb on defect cost escalation, commonly attributed to IBM Systems Sciences Institute and NIST (2002). Ratios are indicative.");
  }

  /* ============ 4. LIFECYCLE ============ */
  pres.addSection({ title: "Solution" });
  {
    const s = content("Solution", "Solution overview", "Seven AI agents add quality at every SDLC stage");
    const st = [
      ["req", "Requirements", "Requirement Agent", "Scores stories, raises PO questions"],
      ["design", "Design", "Design Review Agent", "Reviews API specs and design"],
      ["dev", "Develop", "Dev-Test Agent", "Unit tests for every PR"],
      ["api", "Integration", "API & Integration Agent", "API and contract tests"],
      ["auto", "Automation", "Automation Agent", "Playwright scripts, self-healing"],
      ["gate", "Release", "Release Gate Agent", "Go/no-go with evidence"],
      ["learn", "Production", "Learn-Right Agent (scale0)", "Incident → new regression test"],
    ];
    const w = 1.63, g = 0.115, x0 = 0.6, y0 = 1.75;
    st.forEach((a, i) => {
      const x = x0 + i * (w + g);
      rbox(s, { x, y: y0, w, h: 3.05, fill: { color: i === 6 ? HX.tealT : "FFFFFF" }, shadow: shadow() });
      s.addImage({ data: I[a[0]], x: x + 0.15, y: y0 + 0.2, w: 0.45, h: 0.45 });
      T(s, String(i + 1).padStart(2, "0"), { x: x + w - 0.6, y: y0 + 0.22, w: 0.45, h: 0.4, fontSize: 12, bold: true, color: C.accent5, align: "right" });
      T(s, a[1], { x: x + 0.15, y: y0 + 0.8, w: w - 0.3, h: 0.35, fontSize: 14, bold: true });
      T(s, a[2], { x: x + 0.15, y: y0 + 1.18, w: w - 0.3, h: 0.55, fontSize: 11, bold: true, color: C.accent1 });
      T(s, a[3], { x: x + 0.15, y: y0 + 1.78, w: w - 0.3, h: 1.2, fontSize: 13, color: C.text2 });
    });
    // feedback loop: production -> requirements
    const ly = 5.05;
    s.addShape(pres.shapes.LINE, { x: x0 + 6 * (w + g) + w / 2, y: y0 + 3.05, w: 0, h: ly - (y0 + 3.05) + 0.2, line: { color: HX.teal, width: 1.5 } });
    s.addShape(pres.shapes.LINE, { x: x0 + w / 2, y: ly + 0.2, w: 6 * (w + g), h: 0, line: { color: HX.teal, width: 1.5 } });
    s.addShape(pres.shapes.LINE, { x: x0 + w / 2, y: y0 + 3.05, w: 0, h: ly - (y0 + 3.05) + 0.2, line: { color: HX.teal, width: 1.5, beginArrowType: "triangle" } });
    T(s, "Closed loop: every production incident becomes a regression test and a refined requirement", { x: 2.6, y: ly - 0.1, w: 8.1, h: 0.28, fontSize: 11, italic: true, color: C.accent1, align: "center", fill: { color: "FFFFFF" } });
    box(s, { x: 0.6, y: 5.7, w: 12.1, h: 0.75, fill: { color: HX.panel }, line: { color: HX.panel } });
    T(s, [
      { text: "Every agent output  →  ", options: { color: C.text2 } },
      { text: "Trust Layer", options: { bold: true, color: C.accent2 } },
      { text: " (redaction, grounding, policy)  →  ", options: { color: C.text2 } },
      { text: "Human approval", options: { bold: true } },
      { text: "  →  ", options: { color: C.text2 } },
      { text: "Evidence Ledger", options: { bold: true, color: C.accent1 } },
      { text: " (tamper-evident, tool-agnostic)", options: { color: C.text2 } },
    ], { x: 0.8, y: 5.7, w: 11.7, h: 0.75, valign: "middle", fontSize: 14 });
  }

  /* ============ 5. ARCHITECTURE ============ */
  {
    const s = content("Solution", "Architecture", "Architecture: proven scale0 engine + trust and evidence layers");
    const L = 0.6, R = 9.55; // main column width L..R
    // row 1: channels
    T(s, "WHERE TEAMS WORK", { x: L, y: 1.6, w: 3, h: 0.25, fontSize: 9, bold: true, color: C.accent5 });
    ["Jira / Azure DevOps", "IDE & pull requests", "CI/CD pipelines", "Dashboards (Power BI / Grafana)"].forEach((t, i) => {
      const w = (R - L - 0.3) / 4; box(s, { x: L + i * (w + 0.1), y: 1.87, w, h: 0.5, fill: { color: HX.navyT }, line: { color: HX.navyT } });
      T(s, t, { x: L + i * (w + 0.1), y: 1.87, w, h: 0.5, fontSize: 12, align: "center", valign: "middle", bold: true });
    });
    // row 2: connectors
    box(s, { x: L, y: 2.5, w: R - L, h: 0.55, fill: { color: "FFFFFF" } });
    T(s, [{ text: "Tool-agnostic connectors   ", options: { bold: true } }, { text: "Jira · ADO · GitHub/GitLab · Jenkins · SonarQube · Xray/TestRail · Playwright · Postman/Pact · OpenTelemetry", options: { color: C.text2, fontSize: 11.5 } }],
      { x: L + 0.15, y: 2.5, w: R - L - 0.3, h: 0.55, valign: "middle", fontSize: 12.5 });
    // row 3: orchestration
    box(s, { x: L, y: 3.18, w: R - L, h: 2.0, fill: { color: HX.tealT }, line: { color: HX.teal, width: 1 } });
    T(s, [{ text: "Agent orchestration  ", options: { bold: true, color: C.accent1 } }, { text: "LangGraph StateGraph · typed state · conditional routing · retry with error feedback · 3-strike human handoff", options: { color: C.text2, fontSize: 11.5 } }],
      { x: L + 0.15, y: 3.25, w: R - L - 0.3, h: 0.4, fontSize: 12.5 });
    ["Requirement", "Design Review", "Dev-Test", "API & Integration", "Automation", "Release Gate", "Learn-Right (scale0)"].forEach((t, i) => {
      const per = 4, w = (R - L - 0.3 - 0.1 * (per - 1)) / per, row = Math.floor(i / per), col = i % per;
      const x = L + 0.15 + col * (w + 0.1), y = 3.72 + row * 0.66;
      box(s, { x, y, w, h: 0.55, fill: { color: "FFFFFF" }, line: { color: HX.teal, width: 0.75 } });
      T(s, t + " Agent", { x, y, w, h: 0.55, fontSize: 11.5, align: "center", valign: "middle", bold: i === 6 });
    });
    T(s, "Agents run as stateless workers on Kubernetes behind a queue", { x: L + 0.15 + 3 * ((R - L - 0.6) / 4 + 0.1), y: 4.38, w: (R - L - 0.6) / 4, h: 0.55, fontSize: 10, italic: true, color: C.text2, valign: "middle" });
    // row 4: model gateway
    box(s, { x: L, y: 5.3, w: R - L, h: 0.55, fill: { color: "FFFFFF" } });
    T(s, [{ text: "Model gateway   ", options: { bold: true } }, { text: "private endpoint in client tenant (Azure OpenAI / AWS Bedrock / self-hosted) · model router · cache · RAG over client artefacts (pgvector)", options: { color: C.text2, fontSize: 11.5 } }],
      { x: L + 0.15, y: 5.3, w: R - L - 0.3, h: 0.55, valign: "middle", fontSize: 12.5 });
    // row 5: ledger
    box(s, { x: L, y: 5.97, w: R - L, h: 0.55, fill: { color: HX.panel }, line: { color: HX.line } });
    T(s, [{ text: "Evidence Ledger   ", options: { bold: true, color: C.accent1 } }, { text: "append-only, SHA-256 hash-chained records · open JSON schema · MongoDB / PostgreSQL", options: { color: C.text2, fontSize: 11.5 } }],
      { x: L + 0.15, y: 5.97, w: R - L - 0.3, h: 0.55, valign: "middle", fontSize: 12.5 });
    // trust layer column
    const TX = 9.75, TW = 2.95;
    box(s, { x: TX, y: 2.5, w: TW, h: 4.02, fill: { color: HX.amberT }, line: { color: HX.amber, width: 1 } });
    T(s, "Trust Layer", { x: TX + 0.15, y: 2.6, w: TW - 0.3, h: 0.4, fontSize: 15, bold: true, color: C.accent2 });
    T(s, "Applied to every model call, in and out", { x: TX + 0.15, y: 2.98, w: TW - 0.3, h: 0.3, fontSize: 10.5, italic: true, color: C.text2 });
    ["PII & secret redaction", "Prompt-injection guard", "Grounding & citation check", "Execute-to-verify", "Policy gate & RBAC", "Human approval", "Prompt / response audit"].forEach((t, i) => {
      T(s, t, { x: TX + 0.15, y: 3.38 + i * 0.43, w: TW - 0.3, h: 0.38, fontSize: 12, bullet: { indent: 12 } });
    });
    src(s, "Reused from scale0 (Tejas Ghoti, AIOps hackathon winner): LangGraph state machine, guardrail nodes, Jira/e-mail human handoff, MongoDB audit tracker, Next.js dashboard. See appendix A1.");
  }

  /* ============ 6. TIME TO GENERATE ============ */
  {
    const s = content("Solution", "Speed", "AI turns days of test work into minutes");
    const rows = [
      ["Requirement assessment (per story)", "45 min", "< 1 min", "5 min", "~87%"],
      ["Test-scenario design (15 scenarios)", "3 h", "1–2 min", "15 min", "~90%"],
      ["API test suite (20 endpoints, from OpenAPI)", "2–3 days", "5–10 min", "2 h", "~89%"],
      ["Unit tests for one pull request", "1–2 h", "2–3 min", "10 min", "~86%"],
      ["Release evidence pack + traceability", "1–2 days", "Real time", "30 min", "~96%"],
      ["Production incident → regression test", "1 day", "< 5 min", "20 min", "~95%"],
    ];
    const data = [[hdr("Activity"), hdr("Manual today", { align: "center" }), hdr("AI generation", { align: "center" }), hdr("Human review", { align: "center" }), hdr("Effort saved", { align: "center" })]]
      .concat(rows.map((r, i) => r.map((v, j) => cell(v, { fontSize: 12.5, align: j ? "center" : "left", bold: j === 4, color: j === 4 ? HX.green : HX.navy, fill: { color: i % 2 ? HX.panel : "FFFFFF" } }))));
    s.addTable(data, { x: 0.6, y: 1.65, w: 8.4, colW: [3.4, 1.25, 1.25, 1.25, 1.25], rowH: 0.62, border: { type: "solid", pt: 0.5, color: HX.line } });
    const stat = (y, big, lab) => { box(s, { x: 9.4, y, w: 3.3, h: 1.45, fill: { color: HX.panel }, line: { color: HX.panel } });
      T(s, big, { x: 9.6, y: y + 0.12, w: 3.0, h: 0.7, fontSize: 34, bold: true, color: C.accent1 }); T(s, lab, { x: 9.6, y: y + 0.82, w: 3.0, h: 0.55, fontSize: 12, color: C.text2 }); };
    stat(1.65, "20–90 s", "AI generation time per story with a hosted LLM");
    stat(3.25, "< 10 ms", "Prototype rule engine, end to end, per story (measured)");
    stat(4.85, "8 weeks", "From kickoff to measured results on two squads");
    src(s, "Manual and AI times are planning estimates for a typical squad. The PoC measures actual values against the client baseline.");
  }

  /* ============ 7. REQUIREMENTS & DESIGN ============ */
  pres.addSection({ title: "Shift-left in delivery" });
  {
    const s = content("Shift-left in delivery", "Earlier quality: requirements and design", "Quality starts before code: every story is checked first");
    const caps = [
      ["req", "Story quality scoring", "0–100 score; low scores cannot enter the sprint"],
      ["search", "Ambiguity and NFR gap detection", "Flags words like fast, secure, etc."],
      ["design", "Design and API spec review", "OpenAPI and OWASP API Top 10 checks"],
      ["link", "Traceability from day one", "Every test cites its requirement"],
    ];
    caps.forEach((c, i) => {
      const y = 1.7 + i * 1.18;
      s.addImage({ data: I[c[0]], x: 0.65, y: y + 0.05, w: 0.42, h: 0.42 });
      T(s, c[1], { x: 1.3, y, w: 4.6, h: 0.38, fontSize: 15, bold: true });
      T(s, c[2], { x: 1.3, y: y + 0.42, w: 4.6, h: 0.6, fontSize: 14, color: C.text2 });
    });
    s.addImage({ path: SHOTS + "/deck-transfer-req.png", x: 6.3, y: 1.7, w: 6.4, h: 3.93, shadow: shadow(), altText: "Prototype requirement assessment of a vague fund-transfer story: score 18, ten defects" });
    T(s, [{ text: "Prototype result: ", options: { bold: true } }, { text: "vague story scores 18/100, 10 defects found before coding.", options: { color: C.text2 } }],
      { x: 6.3, y: 5.8, w: 6.4, h: 0.7, fontSize: 12 });
  }

  /* ============ 8. DEV / API / INTEGRATION / AUTOMATION ============ */
  {
    const s = content("Shift-left in delivery", "Stronger engineering tests", "Stronger developer, API, integration and automation testing");
    const cards = [
      ["dev", "Developer testing", ["Unit tests for every PR", "Coverage ≥ 80% gate"], "JUnit · pytest · Jest"],
      ["api", "API testing", ["Generated from OpenAPI", "Runs on every build"], "REST Assured · Playwright API · Newman"],
      ["layers", "Integration testing", ["Contract tests (Pact)", "Mocks + masked test data"], "Pact · WireMock · Testcontainers"],
      ["auto", "Automation", ["Scenarios → Playwright code", "Flaky tests quarantined"], "Playwright · Selenium · Cucumber"],
    ];
    cards.forEach((c, i) => {
      const x = 0.6 + (i % 2) * 6.15, y = 1.65 + Math.floor(i / 2) * 2.3, w = 5.95, h = 2.1;
      rbox(s, { x, y, w, h, shadow: shadow() });
      s.addImage({ data: I[c[0]], x: x + 0.25, y: y + 0.25, w: 0.42, h: 0.42 });
      T(s, c[1], { x: x + 0.85, y: y + 0.25, w: w - 1.1, h: 0.42, fontSize: 16, bold: true, valign: "middle" });
      T(s, c[2].map((t, j) => ({ text: t, options: { bullet: { indent: 14 }, breakLine: j < c[2].length - 1 } })), { x: x + 0.85, y: y + 0.75, w: w - 1.1, h: 0.95, fontSize: 15, color: C.text2, paraSpaceAfter: 4 });
      T(s, c[3], { x: x + 0.85, y: y + 1.72, w: w - 1.1, h: 0.28, fontSize: 10.5, color: C.accent1, bold: true });
    });
    box(s, { x: 0.6, y: 6.25, w: 12.1, h: 0.5, fill: { color: HX.panel }, line: { color: HX.panel } });
    T(s, [{ text: "CI quality gate:  ", options: { bold: true } }, { text: "coverage ≥ 80%  ·  0 critical security issues  ·  contract tests green", options: { color: C.text2 } }],
      { x: 0.8, y: 6.25, w: 11.7, h: 0.5, fontSize: 12.5, valign: "middle" });
  }

  /* ============ 9. DEMO ============ */
  {
    const s = content("Shift-left in delivery", "Live demo", "Live demo: the working prototype");
    s.addImage({ path: SHOTS + "/deck-attack-trust.png", x: 0.6, y: 1.65, w: 7.7, h: 4.72, shadow: shadow(), altText: "Prototype Trust Layer view: PII and API key redacted, prompt injection quarantined, hallucinated test rejected" });
    const steps = [
      ["Run 1 · Login story", "Score 81 · 6 grounded tests in Gherkin and Playwright, each traced to a requirement ID"],
      ["Run 2 · Vague transfer story", "Blocked at 18/100 · 10 clarifying questions sent to the PO"],
      ["Run 3 · Poisoned story", "PII and API key redacted · injection quarantined · hallucinated test rejected"],
      ["Evidence Ledger", "Edit one record → verification pinpoints the tampered entry"],
    ];
    steps.forEach((st, i) => {
      const y = 1.65 + i * 1.18;
      s.addShape(pres.shapes.OVAL, { x: 8.7, y, w: 0.42, h: 0.42, fill: { color: HX.teal }, line: { color: HX.teal } });
      T(s, String(i + 1), { x: 8.7, y, w: 0.42, h: 0.42, fontSize: 13, bold: true, color: C.background1, align: "center", valign: "middle" });
      T(s, st[0], { x: 9.3, y: y - 0.02, w: 3.4, h: 0.35, fontSize: 14, bold: true });
      T(s, st[1], { x: 9.3, y: y + 0.36, w: 3.4, h: 0.75, fontSize: 11.5, color: C.text2 });
    });
    T(s, "prototype/index.html · runs offline · no API key needed", { x: 8.7, y: 6.4, w: 4.0, h: 0.3, fontSize: 10, italic: true, color: C.accent5 });
  }

  /* ============ 10. TRUST LAYER ============ */
  pres.addSection({ title: "Governance and evidence" });
  {
    const s = content("Governance and evidence", "AI security and hallucination control", "Five safety layers stop hallucinations before they reach the code");
    const layers = [
      ["1", "Data protection", "PII and secrets removed; private model, no training on your data"],
      ["2", "Input guard", "Prompt-injection attempts quarantined"],
      ["3", "Grounding and verification", "Every output must cite a source and must run"],
      ["4", "Policy and human gate", "AI never approves its own work; 3 strikes → human"],
      ["5", "Audit", "Every prompt and decision logged"],
    ];
    layers.forEach((l, i) => {
      const y = 1.65 + i * 0.93, ind = i * 0.12;
      box(s, { x: 0.6 + ind, y, w: 8.0 - 2 * ind, h: 0.8, fill: { color: i % 2 ? HX.panel : "FFFFFF" } });
      s.addShape(pres.shapes.RECTANGLE, { x: 0.6 + ind, y, w: 0.6, h: 0.8, fill: { color: HX.amber }, line: { color: HX.amber } });
      T(s, l[0], { x: 0.6 + ind, y, w: 0.6, h: 0.8, fontSize: 18, bold: true, color: C.background1, align: "center", valign: "middle" });
      T(s, l[1], { x: 1.35 + ind, y: y + 0.08, w: 7.1 - 2 * ind, h: 0.3, fontSize: 13.5, bold: true });
      T(s, l[2], { x: 1.35 + ind, y: y + 0.4, w: 7.1 - 2 * ind, h: 0.36, fontSize: 13, color: C.text2 });
    });
    box(s, { x: 9.0, y: 1.65, w: 3.7, h: 3.6, fill: { color: HX.tealT }, line: { color: HX.tealT } });
    T(s, "Hallucination KPIs", { x: 9.2, y: 1.8, w: 3.3, h: 0.35, fontSize: 15, bold: true, color: C.accent1 });
    [["≤ 2%", "hallucination escape rate after the gate"], ["≥ 80%", "AI output accepted by human reviewers"], ["100%", "AI artefacts with a source citation"]].forEach((k, i) => {
      T(s, k[0], { x: 9.2, y: 2.3 + i * 0.95, w: 3.3, h: 0.5, fontSize: 26, bold: true });
      T(s, k[1], { x: 9.2, y: 2.78 + i * 0.95, w: 3.3, h: 0.4, fontSize: 11.5, color: C.text2 });
    });
    T(s, "Aligned to", { x: 9.0, y: 5.4, w: 3.7, h: 0.3, fontSize: 11, bold: true, color: C.accent5 });
    T(s, "OWASP Top 10 for LLM Applications · NIST AI RMF 1.0 · ISO/IEC 42001 · India DPDP Act 2023 · GDPR", { x: 9.0, y: 5.7, w: 3.7, h: 0.8, fontSize: 11, color: C.text2 });
  }

  /* ============ 11. EVIDENCE ============ */
  {
    const s = content("Governance and evidence", "Quality evidence", "Evidence is automatic, tool-agnostic and tamper-proof");
    const cols = [
      ["Sources", ["Jira / ADO", "GitHub / GitLab", "Jenkins / Actions", "SonarQube", "Xray / TestRail", "Q-Shift agents"], "FFFFFF"],
      ["Adapters", ["Normalise to an open JSON evidence schema", "No tool lock-in: switch tools, keep history"], "FFFFFF"],
      ["Evidence Ledger", ["Append-only records", "hash = SHA-256(prev_hash + record)", "Any edit breaks the chain"], HX.tealT],
      ["Outputs", ["Live quality dashboard", "Release evidence pack (auto-generated)", "Audit and compliance export"], "FFFFFF"],
    ];
    const w = 2.75, g = 0.37;
    cols.forEach((c, i) => {
      const x = 0.6 + i * (w + g);
      box(s, { x, y: 1.65, w, h: 2.6, fill: { color: c[2] }, line: { color: i === 2 ? HX.teal : HX.line, width: i === 2 ? 1 : 0.75 } });
      T(s, c[0], { x: x + 0.15, y: 1.75, w: w - 0.3, h: 0.35, fontSize: 15, bold: true, color: i === 2 ? C.accent1 : C.text1 });
      T(s, c[1].map((t, j) => ({ text: t, options: { bullet: { indent: 12 }, breakLine: j < c[1].length - 1 } })), { x: x + 0.15, y: 2.18, w: w - 0.3, h: 2.0, fontSize: 12, color: C.text2, paraSpaceAfter: 3 });
      if (i < 3) s.addShape(pres.shapes.RIGHT_TRIANGLE, { x: x + w + 0.1, y: 2.8, w: 0.17, h: 0.3, rotate: 0, flipH: false, fill: { color: HX.teal }, line: { color: HX.teal } });
    });
    T(s, "Sample evidence record", { x: 0.6, y: 4.45, w: 5, h: 0.3, fontSize: 12, bold: true });
    const json = `{ "seq": 21, "event": "REQUIREMENT_ASSESSED", "actor": "Requirement Agent",
  "story": "PAY-1042", "model": "gpt-class@client-tenant v2026-11", "result": "score 81, 3 defects",
  "payload_hash": "e0c8d3ae82…", "prev_hash": "d0e1cbc393…", "hash": "8c6220dab2…" }`;
    T(s, json, { x: 0.6, y: 4.78, w: 12.1, h: 1.3, fontSize: 10.5, fontFace: "Courier New", color: C.background1, fill: { color: HX.navy }, margin: [6, 8, 6, 8], valign: "middle" });
  }

  /* ============ 12. OBJECTIVES & MEASURES ============ */
  pres.addSection({ title: "Commitment and commercials" });
  {
    const s = content("Commitment and commercials", "Objectives and measures", "KPIs baselined in 2 weeks, then tracked live");
    const k = [
      ["Defect removal efficiency (DRE)", "Pre-release defects ÷ all defects", "78%", "≥ 90%"],
      ["Defect leakage to UAT / production", "UAT + prod defects ÷ all defects", "22%", "≤ 12%"],
      ["Requirement defects found before coding", "Caught at DoR ÷ requirement-origin defects", "15%", "≥ 45%"],
      ["Regression automation coverage", "Automated ÷ total regression cases", "35%", "≥ 70%"],
      ["Coverage on new code", "From CI, per pull request", "55%", "≥ 80%"],
      ["AI output acceptance rate", "Accepted ÷ reviewed AI artefacts", "n/a", "≥ 80%"],
      ["Hallucination escape rate", "Ungrounded output found after gate", "n/a", "≤ 2%"],
    ];
    const data = [[hdr("KPI"), hdr("Formula / source"), hdr("Baseline*", { align: "center" }), hdr("PoC target", { align: "center" })]]
      .concat(k.map((r, i) => r.map((v, j) => cell(v, { fontSize: 12, align: j > 1 ? "center" : "left", bold: j === 3 || j === 0, color: j === 3 ? HX.teal : (j === 1 ? HX.slate : HX.navy), fill: { color: i % 2 ? HX.panel : "FFFFFF" } }))));
    s.addTable(data, { x: 0.6, y: 1.6, w: 12.1, colW: [4.2, 4.7, 1.6, 1.6], rowH: 0.44, border: { type: "solid", pt: 0.5, color: HX.line } });
    const cad = [["Baseline", "Weeks 1–2 · 3–6 months of Jira/CI data · signed off"], ["Track", "Live dashboard from the Evidence Ledger"], ["Review", "Weekly quality review with squad leads"], ["Report", "Monthly steering report · quarterly business review"]];
    cad.forEach((c, i) => {
      const x = 0.6 + i * 3.05;
      s.addShape(pres.shapes.CHEVRON, { x, y: 5.3, w: 2.95, h: 0.95, fill: { color: i === 0 ? HX.teal : HX.tealT }, line: { color: i === 0 ? HX.teal : HX.tealT } });
      T(s, c[0], { x: x + 0.4, y: 5.36, w: 2.2, h: 0.32, fontSize: 13, bold: true, color: i === 0 ? C.background1 : C.text1 });
      T(s, c[1], { x: x + 0.4, y: 5.67, w: 2.2, h: 0.55, fontSize: 10, color: i === 0 ? C.background1 : C.text2 });
    });
    src(s, "*Baseline values are illustrative placeholders, replaced by the client's measured baseline in PoC weeks 1–2.", 6.4);
  }

  /* ============ 13. OWNERSHIP & NEEDS ============ */
  {
    const s = content("Commitment and commercials", "Ownership and partnership", "Zensar owns the quality outcome; we need five things from you");
    const col = (x, head, ico, fill, items) => {
      box(s, { x, y: 1.65, w: 5.95, h: 4.95, fill: { color: fill }, line: { color: fill } });
      s.addImage({ data: I[ico], x: x + 0.3, y: 1.85, w: 0.45, h: 0.45 });
      T(s, head, { x: x + 0.9, y: 1.85, w: 4.8, h: 0.45, fontSize: 17, bold: true, valign: "middle" });
      items.forEach((it, i) => {
        const y = 2.55 + i * 0.8;
        T(s, it[0], { x: x + 0.3, y, w: 5.4, h: 0.32, fontSize: 13.5, bold: true });
        T(s, it[1], { x: x + 0.3, y: y + 0.34, w: 5.4, h: 0.4, fontSize: 13.5, color: C.text2 });
      });
    };
    col(0.6, "Zensar commits to", "hand", HX.tealT, [
      ["Outcome-based SOW", "10–15% of fees tied to KPIs"],
      ["Named accountability", "One QE lead owns each pod"],
      ["Evidence in Definition of Done", "No evidence, no closure"],
      ["Escaped-defect warranty", "30 days, at Zensar's cost"],
      ["Co-funded PoC", "Zensar pays 50%"],
    ]);
    col(6.75, "We need from the client", "users", HX.panel, [
      ["Access", "Jira, repos, CI/CD, test envs, prod logs"],
      ["People time", "PO/SME: 2 hrs per squad per week"],
      ["Historical data", "3–6 months of defect data"],
      ["AI governance sign-off", "Approve AI policy and hosting"],
      ["Sponsor and pilot", "1 sponsor, 2 pilot squads"],
    ]);
  }

  /* ============ 14. ROADMAP ============ */
  {
    const s = content("Commitment and commercials", "Roadmap", "8-week PoC on two squads, then enterprise scale in 12 months");
    // timeline axis: months 0..12 mapped to x 3.0..12.7
    const X = m => 3.0 + m * (9.7 / 12);
    ["M0", "M2", "M4", "M6", "M8", "M10", "M12"].forEach((m, i) => T(s, m, { x: X(i * 2) - 0.3, y: 1.6, w: 0.6, h: 0.25, fontSize: 10, color: C.accent5, align: "center" }));
    const bars = [
      ["PoC · baseline & setup", "Weeks 1–2", 0, 0.5, HX.teal],
      ["PoC · agents live, 2 squads", "Weeks 3–6", 0.5, 1.5, HX.teal],
      ["PoC · measure & go/no-go", "Weeks 7–8", 1.5, 2, HX.teal],
      ["Phase 2 · scale to 10 squads + CoE", "Months 3–6", 2, 6, HX.slate],
      ["Phase 3 · enterprise rollout, self-service", "Months 6–12", 6, 12, HX.navy],
    ];
    bars.forEach((b, i) => {
      const y = 1.95 + i * 0.5;
      T(s, b[0], { x: 0.6, y, w: 2.35, h: 0.4, fontSize: 11, bold: true, valign: "middle" });
      s.addShape(pres.shapes.RECTANGLE, { x: X(b[2]), y: y + 0.05, w: X(b[3]) - X(b[2]), h: 0.3, fill: { color: b[4] }, line: { color: b[4] } });
      if (b[3] === 12) T(s, b[1], { x: X(b[2]) + 0.15, y, w: 2, h: 0.4, fontSize: 10, bold: true, color: C.background1, valign: "middle" });
      else T(s, b[1], { x: X(b[3]) + 0.08, y, w: 1.4, h: 0.4, fontSize: 10, color: C.text2, valign: "middle" });
    });
    T(s, "Sustain and scale levers", { x: 0.6, y: 4.6, w: 6, h: 0.35, fontSize: 15, bold: true });
    const lev = [
      ["Technical", "Stateless agents on Kubernetes"],
      ["Cost", "Small models for routine work"],
      ["Knowledge", "Prompts versioned in Git"],
      ["People", "Champions; new squad in < 1 week"],
    ];
    lev.forEach((l, i) => {
      const x = 0.6 + i * 3.05;
      box(s, { x, y: 5.0, w: 2.9, h: 1.55, fill: { color: HX.panel }, line: { color: HX.panel } });
      T(s, l[0], { x: x + 0.15, y: 5.1, w: 2.6, h: 0.3, fontSize: 13, bold: true, color: C.accent1 });
      T(s, l[1], { x: x + 0.15, y: 5.45, w: 2.6, h: 1.0, fontSize: 14, color: C.text2 });
    });
  }

  /* ============ 15. COST & ROI ============ */
  {
    const s = content("Commitment and commercials", "Cost analysis", "PoC ≈ $49K (₹43 L); at scale, benefit ≈ 3.5× cost");
    const poc = [["People: 1 architect, 2 AI QE eng., 0.5 lead", 42000], ["LLM usage (~30M tokens, 5× buffer)", 1500], ["Cloud: K8s, DB, vector store", 1200], ["Tool licences (OSS + client tools)", 0], ["Contingency (10%)", 4500]];
    const fc = (t, o) => cell(t, Object.assign({ fontSize: 11, align: "right" }, o));
    const pd = [[hdr("PoC cost: 8 weeks, 2 squads"), hdr("USD", { align: "right" }), hdr("INR", { align: "right" })]]
      .concat(poc.map((r, i) => { const f = { fill: { color: i % 2 ? HX.panel : "FFFFFF" } }; return [cell(r[0], Object.assign({ fontSize: 11 }, f)), fc("$" + r[1].toLocaleString("en-US"), f), fc(r[1] ? INR(r[1]) : "₹0", f)]; }))
      .concat([[cell("Total PoC (client 50% ≈ $24.6K / ₹21.6 L)", { bold: true, fontSize: 11, fill: { color: HX.tealT } }), fc("$49,200", { bold: true, fill: { color: HX.tealT } }), fc(INR(49200), { bold: true, fill: { color: HX.tealT } })]]);
    s.addTable(pd, { x: 0.6, y: 1.65, w: 5.6, colW: [3.5, 1.0, 1.1], rowH: 0.36, border: { type: "solid", pt: 0.5, color: HX.line } });
    const run = [["Platform & CoE team (0.5 arch, 2 eng, 0.25 lead)", 198], ["LLM usage (100 engineers)", 24], ["Cloud infrastructure", 24], ["Training & change management", 15]];
    const rd = [[hdr("Year-1 run cost: 10 squads, ~100 eng."), hdr("USD", { align: "right" }), hdr("INR", { align: "right" })]]
      .concat(run.map((r, i) => { const f = { fill: { color: i % 2 ? HX.panel : "FFFFFF" } }; return [cell(r[0], Object.assign({ fontSize: 11 }, f)), fc("$" + r[1] + "K", f), fc(INR(r[1] * 1000), f)]; }))
      .concat([[cell("Total annual run cost", { bold: true, fontSize: 11, fill: { color: HX.panel } }), fc("$261K", { bold: true, fill: { color: HX.panel } }), fc(INR(261000), { bold: true, fill: { color: HX.panel } })]]);
    s.addTable(rd, { x: 0.6, y: 4.4, w: 5.6, colW: [3.5, 1.0, 1.1], rowH: 0.34, border: { type: "solid", pt: 0.5, color: HX.line } });
    s.addChart(pres.charts.BAR, [{ name: "USD K", labels: ["Run cost", "Defect cost avoided", "QA productivity", "Dev productivity"], values: [261, 390, 337, 187] }], {
      x: 6.5, y: 1.6, w: 4.0, h: 4.9, barDir: "col", chartColors: [HX.slate, HX.teal, HX.teal, HX.teal],
      showTitle: true, title: "Year 1 at 10 squads (USD K; ₹8.04 Cr benefit vs ₹2.30 Cr cost)", titleFontSize: 12, titleColor: HX.navy, titleFontFace: "+mn-lt",
      showValue: true, dataLabelPosition: "outEnd", dataLabelFontSize: 11, dataLabelColor: HX.navy, dataLabelFontFace: "+mn-lt", dataLabelFormatCode: '"$"0"K"',
      catAxisLabelColor: HX.slate, catAxisLabelFontSize: 10, catAxisLabelFontFace: "+mn-lt", valAxisHidden: true, valGridLine: { style: "none" }, showLegend: false, barGapWidthPct: 50,
    });
    [["3.5×", "benefit ÷ run cost"], ["$653K", "net annual benefit (" + INR(653000) + ")"], ["~3.4 mo", "payback period"]].forEach((k, i) => {
      box(s, { x: 10.75, y: 1.65 + i * 1.6, w: 1.95, h: 1.45, fill: { color: HX.panel }, line: { color: HX.panel } });
      T(s, k[0], { x: 10.85, y: 1.75 + i * 1.6, w: 1.75, h: 0.6, fontSize: 24, bold: true, color: C.accent1, align: "center" });
      T(s, k[1], { x: 10.85, y: 2.38 + i * 1.6, w: 1.75, h: 0.6, fontSize: 11, color: C.text2, align: "center" });
    });
    src(s, "Benefit model: 160 defects shifted earlier × $1.5K + 15 production incidents avoided × $10K; 30% of QA effort (25 × $45K); 5% of developer effort (75 × $50K). INR at an assumed ₹88 = US$1. Assumptions in appendix A2.", 6.68);
  }

  /* ============ 16. BUSINESS MODEL ============ */
  pres.addSection({ title: "Market and close" });
  {
    const s = content("Market and close", "Business model", "Business model: free audit → PoC → managed service per squad");
    const st = [["Free story audit", "1 day · 50 stories", "Shows defects in the client's own backlog"], ["Assessment", "2 wks · $15K (" + INR(15000) + ")", "Maturity review + KPI baseline"], ["Co-funded PoC", "8 wks · $49K (" + INR(49200) + ")", "2 squads, agreed exit criteria"],
      ["Managed Quality Service", "$3.5K (" + INR(3500) + ") / squad / mo", "Platform + agents + LLM + CoE"], ["Enterprise CoE", "Multi-year", "Rollout, IP reuse across accounts"]];
    st.forEach((c, i) => {
      const x = 0.6 + i * 2.44;
      s.addShape(pres.shapes.CHEVRON, { x, y: 1.65, w: 2.4, h: 0.75, fill: { color: i === 3 ? HX.teal : HX.tealT }, line: { color: i === 3 ? HX.teal : HX.tealT } });
      T(s, c[0], { x: x + 0.35, y: 1.65, w: 1.75, h: 0.75, fontSize: 12, bold: true, valign: "middle", align: "center", color: i === 3 ? C.background1 : C.text1 });
      T(s, c[1], { x: x + 0.1, y: 2.5, w: 2.2, h: 0.3, fontSize: 11.5, bold: true, color: C.accent1, align: "center" });
      T(s, c[2], { x: x + 0.1, y: 2.8, w: 2.2, h: 0.5, fontSize: 10.5, color: C.text2, align: "center" });
    });
    T(s, "Unit economics: 10 squads, year 1 (₹88 = US$1)", { x: 0.6, y: 3.6, w: 6, h: 0.35, fontSize: 15, bold: true });
    const ue = [["Client pays (10 × $3.5K × 12)", "$420K · " + INR(420000)], ["Zensar delivery cost", "$261K · " + INR(261000)], ["Zensar gross margin (≈ 38%)", "$159K · " + INR(159000)], ["Client modelled benefit", "$914K · " + INR(914000)], ["Client net benefit", "$494K · " + INR(494000)], ["Fees linked to outcomes", "10–15% at risk / gain-share"]];
    s.addTable(ue.map((r, i) => [cell(r[0], { fontSize: 12, fill: { color: i % 2 ? HX.panel : "FFFFFF" } }), cell(r[1], { fontSize: 12, bold: true, align: "right", fill: { color: i % 2 ? HX.panel : "FFFFFF" } })]),
      { x: 0.6, y: 4.0, w: 5.9, colW: [3.6, 2.3], rowH: 0.42, border: { type: "solid", pt: 0.5, color: HX.line } });
    T(s, "Why it works for both sides", { x: 7.0, y: 3.6, w: 5.7, h: 0.35, fontSize: 15, bold: true });
    const why = [["Client", "Pays for outcomes, not seats"], ["Zensar", "Recurring revenue + reusable IP"],
      ["Flywheel", "More squads → better patterns"], ["Pull-through", "Opens QE, DevOps, cloud deals"]];
    why.forEach((w, i) => {
      const y = 4.05 + i * 0.62;
      T(s, w[0], { x: 7.0, y, w: 1.4, h: 0.5, fontSize: 12.5, bold: true, color: C.accent1 });
      T(s, w[1], { x: 8.4, y, w: 4.3, h: 0.55, fontSize: 14, color: C.text2 });
    });
  }

  /* ============ 17. COMPETITIVE ============ */
  {
    const s = content("Market and close", "Competitive landscape", "Others cover one slice; Q-Shift covers the full loop");
    const Y = ["Yes", HX.greenT, HX.green], P = ["Partial", HX.amberT, HX.amber], N = ["No", "FFFFFF", "9AA3B2"];
    const cols = ["Capability", "Q-Shift (Zensar)", "GitHub Copilot", "Tricentis", "mabl / Testim", "Qodo / Diffblue", "SonarQube"];
    const m = [
      ["Requirement quality check before coding", Y, P, P, N, N, N],
      ["Developer / unit test generation", Y, Y, N, N, Y, N],
      ["API, contract and integration tests", Y, P, Y, Y, N, N],
      ["UI automation and self-healing", P, N, Y, Y, N, N],
      ["Hallucination gate and AI audit trail", Y, P, P, P, P, P],
      ["Tool-agnostic, tamper-evident evidence", Y, N, P, N, N, P],
      ["Production incident → regression test", Y, N, N, N, N, N],
      ["Proven at enterprise scale", P, Y, Y, Y, P, Y],
    ];
    const data = [cols.map((c, i) => hdr(c, { align: i ? "center" : "left", fontSize: 11, fill: { color: i === 1 ? HX.teal : HX.navy } }))]
      .concat(m.map(r => [cell(r[0], { fontSize: 11 })].concat(r.slice(1).map((v, j) => cell(v[0], { align: "center", fontSize: 10.5, bold: j === 0, color: v[2], fill: { color: v[1] } })))))
      .concat([[cell("Pricing model", { fontSize: 11, bold: true }), ...["Outcome-linked service", "Per-seat licence", "Enterprise licence", "Subscription", "Per-seat / licence", "Edition / LOC"].map((t, j) => cell(t, { align: "center", fontSize: 10, bold: j === 0, color: HX.slate }))]]);
    s.addTable(data, { x: 0.6, y: 1.6, w: 12.1, colW: [3.4, 1.55, 1.45, 1.4, 1.4, 1.45, 1.45], rowH: 0.34, border: { type: "solid", pt: 0.5, color: HX.line } });
    const lead = ["Whole lifecycle in one closed loop", "Orchestrates existing tools, no lock-in", "Trust Layer + hash-chained evidence", "Commercially accountable for outcomes"];
    const lag = ["Product maturity: PoC vs established products", "No no-code / visual-AI test authoring yet", "Fewer prebuilt connectors", "Needs client data access and change management"];
    [[0.6, "Where we lead", lead, HX.greenT, C.accent3], [6.75, "Where we lag, and how we close it", lag, HX.amberT, C.accent2]].forEach(([x, h, items, f, c]) => {
      box(s, { x, y: 5.2, w: 5.95, h: 1.45, fill: { color: f }, line: { color: f } });
      T(s, h, { x: x + 0.2, y: 5.27, w: 5.6, h: 0.3, fontSize: 13, bold: true, color: c });
      T(s, items.map((t, j) => ({ text: t, options: { bullet: { indent: 12 }, breakLine: j < items.length - 1 } })), { x: x + 0.2, y: 5.6, w: 5.6, h: 1.0, fontSize: 11, color: C.text2 });
    });
    src(s, "Close the gap: integrate with Copilot, Tricentis and SonarQube as evidence sources, and harden connectors during the PoC. Based on public product information, Dec 2026; verify before client use.", 6.72);
  }

  /* ============ 18. CLOSE ============ */
  {
    const s = content("Market and close", "Next steps", "Our ask: approve a co-funded 8-week PoC on two squads");
    const steps = [["Week 0", "Free story audit", "We run 50 backlog stories through Q-Shift and share the findings"], ["Week 1", "Access and AI policy sign-off", "Tool access, data-handling terms, model-hosting choice"], ["Week 2", "Kickoff and baseline", "KPI extraction from Jira/CI; agents configured for two squads"]];
    steps.forEach((st, i) => {
      const y = 1.75 + i * 1.45;
      box(s, { x: 0.6, y, w: 6.6, h: 1.25, fill: { color: i === 0 ? HX.tealT : HX.panel }, line: { color: i === 0 ? HX.tealT : HX.panel } });
      T(s, st[0], { x: 0.8, y: y + 0.15, w: 1.3, h: 0.4, fontSize: 14, bold: true, color: C.accent1 });
      T(s, st[1], { x: 2.1, y: y + 0.15, w: 4.9, h: 0.4, fontSize: 15, bold: true });
      T(s, st[2], { x: 2.1, y: y + 0.58, w: 4.9, h: 0.55, fontSize: 12, color: C.text2 });
    });
    T(s, "Team Q-Shift", { x: 7.8, y: 1.75, w: 4.9, h: 0.4, fontSize: 16, bold: true });
    const team = [["Deepak Warude", "Engagement lead · business model"], ["Tejas Ghoti", "Solution architect · agent platform"], ["Sharvil Barhanpure", "Shift-left delivery · demo"], ["Kishor", "AI security · evidence"], ["Abhishek", "Measures · commercials"]];
    team.forEach((m, i) => {
      const y = 2.3 + i * 0.78;
      s.addShape(pres.shapes.OVAL, { x: 7.8, y, w: 0.55, h: 0.55, fill: { color: HX.tealT }, line: { color: HX.teal, width: 0.75 } });
      T(s, m[0].split(" ").map(p => p[0]).join(""), { x: 7.8, y, w: 0.55, h: 0.55, fontSize: 12, bold: true, color: C.accent1, align: "center", valign: "middle" });
      T(s, m[0], { x: 8.55, y: y - 0.02, w: 4.1, h: 0.3, fontSize: 13.5, bold: true });
      T(s, m[1], { x: 8.55, y: y + 0.27, w: 4.1, h: 0.3, fontSize: 11.5, color: C.text2 });
    });
    T(s, "Thank you. Questions welcome.", { x: 0.6, y: 6.25, w: 6.6, h: 0.4, fontSize: 16, bold: true, color: C.accent1 });
  }

  /* ============ APPENDIX ============ */
  pres.addSection({ title: "Appendix" });
  {
    const s = content("Appendix", "Appendix A1", "scale0: the AIOps engine we reuse as the Learn-Right agent and the orchestration core");
    s.addImage({ path: SHOTS + "/scale0-arch.jpeg", x: 0.6, y: 1.6, w: 7.4, h: 4.16, shadow: shadow(), altText: "scale0 closed-loop GitOps architecture" });
    T(s, "Reused as-is", { x: 8.4, y: 1.6, w: 4.3, h: 0.35, fontSize: 15, bold: true, color: C.accent1 });
    T(s, ["LangGraph state machine with conditional routers", "Threat / DoS circuit-breaker node", "Feasibility gate → human handoff (Jira + e-mail)", "MongoDB audit tracker and Next.js dashboard", "Aider worker: AI edits → validated PR (GitOps)"].map((t, j, a) => ({ text: t, options: { bullet: { indent: 12 }, breakLine: j < a.length - 1 } })),
      { x: 8.4, y: 2.0, w: 4.3, h: 1.9, fontSize: 12, color: C.text2, paraSpaceAfter: 3 });
    T(s, "Extended for Q-Shift", { x: 8.4, y: 4.05, w: 4.3, h: 0.35, fontSize: 15, bold: true, color: C.accent2 });
    T(s, ["New shift-left agents (requirement, design, test)", "Retry loop restored to 3 strikes (currently 1)", "Ledger upgraded to a SHA-256 hash chain", "Client-tenant model gateway and RAG"].map((t, j, a) => ({ text: t, options: { bullet: { indent: 12 }, breakLine: j < a.length - 1 } })),
      { x: 8.4, y: 4.45, w: 4.3, h: 1.5, fontSize: 12, color: C.text2, paraSpaceAfter: 3 });
    src(s, "Source: github.com/tejasghoti/scale0");
  }
  {
    const s = content("Appendix", "Appendix A2", "Cost and benefit assumptions behind the ROI model");
    const a = [
      ["Rates (blended, monthly)", "Architect $8K (₹7.0 L) · AI QE engineer $5.5K (₹4.8 L) · delivery lead $6K (₹5.3 L; 0.5 FTE = $3K)"],
      ["PoC scope", "2 squads (~20 engineers) · 8 weeks · ~80 stories · ~400 pull requests"],
      ["LLM tokens", "~40K tokens per story, ~60K per PR → ~30M tokens in PoC at ~$5 per 1M blended, with a 5× buffer → $1.5K"],
      ["Scale scope", "10 squads · ~100 engineers (25 QA, 75 developers)"],
      ["Defect cost delta", "Late fix (SIT/UAT) ≈ $1.8K vs early ≈ $0.3K → $1.5K saved × 160 defects shifted earlier = $240K"],
      ["Production incidents", "30 per year × 50% avoided × $10K = $150K"],
      ["QA productivity", "25 QA × $45K loaded × 30% saved on design, automation and reporting = $337K"],
      ["Developer productivity", "75 developers × $50K loaded × 5% (unit tests, less rework) = $187K"],
      ["Commercials", "$3.5K (₹3.1 L) per squad per month · Zensar co-funds 50% of the PoC · FX assumption ₹88 = US$1"],
    ];
    s.addTable([[hdr("Item"), hdr("Assumption")]].concat(a.map((r, i) => [cell(r[0], { bold: true, fontSize: 12, fill: { color: i % 2 ? HX.panel : "FFFFFF" } }), cell(r[1], { fontSize: 12, fill: { color: i % 2 ? HX.panel : "FFFFFF" } })])),
      { x: 0.6, y: 1.6, w: 12.1, colW: [2.9, 9.2], rowH: 0.5, border: { type: "solid", pt: 0.5, color: HX.line } });
    src(s, "All values are indicative, in USD with INR at ₹88 = US$1, and replaced by client data during the PoC baseline.", 6.6);
  }

  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("written", OUT, "slides:", S);
})().catch(e => { console.error(e); process.exit(1); });
