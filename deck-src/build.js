// Builds Zensar_zenB-0_Pitch.pptx (light corporate theme, speaker notes = script.js)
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
  name: "zenB-0 Corporate",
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
pres.title = "zenB-0: AI-led left-shift quality engineering";
pres.author = "Team zenB-0";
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
    { text: { text: "Zensar Technologies  |  zenB-0 proposal  |  Confidential", options: FOOT } },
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
    hand: fa.FaHandshake, users: fa.FaUsers, user: fa.FaUserCheck, db: fa.FaDatabase, cloud: fa.FaCloud, road: fa.FaRoute };
  for (const [k, v] of Object.entries(ic)) I[k] = await icon(v, HX.teal);
  I.userW = await icon(fa.FaUserCheck, "FFFFFF");
  const arrow = (x, y, w, h, o = {}) => s_.addShape(pres.shapes.LINE, Object.assign({ x, y, w, h, line: { color: HX.slate, width: 1.25, endArrowType: "triangle" } }, o));
  let s_;
  const bullets = (items, o) => items.map((t, j) => ({ text: t, options: Object.assign({ bullet: { indent: 14 }, breakLine: j < items.length - 1 }, o || {}) }));

  /* 1. TITLE */
  pres.addSection({ title: "Pitch" });
  {
    const s = pres.addSlide({ masterName: "TITLE", sectionTitle: "Pitch" }); S++;
    s.addShape(pres.shapes.RECTANGLE, { x: 7.35, y: 0, w: 5.983, h: 7.5, fill: { color: HX.panel }, line: { color: HX.panel } });
    T(s, "CLIENT PROPOSAL  ·  AI-LED QUALITY ENGINEERING", { x: 0.7, y: 1.2, w: 6.4, h: 0.35, fontSize: 12, bold: true, color: C.accent1, charSpacing: 1 });
    T(s, "zenB-0", { x: 0.7, y: 1.7, w: 6.4, h: 1.0, fontSize: 60, bold: true, color: C.text1 });
    T(s, "Shift quality left with governed AI: from the first requirement to verifiable evidence", { x: 0.7, y: 2.9, w: 6.2, h: 1.1, fontSize: 20, color: C.text2 });
    T(s, [
      { text: "Presented by", options: { bold: true, color: C.accent5, fontSize: 11, breakLine: true } },
      { text: "Deepak Warude  ·  Tejas Ghoti  ·  Sharvil Barhanpure  ·  Kishor  ·  Abhishek", options: { fontSize: 14, color: C.text1, breakLine: true } },
      { text: " ", options: { fontSize: 8, breakLine: true } },
      { text: "Zensar Technologies  ·  December 2026", options: { fontSize: 12, color: C.accent5 } },
    ], { x: 0.7, y: 4.75, w: 6.4, h: 1.3 });
    s.addImage({ path: SHOTS + "/deck-login-tests.png", x: 7.75, y: 2.0, w: 5.2, h: 3.19, shadow: shadow(), altText: "zenB-0 prototype" });
    T(s, "Working prototype: requirement → grounded tests → quality gate → evidence", { x: 7.75, y: 5.35, w: 5.2, h: 0.5, fontSize: 11, color: C.accent5, italic: true });
    const n = SCRIPT[0]; s.addNotes(`[${n.who} · ${n.t}]\n\n${n.text}`);
  }

  /* 2. PROBLEM + ANSWER MAP */
  {
    const s = content("Pitch", "Problem statement", "The brief, our answer to each ask, and where we prove it");
    box(s, { x: 0.6, y: 1.6, w: 3.6, h: 5.0, fill: { color: HX.panel }, line: { color: HX.panel } });
    T(s, "The client's brief", { x: 0.85, y: 1.8, w: 3.1, h: 0.35, fontSize: 14, bold: true, color: C.accent1 });
    T(s, "“Use AI to bring better quality by doing left-shift.”", { x: 0.85, y: 2.25, w: 3.1, h: 1.3, fontSize: 20, bold: true, italic: true });
    T(s, "30×", { x: 0.85, y: 4.0, w: 3.1, h: 0.8, fontSize: 44, bold: true, color: C.accent4 });
    T(s, "Cost of a production defect vs the same defect at the requirement stage (industry rule of thumb)", { x: 0.85, y: 4.85, w: 3.1, h: 1.0, fontSize: 12, color: C.text2 });
    const rows = [
      ["Greater ownership of quality", "KPIs in the SOW, fees at risk", "8"],
      ["Quality starts earlier", "AI gate on every story", "3, 5"],
      ["Stronger dev, API, integration, automation tests", "AI tests in every pull request", "3"],
      ["Evidence visible, tool-agnostic", "Hash-chained Evidence Ledger", "7"],
      ["Objectives baselined, tracked, reported", "7 KPIs, live dashboard", "7"],
      ["What Zensar needs from the client", "Access, SME time, data, sponsor", "8"],
      ["Sustain and scale after the PoC", "2 → 10 → all squads in 12 months", "8"],
      ["Also: speed · AI security · cost · competition", "Demo, Trust Layer, ₹ and $ costs", "5, 6, 9, 10"],
    ];
    const data = [[hdr("Client ask", { fontSize: 12.5 }), hdr("zenB-0 answer", { fontSize: 12.5 }), hdr("Slide", { align: "center", fontSize: 12.5 })]]
      .concat(rows.map((r, i) => { const f = { fill: { color: i === 7 ? HX.tealT : i % 2 ? HX.panel : "FFFFFF" } };
        return [cell(r[0], Object.assign({ fontSize: 13 }, f)), cell(r[1], Object.assign({ fontSize: 13, bold: true }, f)), cell(r[2], Object.assign({ fontSize: 13, bold: true, color: HX.teal, align: "center" }, f))]; }));
    s.addTable(data, { x: 4.5, y: 1.6, w: 8.2, colW: [3.7, 3.3, 1.2], rowH: 0.55, border: { type: "solid", pt: 0.5, color: HX.line } });
  }

  /* 3. SOLUTION LIFECYCLE */
  {
    const s = content("Pitch", "Solution", "Seven AI agents add quality at every SDLC stage");
    const st = [
      ["req", "Requirements", "Requirement Agent", "Scores stories, asks the PO"],
      ["design", "Design", "Design Review Agent", "Checks API specs"],
      ["dev", "Develop", "Dev-Test Agent", "Unit tests for every PR"],
      ["api", "Integration", "API & Integration Agent", "API and contract tests"],
      ["auto", "Automation", "Automation Agent", "Playwright, flaky-test quarantine"],
      ["gate", "Release", "Release Gate Agent", "Go/no-go with evidence"],
      ["learn", "Production", "Learn-Right Agent", "Incident → new test"],
    ];
    const w = 1.63, g = 0.115, x0 = 0.6, y0 = 1.65;
    st.forEach((a, i) => {
      const x = x0 + i * (w + g);
      rbox(s, { x, y: y0, w, h: 3.0, fill: { color: i === 6 ? HX.tealT : "FFFFFF" }, shadow: shadow() });
      s.addImage({ data: I[a[0]], x: x + 0.15, y: y0 + 0.2, w: 0.45, h: 0.45 });
      T(s, String(i + 1).padStart(2, "0"), { x: x + w - 0.6, y: y0 + 0.22, w: 0.45, h: 0.4, fontSize: 12, bold: true, color: C.accent5, align: "right" });
      T(s, a[1], { x: x + 0.15, y: y0 + 0.8, w: w - 0.3, h: 0.35, fontSize: 15, bold: true });
      T(s, a[2], { x: x + 0.15, y: y0 + 1.2, w: w - 0.3, h: 0.55, fontSize: 11, bold: true, color: C.accent1 });
      T(s, a[3], { x: x + 0.15, y: y0 + 1.85, w: w - 0.3, h: 1.0, fontSize: 13, color: C.text2 });
    });
    const ly = 4.95;
    s.addShape(pres.shapes.LINE, { x: x0 + 6 * (w + g) + w / 2, y: y0 + 3.0, w: 0, h: ly - (y0 + 3.0), line: { color: HX.teal, width: 1.5 } });
    s.addShape(pres.shapes.LINE, { x: x0 + w / 2, y: ly, w: 6 * (w + g), h: 0, line: { color: HX.teal, width: 1.5 } });
    s.addShape(pres.shapes.LINE, { x: x0 + w / 2, y: y0 + 3.0, w: 0, h: ly - (y0 + 3.0), line: { color: HX.teal, width: 1.5, beginArrowType: "triangle" } });
    T(s, "Closed loop: production incidents become new tests", { x: 3.6, y: ly - 0.14, w: 6.1, h: 0.28, fontSize: 12, italic: true, color: C.accent1, align: "center", fill: { color: "FFFFFF" } });
    box(s, { x: 0.6, y: 5.5, w: 12.1, h: 0.85, fill: { color: HX.panel }, line: { color: HX.panel } });
    T(s, [
      { text: "Every AI output  →  ", options: { color: C.text2 } },
      { text: "Trust Layer", options: { bold: true, color: C.accent2 } },
      { text: "  →  ", options: { color: C.text2 } },
      { text: "Human approval", options: { bold: true } },
      { text: "  →  ", options: { color: C.text2 } },
      { text: "Evidence Ledger", options: { bold: true, color: C.accent1 } },
    ], { x: 0.8, y: 5.5, w: 11.7, h: 0.85, valign: "middle", fontSize: 17, align: "center" });
  }

  /* 4. ARCHITECTURE (flow diagram) */
  {
    const s = content("Pitch", "Architecture", "Architecture: proven scale0 agent engine, wrapped in a Trust Layer");
    s_ = s;
    const lab = (t, x, w) => T(s, t, { x, y: 1.42, w, h: 0.25, fontSize: 10, bold: true, color: C.accent5, charSpacing: 1 });
    lab("INPUTS", 0.6, 2); lab("ORCHESTRATION  ·  LANGGRAPH (FROM SCALE0)", 3.15, 6); lab("APPROVAL", 9.5, 1.5); lab("OUTPUTS", 11.2, 1.5);
    // inputs
    const ins = [["req", "User stories", "Jira / ADO"], ["dev", "Code & PRs", "GitHub / GitLab"], ["api", "API specs", "OpenAPI"], ["chart", "Prod telemetry", "logs & incidents"]];
    ins.forEach((a, i) => {
      const y = 1.75 + i * 0.85;
      box(s, { x: 0.6, y, w: 2.05, h: 0.7, fill: { color: HX.navyT }, line: { color: HX.navyT } });
      s.addImage({ data: I[a[0]], x: 0.72, y: y + 0.17, w: 0.36, h: 0.36 });
      T(s, a[1], { x: 1.18, y: y + 0.07, w: 1.45, h: 0.3, fontSize: 12.5, bold: true });
      T(s, a[2], { x: 1.18, y: y + 0.36, w: 1.45, h: 0.28, fontSize: 10, color: C.text2 });
      arrow(2.65, y + 0.35, 0.5, 0);
    });
    // orchestrator
    const OX = 3.15, OW = 5.95, OY = 1.75, OH = 3.2;
    box(s, { x: OX, y: OY, w: OW, h: OH, fill: { color: HX.tealT }, line: { color: HX.teal, width: 1.25 } });
    box(s, { x: OX + 0.15, y: OY + 0.12, w: OW - 0.3, h: 0.42, fill: { color: HX.amberT }, line: { color: HX.amber, width: 0.75 } });
    T(s, [{ text: "Trust Layer · IN   ", options: { bold: true, color: C.accent2 } }, { text: "PII & secret redaction · injection guard", options: { color: C.text2 } }], { x: OX + 0.3, y: OY + 0.12, w: OW - 0.6, h: 0.42, fontSize: 12, valign: "middle" });
    const ag = ["Requirement", "Design Review", "Dev-Test", "API & Integration", "Automation", "Release Gate", "Learn-Right"];
    ag.forEach((t, i) => {
      const per = 4, aw = (OW - 0.3 - 0.1 * 3) / per, r = Math.floor(i / per), c = i % per;
      const x = OX + 0.15 + c * (aw + 0.1), y = OY + 0.7 + r * 0.62;
      box(s, { x, y, w: aw, h: 0.5, fill: { color: "FFFFFF" }, line: { color: HX.teal, width: 0.75 } });
      T(s, t, { x, y, w: aw, h: 0.5, fontSize: 11.5, bold: true, align: "center", valign: "middle" });
    });
    T(s, "retry with error feedback · 3 strikes → human", { x: OX + 0.15 + 3 * ((OW - 0.6) / 4 + 0.1), y: OY + 1.32, w: (OW - 0.6) / 4, h: 0.5, fontSize: 9.5, italic: true, color: C.text2, valign: "middle", align: "center" });
    box(s, { x: OX + 0.15, y: OY + 2.0, w: OW - 0.3, h: 0.42, fill: { color: HX.amberT }, line: { color: HX.amber, width: 0.75 } });
    T(s, [{ text: "Trust Layer · OUT   ", options: { bold: true, color: C.accent2 } }, { text: "grounding check · run-to-verify · policy", options: { color: C.text2 } }], { x: OX + 0.3, y: OY + 2.0, w: OW - 0.6, h: 0.42, fontSize: 12, valign: "middle" });
    T(s, "Stateless agent workers on Kubernetes, behind a queue", { x: OX + 0.15, y: OY + 2.6, w: OW - 0.3, h: 0.4, fontSize: 11, italic: true, color: C.text2, align: "center", valign: "middle" });
    // model gateway
    s.addShape(pres.shapes.LINE, { x: OX + OW / 2, y: OY + OH, w: 0, h: 0.4, line: { color: HX.slate, width: 1.25, beginArrowType: "triangle", endArrowType: "triangle" } });
    box(s, { x: OX, y: 5.35, w: OW, h: 0.75, fill: { color: "FFFFFF" }, line: { color: HX.slate, width: 0.75 } });
    s.addImage({ data: I.cloud, x: OX + 0.2, y: 5.53, w: 0.4, h: 0.4 });
    T(s, [{ text: "Model gateway  ", options: { bold: true } }, { text: "private LLM in client tenant · small-model router · RAG on client artefacts", options: { color: C.text2, fontSize: 11.5 } }], { x: OX + 0.75, y: 5.35, w: OW - 0.9, h: 0.75, fontSize: 13, valign: "middle" });
    // approval
    arrow(OX + OW, 3.35, 0.4, 0);
    s.addShape(pres.shapes.OVAL, { x: 9.55, y: 2.65, w: 1.4, h: 1.4, fill: { color: HX.teal }, line: { color: HX.teal } });
    s.addImage({ data: I.userW, x: 10.05, y: 2.82, w: 0.4, h: 0.4 });
    T(s, "Human approval", { x: 9.55, y: 3.25, w: 1.4, h: 0.6, fontSize: 11.5, bold: true, color: C.background1, align: "center", valign: "middle" });
    // outputs
    const outs = [["gate", "Quality gates", "DoR / DoD"], ["link", "Evidence Ledger", "SHA-256 hash chain"], ["chart", "Dashboards", "KPIs & evidence pack"]];
    outs.forEach((a, i) => {
      const y = 1.75 + i * 1.1;
      box(s, { x: 11.2, y, w: 1.5, h: 0.95, fill: { color: "FFFFFF" }, line: { color: HX.teal, width: 1 } });
      s.addImage({ data: I[a[0]], x: 11.3, y: y + 0.1, w: 0.3, h: 0.3 });
      T(s, a[1], { x: 11.3, y: y + 0.42, w: 1.35, h: 0.25, fontSize: 11.5, bold: true });
      T(s, a[2], { x: 11.3, y: y + 0.66, w: 1.35, h: 0.25, fontSize: 9.5, color: C.text2 });
      s.addShape(pres.shapes.LINE, { x: 10.95, y: Math.min(3.35, y + 0.47), w: 0.25, h: Math.abs(y + 0.47 - 3.35), flipV: y + 0.47 < 3.35, line: { color: HX.slate, width: 1.25, endArrowType: "triangle" } });
    });
    // learn-right loop
    const LY = 6.45;
    s.addShape(pres.shapes.LINE, { x: 11.95, y: 5.05, w: 0, h: LY - 5.05, line: { color: HX.teal, width: 1.5, dashType: "dash" } });
    s.addShape(pres.shapes.LINE, { x: 1.6, y: LY, w: 10.35, h: 0, line: { color: HX.teal, width: 1.5, dashType: "dash" } });
    s.addShape(pres.shapes.LINE, { x: 1.6, y: 5.0, w: 0, h: LY - 5.0, line: { color: HX.teal, width: 1.5, dashType: "dash", beginArrowType: "triangle" } });
    T(s, "Learn-right loop: production incidents → new regression tests", { x: 3.9, y: LY - 0.15, w: 5.4, h: 0.3, fontSize: 11, italic: true, color: C.accent1, align: "center", fill: { color: "FFFFFF" } });
  }

  /* 5. DEMO + SPEED */
  {
    const s = content("Pitch", "Live demo", "Live demo: the working prototype, and how much faster it is");
    s.addImage({ path: SHOTS + "/deck-attack-trust.png", x: 0.6, y: 1.6, w: 7.0, h: 4.29, shadow: shadow(), altText: "Prototype Trust Layer view" });
    T(s, "prototype/index.html · runs offline", { x: 0.6, y: 6.0, w: 7, h: 0.3, fontSize: 10.5, italic: true, color: C.accent5 });
    const steps = [["Good story", "Score 81 · 6 traced tests"], ["Vague story", "Blocked at 18 · 10 PO questions"], ["Poisoned story", "PII hidden · injection & fake test blocked"], ["Ledger", "Tampering detected"]];
    steps.forEach((st, i) => {
      const y = 1.6 + i * 0.68;
      s.addShape(pres.shapes.OVAL, { x: 8.0, y, w: 0.42, h: 0.42, fill: { color: HX.teal }, line: { color: HX.teal } });
      T(s, String(i + 1), { x: 8.0, y, w: 0.42, h: 0.42, fontSize: 13, bold: true, color: C.background1, align: "center", valign: "middle" });
      T(s, st[0], { x: 8.6, y: y - 0.04, w: 4.1, h: 0.28, fontSize: 14, bold: true });
      T(s, st[1], { x: 8.6, y: y + 0.24, w: 4.1, h: 0.28, fontSize: 12, color: C.text2 });
    });
    const sp = [["Story review", "45 min", "6 min"], ["Test design", "3 h", "17 min"], ["API test suite", "2–3 days", "~2 h"], ["Evidence pack", "1–2 days", "real time"]];
    s.addTable([[hdr("Task", { fontSize: 12 }), hdr("Manual", { align: "center", fontSize: 12 }), hdr("zenB-0", { align: "center", fontSize: 12, fill: { color: HX.teal } })]]
      .concat(sp.map((r, i) => r.map((v, j) => cell(v, { fontSize: 12.5, align: j ? "center" : "left", bold: j === 2, color: j === 2 ? HX.teal : HX.navy, fill: { color: i % 2 ? HX.panel : "FFFFFF" } })))),
      { x: 8.0, y: 4.45, w: 4.7, colW: [1.9, 1.4, 1.4], rowH: 0.36, border: { type: "solid", pt: 0.5, color: HX.line } });
    T(s, "Includes human review · planning estimates, measured in the PoC", { x: 8.0, y: 6.3, w: 4.7, h: 0.3, fontSize: 9.5, italic: true, color: C.accent5 });
  }

  /* 6. TRUST LAYER */
  {
    const s = content("Pitch", "AI security and hallucination control", "Five safety layers stop hallucinations before they reach the code");
    const layers = [["1", "Data protection", "PII and secrets removed; private model, no training on your data"], ["2", "Input guard", "Prompt-injection attempts quarantined"], ["3", "Grounding", "Every output must cite a source and must run"], ["4", "Human gate", "AI never approves its own work; 3 strikes → human"], ["5", "Audit", "Every prompt and decision logged"]];
    layers.forEach((l, i) => {
      const y = 1.65 + i * 0.95, ind = i * 0.12;
      box(s, { x: 0.6 + ind, y, w: 8.0 - 2 * ind, h: 0.82, fill: { color: i % 2 ? HX.panel : "FFFFFF" } });
      s.addShape(pres.shapes.RECTANGLE, { x: 0.6 + ind, y, w: 0.65, h: 0.82, fill: { color: HX.amber }, line: { color: HX.amber } });
      T(s, l[0], { x: 0.6 + ind, y, w: 0.65, h: 0.82, fontSize: 20, bold: true, color: C.background1, align: "center", valign: "middle" });
      T(s, l[1], { x: 1.45 + ind, y: y + 0.08, w: 7.0 - 2 * ind, h: 0.32, fontSize: 15, bold: true });
      T(s, l[2], { x: 1.45 + ind, y: y + 0.42, w: 7.0 - 2 * ind, h: 0.34, fontSize: 13, color: C.text2 });
    });
    box(s, { x: 9.0, y: 1.65, w: 3.7, h: 3.65, fill: { color: HX.tealT }, line: { color: HX.tealT } });
    T(s, "Targets", { x: 9.2, y: 1.8, w: 3.3, h: 0.35, fontSize: 15, bold: true, color: C.accent1 });
    [["≤ 2%", "hallucinations escaping the gate"], ["≥ 80%", "AI output accepted by reviewers"], ["100%", "outputs with a source citation"]].forEach((k, i) => {
      T(s, k[0], { x: 9.2, y: 2.3 + i * 0.97, w: 3.3, h: 0.5, fontSize: 28, bold: true });
      T(s, k[1], { x: 9.2, y: 2.8 + i * 0.97, w: 3.3, h: 0.35, fontSize: 12, color: C.text2 });
    });
    T(s, "Aligned to OWASP LLM Top 10 · NIST AI RMF · ISO/IEC 42001 · DPDP Act 2023", { x: 9.0, y: 5.5, w: 3.7, h: 0.8, fontSize: 11.5, color: C.text2 });
  }

  /* 7. EVIDENCE + MEASURES */
  {
    const s = content("Pitch", "Evidence and measures", "Evidence is automatic and tamper-proof; KPIs are baselined in 2 weeks");
    const flow = [["Sources", "Jira · GitHub · Jenkins · SonarQube · Xray · agents", "FFFFFF"], ["Adapters", "One open JSON schema: no tool lock-in", "FFFFFF"], ["Evidence Ledger", "hash = SHA-256(previous + record)", HX.tealT], ["Outputs", "Dashboard · release evidence pack · audit export", "FFFFFF"]];
    flow.forEach((f, i) => {
      const y = 1.65 + i * 1.22;
      box(s, { x: 0.6, y, w: 5.3, h: 0.95, fill: { color: f[2] }, line: { color: i === 2 ? HX.teal : HX.line, width: i === 2 ? 1.25 : 0.75 } });
      T(s, f[0], { x: 0.8, y: y + 0.1, w: 4.9, h: 0.35, fontSize: 15, bold: true, color: i === 2 ? C.accent1 : C.text1 });
      T(s, f[1], { x: 0.8, y: y + 0.48, w: 4.9, h: 0.4, fontSize: 12.5, color: C.text2 });
      if (i < 3) s.addShape(pres.shapes.LINE, { x: 3.25, y: y + 0.95, w: 0, h: 0.27, line: { color: HX.slate, width: 1.25, endArrowType: "triangle" } });
    });
    const k = [["Defect removal efficiency", "78%", "≥ 90%"], ["Leakage to UAT / prod", "22%", "≤ 12%"], ["Req. defects found pre-code", "15%", "≥ 45%"], ["Regression automation", "35%", "≥ 70%"], ["Coverage on new code", "55%", "≥ 80%"], ["Hallucination escape", "n/a", "≤ 2%"]];
    s.addTable([[hdr("KPI", { fontSize: 12.5 }), hdr("Baseline*", { align: "center", fontSize: 12.5 }), hdr("Target", { align: "center", fontSize: 12.5 })]]
      .concat(k.map((r, i) => r.map((v, j) => cell(v, { fontSize: 13, align: j ? "center" : "left", bold: j !== 1, color: j === 2 ? HX.teal : HX.navy, fill: { color: i % 2 ? HX.panel : "FFFFFF" } })))),
      { x: 6.4, y: 1.65, w: 6.3, colW: [3.5, 1.4, 1.4], rowH: 0.5, border: { type: "solid", pt: 0.5, color: HX.line } });
    const cad = ["Baseline", "Track live", "Weekly review", "Monthly report"];
    cad.forEach((c, i) => {
      const x = 6.4 + i * 1.58;
      s.addShape(pres.shapes.CHEVRON, { x, y: 5.4, w: 1.55, h: 0.6, fill: { color: i === 0 ? HX.teal : HX.tealT }, line: { color: i === 0 ? HX.teal : HX.tealT } });
      T(s, c, { x: x + 0.22, y: 5.4, w: 1.15, h: 0.6, fontSize: 11, bold: true, align: "center", valign: "middle", color: i === 0 ? C.background1 : C.text1 });
    });
    T(s, "*Illustrative; computed from the client's last 3–6 months of data in weeks 1–2", { x: 6.4, y: 6.15, w: 6.3, h: 0.3, fontSize: 9.5, italic: true, color: C.accent5 });
  }

  /* 8. OWNERSHIP + NEEDS + ROADMAP */
  {
    const s = content("Pitch", "Ownership, client needs and roadmap", "We own the outcome, need five things from you, and scale in 12 months");
    const col = (x, w, head, ico, fill, items) => {
      box(s, { x, y: 1.6, w, h: 4.4, fill: { color: fill }, line: { color: fill } });
      s.addImage({ data: I[ico], x: x + 0.25, y: 1.8, w: 0.42, h: 0.42 });
      T(s, head, { x: x + 0.8, y: 1.8, w: w - 1.0, h: 0.42, fontSize: 16, bold: true, valign: "middle" });
      T(s, bullets(items), { x: x + 0.25, y: 2.45, w: w - 0.45, h: 3.4, fontSize: 14, color: C.text2, paraSpaceAfter: 10 });
    };
    col(0.6, 3.9, "Zensar commits", "hand", HX.tealT, ["10–15% of fees tied to KPIs", "One QE lead owns each pod", "No evidence, no story closure", "30-day escaped-defect fix", "Zensar co-funds 50% of PoC"]);
    col(4.7, 3.9, "We need from you", "users", HX.panel, ["Access: Jira, repos, CI/CD, prod logs", "PO/SME 2 hrs per squad per week", "3–6 months of defect data", "AI policy & hosting sign-off", "1 sponsor + 2 pilot squads"]);
    box(s, { x: 8.8, y: 1.6, w: 3.9, h: 4.4, fill: { color: "FFFFFF" } });
    s.addImage({ data: I.road, x: 9.05, y: 1.8, w: 0.42, h: 0.42 });
    T(s, "Roadmap", { x: 9.6, y: 1.8, w: 2.9, h: 0.42, fontSize: 16, bold: true, valign: "middle" });
    const rm = [["Wk 1–2", "Baseline & setup"], ["Wk 3–6", "Live in 2 squads"], ["Wk 7–8", "Measure · go/no-go"], ["M 3–6", "10 squads + CoE"], ["M 6–12", "Enterprise rollout"]];
    s.addShape(pres.shapes.LINE, { x: 9.24, y: 2.6, w: 0, h: 3.0, line: { color: HX.teal, width: 1.5 } });
    rm.forEach((r, i) => {
      const y = 2.5 + i * 0.66;
      s.addShape(pres.shapes.OVAL, { x: 9.15, y: y + 0.07, w: 0.18, h: 0.18, fill: { color: i < 3 ? HX.teal : HX.navy }, line: { color: "FFFFFF", width: 1 } });
      T(s, r[0], { x: 9.5, y, w: 0.95, h: 0.32, fontSize: 12.5, bold: true, color: C.accent1 });
      T(s, r[1], { x: 10.45, y, w: 2.2, h: 0.32, fontSize: 13 });
    });
    box(s, { x: 0.6, y: 6.15, w: 12.1, h: 0.5, fill: { color: HX.panel }, line: { color: HX.panel } });
    T(s, [{ text: "Sustained by:  ", options: { bold: true } }, { text: "stateless agents on Kubernetes · small-model routing · prompts versioned in Git · champions network", options: { color: C.text2 } }], { x: 0.8, y: 6.15, w: 11.7, h: 0.5, fontSize: 13, valign: "middle" });
  }

  /* 9. COST + BUSINESS MODEL */
  {
    const s = content("Pitch", "Cost and business model", "Year 1 ≈ ₹50 L all-in (PoC ₹15 L); benefit ≈ 3.4× cost");
    const L = v => "₹" + (v >= 100 ? (v / 100).toFixed(2) + " Cr" : v + " L");
    const USD = v => "$" + (v * 1e5 / FX / 1000).toFixed(1) + "K";
    [["3.4×", "benefit ÷ cost"], [L(119), "net yearly benefit"], ["~3.5 mo", "payback"]].forEach((k, i) => {
      const x = 0.6 + i * 2.05;
      box(s, { x, y: 1.6, w: 1.9, h: 1.25, fill: { color: HX.tealT }, line: { color: HX.tealT } });
      T(s, k[0], { x, y: 1.68, w: 1.9, h: 0.6, fontSize: 26, bold: true, color: C.accent1, align: "center" });
      T(s, k[1], { x, y: 2.3, w: 1.9, h: 0.45, fontSize: 11, color: C.text2, align: "center" });
    });
    const cr = [["PoC (8 wks, 2 squads)", 15], ["Client share (50%)", 7.5], ["Run cost, months 3–12", 35], ["Year-1 total investment", 50], ["Modelled benefit / yr", 169], ["Net benefit / yr", 119]];
    const bold = i => i === 3 || i === 5;
    s.addTable([[hdr("Item", { fontSize: 12.5 }), hdr("INR", { align: "right", fontSize: 12.5 }), hdr("USD", { align: "right", fontSize: 12.5 })]]
      .concat(cr.map((r, i) => { const f = { fill: { color: bold(i) ? HX.tealT : i % 2 ? HX.panel : "FFFFFF" } };
        return [cell(r[0], Object.assign({ fontSize: 13, bold: bold(i) }, f)), cell(L(r[1]), Object.assign({ fontSize: 13, align: "right", bold: true, color: HX.teal }, f)), cell(USD(r[1]), Object.assign({ fontSize: 13, align: "right", bold: bold(i) }, f))]; })),
      { x: 0.6, y: 3.1, w: 6.05, colW: [3.25, 1.5, 1.3], rowH: 0.45, border: { type: "solid", pt: 0.5, color: HX.line } });
    T(s, "How we sell it", { x: 7.1, y: 1.6, w: 5.6, h: 0.4, fontSize: 16, bold: true });
    const bm = [["Free story audit", "1 day · 50 stories"], ["Assessment", "2 wks · ₹5 L ($5.7K)"], ["Co-funded PoC", "8 wks · 50/50"], ["Managed service", "₹40K ($455) / squad / month"], ["Enterprise CoE", "multi-year, IP reuse"]];
    bm.forEach((b, i) => {
      const y = 2.15 + i * 0.66;
      s.addShape(pres.shapes.OVAL, { x: 7.1, y, w: 0.42, h: 0.42, fill: { color: i === 3 ? HX.teal : HX.tealT }, line: { color: HX.teal, width: 0.75 } });
      T(s, String(i + 1), { x: 7.1, y, w: 0.42, h: 0.42, fontSize: 13, bold: true, align: "center", valign: "middle", color: i === 3 ? C.background1 : C.accent1 });
      T(s, b[0], { x: 7.7, y: y + 0.04, w: 2.1, h: 0.34, fontSize: 14, bold: true });
      T(s, b[1], { x: 9.8, y: y + 0.04, w: 2.9, h: 0.34, fontSize: 12.5, color: C.text2 });
    });
    box(s, { x: 7.1, y: 5.55, w: 5.6, h: 0.9, fill: { color: HX.panel }, line: { color: HX.panel } });
    T(s, "10 squads: client pays ₹48 L/yr ($54.5K) and keeps ₹1.21 Cr net · Zensar margin ≈ 27% · 10–15% of fees tied to KPIs", { x: 7.3, y: 5.55, w: 5.3, h: 0.9, fontSize: 12, valign: "middle" });
    src(s, "Indicative; India delivery rates, ₹88 = US$1. Benefit = defects caught earlier + incidents avoided + QA effort saved. Validated against the client baseline in the PoC.", 6.65);
  }

  /* 10. COMPETITIVE + ASK */
  {
    const s = content("Pitch", "Competition and next step", "Others cover one slice; zenB-0 covers the full loop");
    const Y = ["Yes", HX.greenT, HX.green], P = ["Partial", HX.amberT, HX.amber], N = ["No", "FFFFFF", "9AA3B2"];
    const cols = ["Capability", "zenB-0", "Copilot", "Tricentis", "mabl", "Qodo", "SonarQube"];
    const m = [["Requirement check before coding", Y, P, P, N, N, N], ["Unit / API / contract tests", Y, P, P, P, P, N], ["UI automation, self-healing", P, N, Y, Y, N, N],
      ["Hallucination gate + audit", Y, P, P, P, P, P], ["Tamper-proof, tool-agnostic evidence", Y, N, P, N, N, P], ["Production → new tests", Y, N, N, N, N, N], ["Proven at enterprise scale", P, Y, Y, Y, P, Y]];
    s.addTable([cols.map((c, i) => hdr(c, { align: i ? "center" : "left", fontSize: 12, fill: { color: i === 1 ? HX.teal : HX.navy } }))]
      .concat(m.map(r => [cell(r[0], { fontSize: 12.5 })].concat(r.slice(1).map((v, j) => cell(v[0], { align: "center", fontSize: 12, bold: j === 0, color: v[2], fill: { color: v[1] } }))))),
      { x: 0.6, y: 1.5, w: 12.1, colW: [4.1, 1.4, 1.3, 1.3, 1.3, 1.3, 1.4], rowH: 0.33, border: { type: "solid", pt: 0.5, color: HX.line } });
    const boxes = [[0.6, "We lead", ["Full requirement → production loop", "Orchestrates tools, no lock-in"], HX.greenT, C.accent3],
      [4.7, "We lag (and fix in PoC)", ["Product maturity", "Fewer prebuilt connectors"], HX.amberT, C.accent2]];
    boxes.forEach(([x, h, items, f, c]) => {
      box(s, { x, y: 4.3, w: 3.9, h: 1.35, fill: { color: f }, line: { color: f } });
      T(s, h, { x: x + 0.2, y: 4.38, w: 3.5, h: 0.35, fontSize: 15, bold: true, color: c });
      T(s, bullets(items), { x: x + 0.2, y: 4.78, w: 3.5, h: 0.8, fontSize: 13, color: C.text2, paraSpaceAfter: 4 });
    });
    box(s, { x: 8.8, y: 4.3, w: 3.9, h: 1.35, fill: { color: HX.teal }, line: { color: HX.teal } });
    T(s, "Our ask", { x: 9.0, y: 4.38, w: 3.5, h: 0.35, fontSize: 15, bold: true, color: C.background1 });
    T(s, "Approve a co-funded 8-week PoC on two squads, starting with a free story audit.", { x: 9.0, y: 4.75, w: 3.5, h: 0.85, fontSize: 14, color: C.background1 });
    // closing quote
    T(s, "“", { x: 0.6, y: 5.72, w: 0.6, h: 0.8, fontSize: 54, bold: true, color: C.accent1 });
    T(s, [
      { text: "Cease dependence on inspection to achieve quality… by building quality into the product in the first place.", options: { italic: true, fontSize: 17, color: C.text1, breakLine: true } },
      { text: "W. Edwards Deming, 14 Points for Management", options: { fontSize: 11, color: C.accent5 } },
    ], { x: 1.2, y: 5.85, w: 11.5, h: 0.75 });
    T(s, "Competitor capabilities based on public product information, Dec 2026.", { x: 0.6, y: 6.72, w: 8, h: 0.22, fontSize: 8.5, italic: true, color: C.accent5 });
  }

  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("written", OUT, "slides:", S);
})().catch(e => { console.error(e); process.exit(1); });
