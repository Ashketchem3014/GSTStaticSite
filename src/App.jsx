import { useState, useEffect } from "react";

const EMAILJS_SERVICE_ID  = "service_eijpj0l";
const EMAILJS_TEMPLATE_ID = "template_nik73gs";
const EMAILJS_PUBLIC_KEY  = "hYlxLsV46cSaSBhaS";
const RECIPIENT_EMAIL     = "vijee1999@gmail.com";

// ─── SVG Illustrations ────────────────────────────────────────────────────────

const IllustrationAuditDesk = () => (
  <svg viewBox="0 0 500 340" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
    <rect width="500" height="340" fill="#111"/>
    {/* Desk surface */}
    <rect x="40" y="220" width="420" height="12" rx="2" fill="#1E1E1E"/>
    <rect x="60" y="232" width="8" height="80" fill="#181818"/>
    <rect x="432" y="232" width="8" height="80" fill="#181818"/>
    {/* Monitor */}
    <rect x="170" y="100" width="160" height="110" rx="4" fill="#1A1A1A" stroke="#2A2A2A" strokeWidth="1.5"/>
    <rect x="178" y="108" width="144" height="90" rx="2" fill="#0D0D0D"/>
    {/* Screen content - chart bars */}
    <rect x="192" y="165" width="14" height="25" fill="#C9A84C" opacity="0.7"/>
    <rect x="212" y="150" width="14" height="40" fill="#C9A84C" opacity="0.9"/>
    <rect x="232" y="158" width="14" height="32" fill="#C9A84C" opacity="0.7"/>
    <rect x="252" y="143" width="14" height="47" fill="#C9A84C"/>
    <rect x="272" y="155" width="14" height="35" fill="#C9A84C" opacity="0.8"/>
    {/* Grid lines on screen */}
    <line x1="186" y1="190" x2="314" y2="190" stroke="#222" strokeWidth="1"/>
    <line x1="186" y1="175" x2="314" y2="175" stroke="#222" strokeWidth="1"/>
    <line x1="186" y1="160" x2="314" y2="160" stroke="#222" strokeWidth="1"/>
    {/* Monitor stand */}
    <rect x="240" y="210" width="20" height="12" fill="#1A1A1A"/>
    <rect x="225" y="220" width="50" height="4" rx="2" fill="#1A1A1A"/>
    {/* Laptop left */}
    <rect x="60" y="165" width="95" height="56" rx="3" fill="#1E1E1E" stroke="#2A2A2A" strokeWidth="1"/>
    <rect x="66" y="170" width="83" height="46" rx="1" fill="#0D0D0D"/>
    {/* Laptop screen - text lines */}
    <rect x="72" y="177" width="50" height="3" rx="1" fill="#C9A84C" opacity="0.6"/>
    <rect x="72" y="184" width="70" height="2" rx="1" fill="#333"/>
    <rect x="72" y="190" width="60" height="2" rx="1" fill="#333"/>
    <rect x="72" y="196" width="65" height="2" rx="1" fill="#333"/>
    <rect x="72" y="202" width="45" height="2" rx="1" fill="#333"/>
    <rect x="60" y="220" width="95" height="5" rx="1" fill="#1A1A1A"/>
    {/* Documents stack right */}
    <rect x="360" y="180" width="80" height="40" rx="2" fill="#F7F6F3" opacity="0.08"/>
    <rect x="355" y="175" width="80" height="40" rx="2" fill="#F7F6F3" opacity="0.06"/>
    <rect x="350" y="170" width="80" height="50" rx="2" fill="#1E1E1E" stroke="#2D2D2D" strokeWidth="1"/>
    <rect x="358" y="178" width="40" height="3" rx="1" fill="#C9A84C" opacity="0.7"/>
    <rect x="358" y="185" width="60" height="2" rx="1" fill="#333"/>
    <rect x="358" y="191" width="55" height="2" rx="1" fill="#333"/>
    <rect x="358" y="197" width="50" height="2" rx="1" fill="#333"/>
    <rect x="358" y="203" width="58" height="2" rx="1" fill="#333"/>
    <rect x="358" y="209" width="35" height="2" rx="1" fill="#C9A84C" opacity="0.4"/>
    {/* Pen */}
    <rect x="415" y="195" width="4" height="30" rx="2" transform="rotate(-15 415 195)" fill="#C9A84C" opacity="0.8"/>
    {/* Coffee cup */}
    <rect x="125" y="195" width="22" height="26" rx="3" fill="#1E1E1E" stroke="#2A2A2A" strokeWidth="1"/>
    <ellipse cx="136" cy="195" rx="11" ry="3" fill="#2A2A2A"/>
    <path d="M147 203 Q155 206 147 212" stroke="#2A2A2A" strokeWidth="2" fill="none"/>
    {/* Decorative light ray */}
    <circle cx="420" cy="60" r="60" fill="url(#glow)" opacity="0.15"/>
    <defs>
      <radialGradient id="glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#C9A84C"/>
        <stop offset="100%" stopColor="transparent"/>
      </radialGradient>
    </defs>
    {/* Subtle text label */}
    <text x="250" y="310" textAnchor="middle" fill="#2A2A2A" fontSize="11" fontFamily="DM Sans, sans-serif" letterSpacing="3">AUDIT WORKSTATION</text>
  </svg>
);

const IllustrationDocuments = () => (
  <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
    <rect width="400" height="300" fill="#0E0E0E"/>
    {/* Back document */}
    <rect x="120" y="50" width="170" height="220" rx="4" fill="#181818" stroke="#252525" strokeWidth="1"/>
    {/* Mid document */}
    <rect x="105" y="40" width="170" height="220" rx="4" fill="#1A1A1A" stroke="#2A2A2A" strokeWidth="1"/>
    {/* Front document */}
    <rect x="90" y="30" width="170" height="220" rx="4" fill="#1E1E1E" stroke="#303030" strokeWidth="1.5"/>
    {/* Document header bar */}
    <rect x="90" y="30" width="170" height="28" rx="4" fill="#C9A84C" opacity="0.15"/>
    <rect x="90" y="50" width="170" height="8" fill="#C9A84C" opacity="0.08"/>
    {/* Header text lines */}
    <rect x="102" y="38" width="60" height="4" rx="1" fill="#C9A84C" opacity="0.8"/>
    <rect x="170" y="38" width="30" height="4" rx="1" fill="#444"/>
    {/* Content lines */}
    <rect x="102" y="70" width="145" height="3" rx="1" fill="#2A2A2A"/>
    <rect x="102" y="79" width="130" height="3" rx="1" fill="#2A2A2A"/>
    <rect x="102" y="88" width="140" height="3" rx="1" fill="#2A2A2A"/>
    <rect x="102" y="97" width="90" height="3" rx="1" fill="#2A2A2A"/>
    {/* Divider */}
    <rect x="102" y="112" width="145" height="1" fill="#252525"/>
    {/* Table rows */}
    {[125, 140, 155, 170, 185, 200].map((y, i) => (
      <g key={i}>
        <rect x="102" y={y} width="60" height="2.5" rx="1" fill="#2A2A2A"/>
        <rect x="175" y={y} width="35" height="2.5" rx="1" fill={i === 2 ? "#C9A84C" : "#2A2A2A"} opacity={i === 2 ? 0.7 : 1}/>
        <rect x="220" y={y} width="25" height="2.5" rx="1" fill="#2A2A2A"/>
      </g>
    ))}
    {/* Stamp / seal */}
    <circle cx="215" cy="205" r="28" stroke="#C9A84C" strokeWidth="1.5" strokeDasharray="3 2" opacity="0.4"/>
    <circle cx="215" cy="205" r="22" stroke="#C9A84C" strokeWidth="1" opacity="0.25"/>
    <text x="215" y="202" textAnchor="middle" fill="#C9A84C" fontSize="6" fontFamily="DM Sans" opacity="0.6" letterSpacing="1">VERIFIED</text>
    <text x="215" y="212" textAnchor="middle" fill="#C9A84C" fontSize="6" fontFamily="DM Sans" opacity="0.6" letterSpacing="1">COMPLIANT</text>
    {/* Bottom signature line */}
    <rect x="102" y="228" width="80" height="1" fill="#333"/>
    <rect x="102" y="235" width="50" height="2" rx="1" fill="#252525"/>
    {/* Pen resting */}
    <rect x="270" y="120" width="5" height="80" rx="2.5" transform="rotate(20 270 120)" fill="#C9A84C" opacity="0.6"/>
    <polygon points="295,193 300,205 290,205" fill="#C9A84C" opacity="0.4" transform="rotate(20 290 195)"/>
    <text x="200" y="285" textAnchor="middle" fill="#252525" fontSize="10" fontFamily="DM Sans" letterSpacing="3">TAX DOCUMENTATION</text>
  </svg>
);

const IllustrationCompliance = () => (
  <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
    <rect width="400" height="300" fill="#0C0C0C"/>
    {/* Grid background */}
    {[0,1,2,3,4,5,6,7,8].map(i => (
      <line key={`v${i}`} x1={50*i} y1="0" x2={50*i} y2="300" stroke="#161616" strokeWidth="1"/>
    ))}
    {[0,1,2,3,4,5].map(i => (
      <line key={`h${i}`} x1="0" y1={60*i} x2="400" y2={60*i} stroke="#161616" strokeWidth="1"/>
    ))}
    {/* Chart area */}
    <rect x="50" y="40" width="300" height="180" fill="#111" stroke="#1E1E1E" strokeWidth="1"/>
    {/* Y axis labels */}
    {[0,1,2,3].map(i => (
      <text key={i} x="42" y={200 - i*50} textAnchor="end" fill="#333" fontSize="9" fontFamily="DM Sans">{i * 25}%</text>
    ))}
    {/* Area fill */}
    <path d="M60,180 L100,160 L140,140 L180,120 L220,100 L260,85 L300,70 L340,55 L340,220 L60,220 Z" fill="url(#areafill)" opacity="0.3"/>
    <defs>
      <linearGradient id="areafill" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#C9A84C"/>
        <stop offset="100%" stopColor="transparent"/>
      </linearGradient>
    </defs>
    {/* Line */}
    <polyline points="60,180 100,160 140,140 180,120 220,100 260,85 300,70 340,55" stroke="#C9A84C" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    {/* Dots */}
    {[[60,180],[100,160],[140,140],[180,120],[220,100],[260,85],[300,70],[340,55]].map(([x,y],i) => (
      <circle key={i} cx={x} cy={y} r="4" fill="#C9A84C" stroke="#0C0C0C" strokeWidth="2"/>
    ))}
    {/* Tooltip */}
    <rect x="250" y="55" width="80" height="36" rx="3" fill="#1E1E1E" stroke="#2A2A2A" strokeWidth="1"/>
    <text x="290" y="71" textAnchor="middle" fill="#C9A84C" fontSize="11" fontFamily="DM Sans" fontWeight="600">98.4%</text>
    <text x="290" y="83" textAnchor="middle" fill="#444" fontSize="8" fontFamily="DM Sans">COMPLIANCE RATE</text>
    {/* X labels */}
    {["Q1","Q2","Q3","Q4","Q5","Q6","Q7","Q8"].map((l, i) => (
      <text key={i} x={60 + i*40} y="235" textAnchor="middle" fill="#2A2A2A" fontSize="9" fontFamily="DM Sans">{l}</text>
    ))}
    {/* Bars below */}
    <rect x="60" y="250" width="300" height="1" fill="#1E1E1E"/>
    <text x="200" y="270" textAnchor="middle" fill="#C9A84C" fontSize="10" fontFamily="DM Sans" letterSpacing="2" opacity="0.6">COMPLIANCE GROWTH TREND</text>
    <text x="200" y="285" textAnchor="middle" fill="#252525" fontSize="9" fontFamily="DM Sans" letterSpacing="2">FY 2023–2024</text>
  </svg>
);

const IllustrationCalculator = () => (
  <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
    <rect width="400" height="300" fill="#111"/>
    {/* Calculator body */}
    <rect x="130" y="30" width="140" height="240" rx="10" fill="#1A1A1A" stroke="#252525" strokeWidth="1.5"/>
    <rect x="140" y="45" width="120" height="55" rx="4" fill="#0D0D0D" stroke="#222" strokeWidth="1"/>
    {/* Display text */}
    <text x="255" y="73" textAnchor="end" fill="#C9A84C" fontSize="22" fontFamily="DM Sans" fontWeight="300">₹ 18,000</text>
    <text x="255" y="91" textAnchor="end" fill="#333" fontSize="9" fontFamily="DM Sans" letterSpacing="1">GST @ 18%</text>
    {/* Button grid */}
    {[
      ["C","±","%","÷"],
      ["7","8","9","×"],
      ["4","5","6","−"],
      ["1","2","3","+"],
    ].map((row, ri) =>
      row.map((btn, ci) => (
        <g key={`${ri}-${ci}`}>
          <rect
            x={142 + ci * 30} y={115 + ri * 34} width="24" height="26" rx="4"
            fill={ci === 3 ? "#C9A84C" : ri === 0 ? "#252525" : "#1E1E1E"}
            stroke="#2A2A2A" strokeWidth="1"
          />
          <text
            x={154 + ci * 30} y={133 + ri * 34}
            textAnchor="middle"
            fill={ci === 3 ? "#0A0A0A" : ri === 0 ? "#888" : "#555"}
            fontSize="10" fontFamily="DM Sans" fontWeight="500"
          >{btn}</text>
        </g>
      ))
    )}
    {/* Zero button wider */}
    <rect x="142" y="251" width="54" height="26" rx="4" fill="#1E1E1E" stroke="#2A2A2A" strokeWidth="1"/>
    <text x="169" y="269" textAnchor="middle" fill="#555" fontSize="10" fontFamily="DM Sans">0</text>
    <rect x="202" y="251" width="24" height="26" rx="4" fill="#1E1E1E" stroke="#2A2A2A" strokeWidth="1"/>
    <text x="214" y="269" textAnchor="middle" fill="#555" fontSize="10" fontFamily="DM Sans">.</text>
    <rect x="232" y="251" width="24" height="26" rx="4" fill="#C9A84C" stroke="none"/>
    <text x="244" y="269" textAnchor="middle" fill="#0A0A0A" fontSize="10" fontFamily="DM Sans" fontWeight="700">=</text>
    {/* Shadow */}
    <ellipse cx="200" cy="278" rx="55" ry="6" fill="black" opacity="0.3"/>
    {/* Label */}
    <text x="200" y="295" textAnchor="middle" fill="#252525" fontSize="10" fontFamily="DM Sans" letterSpacing="3">GST CALCULATION</text>
  </svg>
);

const IllustrationOfficeTeam = () => (
  <svg viewBox="0 0 500 320" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
    <rect width="500" height="320" fill="#0E0E0E"/>
    {/* Background window */}
    <rect x="320" y="20" width="150" height="200" rx="2" fill="#111" stroke="#1A1A1A" strokeWidth="1"/>
    {/* Window panes */}
    <rect x="330" y="30" width="60" height="85" fill="#141414" stroke="#1C1C1C" strokeWidth="1"/>
    <rect x="400" y="30" width="60" height="85" fill="#141414" stroke="#1C1C1C" strokeWidth="1"/>
    <rect x="330" y="125" width="60" height="85" fill="#141414" stroke="#1C1C1C" strokeWidth="1"/>
    <rect x="400" y="125" width="60" height="85" fill="#141414" stroke="#1C1C1C" strokeWidth="1"/>
    {/* City skyline silhouette in window */}
    <rect x="330" y="80" width="12" height="35" fill="#0A0A0A"/>
    <rect x="345" y="65" width="10" height="50" fill="#0A0A0A"/>
    <rect x="358" y="72" width="8" height="43" fill="#0A0A0A"/>
    <rect x="370" y="60" width="14" height="55" fill="#0A0A0A"/>
    <rect x="400" y="75" width="12" height="40" fill="#0A0A0A"/>
    <rect x="415" y="68" width="10" height="47" fill="#0A0A0A"/>
    <rect x="428" y="70" width="14" height="45" fill="#0A0A0A"/>
    <rect x="444" y="62" width="10" height="53" fill="#0A0A0A"/>
    {/* Desk */}
    <rect x="30" y="230" width="450" height="14" rx="2" fill="#1C1C1C" stroke="#252525" strokeWidth="1"/>
    {/* Person 1 - left */}
    <circle cx="110" cy="155" r="28" fill="#1E1E1E" stroke="#2A2A2A" strokeWidth="1.5"/>
    <circle cx="110" cy="148" r="14" fill="#252525"/>
    <path d="M82 185 Q82 160 110 160 Q138 160 138 185" fill="#1E1E1E" stroke="#2A2A2A" strokeWidth="1"/>
    <rect x="84" y="185" width="52" height="46" rx="4" fill="#1E1E1E" stroke="#252525" strokeWidth="1"/>
    {/* Tie detail */}
    <polygon points="108,188 112,188 115,218 110,222 105,218" fill="#C9A84C" opacity="0.3"/>
    {/* Person 2 - center (highlighted) */}
    <circle cx="250" cy="148" r="32" fill="#1E1E1E" stroke="#C9A84C" strokeWidth="1.5" strokeDasharray="4 2"/>
    <circle cx="250" cy="140" r="16" fill="#2A2A2A"/>
    <path d="M218 182 Q218 155 250 155 Q282 155 282 182" fill="#1E1E1E" stroke="#252525" strokeWidth="1"/>
    <rect x="220" y="182" width="60" height="50" rx="4" fill="#1A1A1A" stroke="#C9A84C" strokeWidth="1" opacity="0.7"/>
    <polygon points="247,185 253,185 257,222 250,227 243,222" fill="#C9A84C" opacity="0.5"/>
    {/* Person 3 - right */}
    <circle cx="390" cy="155" r="28" fill="#1E1E1E" stroke="#2A2A2A" strokeWidth="1.5"/>
    <circle cx="390" cy="148" r="14" fill="#252525"/>
    <path d="M362 185 Q362 160 390 160 Q418 160 418 185" fill="#1E1E1E" stroke="#2A2A2A" strokeWidth="1"/>
    <rect x="364" y="185" width="52" height="46" rx="4" fill="#1E1E1E" stroke="#252525" strokeWidth="1"/>
    {/* Table documents */}
    <rect x="80" y="218" width="55" height="12" rx="1" fill="#252525"/>
    <rect x="210" y="215" width="80" height="15" rx="1" fill="#252525"/>
    <rect x="210" y="215" width="40" height="4" rx="1" fill="#C9A84C" opacity="0.2"/>
    <rect x="350" y="218" width="55" height="12" rx="1" fill="#252525"/>
    {/* Central label */}
    <rect x="185" y="275" width="130" height="22" rx="11" fill="#C9A84C" opacity="0.1" stroke="#C9A84C" strokeWidth="1" strokeOpacity="0.3"/>
    <text x="250" y="291" textAnchor="middle" fill="#C9A84C" fontSize="9" fontFamily="DM Sans" letterSpacing="2" opacity="0.7">EXPERT ADVISORY TEAM</text>
  </svg>
);

const IllustrationAuditShield = () => (
  <svg viewBox="0 0 400 340" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
    <rect width="400" height="340" fill="#111"/>
    {/* Concentric rings */}
    <circle cx="200" cy="170" r="130" stroke="#1A1A1A" strokeWidth="1"/>
    <circle cx="200" cy="170" r="100" stroke="#1C1C1C" strokeWidth="1"/>
    <circle cx="200" cy="170" r="70" stroke="#1E1E1E" strokeWidth="1.5"/>
    {/* Shield shape */}
    <path d="M200 60 L270 90 L270 160 Q270 215 200 250 Q130 215 130 160 L130 90 Z" fill="#161616" stroke="#C9A84C" strokeWidth="1.5" opacity="0.9"/>
    <path d="M200 75 L258 101 L258 158 Q258 205 200 237 Q142 205 142 158 L142 101 Z" fill="#111" stroke="#C9A84C" strokeWidth="0.8" opacity="0.5"/>
    {/* Checkmark inside shield */}
    <path d="M175 165 L192 182 L228 146" stroke="#C9A84C" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    {/* Orbiting dots */}
    {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
      const rad = (angle * Math.PI) / 180;
      const x = 200 + 100 * Math.cos(rad);
      const y = 170 + 100 * Math.sin(rad);
      return <circle key={i} cx={x} cy={y} r={i % 2 === 0 ? 3 : 2} fill="#C9A84C" opacity={i % 2 === 0 ? 0.6 : 0.25}/>;
    })}
    {/* Labels around */}
    <text x="200" y="285" textAnchor="middle" fill="#333" fontSize="9" fontFamily="DM Sans" letterSpacing="2">AUDIT</text>
    <text x="200" y="298" textAnchor="middle" fill="#C9A84C" fontSize="9" fontFamily="DM Sans" letterSpacing="3" opacity="0.7">READY</text>
    {/* Corner accents */}
    <rect x="20" y="20" width="20" height="2" fill="#C9A84C" opacity="0.3"/>
    <rect x="20" y="20" width="2" height="20" fill="#C9A84C" opacity="0.3"/>
    <rect x="360" y="20" width="20" height="2" fill="#C9A84C" opacity="0.3"/>
    <rect x="378" y="20" width="2" height="20" fill="#C9A84C" opacity="0.3"/>
    <rect x="20" y="318" width="20" height="2" fill="#C9A84C" opacity="0.3"/>
    <rect x="20" y="300" width="2" height="20" fill="#C9A84C" opacity="0.3"/>
    <rect x="360" y="318" width="20" height="2" fill="#C9A84C" opacity="0.3"/>
    <rect x="378" y="300" width="2" height="20" fill="#C9A84C" opacity="0.3"/>
  </svg>
);

const IllustrationITC = () => (
  <svg viewBox="0 0 400 280" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
    <rect width="400" height="280" fill="#0E0E0E"/>
    {/* Flow diagram */}
    {/* Node 1 */}
    <rect x="30" y="100" width="80" height="60" rx="4" fill="#1A1A1A" stroke="#C9A84C" strokeWidth="1" strokeOpacity="0.5"/>
    <text x="70" y="126" textAnchor="middle" fill="#C9A84C" fontSize="9" fontFamily="DM Sans" letterSpacing="1">PURCHASE</text>
    <text x="70" y="140" textAnchor="middle" fill="#444" fontSize="8" fontFamily="DM Sans">INVOICE</text>
    {/* Arrow 1 */}
    <line x1="110" y1="130" x2="155" y2="130" stroke="#C9A84C" strokeWidth="1.5" strokeOpacity="0.5"/>
    <polygon points="155,125 165,130 155,135" fill="#C9A84C" opacity="0.5"/>
    {/* Node 2 */}
    <rect x="165" y="100" width="80" height="60" rx="4" fill="#1A1A1A" stroke="#C9A84C" strokeWidth="1.5"/>
    <text x="205" y="126" textAnchor="middle" fill="#C9A84C" fontSize="9" fontFamily="DM Sans" letterSpacing="1">ITC</text>
    <text x="205" y="140" textAnchor="middle" fill="#C9A84C" fontSize="8" fontFamily="DM Sans">CLAIM</text>
    <circle cx="205" cy="100" r="6" fill="#C9A84C" opacity="0.8"/>
    <text x="205" y="104" textAnchor="middle" fill="#0A0A0A" fontSize="8" fontFamily="DM Sans" fontWeight="700">✓</text>
    {/* Arrow 2 */}
    <line x1="245" y1="130" x2="290" y2="130" stroke="#C9A84C" strokeWidth="1.5" strokeOpacity="0.5"/>
    <polygon points="290,125 300,130 290,135" fill="#C9A84C" opacity="0.5"/>
    {/* Node 3 */}
    <rect x="300" y="100" width="80" height="60" rx="4" fill="#1A1A1A" stroke="#2A2A2A" strokeWidth="1"/>
    <text x="340" y="126" textAnchor="middle" fill="#555" fontSize="9" fontFamily="DM Sans" letterSpacing="1">TAX</text>
    <text x="340" y="140" textAnchor="middle" fill="#555" fontSize="8" fontFamily="DM Sans">LIABILITY</text>
    {/* Validation rows */}
    <rect x="30" y="185" width="340" height="1" fill="#1A1A1A"/>
    <text x="200" y="178" textAnchor="middle" fill="#333" fontSize="9" fontFamily="DM Sans" letterSpacing="3">RECONCILIATION CHECKLIST</text>
    {[
      ["GSTR-2A Match",     true ],
      ["Supplier Verified", true ],
      ["Amount Validated",  true ],
      ["Period Correct",    true ],
      ["Category Eligible", false],
    ].map(([label, done], i) => (
      <g key={i}>
        <rect x="30" y={195 + i * 17} width="10" height="10" rx="2" fill={done ? "#C9A84C" : "#1A1A1A"} stroke={done ? "none" : "#2A2A2A"} strokeWidth="1"/>
        {done && <text x="35" y={204 + i * 17} textAnchor="middle" fill="#0A0A0A" fontSize="8" fontWeight="700">✓</text>}
        <text x="48" y={204 + i * 17} fill={done ? "#555" : "#333"} fontSize="10" fontFamily="DM Sans">{label}</text>
        <rect x="250" y={198 + i * 17} width={done ? 80 : 40} height="4" rx="1" fill={done ? "#C9A84C" : "#252525"} opacity={done ? 0.5 : 1}/>
      </g>
    ))}
  </svg>
);

// ─── Data ─────────────────────────────────────────────────────────────────────
const SERVICES = [
  { num: "01", title: "Strategic GST Registration & Structuring",      desc: "End-to-end registration with optimal structural positioning for your business model and compliance obligations.",      Illo: IllustrationDocuments  },
  { num: "02", title: "Audit-Focused Return Filing",                    desc: "Returns filed with the rigour of an auditor's lens — every figure verified, every entry defensible.",                    Illo: IllustrationCompliance },
  { num: "03", title: "Risk-Based GST Compliance Review",               desc: "Proactive identification of compliance gaps before they escalate into departmental notices.",                              Illo: IllustrationAuditShield},
  { num: "04", title: "Departmental Notice Response & Representation",  desc: "Expert drafting and representation before GST authorities, grounded in procedural knowledge from within.",               Illo: IllustrationOfficeTeam },
  { num: "05", title: "Advanced ITC Reconciliation & Controls",         desc: "Systematic Input Tax Credit validation with documented controls to withstand audit scrutiny.",                            Illo: IllustrationITC        },
];

const WHY = [
  "Led by Former Government Audit Authority",
  "Audit-Ready Compliance Approach",
  "Deep Understanding of Regulatory Scrutiny",
  "Strong Documentation & Risk Management",
  "Ethical & Transparent Advisory",
];

const EXPERTISE = [
  "Government audit procedures",
  "Compliance scrutiny standards",
  "Risk identification & mitigation",
  "Departmental expectations",
  "Financial accuracy & reporting discipline",
];

const APPROACH = [
  { label: "Audit Perspective",         desc: "Every return reviewed through an auditor's eye before filing."               },
  { label: "Scrutiny-Proof Documentation", desc: "Records structured to withstand any departmental examination."             },
  { label: "ITC Due Diligence",         desc: "Every Input Tax Credit claim validated with supporting evidence."              },
  { label: "Risk Identification",       desc: "Exposure assessed proactively — not reactively."                              },
];

// ─── EmailJS ──────────────────────────────────────────────────────────────────
// Sends via EmailJS REST API; falls back to mailto if fetch is blocked
async function sendEmail(templateParams) {
  try {
    const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        service_id:      EMAILJS_SERVICE_ID,
        template_id:     EMAILJS_TEMPLATE_ID,
        user_id:         EMAILJS_PUBLIC_KEY,
        template_params: templateParams,
      }),
    });
    if (!res.ok) {
      const text = await res.text();
      throw new Error(text || res.statusText);
    }
    return { method: "emailjs" };
  } catch (fetchErr) {
    // Fallback: open mailto (works in preview & as backup)
    const subject = encodeURIComponent("New GST Advisory Enquiry from " + templateParams.from_name);
    const body = encodeURIComponent(
      "Name: " + templateParams.from_name + "\n" +
      "Email: " + templateParams.from_email + "\n" +
      "Phone: " + templateParams.phone + "\n" +
      "Company: " + templateParams.company + "\n" +
      "Service: " + templateParams.service + "\n\n" +
      "Message:\n" + templateParams.message
    );
    window.open("mailto:" + RECIPIENT_EMAIL + "?subject=" + subject + "&body=" + body, "_blank");
    return { method: "mailto" };
  }
}

const fieldStyle = {
  width: "100%", padding: "13px 16px",
  border: "1px solid #D8D4CE", background: "#FAFAF9",
  fontSize: 14, color: "#0A0A0A", outline: "none",
  fontFamily: "inherit", transition: "border-color 0.15s",
};

function ContactForm() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", company: "", service: "", message: "" });
  const [status, setStatus] = useState("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const set = (e) => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const submit = async () => {
    if (!form.name || !form.email || !form.message) {
      setErrorMsg("Name, email and message are required."); setStatus("error"); return;
    }
    setStatus("sending");
    try {
      const result = await sendEmail({
        from_name:  form.name,
        from_email: form.email,
        phone:      form.phone   || "Not provided",
        company:    form.company || "Not provided",
        service:    form.service || "Not specified",
        message:    form.message,
        reply_to:   form.email,
      });
      setStatus(result.method === "mailto" ? "mailto" : "success");
      setForm({ name: "", phone: "", email: "", company: "", service: "", message: "" });
    } catch (err) {
      console.error("Send error:", err);
      setErrorMsg("Error: " + (err?.message || String(err)));
      setStatus("error");
    }
  };

  if (status === "success" || status === "mailto") return (
    <div style={{ textAlign: "center", padding: "48px 24px" }}>
      <div style={{ width: 56, height: 56, borderRadius: "50%", background: "#0A0A0A", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", fontSize: 22, color: "#C9A84C" }}>✓</div>
      <h3 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: 28, color: "#0A0A0A", marginBottom: 10 }}>
        {status === "mailto" ? "Email Client Opened" : "Enquiry Sent"}
      </h3>
      <p style={{ fontSize: 15, color: "#666", lineHeight: 1.7, marginBottom: 8 }}>
        {status === "mailto"
          ? "Your email app has opened with the details pre-filled — just hit Send to complete your submission."
          : "Your enquiry has been sent to vijee1999@gmail.com. We'll respond within 24 hours."}
      </p>
      {status === "mailto" && (
        <p style={{ fontSize: 12, color: "#AAA", marginBottom: 20, lineHeight: 1.6 }}>
          On a deployed website this will send silently without opening your email client.
        </p>
      )}
      <button onClick={() => setStatus("idle")} style={{ padding: "11px 26px", background: "transparent", color: "#0A0A0A", border: "1.5px solid #0A0A0A", fontSize: 12, letterSpacing: "1.5px", textTransform: "uppercase", fontWeight: 600, cursor: "pointer", fontFamily: "inherit", marginTop: 8 }}>
        Submit another
      </button>
    </div>
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <input name="name" value={form.name} onChange={set} placeholder="Full Name *" style={fieldStyle} />
        <input name="phone" value={form.phone} onChange={set} placeholder="Phone Number" style={fieldStyle} />
      </div>
      <input name="email" value={form.email} onChange={set} placeholder="Email Address *" style={fieldStyle} />
      <input name="company" value={form.company} onChange={set} placeholder="Business / Company Name" style={fieldStyle} />
      <select name="service" value={form.service} onChange={set} style={fieldStyle}>
        <option value="">Select a Service</option>
        {SERVICES.map((s, i) => <option key={i} value={s.title}>{s.title}</option>)}
      </select>
      <textarea name="message" value={form.message} onChange={set} placeholder="Describe your query... *" rows={4} style={{ ...fieldStyle, resize: "vertical" }} />
      {status === "error" && <p style={{ fontSize: 13, color: "#C0392B", margin: 0 }}>⚠ {errorMsg}</p>}
      <button onClick={submit} disabled={status === "sending"} style={{
        width: "100%", padding: "15px", background: "#C9A84C", color: "#0A0A0A",
        border: "none", fontSize: 13, letterSpacing: "1.5px", textTransform: "uppercase",
        fontWeight: 700, cursor: status === "sending" ? "not-allowed" : "pointer",
        opacity: status === "sending" ? 0.6 : 1, fontFamily: "inherit", marginTop: 4,
      }}>
        {status === "sending" ? "Sending…" : "Send Enquiry →"}
      </button>
      <p style={{ fontSize: 11, color: "#AAA", textAlign: "center", margin: 0 }}>
        Sent to vijee1999@gmail.com · Response within 24 hrs
      </p>
    </div>
  );
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive]     = useState("home");
  const [hovSvc, setHovSvc]     = useState(null);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const go = (id) => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); setMenuOpen(false); setActive(id); };

  const NAV = [
    { label: "Home",     id: "home"     },
    { label: "About",    id: "about"    },
    { label: "Services", id: "services" },
    { label: "Approach", id: "approach" },
    { label: "Contact",  id: "contact"  },
  ];

  const HovIllo = SERVICES.find(s => s.num === hovSvc)?.Illo || null;

  return (
    <div style={{ fontFamily: "'DM Sans', Helvetica, sans-serif", background: "#F7F6F3", color: "#0A0A0A" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=DM+Sans:wght@300;400;500;600&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        ::selection { background: #C9A84C; color: #0A0A0A; }

        .nav-item {
          font-size: 11px; letter-spacing: 2px; text-transform: uppercase;
          font-weight: 500; color: #0A0A0A; cursor: pointer;
          padding-bottom: 2px; border-bottom: 1.5px solid transparent;
          transition: border-color 0.2s, color 0.2s;
        }
        .nav-item:hover, .nav-item.on { border-bottom-color: #C9A84C; color: #C9A84C; }

        .cta-gold {
          display: inline-flex; align-items: center; gap: 10px;
          padding: 15px 34px; background: #C9A84C; color: #0A0A0A;
          font-size: 11px; letter-spacing: 2px; text-transform: uppercase; font-weight: 700;
          border: none; cursor: pointer; font-family: inherit;
          transition: background 0.2s, transform 0.15s;
        }
        .cta-gold:hover { background: #B8973C; transform: translateY(-1px); }

        .cta-border {
          display: inline-flex; align-items: center; gap: 10px;
          padding: 15px 34px; background: transparent; color: #fff;
          font-size: 11px; letter-spacing: 2px; text-transform: uppercase; font-weight: 700;
          border: 1.5px solid rgba(255,255,255,0.2); cursor: pointer; font-family: inherit;
          transition: border-color 0.2s, color 0.2s;
        }
        .cta-border:hover { border-color: #C9A84C; color: #C9A84C; }

        .why-row {
          display: flex; align-items: center; gap: 18px;
          padding: 18px 0; border-bottom: 1px solid #ECEAE4; transition: all 0.15s;
        }
        .why-row:first-child { border-top: 1px solid #ECEAE4; }
        .why-row:hover { background: rgba(201,168,76,0.04); margin: 0 -16px; padding: 18px 16px; }

        .svc-row {
          display: flex; align-items: flex-start; gap: 32px;
          padding: 26px 0; border-bottom: 1px solid #ECEAE4; cursor: default; transition: all 0.2s;
        }
        .svc-row:first-child { border-top: 1px solid #ECEAE4; }

        .approach-row {
          display: grid; grid-template-columns: 56px 1fr;
          gap: 28px; padding: 28px 0; border-bottom: 1px solid #1C1C1C;
        }
        .approach-row:first-child { border-top: 1px solid #1C1C1C; }

        .illo-box {
          overflow: hidden; background: #111;
          transition: transform 0.3s;
        }
        .illo-box:hover { transform: scale(1.01); }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .fu { animation: fadeUp 0.8s ease both; }
        .d1 { animation-delay: 0.1s; }
        .d2 { animation-delay: 0.25s; }
        .d3 { animation-delay: 0.4s; }
        .d4 { animation-delay: 0.55s; }
        .d5 { animation-delay: 0.7s; }

        @media (max-width: 900px) {
          .dn  { display: none !important; }
          .mob { display: flex !important; }
          .col { flex-direction: column !important; gap: 48px !important; }
          .ht  { font-size: 36px !important; }
          .sh  { font-size: 30px !important; }
          .svc-preview { display: none !important; }
        }
      `}</style>

      {/* NAVBAR */}
      <header style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 200, background: scrolled ? "rgba(247,246,243,0.97)" : "transparent", backdropFilter: scrolled ? "blur(16px)" : "none", borderBottom: scrolled ? "1px solid #E5E2DB" : "none", transition: "all 0.3s" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 48px", height: 70, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }} onClick={() => go("home")}>
            <div style={{ width: 36, height: 36, background: "#0A0A0A", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontFamily: "Cormorant Garamond, serif", fontSize: 20, fontWeight: 700, color: "#C9A84C" }}>G</span>
            </div>
            <div>
              <div style={{ fontFamily: "Cormorant Garamond, serif", fontSize: 18, fontWeight: 600, lineHeight: 1 }}>GST Advisory</div>
              <div style={{ fontSize: 9, letterSpacing: "2.5px", textTransform: "uppercase", color: "#AAA", marginTop: 3 }}>Chennai, India</div>
            </div>
          </div>
          <nav className="dn" style={{ display: "flex", gap: 40, alignItems: "center" }}>
            {NAV.map(n => <span key={n.id} className={`nav-item ${active === n.id ? "on" : ""}`} onClick={() => go(n.id)}>{n.label}</span>)}
            <button className="cta-gold" style={{ padding: "11px 24px" }} onClick={() => go("contact")}>Book Consultation</button>
          </nav>
          <button className="mob" style={{ display: "none", background: "none", border: "none", cursor: "pointer", fontSize: 22 }} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
        {menuOpen && (
          <div style={{ background: "#F7F6F3", borderTop: "1px solid #E5E2DB", padding: "20px 48px 28px" }}>
            {NAV.map(n => <div key={n.id} style={{ padding: "12px 0", borderBottom: "1px solid #ECEAE4" }}><span className="nav-item" onClick={() => go(n.id)}>{n.label}</span></div>)}
            <button className="cta-gold" style={{ marginTop: 20 }} onClick={() => go("contact")}>Book Consultation</button>
          </div>
        )}
      </header>

      {/* HERO */}
      <section id="home" style={{ minHeight: "100vh", background: "#0C0C0C", display: "flex", alignItems: "center", paddingTop: 70, position: "relative", overflow: "hidden" }}>
        {/* Background illustration */}
        <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: "50%", opacity: 0.35 }}>
          <IllustrationAuditDesk />
        </div>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, #0C0C0C 50%, rgba(12,12,12,0.3) 100%)" }} />

        <div style={{ position: "relative", zIndex: 2, maxWidth: 1280, margin: "0 auto", padding: "80px 48px", width: "100%" }}>
          <div style={{ maxWidth: 680 }}>
            <div className="fu d1" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(201,168,76,0.12)", border: "1px solid rgba(201,168,76,0.3)", borderRadius: 99, padding: "6px 16px", marginBottom: 36 }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#C9A84C", display: "inline-block" }} />
              <span style={{ fontSize: 11, letterSpacing: "2px", textTransform: "uppercase", color: "#C9A84C", fontWeight: 600 }}>Former Senior Auditor · Office of the CAG of India</span>
            </div>
            <h1 className="ht fu d2" style={{ fontFamily: "Cormorant Garamond, serif", fontSize: 62, fontWeight: 600, lineHeight: 1.15, color: "#fff", marginBottom: 28 }}>
              GST & Tax Compliance,<br />Led by a <em style={{ color: "#C9A84C" }}>Former Senior<br />Government Auditor.</em>
            </h1>
            <p className="fu d3" style={{ fontSize: 17, color: "rgba(255,255,255,0.45)", lineHeight: 1.85, marginBottom: 44, fontWeight: 300, maxWidth: 520 }}>
              Bringing government-level audit expertise to help businesses stay compliant, accurate, and audit-ready at all times.
            </p>
            <div className="fu d4" style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <button className="cta-gold" onClick={() => go("contact")}>Book a Consultation →</button>
              <button className="cta-border" onClick={() => go("contact")}>Speak to an Expert</button>
            </div>
            <div className="fu d5" style={{ display: "flex", gap: 56, marginTop: 72, paddingTop: 40, borderTop: "1px solid rgba(255,255,255,0.07)" }}>
              {[["15+","Years Experience"],["500+","Businesses Served"],["100%","Audit-Ready Filings"]].map(([n, l], i) => (
                <div key={i}>
                  <div style={{ fontFamily: "Cormorant Garamond, serif", fontSize: 48, fontWeight: 600, color: "#C9A84C", lineHeight: 1 }}>{n}</div>
                  <div style={{ fontSize: 10, letterSpacing: "2px", textTransform: "uppercase", color: "rgba(255,255,255,0.3)", marginTop: 6 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* GOLD TICKER */}
      <div style={{ background: "#C9A84C", padding: "15px 48px" }}>
        <div style={{ display: "flex", justifyContent: "center", gap: 56, flexWrap: "wrap" }}>
          {["Government Audit Expertise","Audit-Ready Compliance","Deep Regulatory Knowledge","Ethical & Transparent Advisory"].map((t, i) => (
            <span key={i} style={{ fontSize: 11, letterSpacing: "2.5px", textTransform: "uppercase", fontWeight: 700, color: "#0A0A0A", whiteSpace: "nowrap" }}>
              {i > 0 && <span style={{ marginRight: 56, opacity: 0.25 }}>·</span>}
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* CREDIBILITY */}
      <section style={{ padding: "100px 48px", background: "#F7F6F3" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div className="col" style={{ display: "flex", gap: 80, alignItems: "center" }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 11, letterSpacing: "2.5px", textTransform: "uppercase", color: "#C9A84C", fontWeight: 700, marginBottom: 20 }}>Why Our Expertise Matters</div>
              <h2 className="sh" style={{ fontFamily: "Cormorant Garamond, serif", fontSize: 42, fontWeight: 600, lineHeight: 1.2, marginBottom: 22 }}>
                We don't just file returns.<br /><em style={{ color: "#C9A84C" }}>We audit-proof them.</em>
              </h2>
              <p style={{ fontSize: 16, color: "#555", lineHeight: 1.9, fontWeight: 300, marginBottom: 36 }}>
                Our GST services are led by a Former Senior Auditor from the Office of the Auditor General of India — someone who spent years understanding exactly what departments look for during scrutiny.
              </p>
              <blockquote style={{ borderLeft: "3px solid #C9A84C", paddingLeft: 24, fontFamily: "Cormorant Garamond, serif", fontSize: 21, fontStyle: "italic", color: "#0A0A0A", lineHeight: 1.6 }}>
                "Your business is not just filing returns — it stays audit-ready at all times."
              </blockquote>
              <div style={{ marginTop: 36 }}>
                {EXPERTISE.map((item, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, padding: "13px 0", borderBottom: "1px solid #ECEAE4" }}>
                    <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#C9A84C", flexShrink: 0 }} />
                    <span style={{ fontSize: 15, color: "#333" }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Illustration collage */}
            <div className="dn" style={{ display: "flex", flex: "0 0 420px", flexDirection: "column", gap: 4 }}>
              <div className="illo-box" style={{ height: 220 }}><IllustrationCompliance /></div>
              <div style={{ display: "flex", gap: 4 }}>
                <div className="illo-box" style={{ flex: 1, height: 150 }}><IllustrationDocuments /></div>
                <div style={{ flex: "0 0 130px", background: "#0A0A0A", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: 20 }}>
                  <div style={{ fontFamily: "Cormorant Garamond, serif", fontSize: 40, color: "#C9A84C", fontWeight: 600, lineHeight: 1 }}>15+</div>
                  <div style={{ fontSize: 9, letterSpacing: "2px", textTransform: "uppercase", color: "#555", marginTop: 6, textAlign: "center" }}>Years of Audit Experience</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" style={{ background: "#0C0C0C", overflow: "hidden" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex" }} className="col">
          {/* Illustration side */}
          <div className="dn" style={{ display: "block", flex: "0 0 50%", position: "relative", minHeight: 580 }}>
            <div style={{ width: "100%", height: "100%" }}><IllustrationOfficeTeam /></div>
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, transparent 55%, #0C0C0C 100%)" }} />
            {/* Profile card overlay */}
            <div style={{ position: "absolute", bottom: 40, left: 40, background: "rgba(10,10,10,0.92)", backdropFilter: "blur(8px)", border: "1px solid #222", borderLeft: "3px solid #C9A84C", padding: "20px 24px" }}>
              <div style={{ fontFamily: "Cormorant Garamond, serif", fontSize: 20, color: "#fff", fontWeight: 600 }}>[Your Name]</div>
              <div style={{ fontSize: 11, letterSpacing: "1.5px", textTransform: "uppercase", color: "#C9A84C", fontWeight: 600, marginTop: 4 }}>Former Senior Auditor</div>
              <div style={{ fontSize: 12, color: "#555", marginTop: 3 }}>Office of the Auditor General of India</div>
            </div>
          </div>
          {/* Text side */}
          <div style={{ flex: 1, padding: "80px 48px" }}>
            <div style={{ fontSize: 11, letterSpacing: "2.5px", textTransform: "uppercase", color: "#C9A84C", fontWeight: 700, marginBottom: 20 }}>Leadership</div>
            <h2 className="sh" style={{ fontFamily: "Cormorant Garamond, serif", fontSize: 42, fontWeight: 600, color: "#fff", lineHeight: 1.2, marginBottom: 24 }}>
              Government Audit Experience,<br /><em style={{ color: "#C9A84C" }}>Now at Your Service.</em>
            </h2>
            <p style={{ fontSize: 16, color: "rgba(255,255,255,0.4)", lineHeight: 1.9, fontWeight: 300, marginBottom: 44 }}>
              Bringing the discipline, rigour, and procedural depth of government audit to help businesses navigate GST and taxation with clarity and confidence.
            </p>
            {["Extensive experience in government audit and financial scrutiny","In-depth knowledge of compliance frameworks across industries","Expertise in tax assessment, financial review & statutory procedures","Proven track record in handling complex financial evaluations"].map((item, i) => (
              <div key={i} style={{ display: "flex", gap: 18, padding: "20px 0", borderBottom: "1px solid #1A1A1A" }}>
                <div style={{ flexShrink: 0, width: 30, height: 30, background: "rgba(201,168,76,0.08)", border: "1px solid rgba(201,168,76,0.15)", display: "flex", alignItems: "center", justifyContent: "center", marginTop: 2 }}>
                  <span style={{ color: "#C9A84C", fontSize: 13 }}>✓</span>
                </div>
                <p style={{ fontSize: 15, color: "rgba(255,255,255,0.5)", lineHeight: 1.75 }}>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ILLUSTRATION STRIP */}
      <section style={{ background: "#0A0A0A", padding: "2px 0" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 2 }}>
          {[[IllustrationDocuments, "Tax Documentation"], [IllustrationCalculator, "GST Calculation"], [IllustrationAuditShield, "Audit-Ready Compliance"]].map(([Illo, label], i) => (
            <div key={i} className="illo-box" style={{ height: 260, position: "relative" }}>
              <Illo />
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "linear-gradient(to top, rgba(0,0,0,0.8), transparent)", padding: "28px 20px 16px" }}>
                <div style={{ fontSize: 9, letterSpacing: "2.5px", textTransform: "uppercase", color: "#C9A84C", fontWeight: 600, marginBottom: 4 }}>{String(i + 1).padStart(2, "0")}</div>
                <div style={{ fontFamily: "Cormorant Garamond, serif", fontSize: 17, color: "#fff", fontWeight: 600 }}>{label}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section style={{ padding: "100px 48px", background: "#fff" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div className="col" style={{ display: "flex", gap: 80, alignItems: "flex-start" }}>
            <div style={{ flex: "0 0 380px" }}>
              <div style={{ fontSize: 11, letterSpacing: "2.5px", textTransform: "uppercase", color: "#C9A84C", fontWeight: 700, marginBottom: 20 }}>Why Choose Us</div>
              <h2 className="sh" style={{ fontFamily: "Cormorant Garamond, serif", fontSize: 42, fontWeight: 600, lineHeight: 1.2, marginBottom: 20 }}>
                A distinction no other consultancy can claim.
              </h2>
              <p style={{ fontSize: 15, color: "#777", lineHeight: 1.85, fontWeight: 300, marginBottom: 36 }}>
                Our foundation — built from inside the government audit office — creates trust, authority, and premium positioning.
              </p>
              {/* Shield illustration */}
              <div className="illo-box" style={{ height: 220 }}><IllustrationAuditShield /></div>
            </div>
            <div style={{ flex: 1 }}>
              {WHY.map((item, i) => (
                <div key={i} className="why-row">
                  <div style={{ width: 38, height: 38, background: "#0A0A0A", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <span style={{ color: "#C9A84C", fontSize: 15 }}>✓</span>
                  </div>
                  <span style={{ fontSize: 16, fontWeight: 500, color: "#0A0A0A" }}>{item}</span>
                </div>
              ))}
              <div style={{ marginTop: 40, background: "#F7F6F3", border: "1px solid #ECEAE4", borderLeft: "3px solid #C9A84C", padding: "28px 28px" }}>
                <div style={{ fontFamily: "Cormorant Garamond, serif", fontSize: 20, fontStyle: "italic", color: "#0A0A0A", lineHeight: 1.6, marginBottom: 12 }}>
                  "Where Government Audit Experience Meets Business Tax Advisory."
                </div>
                <div style={{ fontSize: 11, letterSpacing: "2px", textTransform: "uppercase", color: "#C9A84C", fontWeight: 700 }}>Our Core Promise</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" style={{ padding: "100px 48px", background: "#F7F6F3" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div className="col" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 56, gap: 32 }}>
            <div>
              <div style={{ fontSize: 11, letterSpacing: "2.5px", textTransform: "uppercase", color: "#C9A84C", fontWeight: 700, marginBottom: 16 }}>Our Services</div>
              <h2 className="sh" style={{ fontFamily: "Cormorant Garamond, serif", fontSize: 42, fontWeight: 600, lineHeight: 1.2 }}>
                Built on Integrity.<br />Driven by Expertise.
              </h2>
            </div>
            <p style={{ fontSize: 15, color: "#777", maxWidth: 320, lineHeight: 1.85, fontWeight: 300 }}>Every service delivered with the audit-first mindset — precise, documented, defensible.</p>
          </div>

          <div style={{ position: "relative" }}>
            {/* Hover illustration preview */}
            <div className="svc-preview" style={{ position: "absolute", right: 0, top: "50%", transform: "translateY(-50%)", width: 220, zIndex: 10, pointerEvents: "none" }}>
              {HovIllo && (
                <div style={{ width: 220, height: 150, overflow: "hidden", boxShadow: "0 16px 48px rgba(0,0,0,0.12)", border: "3px solid #fff", opacity: hovSvc ? 1 : 0, transition: "opacity 0.25s" }}>
                  <HovIllo />
                </div>
              )}
            </div>

            <div style={{ paddingRight: hovSvc ? 250 : 0, transition: "padding 0.3s" }}>
              {SERVICES.map((s) => (
                <div key={s.num} className="svc-row"
                  onMouseEnter={() => setHovSvc(s.num)}
                  onMouseLeave={() => setHovSvc(null)}
                  style={{ background: hovSvc === s.num ? "#F0EDE8" : "transparent", margin: hovSvc === s.num ? "0 -32px" : "0", padding: hovSvc === s.num ? "26px 32px" : "26px 0", transition: "all 0.2s" }}
                >
                  <span style={{ fontFamily: "Cormorant Garamond, serif", fontSize: 20, color: "#C9A84C", fontWeight: 600, flexShrink: 0, width: 36, paddingTop: 3 }}>{s.num}</span>
                  <div style={{ flex: 1 }}>
                    <h3 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: 22, fontWeight: 600, color: "#0A0A0A", marginBottom: 7 }}>{s.title}</h3>
                    <p style={{ fontSize: 14, color: "#777", lineHeight: 1.75, fontWeight: 300 }}>{s.desc}</p>
                  </div>
                  <span style={{ fontSize: 18, color: hovSvc === s.num ? "#C9A84C" : "#D8D4CE", flexShrink: 0, marginTop: 4, transition: "color 0.2s, transform 0.2s", transform: hovSvc === s.num ? "translateX(4px)" : "none", display: "inline-block" }}>→</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ marginTop: 52, textAlign: "center" }}>
            <button className="cta-gold" onClick={() => go("contact")}>Discuss Your Requirements →</button>
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section id="approach" style={{ background: "#0C0C0C", overflow: "hidden" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex" }} className="col">
          <div style={{ flex: 1, padding: "80px 48px" }}>
            <div style={{ fontSize: 11, letterSpacing: "2.5px", textTransform: "uppercase", color: "#C9A84C", fontWeight: 700, marginBottom: 20 }}>Our Approach</div>
            <h2 className="sh" style={{ fontFamily: "Cormorant Garamond, serif", fontSize: 42, fontWeight: 600, color: "#fff", lineHeight: 1.2, marginBottom: 20 }}>
              The Audit-First<br />Compliance Model
            </h2>
            <p style={{ fontSize: 15, color: "rgba(255,255,255,0.35)", lineHeight: 1.85, fontWeight: 300, marginBottom: 48 }}>
              Every engagement approached with the same rigour applied in government audits — systematic, documented, structured for scrutiny.
            </p>
            {APPROACH.map((a, i) => (
              <div key={i} className="approach-row">
                <span style={{ fontFamily: "Cormorant Garamond, serif", fontSize: 28, color: "#C9A84C", fontWeight: 600, lineHeight: 1.1 }}>0{i + 1}</span>
                <div>
                  <h3 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: 21, color: "#fff", fontWeight: 600, marginBottom: 7 }}>{a.label}</h3>
                  <p style={{ fontSize: 14, color: "rgba(255,255,255,0.35)", lineHeight: 1.75, fontWeight: 300 }}>{a.desc}</p>
                </div>
              </div>
            ))}
          </div>
          {/* ITC Illustration */}
          <div className="dn" style={{ display: "block", flex: "0 0 45%", position: "relative" }}>
            <div style={{ width: "100%", height: "100%", opacity: 0.6 }}><IllustrationITC /></div>
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to left, transparent 40%, #0C0C0C 100%)" }} />
            <div style={{ position: "absolute", top: "50%", right: 60, transform: "translateY(-50%)", textAlign: "center" }}>
              <div style={{ fontFamily: "Cormorant Garamond, serif", fontSize: 22, color: "#fff", fontStyle: "italic", lineHeight: 1.6 }}>
                "Audit-Level Precision<br/>in Every Filing."
              </div>
              <div style={{ width: 40, height: 2, background: "#C9A84C", margin: "16px auto 0" }} />
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ padding: "100px 48px", background: "#F7F6F3" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div className="col" style={{ display: "flex", gap: 80 }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 11, letterSpacing: "2.5px", textTransform: "uppercase", color: "#C9A84C", fontWeight: 700, marginBottom: 20 }}>Contact Us</div>
              <h2 className="sh" style={{ fontFamily: "Cormorant Garamond, serif", fontSize: 42, fontWeight: 600, lineHeight: 1.2, marginBottom: 20 }}>
                Begin with a<br /><em style={{ color: "#C9A84C" }}>Free Consultation.</em>
              </h2>
              <p style={{ fontSize: 16, color: "#555", lineHeight: 1.9, fontWeight: 300, marginBottom: 36 }}>
                Speak directly with an advisor who understands compliance from inside government audit. We'll assess your situation and outline a clear path forward.
              </p>
              {/* Compliance illustration */}
              <div className="illo-box" style={{ height: 160, marginBottom: 36 }}><IllustrationCompliance /></div>
              {[{ icon: "✉", label: "Email", value: "vijee1999@gmail.com" },{ icon: "☎", label: "Phone", value: "+91 98XXX XXXXX" },{ icon: "⊙", label: "Location", value: "Chennai, Tamil Nadu, India" }].map((c, i) => (
                <div key={i} style={{ display: "flex", gap: 18, alignItems: "center", padding: "18px 0", borderBottom: "1px solid #E5E2DB" }}>
                  <div style={{ width: 44, height: 44, background: "#0A0A0A", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <span style={{ color: "#C9A84C", fontSize: 16 }}>{c.icon}</span>
                  </div>
                  <div>
                    <div style={{ fontSize: 10, letterSpacing: "2px", textTransform: "uppercase", color: "#AAA", marginBottom: 3, fontWeight: 600 }}>{c.label}</div>
                    <div style={{ fontSize: 15, color: "#0A0A0A", fontWeight: 500 }}>{c.value}</div>
                  </div>
                </div>
              ))}
              <div style={{ marginTop: 32, padding: "16px 20px", background: "#fff", border: "1px solid #E5E2DB", borderLeft: "3px solid #C9A84C" }}>
                <p style={{ fontSize: 12, color: "#888", lineHeight: 1.7 }}>
                  <strong style={{ color: "#555" }}>Disclaimer:</strong> This firm operates independently and is not affiliated with the Office of the Auditor General of India.
                </p>
              </div>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ background: "#fff", border: "1px solid #E5E2DB", borderTop: "3px solid #C9A84C", padding: "44px 40px" }}>
                <h3 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: 26, fontWeight: 600, marginBottom: 6 }}>Send an Enquiry</h3>
                <p style={{ fontSize: 13, color: "#AAA", marginBottom: 28 }}>We respond within 24 business hours.</p>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: "#0A0A0A", padding: "60px 48px 32px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 48, marginBottom: 56 }}>
            <div style={{ maxWidth: 260 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                <div style={{ width: 34, height: 34, background: "#C9A84C", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ fontFamily: "Cormorant Garamond, serif", fontSize: 18, fontWeight: 700, color: "#0A0A0A" }}>G</span>
                </div>
                <span style={{ fontFamily: "Cormorant Garamond, serif", fontSize: 18, color: "#fff", fontWeight: 600 }}>GST Advisory</span>
              </div>
              <p style={{ fontSize: 13, color: "#444", lineHeight: 1.8 }}>Audit-level compliance expertise for businesses across India. Compliance with Confidence.</p>
            </div>
            <div style={{ display: "flex", gap: 64, flexWrap: "wrap" }}>
              {[{ head: "Services", links: ["GST Registration","Return Filing","Compliance Review","Notice Response","ITC Reconciliation"] },{ head: "Company", links: ["About","Our Approach","Why Choose Us","Contact"] }].map((col, i) => (
                <div key={i}>
                  <div style={{ fontSize: 10, letterSpacing: "2.5px", textTransform: "uppercase", color: "#C9A84C", marginBottom: 18, fontWeight: 700 }}>{col.head}</div>
                  {col.links.map((l, j) => (
                    <div key={j} style={{ fontSize: 13, color: "#444", marginBottom: 12, cursor: "pointer" }}
                      onMouseEnter={e => e.target.style.color = "#888"}
                      onMouseLeave={e => e.target.style.color = "#444"}
                    >{l}</div>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <div style={{ borderTop: "1px solid #1A1A1A", paddingTop: 24, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
            <p style={{ fontSize: 12, color: "#333" }}>© {new Date().getFullYear()} GST Advisory, Chennai. All rights reserved.</p>
            <p style={{ fontSize: 12, color: "#333" }}>Not affiliated with the Office of the Auditor General of India.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
