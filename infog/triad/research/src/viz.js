// ---------- triad piece: canonical vector symbol library + unified celestial-slate diagrams ----------
const md = s => s.replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\*([^*\s][^*]*?)\*/g, "<i>$1</i>").replace(/`([^`]+)`/g, "<code>$1</code>");
const cell = (h, q, body, meta, lean, id) => `<div class="cell${lean ? " lean" : ""}"><h5>${h}</h5>${q ? `<div class="q">"${q}"</div>` : ""}<div>${id ? cites(md(body), id) : md(body)}</div>${meta ? `<div class="m">${meta}</div>` : ""}</div>`;

function skyDefs(k) {
  return `<defs>
    <radialGradient id="sky_${k}" cx="0.50" cy="0.32" r="0.78">
      <stop offset="0%" stop-color="#131E34"/>
      <stop offset="58%" stop-color="#0B111E"/>
      <stop offset="100%" stop-color="#060911"/>
    </radialGradient>
    <radialGradient id="haloC_${k}" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0%" stop-color="#4C8BF5" stop-opacity="0.34"/>
      <stop offset="62%" stop-color="#6EE7B7" stop-opacity="0.08"/>
      <stop offset="100%" stop-color="#060911" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="orionG_${k}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#E0A030"/>
      <stop offset="50%" stop-color="#F5D37A"/>
      <stop offset="100%" stop-color="#4AD6CE"/>
    </linearGradient>
    <linearGradient id="spiralG_${k}" x1="0%" y1="100%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#2FA69E"/>
      <stop offset="55%" stop-color="#4AD6CE"/>
      <stop offset="100%" stop-color="#99F6E4"/>
    </linearGradient>
    <marker id="ag_${k}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M1 1L9 5L1 9Z" fill="#E8BA54"/></marker>
    <marker id="at_${k}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M1 1L9 5L1 9Z" fill="#4AD6CE"/></marker>
    <marker id="ac_${k}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M1 1L9 5L1 9Z" fill="#4C8BF5"/></marker>
    <marker id="am_${k}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1L9 5L1 9Z" fill="#6EE7B7"/></marker>
    <marker id="ar_${k}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1L9 5L1 9Z" fill="#E07058"/></marker>
  </defs>`;
}
function skyFrame(k, w, h) {
  return `${skyDefs(k)}
  <rect x="2" y="2" width="${w - 4}" height="${h - 4}" rx="12" fill="url(#sky_${k})" stroke="#23324D" stroke-width="1.3"/>
  <rect x="8" y="8" width="${w - 16}" height="${h - 16}" rx="9" fill="none" stroke="#E8BA54" stroke-opacity="0.10" stroke-width="0.9"/>`;
}
function squircle(cx, cy, size, accent) {
  const half = size / 2, rx = +(size * 0.22).toFixed(1);
  return `<rect x="${(cx - half).toFixed(1)}" y="${(cy - half).toFixed(1)}" width="${size}" height="${size}" rx="${rx}" fill="#0B111E" stroke="#24334F" stroke-width="1.1"/>
  <rect x="${(cx - half + 2).toFixed(1)}" y="${(cy - half + 2).toFixed(1)}" width="${size - 4}" height="${size - 4}" rx="${Math.max(2, rx - 1.5).toFixed(1)}" fill="none" stroke="${accent}" stroke-opacity="0.26" stroke-width="0.8"/>`;
}

// 1) Exact canonical ini Crystal Seed Lattice (from ini-icon.svg)
function iconCrystal(cx, cy, r, detailed = false) {
  const dx = +(r * 0.8660254).toFixed(2), dy = +(r * 0.5).toFixed(2);
  const ir = r * 0.46, idx = +(ir * 0.8660254).toFixed(2), idy = +(ir * 0.5).toFixed(2);
  const p = [
    [cx, +(cy - r).toFixed(2)], [+(cx + dx).toFixed(2), +(cy - dy).toFixed(2)],
    [+(cx + dx).toFixed(2), +(cy + dy).toFixed(2)], [cx, +(cy + r).toFixed(2)],
    [+(cx - dx).toFixed(2), +(cy + dy).toFixed(2)], [+(cx - dx).toFixed(2), +(cy - dy).toFixed(2)]
  ];
  const ip = [
    [cx, +(cy - ir).toFixed(2)], [+(cx + idx).toFixed(2), +(cy - idy).toFixed(2)],
    [+(cx + idx).toFixed(2), +(cy + idy).toFixed(2)], [cx, +(cy + ir).toFixed(2)],
    [+(cx - idx).toFixed(2), +(cy + idy).toFixed(2)], [+(cx - idx).toFixed(2), +(cy - idy).toFixed(2)]
  ];
  const sw = Math.max(1.05, r * 0.048).toFixed(2);
  const sw2 = Math.max(0.75, r * 0.032).toFixed(2);
  let s = `<g>`;
  if (detailed) s += `<circle cx="${cx}" cy="${cy}" r="${(r * 1.24).toFixed(1)}" fill="none" stroke="#4C8BF5" stroke-opacity="0.22" stroke-width="1" stroke-dasharray="3 5"/>`;
  s += `<polygon points="${cx},${cy} ${p[5][0]},${p[5][1]} ${p[0][0]},${p[0][1]} ${p[1][0]},${p[1][1]}" fill="#60A5FA" fill-opacity="0.22"/>`;
  s += `<polygon points="${cx},${cy} ${p[1][0]},${p[1][1]} ${p[2][0]},${p[2][1]} ${p[3][0]},${p[3][1]}" fill="#4C8BF5" fill-opacity="0.14"/>`;
  s += `<polygon points="${cx},${cy} ${p[3][0]},${p[3][1]} ${p[4][0]},${p[4][1]} ${p[5][0]},${p[5][1]}" fill="#1E3A8A" fill-opacity="0.28"/>`;
  s += `<polygon points="${p.map(q => q.join(",")).join(" ")}" fill="none" stroke="#60A5FA" stroke-width="${sw}" stroke-linejoin="round"/>`;
  s += `<polygon points="${ip.map(q => q.join(",")).join(" ")}" fill="#0B162C" fill-opacity="0.72" stroke="#93C5FD" stroke-width="${sw2}" stroke-linejoin="round"/>`;
  p.forEach(([px, py], i) => {
    s += `<line x1="${cx}" y1="${cy}" x2="${px}" y2="${py}" stroke="${i % 2 === 0 ? "#93C5FD" : "#4C8BF5"}" stroke-opacity="${i % 2 === 0 ? "0.78" : "0.42"}" stroke-width="${sw2}"/>`;
  });
  if (detailed) {
    s += `<polygon points="${p[0][0]},${p[0][1]} ${p[2][0]},${p[2][1]} ${p[4][0]},${p[4][1]}" fill="none" stroke="#6EE7B7" stroke-opacity="0.34" stroke-width="0.95" stroke-dasharray="3 3"/>`;
    p.forEach(([px, py], i) => { s += `<circle cx="${px}" cy="${py}" r="${Math.max(1.8, r * 0.068).toFixed(1)}" fill="${i % 2 === 0 ? "#93C5FD" : "#6EE7B7"}"/>`; });
    ip.forEach(([px, py]) => { s += `<circle cx="${px}" cy="${py}" r="${Math.max(1.1, r * 0.04).toFixed(1)}" fill="#E0F2FE"/>`; });
  }
  s += `<circle cx="${cx}" cy="${cy}" r="${Math.max(2.2, r * 0.10).toFixed(1)}" fill="#F2C864" fill-opacity="0.24"/>`;
  s += `<circle cx="${cx}" cy="${cy}" r="${Math.max(1.4, r * 0.055).toFixed(1)}" fill="#F7DC94" stroke="#F2C864" stroke-width="0.8"/>`;
  return s + `</g>`;
}

// 2) Exact canonical phi Golden Rectangle + Fibonacci Spiral (from phi-mark.svg / ini-triad.svg)
function iconSpiral(cx, cy, w, k = "", detailed = false) {
  const phi = 1.61803398875, h = w / phi;
  const x0 = cx - w / 2, y0 = cy - h / 2;
  const s1 = h, s2 = w - s1, s3 = s1 - s2, s4 = s2 - s3, s5 = s3 - s4, s6 = s4 - s5;
  const fx = f => f.toFixed(2);
  let g = `<g>`;
  if (detailed) {
    g += `<rect x="${fx(x0)}" y="${fx(y0)}" width="${fx(s1)}" height="${fx(s1)}" fill="none" stroke="#334155" stroke-width="0.85" stroke-opacity="0.82"/>`;
    g += `<rect x="${fx(x0 + s1)}" y="${fx(y0)}" width="${fx(s2)}" height="${fx(s2)}" fill="none" stroke="#334155" stroke-width="0.8" stroke-opacity="0.72"/>`;
    g += `<rect x="${fx(x0 + s1 + s2 - s3)}" y="${fx(y0 + s2)}" width="${fx(s3)}" height="${fx(s3)}" fill="none" stroke="#334155" stroke-width="0.75" stroke-opacity="0.64"/>`;
    g += `<rect x="${fx(x0 + s1)}" y="${fx(y0 + s2 + s3 - s4)}" width="${fx(s4)}" height="${fx(s4)}" fill="none" stroke="#334155" stroke-width="0.7" stroke-opacity="0.56"/>`;
    g += `<rect x="${fx(x0 + s1)}" y="${fx(y0 + s2)}" width="${fx(s5)}" height="${fx(s5)}" fill="none" stroke="#334155" stroke-width="0.65" stroke-opacity="0.48"/>`;
  }
  g += `<rect x="${fx(x0)}" y="${fx(y0)}" width="${fx(w)}" height="${fx(h)}" rx="2" fill="rgba(74,214,206,0.05)" stroke="#4AD6CE" stroke-opacity="${detailed ? "0.52" : "0.42"}" stroke-width="${detailed ? "1.1" : "0.9"}"/>`;
  const p0x = x0, p0y = y0 + s1, p1x = x0 + s1, p1y = y0, p2x = x0 + w, p2y = y0 + s2;
  const p3x = x0 + w - s3, p3y = y0 + h, p4x = x0 + s1, p4y = y0 + h - s4;
  const p5x = x0 + s1 + s5, p5y = y0 + s2, p6x = x0 + s1 + s5 + s6, p6y = y0 + s2 + s6;
  const d = `M ${fx(p0x)} ${fx(p0y)} A ${fx(s1)} ${fx(s1)} 0 0 1 ${fx(p1x)} ${fx(p1y)} A ${fx(s2)} ${fx(s2)} 0 0 1 ${fx(p2x)} ${fx(p2y)} A ${fx(s3)} ${fx(s3)} 0 0 1 ${fx(p3x)} ${fx(p3y)} A ${fx(s4)} ${fx(s4)} 0 0 1 ${fx(p4x)} ${fx(p4y)} A ${fx(s5)} ${fx(s5)} 0 0 1 ${fx(p5x)} ${fx(p5y)} A ${fx(s6)} ${fx(s6)} 0 0 1 ${fx(p6x)} ${fx(p6y)}`;
  const stroke = k ? `url(#spiralG_${k})` : "#4AD6CE";
  const sw = Math.max(1.4, w * 0.054).toFixed(2);
  g += `<path d="${d}" fill="none" stroke="#4AD6CE" stroke-opacity="0.22" stroke-width="${(sw * 2.1).toFixed(2)}" stroke-linecap="round"/>`;
  g += `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round"/>`;
  g += `<circle cx="${fx(p6x)}" cy="${fx(p6y)}" r="${Math.max(1.5, w * 0.044).toFixed(1)}" fill="#F7DC94"/>`;
  return g + `</g>`;
}

// 3) Exact canonical sah 7-star tilted Orion Hourglass (from sah-icon.svg)
function iconOrion(cx, cy, s, k = "", detailed = false) {
  const pt = (nx, ny) => [+(cx + nx * s).toFixed(2), +(cy + ny * s).toFixed(2)];
  const bet = pt(-0.98, -1.00), bel = pt(0.97, -0.95), b1 = pt(-0.47, 0.12), b2 = pt(0.00, 0.00), b3 = pt(0.47, -0.12), sai = pt(-0.85, 1.00), rig = pt(1.02, 0.93);
  const swBase = Math.max(0.9, s * 0.055).toFixed(2), swWalk = Math.max(1.35, s * 0.095).toFixed(2);
  const walkStroke = k ? `url(#orionG_${k})` : "#F5D37A";
  let g = `<g>`;
  if (detailed) g += `<circle cx="${cx}" cy="${cy}" r="${(s * 1.38).toFixed(1)}" fill="none" stroke="#E8BA54" stroke-opacity="0.20" stroke-width="1" stroke-dasharray="3 5"/>`;
  g += `<g stroke="#3F557A" stroke-width="${swBase}" stroke-linecap="round">
    <line x1="${bet[0]}" y1="${bet[1]}" x2="${bel[0]}" y2="${bel[1]}"/>
    <line x1="${bel[0]}" y1="${bel[1]}" x2="${b3[0]}" y2="${b3[1]}"/>
    <line x1="${b1[0]}" y1="${b1[1]}" x2="${sai[0]}" y2="${sai[1]}"/>
    <line x1="${sai[0]}" y1="${sai[1]}" x2="${rig[0]}" y2="${rig[1]}"/>
  </g>`;
  g += `<path d="M ${bel[0]} ${bel[1]} Q ${+(cx + 0.07 * s).toFixed(1)} ${+(cy + 0.12 * s).toFixed(1)} ${sai[0]} ${sai[1]}" fill="none" stroke="#E8BA54" stroke-width="${swBase}" stroke-dasharray="${detailed ? "4 3.5" : "2.4 2.4"}" stroke-linecap="round" opacity="0.88"/>`;
  const walkPts = `${bet[0]},${bet[1]} ${b1[0]},${b1[1]} ${b2[0]},${b2[1]} ${b3[0]},${b3[1]} ${rig[0]},${rig[1]}`;
  g += `<polyline points="${walkPts}" fill="none" stroke="#F5D37A" stroke-opacity="0.25" stroke-width="${(swWalk * 2.0).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round"/>`;
  g += `<polyline points="${walkPts}" fill="none" stroke="${walkStroke}" stroke-width="${swWalk}" stroke-linecap="round" stroke-linejoin="round"/>`;
  [[bet, 0.15, "#E0A030"], [bel, 0.13, "#4C8BF5"], [b1, 0.12, "#4C8BF5"], [b2, 0.18, "#F5D37A"], [b3, 0.12, "#4AD6CE"], [sai, 0.13, "#2E9E6B"], [rig, 0.15, "#60A5FA"]].forEach(([q, rf, col]) => {
    const r = Math.max(1.5, s * rf).toFixed(2);
    g += `<circle cx="${q[0]}" cy="${q[1]}" r="${r}" fill="#0C1322" stroke="${col}" stroke-width="${Math.max(0.95, s * 0.06).toFixed(2)}"/>`;
  });
  g += `<circle cx="${b2[0]}" cy="${b2[1]}" r="${Math.max(0.85, s * 0.065).toFixed(2)}" fill="#FFFBEB"/>`;
  return g + `</g>`;
}

// 4) Exact tilted Orion's Belt unifying center mark
function iconBelt(cx, cy, span = 22) {
  const dx = span, dy = +(span * 0.25).toFixed(2);
  const rSide = Math.max(1.9, +(span * 0.16).toFixed(2));
  const rMid = Math.max(2.5, +(span * 0.214).toFixed(2));
  return `<g>
    <line x1="${(cx - dx).toFixed(1)}" y1="${(cy + dy).toFixed(1)}" x2="${(cx + dx).toFixed(1)}" y2="${(cy - dy).toFixed(1)}" stroke="#E8BA54" stroke-opacity="0.58" stroke-width="1.2"/>
    <circle cx="${(cx - dx).toFixed(1)}" cy="${(cy + dy).toFixed(1)}" r="${rSide}" fill="#4C8BF5"/>
    <circle cx="${cx}" cy="${cy}" r="${rMid}" fill="#F2C864"/>
    <circle cx="${(cx + dx).toFixed(1)}" cy="${(cy - dy).toFixed(1)}" r="${rSide}" fill="#4AD6CE"/>
  </g>`;
}

// Framed squircle mini-SVGs for narrow-mode HTML cards
const miniIniSVG = () => `<svg viewBox="0 0 36 36" aria-hidden="true">${squircle(18, 18, 34, "#4C8BF5")}${iconCrystal(18, 18, 11.5, false)}</svg>`;
const miniPhiSVG = () => `<svg viewBox="0 0 36 36" aria-hidden="true">${squircle(18, 18, 34, "#4AD6CE")}${iconSpiral(18, 18, 22, "", false)}</svg>`;
const miniSahSVG = () => `<svg viewBox="0 0 36 36" aria-hidden="true">${squircle(18, 18, 34, "#E8BA54")}${iconOrion(18, 18, 9.8, "", false)}</svg>`;
const miniBeltSVG = () => `<svg viewBox="0 0 40 20" aria-hidden="true">${iconBelt(20, 10, 12)}</svg>`;

// ===========================================================================
// DIAGRAM 0: Canonical Sovereign Triad (exact orientation & squircle emblems!)
// ===========================================================================
function triadTriangleSVG() {
  const k = "tri";
  let g = `<svg viewBox="0 0 640 358" role="img" aria-label="The Sovereign Triad: sah Orion apex, ini crystal bottom-left, phi golden spiral bottom-right, pointing outward">${skyFrame(k, 640, 358)}`;
  g += `<polygon points="320,104 166,222 474,222" fill="#E8BA54" fill-opacity="0.03" stroke="#E8BA54" stroke-opacity="0.11" stroke-width="1"/>`;
  g += `<circle cx="320" cy="176" r="34" fill="none" stroke="#E8BA54" stroke-opacity="0.13" stroke-width="1" stroke-dasharray="3 5"/>`;

  // Triangle edges
  g += `<line x1="158" y1="202" x2="226" y2="108" stroke="#E8BA54" stroke-width="1.5" stroke-dasharray="5 3.5" marker-start="url(#ag_${k})" marker-end="url(#ag_${k})"/>`;
  g += `<line x1="482" y1="202" x2="414" y2="108" stroke="#4AD6CE" stroke-width="1.5" marker-start="url(#at_${k})" marker-end="url(#at_${k})"/>`;
  g += `<line x1="258" y1="246" x2="382" y2="246" stroke="#6EE7B7" stroke-width="1.5" marker-end="url(#am_${k})"/>`;

  // Edge annotations
  g += `<text class="dgm" x="180" y="148" text-anchor="end" style="fill:#F2C864;font-size:8.8px">goals vs systems</text>`;
  g += `<text class="dgm" x="180" y="162" text-anchor="end" style="fill:#94A3B8;font-size:8px">13 gates -> sah</text>`;
  g += `<text class="dgm" x="460" y="148" text-anchor="start" style="fill:#67E8F9;font-size:8.8px">queries &amp; harvests</text>`;
  g += `<text class="dgm" x="460" y="162" text-anchor="start" style="fill:#94A3B8;font-size:8px">priors in, fixes back</text>`;
  g += `<text class="dgm" x="320" y="236" text-anchor="middle" style="fill:#86EFAC;font-size:8.2px">distils 13 gates</text>`;

  // Top vertex: sah (uniform 42x42 squircle badge!)
  g += `<rect x="184" y="18" width="272" height="86" rx="10" fill="#111A2C" stroke="#E8BA54" stroke-opacity="0.86" stroke-width="1.4"/>`;
  g += squircle(217, 61, 42, "#E8BA54") + iconOrion(217, 61, 12.5, k, false);
  g += `<text class="dgm" x="250" y="42" style="fill:#F7DC94;font-size:11.5px;font-weight:700">sah</text>`;
  g += `<text class="dgm" x="444" y="41" text-anchor="end" style="fill:#C9A45C;font-size:8.5px">orion | systems</text>`;
  g += `<text class="dg" x="250" y="63" style="font-size:10.5px;fill:#CBD5E1">122 nodes, 356 edges, 62 tensions</text>`;
  g += `<text class="dgm" x="250" y="84" style="fill:#E8BA54;font-size:8.6px">pure-stdlib BM25F · 0 runtime deps</text>`;

  // Center Orion's Belt mark
  g += iconBelt(320, 170, 20);
  g += `<text class="dgm" x="320" y="196" text-anchor="middle" style="fill:#CBD5E1;font-size:8.6px">distill-dont-link</text>`;

  // Bottom-left vertex: ini (uniform 42x42 squircle badge!)
  g += `<rect x="20" y="206" width="234" height="86" rx="10" fill="#101B2B" stroke="#4C8BF5" stroke-opacity="0.86" stroke-width="1.4"/>`;
  g += squircle(53, 249, 42, "#4C8BF5") + iconCrystal(53, 249, 14, false);
  g += `<text class="dgm" x="86" y="230" style="fill:#93C5FD;font-size:11.5px;font-weight:700">ini</text>`;
  g += `<text class="dgm" x="242" y="229" text-anchor="end" style="fill:#60A5FA;font-size:8.5px">crystal | goals</text>`;
  g += `<text class="dg" x="86" y="251" style="font-size:10.5px;fill:#CBD5E1">6 tiers · 882 L · 41 AST</text>`;
  g += `<text class="dgm" x="86" y="272" style="fill:#93C5FD;font-size:8.6px">13/13 gates + --prove</text>`;

  // Bottom-right vertex: phi (uniform 42x42 squircle badge!)
  g += `<rect x="386" y="206" width="234" height="86" rx="10" fill="#0E1F24" stroke="#4AD6CE" stroke-opacity="0.86" stroke-width="1.4"/>`;
  g += squircle(419, 249, 42, "#4AD6CE") + iconSpiral(419, 249, 26, k, false);
  g += `<text class="dgm" x="452" y="230" style="fill:#67E8F9;font-size:11.5px;font-weight:700">phi</text>`;
  g += `<text class="dgm" x="608" y="229" text-anchor="end" style="fill:#4AD6CE;font-size:8.5px">spiral | runtime</text>`;
  g += `<text class="dg" x="452" y="251" style="font-size:10.5px;fill:#CBD5E1">2,803 kernel LOC · 2 deps</text>`;
  g += `<text class="dgm" x="452" y="272" style="fill:#67E8F9;font-size:8.6px">5/8 TB 5.0 #1 tie (-16%)</text>`;

  // Three outward connectors
  g += `<line x1="137" y1="292" x2="137" y2="309" stroke="#4C8BF5" stroke-width="1.4" marker-end="url(#ag_${k})"/>`;
  g += `<line x1="320" y1="256" x2="320" y2="309" stroke="#E8BA54" stroke-width="1.4" marker-end="url(#ag_${k})"/>`;
  g += `<line x1="503" y1="292" x2="503" y2="309" stroke="#4AD6CE" stroke-width="1.4" marker-end="url(#ag_${k})"/>`;

  // Outward work band
  g += `<rect x="20" y="313" width="600" height="31" rx="8" fill="#0D1628" stroke="#E8BA54" stroke-opacity="0.58" stroke-width="1.1"/>`;
  g += `<text class="dgm" x="320" y="332" text-anchor="middle" style="fill:#F7DC94;font-size:9px">OUTWARD WORK: PRODUCTION ML · EVAL PIPELINES · RESEARCH BUILDS · ARCHITECTURE REVIEWS</text>`;
  return g + `</svg>`;
}
const triadTriangleHTML = () => `<div class="tri-cards">
  <div class="tri-card v-ini"><div class="tri-head">${miniIniSVG()}<b>ini · Structure</b></div><div class="sym">Crystal · Goals</div><span>6-tier ladder, 882 L knowledge, 13/13 witness-proven gates.</span></div>
  <div class="tri-card v-phi"><div class="tri-head">${miniPhiSVG()}<b>phi · Runtime</b></div><div class="sym">Spiral · invoke()</div><span>2,803 kernel LOC, 2 deps, 5/8 TB 5.0 #1 tie (-16% USD).</span></div>
  <div class="tri-card v-sah"><div class="tri-head">${miniSahSVG()}<b>sah · Judgement</b></div><div class="sym">Orion · Systems</div><span>122 nodes, 356 edges, 62 tensions, 0 runtime deps.</span></div>
</div><div class="tri-belt">${miniBeltSVG()}<div><b>distill-dont-link</b>Three sovereign repos with zero runtime coupling, pointing outward at real AI engineering work.</div></div>`;

// ===========================================================================
// DIAGRAM 1: Shared Visual Grammar (high-detail canonical squircle emblems)
// ===========================================================================
function visualGrammarSVG() {
  const k = "grm";
  let g = `<svg viewBox="0 0 640 274" role="img" aria-label="Shared visual grammar: Cobalt Crystal for ini, Teal Golden Spiral for phi, Gold Orion Hourglass for sah">${skyFrame(k, 640, 274)}`;
  const cols = [
    { x: 20, fill: "#101B2B", stroke: "#4C8BF5", hi: "#93C5FD", k: "INI · #4C8BF5", t: "Crystal Lattice", sub: "Low-entropy seed & boundary",
      emblem: (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="40" fill="url(#haloC_${k})"/>${iconCrystal(cx, cy, 30, true)}` },
    { x: 224, fill: "#0E1F24", stroke: "#4AD6CE", hi: "#67E8F9", k: "PHI · #4AD6CE", t: "Golden Spiral", sub: "1 recursive REPL primitive",
      emblem: (cx, cy) => iconSpiral(cx, cy, 62, k, true) },
    { x: 428, fill: "#111A2C", stroke: "#E8BA54", hi: "#F7DC94", k: "SAH · #E8BA54", t: "Orion Hourglass", sub: "Constellation & tension chords",
      emblem: (cx, cy) => iconOrion(cx, cy, 25, k, true) }
  ];
  cols.forEach(p => {
    const cx = p.x + 96;
    g += `<rect x="${p.x}" y="20" width="192" height="192" rx="11" fill="${p.fill}" stroke="${p.stroke}" stroke-opacity="0.72" stroke-width="1.3"/>`;
    g += squircle(cx, 80, 92, p.stroke);
    g += p.emblem(cx, 80);
    g += `<text class="dgm" x="${cx}" y="148" text-anchor="middle" style="fill:${p.hi};font-size:9.2px">${p.k}</text>`;
    g += `<text class="dgb" x="${cx}" y="169" text-anchor="middle" style="font-size:14.5px;fill:#F1F5F9">${p.t}</text>`;
    g += `<text class="dg" x="${cx}" y="191" text-anchor="middle" style="font-size:10.5px;fill:#94A3B8">${p.sub}</text>`;
  });
  g += `<rect x="20" y="224" width="600" height="34" rx="8" fill="#0D1628" stroke="#23324D" stroke-width="1.1"/>`;
  g += iconBelt(56, 241, 14);
  g += `<text class="dgm" x="336" y="245" text-anchor="middle" style="fill:#CBD5E1;font-size:8.6px">SHARED CANVAS: CELESTIAL SLATE · ORION'S BELT MARK · 0 CROSS-REPO ASSET LINKS</text>`;
  return g + `</svg>`;
}
const visualGrammarHTML = () => `<div class="tri-cards">
  <div class="tri-card v-ini"><div class="tri-head">${miniIniSVG()}<b>ini · #4C8BF5</b></div><div class="sym">Crystal Lattice</div><span>Faceted cobalt crystal: entropy-decreasing seed and deterministic boundary.</span></div>
  <div class="tri-card v-phi"><div class="tri-head">${miniPhiSVG()}<b>phi · #4AD6CE</b></div><div class="sym">Golden Spiral</div><span>Fibonacci golden spiral: recursive invocation from one minimal primitive.</span></div>
  <div class="tri-card v-sah"><div class="tri-head">${miniSahSVG()}<b>sah · #E8BA54</b></div><div class="sym">Orion Hourglass</div><span>Seven-star tilted Orion: traversable judgements, Orion's Belt, held tensions.</span></div>
</div>`;

// ===========================================================================
// DIAGRAM 2: Separation of Clocks (uniform 34x34 squircle icons on ALL 4 rows!)
// ===========================================================================
function goalsVsSystemsSVG() {
  const k = "clk";
  let g = `<svg viewBox="0 0 640 284" role="img" aria-label="Separation of clocks: Goals (ini), Runtime (phi), and Systems (sah) vs a coupled monolith">${skyFrame(k, 640, 284)}`;
  g += `<rect x="20" y="20" width="600" height="58" rx="10" fill="#191219" stroke="#E07058" stroke-opacity="0.72" stroke-width="1.3"/>`;
  g += squircle(49, 49, 34, "#F87171");
  g += `<g><line x1="43" y1="43" x2="55" y2="55" stroke="#F87171" stroke-width="1.8" stroke-linecap="round"/><line x1="55" y1="43" x2="43" y2="55" stroke="#F87171" stroke-width="1.8" stroke-linecap="round"/></g>`;
  g += `<text class="dgm" x="78" y="40" style="fill:#F87171;font-size:9.2px">MONOLITH FAILURE MODE · ONE CLOCK FOR THREE JOBS</text>`;
  g += `<text class="dg" x="78" y="61" style="font-size:11px;fill:#CBD5E1">Coupling standards, runtime, and priors forces one cadence and drags bloat everywhere.</text>`;

  const rows = [
    { accent: "#4C8BF5", icon: (cx, cy) => iconCrystal(cx, cy, 11.5, false), fill: "#101B2B", hi: "#93C5FD",
      tag: "INI · GOALS", clock: "Bounded episodes", desc: "Target, checkable loss, kill date; closes cleanly when 13 gates pass." },
    { accent: "#4AD6CE", icon: (cx, cy) => iconSpiral(cx, cy, 22, k, false), fill: "#0E1F24", hi: "#67E8F9",
      tag: "PHI · RUNTIME", clock: "Frozen folds", desc: "Changes ship only after beating unseen evals or get reverted in public." },
    { accent: "#E8BA54", icon: (cx, cy) => iconOrion(cx, cy, 10, k, false), fill: "#111A2C", hi: "#F7DC94",
      tag: "SAH · SYSTEMS", clock: "Compounding graph", desc: "Never finishes; accumulates dated units, When not bounds, held tensions." }
  ];
  rows.forEach((r, i) => {
    const y = 92 + i * 58;
    g += `<rect x="20" y="${y}" width="600" height="50" rx="10" fill="${r.fill}" stroke="${r.accent}" stroke-opacity="0.78" stroke-width="1.3"/>`;
    g += squircle(49, y + 25, 34, r.accent) + r.icon(49, y + 25);
    g += `<text class="dgm" x="78" y="${y + 20}" style="fill:${r.hi};font-size:9.2px">${r.tag}</text>`;
    g += `<text class="dgb" x="196" y="${y + 21}" style="font-size:13.5px;fill:#F1F5F9">${r.clock}</text>`;
    g += `<text class="dg" x="78" y="${y + 39}" style="font-size:10.8px;fill:#CBD5E1">${r.desc}</text>`;
  });
  return g + `</svg>`;
}
const goalsVsSystemsHTML = () => `<div class="flow-list">
  <div class="flow-row f-rust"><div class="dir">Failure mode · Coupled monolith</div><div class="ans">One clock for three jobs</div><div class="how">Merging standards, runtime code, and personal priors couples unrelated change rates and drags dependencies into every project.</div></div>
  <div class="flow-row f-ini"><div class="dir">ini · Goals (Scott Adams)</div><div class="ans">Bounded episodes with checkable loss</div><div class="how">Target, threshold, kill date. A goal closes once 13 witness-proven gates turn green.</div></div>
  <div class="flow-row f-phi"><div class="dir">phi · Runtime</div><div class="ans">Fast empirical benchmark cadence</div><div class="how">Changes ship only after beating frozen folds (R8-J, Terminal-Bench 5.0) or get reverted in public.</div></div>
  <div class="flow-row f-sah"><div class="dir">sah · Systems</div><div class="ans">Unbounded evolutionary metabolism</div><div class="how">Never finishes: accumulates dated judgements, When not boundaries, and held tensions across years.</div></div>
</div>`;

// ===========================================================================
// DIAGRAM 3: ini Crystal Seed Lattice (echoing ini-banner.svg + ini-icon.svg)
// ===========================================================================
function iniCrystalSVG() {
  const k = "cry";
  let g = `<svg viewBox="0 0 640 264" role="img" aria-label="ini crystal seed transforming high-entropy generation into an ordered lattice">${skyFrame(k, 640, 264)}`;
  g += `<rect x="20" y="20" width="166" height="176" rx="10" fill="#17121A" stroke="#F87171" stroke-opacity="0.52" stroke-width="1.2"/>`;
  g += `<text class="dgm" x="103" y="40" text-anchor="middle" style="fill:#F87171;font-size:9px">RAW GENERATION</text>`;
  const pts = [[46,72],[86,62],[138,80],[58,112],[112,96],[152,122],[74,146],[126,142],[98,124],[48,140]];
  [[0,1],[1,4],[2,5],[3,8],[4,7],[6,9]].forEach(([a, b]) => {
    g += `<line x1="${pts[a][0]}" y1="${pts[a][1]}" x2="${pts[b][0]}" y2="${pts[b][1]}" stroke="#F87171" stroke-opacity="0.28" stroke-width="1" stroke-dasharray="3 3"/>`;
  });
  pts.forEach(([px, py], i) => { g += `<circle cx="${px}" cy="${py}" r="${i % 3 === 0 ? 3.5 : 2.7}" fill="#F87171" opacity="0.84"/>`; });
  g += `<text class="dgm" x="103" y="180" text-anchor="middle" style="fill:#94A3B8;font-size:8.4px">high entropy · silent drift</text>`;

  g += `<line x1="190" y1="108" x2="218" y2="108" stroke="#4C8BF5" stroke-width="1.6" marker-end="url(#ac_${k})"/>`;

  g += `<rect x="224" y="20" width="192" height="176" rx="10" fill="#101B2B" stroke="#4C8BF5" stroke-opacity="0.88" stroke-width="1.5"/>`;
  g += `<text class="dgm" x="320" y="40" text-anchor="middle" style="fill:#93C5FD;font-size:9px">INI CRYSTAL SEED</text>`;
  g += `<circle cx="320" cy="108" r="54" fill="url(#haloC_${k})"/>`;
  g += iconCrystal(320, 108, 42, true);
  g += `<text class="dgm" x="320" y="180" text-anchor="middle" style="fill:#93C5FD;font-size:8.4px">6 tiers · 882 L · 8 skills</text>`;

  g += `<line x1="420" y1="108" x2="448" y2="108" stroke="#4AD6CE" stroke-width="1.6" marker-end="url(#at_${k})"/>`;

  g += `<rect x="454" y="20" width="166" height="176" rx="10" fill="#0E1F24" stroke="#4AD6CE" stroke-opacity="0.72" stroke-width="1.2"/>`;
  g += `<text class="dgm" x="537" y="40" text-anchor="middle" style="fill:#67E8F9;font-size:9px">ORDERED LATTICE</text>`;
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      const gx = 497 + c * 40, gy = 74 + r * 34;
      if (c < 2) g += `<line x1="${gx}" y1="${gy}" x2="${gx + 40}" y2="${gy}" stroke="#4AD6CE" stroke-opacity="0.45" stroke-width="1.2"/>`;
      if (r < 2) g += `<line x1="${gx}" y1="${gy}" x2="${gx}" y2="${gy + 34}" stroke="#4AD6CE" stroke-opacity="0.45" stroke-width="1.2"/>`;
      if (c < 2 && r < 2) g += `<line x1="${gx}" y1="${gy}" x2="${gx + 40}" y2="${gy + 34}" stroke="#6EE7B7" stroke-opacity="0.18" stroke-width="0.9"/>`;
      g += `<circle cx="${gx}" cy="${gy}" r="3.8" fill="#0C1322" stroke="${(r + c) % 2 === 0 ? "#4AD6CE" : "#6EE7B7"}" stroke-width="1.8"/>`;
    }
  }
  g += `<text class="dgm" x="537" y="180" text-anchor="middle" style="fill:#94A3B8;font-size:8.4px">41 AST · 13/13 gates</text>`;

  g += `<rect x="20" y="208" width="600" height="36" rx="8" fill="#0D1628" stroke="#23324D" stroke-width="1.1"/>`;
  g += `<text class="dgm" x="320" y="230" text-anchor="middle" style="fill:#CBD5E1;font-size:8.8px">STEERING LADDER: objective &gt; foundation &gt; domain &gt; code-standard &gt; gates &amp; tests &gt; implementation</text>`;
  return g + `</svg>`;
}
const iniCrystalHTML = () => `<ul class="tier-list">
  <li class="top"><b>TIER 1</b><span>objective.md</span><em>claim, checkable loss, kill date</em></li>
  <li class="top"><b>TIER 2</b><span>foundation.md</span><em>principles, rhythm, 4 lenses</em></li>
  <li><b>TIER 3</b><span>domain.md</span><em>41 AST entities, 5 pkgs, 7 edges</em></li>
  <li><b>TIER 4</b><span>code-standard.md</span><em>PILE &lt;= 6, C901 &lt;= 6, thin CLI</em></li>
  <li><b>TIER 5</b><span>ci/ gates &amp; tests</span><em>13/13 gates + --prove, 19 tests</em></li>
  <li><b>TIER 6</b><span>implementation</span><em>lowest authority, yields upward</em></li>
</ul>`;

// ===========================================================================
// DIAGRAM 4: phi Three-Vertex Harness Bet + Canonical Golden Spiral Kernel
// ===========================================================================
function phiPrimitiveSVG() {
  const k = "phi";
  let g = `<svg viewBox="0 0 640 268" role="img" aria-label="phi three-vertex harness bet collapsing into one recursive Python REPL primitive">${skyFrame(k, 640, 268)}`;
  // Vertex 1: Statistical (top-right wave badge)
  g += `<rect x="20" y="20" width="190" height="114" rx="10" fill="#101B2B" stroke="#4C8BF5" stroke-opacity="0.72" stroke-width="1.3"/>`;
  g += `<g><rect x="178" y="28" width="22" height="22" rx="6" fill="#0B111E" stroke="#4C8BF5" stroke-opacity="0.45" stroke-width="0.9"/><path d="M182 40 Q185.5 33 189 40 T196 40" fill="none" stroke="#93C5FD" stroke-width="1.5" stroke-linecap="round"/></g>`;
  g += `<text class="dgm" x="32" y="40" style="fill:#93C5FD;font-size:9px">1. STATISTICAL</text>`;
  g += `<text class="dgb" x="32" y="60" style="font-size:14px;fill:#F1F5F9">LLM Reasoning</text>`;
  g += `<text class="dg" x="32" y="82" style="font-size:10.8px;fill:#CBD5E1">Native python(code) tool</text>`;
  g += `<text class="dg" x="32" y="98" style="font-size:10.8px;fill:#CBD5E1">+ reasoning_content replay</text>`;
  g += `<text class="dgm" x="32" y="120" style="fill:#94A3B8;font-size:8.6px">5 HTTP + 4 CLI backends</text>`;

  // Vertex 2: Symbolic (top-right REPL >_ badge)
  g += `<rect x="225" y="20" width="190" height="114" rx="10" fill="#0E1F24" stroke="#4AD6CE" stroke-opacity="0.88" stroke-width="1.4"/>`;
  g += `<g><rect x="383" y="28" width="22" height="22" rx="6" fill="#0B111E" stroke="#4AD6CE" stroke-opacity="0.55" stroke-width="0.9"/><polyline points="388,35 392,39 388,43" fill="none" stroke="#67E8F9" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><line x1="394" y1="43" x2="400" y2="43" stroke="#67E8F9" stroke-width="1.5" stroke-linecap="round"/></g>`;
  g += `<text class="dgm" x="237" y="40" style="fill:#67E8F9;font-size:9px">2. SYMBOLIC</text>`;
  g += `<text class="dgb" x="237" y="60" style="font-size:14px;fill:#F1F5F9">Isolated REPL</text>`;
  g += `<text class="dg" x="237" y="82" style="font-size:10.8px;fill:#CBD5E1">/dev/null stdio subprocess</text>`;
  g += `<text class="dg" x="237" y="98" style="font-size:10.8px;fill:#CBD5E1">Error-tail guard (c17)</text>`;
  g += `<text class="dgm" x="237" y="120" style="fill:#4AD6CE;font-size:8.6px">13/13 gates · 66 tests</text>`;

  // Vertex 3: Metacognition (top-right DAG badge)
  g += `<rect x="430" y="20" width="190" height="114" rx="10" fill="#111A2C" stroke="#E8BA54" stroke-opacity="0.78" stroke-width="1.3"/>`;
  g += `<g><rect x="588" y="28" width="22" height="22" rx="6" fill="#0B111E" stroke="#E8BA54" stroke-opacity="0.50" stroke-width="0.9"/><line x1="594" y1="35" x2="604" y2="39" stroke="#E8BA54" stroke-width="1.1"/><line x1="594" y1="43" x2="604" y2="39" stroke="#E8BA54" stroke-width="1.1"/><circle cx="594" cy="35" r="2" fill="#F7DC94"/><circle cx="594" cy="43" r="2" fill="#F7DC94"/><circle cx="604" cy="39" r="2.2" fill="#4AD6CE"/></g>`;
  g += `<text class="dgm" x="442" y="40" style="fill:#F7DC94;font-size:9px">3. METACOGNITION</text>`;
  g += `<text class="dgb" x="442" y="60" style="font-size:14px;fill:#F1F5F9">Graph &amp; Hooks</text>`;
  g += `<text class="dg" x="442" y="82" style="font-size:10.8px;fill:#CBD5E1">Acyclic ExecutionGraph</text>`;
  g += `<text class="dg" x="442" y="98" style="font-size:10.8px;fill:#CBD5E1">Hook | Hook algebra</text>`;
  g += `<text class="dgm" x="442" y="120" style="fill:#E8BA54;font-size:8.6px">stop_reason + status_line</text>`;

  g += `<line x1="115" y1="134" x2="115" y2="158" stroke="#4C8BF5" stroke-width="1.4" marker-end="url(#ac_${k})"/>`;
  g += `<line x1="320" y1="134" x2="320" y2="158" stroke="#4AD6CE" stroke-width="1.4" marker-end="url(#at_${k})"/>`;
  g += `<line x1="525" y1="134" x2="525" y2="158" stroke="#E8BA54" stroke-width="1.4" marker-end="url(#ag_${k})"/>`;

  // Bottom kernel bar with framed Golden Spiral squircle
  g += `<rect x="20" y="164" width="600" height="84" rx="10" fill="#0E1F24" stroke="#4AD6CE" stroke-opacity="0.85" stroke-width="1.4"/>`;
  g += squircle(68, 206, 62, "#4AD6CE") + iconSpiral(68, 206, 46, k, true);
  g += `<text class="dgm" x="116" y="187" style="fill:#67E8F9;font-size:9px">ONE RECURSIVE PRIMITIVE (2,803 KERNEL LOC · 2 DEPS: PYDANTIC, RICH)</text>`;
  g += `<text class="dgb" x="116" y="210" style="font-size:14px;fill:#F1F5F9">invoke(task, *, model, effort, **inputs) -&gt; delegate / swarm</text>`;
  g += `<text class="dgm" x="116" y="232" style="fill:#94A3B8;font-size:8.6px">Chollet ARC-AGI framing: symbolic verification grounds fluid reasoning in code</text>`;
  return g + `</svg>`;
}
const phiPrimitiveHTML = () => `<div class="flow-list">
  <div class="flow-row f-ini"><div class="dir">Vertex 1 · Statistical</div><div class="ans">LLM reasoning + wire parity</div><div class="how">Native python(code) tool with reasoning_content replay across 5 HTTP and 4 official CLI backends.</div></div>
  <div class="flow-row f-phi"><div class="dir">Vertex 2 · Symbolic</div><div class="ans">Isolated subprocess REPL + error-tail guard</div><div class="how">Fresh process with /dev/null stdio, c17 symbolic error-tail guard, 13 witness-proven gates, 66 tests.</div></div>
  <div class="flow-row f-sah"><div class="dir">Vertex 3 · Metacognition</div><div class="ans">Acyclic ExecutionGraph + Hook | Hook</div><div class="how">Stage-qualified (turn, step) DAG, deterministic stop_reason, inline status_line, and composable Hook algebra.</div></div>
</div>`;

// ===========================================================================
// DIAGRAM 5: sah Orion Constellation (exact 7-star tilted Sah geometry!)
// ===========================================================================
function sahOrionSVG() {
  const k = "sah";
  let g = `<svg viewBox="0 0 640 264" role="img" aria-label="sah Orion constellation: 122 nodes, 356 typed edges, 62 held tensions, deterministic BM25F walk">${skyFrame(k, 640, 264)}`;
  g += `<rect x="20" y="20" width="204" height="176" rx="10" fill="#111A2C" stroke="#E8BA54" stroke-opacity="0.78" stroke-width="1.3"/>`;
  g += `<text class="dgm" x="122" y="40" text-anchor="middle" style="fill:#F7DC94;font-size:9px">SAH / ORION GRAPH</text>`;
  g += iconOrion(122, 108, 42, k, true);
  g += `<text class="dgm" x="122" y="180" text-anchor="middle" style="fill:#E8BA54;font-size:8.4px">walk path · dashed tensions</text>`;

  g += `<rect x="236" y="20" width="384" height="176" rx="10" fill="#0F172A" stroke="#23324D" stroke-width="1.2"/>`;
  g += `<text class="dgm" x="252" y="40" style="fill:#F7DC94;font-size:9px">CLOSED SCHEMA · 0 RUNTIME DEPS</text>`;
  [
    ["122 nodes", "45 principles, 32 verdicts, 22 works, 14 people, 9 systems"],
    ["356 edges", "121 refines, 105 instantiates, 62 tensions, 56 grounds"],
    ["Bounds", "Claim, Why, When not, Bearing, Recall, Sources"],
    ["Walk", "6-field BM25F + hop decay; honest miss over embeddings"],
    ["Proof", "15 graph gates (sah check) + 13 code gates + 88 tests"]
  ].forEach(([lbl, v], i) => {
    const y = 66 + i * 25;
    g += `<text class="dgm" x="252" y="${y}" style="fill:#F1F5F9;font-size:9px">${lbl}</text>`;
    g += `<text class="dg" x="320" y="${y}" style="font-size:10px;fill:#CBD5E1">${v}</text>`;
  });

  g += `<rect x="20" y="208" width="600" height="36" rx="8" fill="#0D1628" stroke="#E8BA54" stroke-opacity="0.52" stroke-width="1.1"/>`;
  g += `<text class="dgm" x="320" y="230" text-anchor="middle" style="fill:#F7DC94;font-size:8.8px">CARDINALITY: 50/50 UNIQUE BRIEFS (--budget 4000) · 1.51e14 WALK SETS · 5.05e20 WALKS</text>`;
  return g + `</svg>`;
}
const sahOrionHTML = () => `<div class="flow-list">
  <div class="flow-row f-sah"><div class="dir">122 atomic units · 12 themes</div><div class="ans">Closed node and relation vocabularies</div><div class="how">45 principles, 32 verdicts, 22 works, 14 people, 9 systems; 356 typed assertion edges including 62 held tensions.</div></div>
  <div class="flow-row f-phi"><div class="dir">Deterministic BM25F walk</div><div class="ans">Pure stdlib, 0 runtime dependencies</div><div class="how">50/50 unique briefs at --budget 4000; structural ceiling 1.51e14 walk sets and 5.05e20 ordered rankings; honest misses when outside scope.</div></div>
  <div class="flow-row f-ini"><div class="dir">Two-layer proof</div><div class="ans">15 graph gates + 13 code gates</div><div class="how">sah check enforces schema, provenance, and boundary hygiene alongside 13 ini-distilled code gates and 88 pytest tests.</div></div>
</div>`;

// ===========================================================================
// DIAGRAM 6: Six Directed Semantic Flows (unified celestial sky + vertex dots!)
// ===========================================================================
function sixEdgesSVG() {
  const k = "flw";
  let g = `<svg viewBox="0 0 640 296" role="img" aria-label="Six directed semantic distillation flows across ini, phi, and sah">${skyFrame(k, 640, 296)}`;
  g += iconBelt(48, 32, 12);
  g += `<text class="dgm" x="76" y="36" style="fill:#F7DC94;font-size:9px">DISTILL-DONT-LINK · 6 DIRECTED SEMANTIC FLOWS · 0 PACKAGE IMPORTS</text>`;

  const flows = [
    ["INI", "#4C8BF5", "PHI", "#4AD6CE", `ac_${k}`, "13 witness-proven gates, AST domain map, code standard"],
    ["PHI", "#4AD6CE", "INI", "#4C8BF5", `at_${k}`, "Harvested 3-family critic rules & multi-model routing"],
    ["SAH", "#E8BA54", "PHI", "#4AD6CE", `ag_${k}`, "gates-must-fail, score-travels-with-its-scope, OOF discipline"],
    ["PHI", "#4AD6CE", "SAH", "#E8BA54", `at_${k}`, "4 BM25 retrieval fixes & new recall keys from live audits"],
    ["INI", "#4C8BF5", "SAH", "#E8BA54", `ac_${k}`, "Typed ci/ harness (13 gates), code standard, 88 pytest tests"],
    ["SAH", "#E8BA54", "INI", "#4C8BF5", `ar_${k}`, "Scott Adams systems-over-goals lens, explicit ini tensions sah"]
  ];
  flows.forEach(([src, sc, dst, dc, mk, txt], i) => {
    const y = 50 + i * 39;
    g += `<rect x="20" y="${y}" width="128" height="31" rx="8" fill="#101829" stroke="${sc}" stroke-opacity="0.72" stroke-width="1.2"/>`;
    g += `<circle cx="34" cy="${y + 15.5}" r="3.2" fill="${sc}"/>`;
    g += `<text class="dgm" x="44" y="${y + 19}" style="fill:#F1F5F9;font-size:9px">${src} -&gt; ${dst}</text>`;
    g += `<circle cx="134" cy="${y + 15.5}" r="3.2" fill="${dc}"/>`;
    g += `<line x1="152" y1="${y + 15.5}" x2="176" y2="${y + 15.5}" stroke="${sc}" stroke-width="1.4" marker-end="url(#${mk})"/>`;
    g += `<rect x="182" y="${y}" width="438" height="31" rx="8" fill="#0E1525" stroke="#23324D" stroke-width="1"/>`;
    g += `<text class="dg" x="196" y="${y + 19}" style="font-size:11px;fill:#CBD5E1">${txt}</text>`;
  });
  return g + `</svg>`;
}
const sixEdgesHTML = () => `<div class="flow-list">
  <div class="flow-row f-ini"><div class="dir">ini -&gt; phi</div><div class="how">13 witness-proven gates, AST domain map, and typed module boundaries.</div></div>
  <div class="flow-row f-phi"><div class="dir">phi -&gt; ini</div><div class="how">Harvested cross-family review protocol, model routing, and round hygiene.</div></div>
  <div class="flow-row f-sah"><div class="dir">sah -&gt; phi</div><div class="how">Priors and tensions (gates-must-fail, score-travels-with-its-scope, unseen folds).</div></div>
  <div class="flow-row f-phi"><div class="dir">phi -&gt; sah</div><div class="how">Four BM25 retrieval fixes and missing recall keys caught during live harness reviews.</div></div>
  <div class="flow-row f-ini"><div class="dir">ini -&gt; sah</div><div class="how">Distilled ci/ code harness (13 gates), typed modules, and 88 pytest tests.</div></div>
  <div class="flow-row f-rust"><div class="dir">sah -&gt; ini</div><div class="how">Scott Adams systems-over-goals lens and explicit ini tensions sah boundary.</div></div>
</div>`;

// ===========================================================================
// DIAGRAM 7: ini Proof : 13 Witness-Proven Gates Lattice (ini-gates tile!)
// ===========================================================================
function iniGatesSVG() {
  const k = "gat";
  let g = `<svg viewBox="0 0 640 250" role="img" aria-label="Thirteen witness-proven gates across four bands plus --prove red witness">${skyFrame(k, 640, 250)}`;
  // Header strip with crystal squircle
  g += squircle(40, 38, 30, "#4C8BF5") + iconCrystal(40, 38, 10, false);
  g += `<text class="dgm" x="66" y="34" style="fill:#93C5FD;font-size:9.2px">INI CI LATTICE · 13 DETERMINISTIC GATES (1,764 LOC)</text>`;
  g += `<text class="dgm" x="66" y="49" style="fill:#94A3B8;font-size:8.4px">distilled independently into ini (19 tests), phi (66), and sah (88)</text>`;

  const bands = [
    ["STATIC (5)", "#4C8BF5", "lint (ruff check/fmt) · annotations · types (ty) · duplication · deadcode"],
    ["STRUCTURE (2)", "#4AD6CE", "shape (PILE <= 6 free fns, caps) · complexity (C901 <= 6)"],
    ["CONTRACT (4)", "#6EE7B7", "docs · surface · domain (41 AST DAG) · harness (120/150/160 L)"],
    ["BEHAVIOUR (2)", "#E8BA54", "behaviour (public-surface pytest) · crap (<= 8); pre-push runs all 13"]
  ];
  bands.forEach(([lbl, col, desc], i) => {
    const y = 64 + i * 34;
    g += `<rect x="20" y="${y}" width="128" height="27" rx="7" fill="#101B2B" stroke="${col}" stroke-opacity="0.72" stroke-width="1.1"/>`;
    g += `<text class="dgm" x="84" y="${y + 17}" text-anchor="middle" style="fill:${col};font-size:8.6px">${lbl}</text>`;
    g += `<rect x="156" y="${y}" width="464" height="27" rx="7" fill="#0E1525" stroke="#23324D" stroke-width="1"/>`;
    g += `<text class="dg" x="170" y="${y + 17}" style="font-size:10.8px;fill:#CBD5E1">${desc}</text>`;
  });

  // Bottom red-witness proof bar
  g += `<rect x="20" y="204" width="600" height="30" rx="8" fill="#17121A" stroke="#6EE7B7" stroke-opacity="0.62" stroke-width="1.2"/>`;
  g += `<circle cx="38" cy="219" r="4" fill="#F87171"/>`;
  g += `<text class="dgm" x="52" y="222" style="fill:#F87171;font-size:8.8px">--prove:</text>`;
  g += `<text class="dgm" x="110" y="222" style="fill:#6EE7B7;font-size:8.8px">13/13 SYNTHETIC FAULTS REJECTED RED BEFORE GREEN TRUST (17 DEC 2026)</text>`;
  return g + `</svg>`;
}
const iniGatesHTML = () => `<div class="flow-list">
  <div class="flow-row f-ini"><div class="dir">Static &amp; types (5)</div><div class="how">lint (ruff check + format), annotations, types (ty), duplication (pylint), deadcode (vulture).</div></div>
  <div class="flow-row f-phi"><div class="dir">Structure (2)</div><div class="how">shape (PILE &lt;= 6 free functions, size caps) and complexity (C901 &lt;= 6).</div></div>
  <div class="flow-row f-ini"><div class="dir">Contract (4)</div><div class="how">docs, surface, domain (41 AST entities, 5 pkgs, 7 edges), harness (120/150/160 L budgets).</div></div>
  <div class="flow-row f-sah"><div class="dir">Behaviour (2) + --prove</div><div class="how">behaviour (public-surface pytest: 19 ini / 66 phi / 88 sah) and crap (&lt;= 8); .githooks/pre-push runs all 13; --prove rejected 13/13 synthetic faults red.</div></div>
</div>`;

// ===========================================================================
// DIAGRAM 8: sah Proof : Combinatorial Walk Scale (log10 ladder, sah-hash tile!)
// ===========================================================================
function sahScaleSVG() {
  const k = "scl";
  let g = `<svg viewBox="0 0 640 250" role="img" aria-label="sah log-scale combinatorial expansion from 122 curated nodes to 5.05e20 ordered walks">${skyFrame(k, 640, 250)}`;
  g += squircle(40, 38, 30, "#E8BA54") + iconOrion(40, 38, 9, k, false);
  g += `<text class="dgm" x="66" y="34" style="fill:#F7DC94;font-size:9.2px">COMBINATORIAL SURFACE (LOG10 SCALE · PURE STDLIB BM25F)</text>`;
  g += `<text class="dgm" x="66" y="49" style="fill:#94A3B8;font-size:8.4px">small curated graph on disk -> vast inspectable walk cardinality</text>`;

  // Log10 scale bars (max log10(5.05e20) = 20.70 -> bar area x=166..448, w=282)
  const rows = [
    ["122 atomic units", 2.09, "#4C8BF5", "122 nodes · 12 themes"],
    ["356 typed edges", 2.55, "#60A5FA", "356 edges (62 tensions)"],
    ["3-word BM25 walks", 6.80, "#4AD6CE", "6.38e6 Chao1 [2.76e6, 1.47e7]"],
    ["walk node sets", 14.18, "#E8BA54", "1.51e14 sets (1 <= k <= 10)"],
    ["ordered rankings", 20.70, "#F7DC94", "5.05e20 ordered walks"]
  ];
  rows.forEach(([lbl, lg, col, val], i) => {
    const y = 64 + i * 27;
    const bw = Math.max(12, Math.round((lg / 20.70) * 282));
    g += `<text class="dgm" x="158" y="${y + 14}" text-anchor="end" style="fill:#CBD5E1;font-size:8.8px">${lbl}</text>`;
    g += `<rect x="166" y="${y + 3}" width="282" height="14" rx="4" fill="#0F172A" stroke="#1E2C44" stroke-width="0.9"/>`;
    g += `<rect x="166" y="${y + 3}" width="${bw}" height="14" rx="4" fill="${col}" fill-opacity="0.86"/>`;
    g += `<text class="dgm" x="456" y="${y + 14}" style="fill:${col};font-size:8.6px">${val}</text>`;
  });

  g += `<rect x="20" y="204" width="600" height="30" rx="8" fill="#0D1628" stroke="#E8BA54" stroke-opacity="0.55" stroke-width="1.1"/>`;
  g += `<text class="dgm" x="320" y="222" text-anchor="middle" style="fill:#F7DC94;font-size:8.8px">LIVE PROBE: 50/50 UNIQUE BRIEFS (--budget 4000) · 15 GRAPH + 13 CODE GATES · 88 TESTS</text>`;
  return g + `</svg>`;
}
const sahScaleHTML = () => `<div class="flow-list">
  <div class="flow-row f-ini"><div class="dir">On disk</div><div class="how">122 atomic units across 12 themes, 356 typed edges (62 tensions), 0 runtime deps.</div></div>
  <div class="flow-row f-phi"><div class="dir">Live BM25F probes</div><div class="how">50/50 unique briefs at --budget 4000; 6.38e6 Chao1 3-word walks (95% CI [2.76e6, 1.47e7]).</div></div>
  <div class="flow-row f-sah"><div class="dir">Structural ceiling</div><div class="how">1.51e14 unordered walk sets and 5.05e20 ordered rankings (1 &lt;= k &lt;= 10); 15 graph + 13 code gates, 88 tests.</div></div>
</div>`;
