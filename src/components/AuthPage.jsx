import { useState, useEffect, useRef } from "react";

/* ══════════════════════════════════════════════════════════════
   GLOBAL STYLES
══════════════════════════════════════════════════════════════ */
const Styles = () => (
  <style>{`
    @import url('https://api.fontshare.com/v2/css?f[]=clash-display@400,500,600,700&f[]=cabinet-grotesk@400,500,700,800,900&display=swap');
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600;1,700&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html, body { height: 100%; overflow: hidden; }
    body {
      font-family: 'Cabinet Grotesk', sans-serif;
      background: #EEF4FF;
    }
    .serif { font-family: 'Cormorant Garamond', serif; }
    .display { font-family: 'Clash Display', sans-serif; }

    /* ── KEYFRAMES ── */
    @keyframes slideUp   { from{opacity:0;transform:translateY(28px)} to{opacity:1;transform:translateY(0)} }
    @keyframes slideLeft { from{opacity:0;transform:translateX(32px)} to{opacity:1;transform:translateX(0)} }
    @keyframes fadeIn    { from{opacity:0} to{opacity:1} }
    @keyframes scaleUp   { from{opacity:0;transform:scale(.88)} to{opacity:1;transform:scale(1)} }

    @keyframes floatA { 0%,100%{transform:translateY(0px) rotate(-1deg)} 50%{transform:translateY(-16px) rotate(1deg)} }
    @keyframes floatB { 0%,100%{transform:translateY(0px)} 50%{transform:translateY(-11px)} }
    @keyframes floatC { 0%,100%{transform:translateY(0px) rotate(1.5deg)} 50%{transform:translateY(-8px) rotate(-1.5deg)} }

    @keyframes orbMove  { 0%,100%{transform:translate(0,0) scale(1)} 33%{transform:translate(40px,-25px) scale(1.1)} 66%{transform:translate(-20px,35px) scale(.92)} }
    @keyframes orbMove2 { 0%,100%{transform:translate(0,0) scale(1)} 33%{transform:translate(-30px,20px) scale(.9)} 66%{transform:translate(25px,-30px) scale(1.08)} }

    @keyframes particleFly {
      0%   { transform: translateY(0) translateX(0) scale(0); opacity: 0; }
      10%  { opacity: 1; }
      85%  { opacity: .7; }
      100% { transform: translateY(-110px) translateX(var(--tx)) scale(1.2); opacity: 0; }
    }

    @keyframes shimmer  { 0%{left:-80%} 100%{left:180%} }
    @keyframes pulseGlow{ 0%,100%{box-shadow:0 0 0 0 rgba(79,127,255,.45)} 50%{box-shadow:0 0 0 12px rgba(79,127,255,0)} }
    @keyframes spin     { to{transform:rotate(360deg)} }
    @keyframes popIn    { 0%{transform:scale(.3) rotate(-10deg);opacity:0} 65%{transform:scale(1.18) rotate(4deg)} 100%{transform:scale(1) rotate(0);opacity:1} }
    @keyframes waveLine { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
    @keyframes badgeSlide{ from{opacity:0;transform:translateX(20px)} to{opacity:1;transform:translateX(0)} }
    @keyframes typewriter{ from{width:0} to{width:100%} }
    @keyframes blink    { 0%,100%{opacity:1} 50%{opacity:0} }
    @keyframes morphBg  {
      0%,100%{ background-position: 0% 50%; }
      50%    { background-position: 100% 50%; }
    }
    @keyframes ringPulse {
      0%   { transform:scale(.8); opacity:.6; }
      100% { transform:scale(2.2); opacity:0; }
    }
    @keyframes starTwinkle {
      0%,100%{ opacity:.3; transform:scale(1); }
      50%    { opacity:1;  transform:scale(1.4); }
    }
    @keyframes groundWave {
      0%  { transform:translateX(0); }
      100%{ transform:translateX(-200px); }
    }
    @keyframes checkBounce{
      0%  { transform:scale(0) rotate(-12deg); }
      60% { transform:scale(1.2) rotate(4deg); }
      100%{ transform:scale(1) rotate(0); }
    }

    /* stagger helpers */
    .s1{animation:slideUp .55s .00s cubic-bezier(.22,.68,0,1.2) both}
    .s2{animation:slideUp .55s .08s cubic-bezier(.22,.68,0,1.2) both}
    .s3{animation:slideUp .55s .15s cubic-bezier(.22,.68,0,1.2) both}
    .s4{animation:slideUp .55s .22s cubic-bezier(.22,.68,0,1.2) both}
    .s5{animation:slideUp .55s .30s cubic-bezier(.22,.68,0,1.2) both}
    .s6{animation:slideUp .55s .38s cubic-bezier(.22,.68,0,1.2) both}
    .sl1{animation:slideLeft .55s .05s cubic-bezier(.22,.68,0,1.2) both}
    .sl2{animation:slideLeft .55s .13s cubic-bezier(.22,.68,0,1.2) both}
    .sl3{animation:slideLeft .55s .21s cubic-bezier(.22,.68,0,1.2) both}
    .fi{animation:fadeIn .4s ease both}
    .sc{animation:scaleUp .5s cubic-bezier(.22,.68,0,1.2) both}

    /* ── INPUT ── */
    .inp {
      width:100%; padding:13.5px 46px 13.5px 46px;
      border:2px solid #D4E4FF; border-radius:14px;
      font-family:'Cabinet Grotesk',sans-serif; font-size:14.5px; font-weight:600;
      color:#1A2B5E; background:#F5F9FF; outline:none;
      transition:border-color .25s,box-shadow .25s,background .25s;
    }
    .inp.nol{padding-left:16px}
    .inp::placeholder{color:#A8C2E8;font-weight:500}
    .inp:focus{border-color:#4F7FFF;background:#fff;box-shadow:0 0 0 5px rgba(79,127,255,.13)}
    .inp.er{border-color:#FB7185;background:#FFF5F7;box-shadow:0 0 0 5px rgba(251,113,133,.1)}

    /* ── BUTTON ── */
    .btn-main {
      width:100%; padding:15px; border-radius:16px; border:none; cursor:pointer;
      background:linear-gradient(135deg,#3362E8 0%,#5B8AFF 60%,#80AAFF 100%);
      background-size:200% 200%;
      color:#fff; font-family:'Cabinet Grotesk',sans-serif; font-size:15.5px; font-weight:800;
      letter-spacing:.2px; position:relative; overflow:hidden;
      transition:transform .18s,box-shadow .2s;
      box-shadow:0 10px 28px rgba(51,98,232,.42);
    }
    .btn-main::before {
      content:''; position:absolute; top:0; left:-80%; width:50%; height:100%;
      background:linear-gradient(90deg,transparent,rgba(255,255,255,.3),transparent);
      animation:shimmer 2.8s infinite;
    }
    .btn-main:hover  { transform:translateY(-2px); box-shadow:0 16px 38px rgba(51,98,232,.5); }
    .btn-main:active { transform:translateY(0);    box-shadow:0 5px 14px rgba(51,98,232,.38); }
    .btn-main:disabled{ opacity:.7; cursor:not-allowed; }

    /* ── GOOGLE BTN ── */
    .btn-g {
      width:100%; padding:13px 16px; border-radius:14px;
      border:2px solid #D4E4FF; background:#fff;
      font-family:'Cabinet Grotesk',sans-serif; font-size:14px; font-weight:700; color:#2D4080;
      cursor:pointer; display:flex; align-items:center; justify-content:center; gap:10px;
      transition:all .22s;
    }
    .btn-g:hover{ border-color:#4F7FFF; background:#F2F7FF; transform:translateY(-1px); box-shadow:0 6px 18px rgba(79,127,255,.15); }

    /* ── TABS ── */
    .tabbar{display:flex;background:#E8F0FF;border-radius:15px;padding:5px;gap:5px}
    .tab{
      flex:1;padding:11px 0;border-radius:10px;border:none;background:transparent;
      font-family:'Cabinet Grotesk',sans-serif;font-size:14px;font-weight:900;
      cursor:pointer;transition:all .25s;color:#8FAADC;letter-spacing:.2px;
    }
    .tab.on{background:#fff;color:#3362E8;box-shadow:0 3px 14px rgba(51,98,232,.2)}

    /* ── ROLE CARD ── */
    .rcard{
      border:2.5px solid #D4E4FF; border-radius:20px; padding:20px 22px;
      cursor:pointer; background:#fff; display:flex; align-items:center; gap:16px;
      transition:all .28s cubic-bezier(.22,.68,0,1.2);
      position:relative; overflow:hidden; text-align:left; width:100%;
    }
    .rcard:hover{border-color:#4F7FFF;transform:translateY(-4px);box-shadow:0 14px 36px rgba(79,127,255,.2)}
    .rcard::after{
      content:''; position:absolute; inset:0; opacity:0; pointer-events:none;
      background:linear-gradient(135deg,rgba(79,127,255,.04),rgba(128,170,255,.06));
      transition:opacity .28s;
    }
    .rcard:hover::after{opacity:1}

    /* ── CHECKBOX ── */
    .ck{
      width:22px; height:22px; border-radius:8px; border:2.5px solid #C2D8FF;
      flex-shrink:0; cursor:pointer; display:flex; align-items:center; justify-content:center;
      background:#fff; transition:all .22s;
    }
    .ck.on{background:linear-gradient(135deg,#3362E8,#6090FF);border-color:#3362E8}

    /* ── DIVIDER ── */
    .dv{display:flex;align-items:center;gap:12px;color:#B0C8EE;font-size:12px;font-weight:700;letter-spacing:.6px}
    .dv::before,.dv::after{content:'';flex:1;height:1.5px;background:#E2ECFF}

    /* ── BACK ── */
    .back{display:flex;align-items:center;gap:7px;background:none;border:none;cursor:pointer;color:#8FAADC;font-family:'Cabinet Grotesk',sans-serif;font-size:13.5px;font-weight:700;transition:color .2s;padding:0}
    .back:hover{color:#3362E8}

    /* ── SCROLLBAR ── */
    ::-webkit-scrollbar{width:4px}
    ::-webkit-scrollbar-thumb{background:#C2D8FF;border-radius:99px}
  `}</style>
);

/* ══════════════════════════════════════════════════════════════
   PARTICLE SYSTEM
══════════════════════════════════════════════════════════════ */
const PARTICLE_DATA = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  size: 5 + ((i * 7) % 12),
  left: `${8 + ((i * 19) % 82)}%`,
  delay: `${(i * 1.3) % 14}s`,
  dur: `${8 + ((i * 2.1) % 9)}s`,
  tx: `${-20 + ((i * 11) % 40)}px`,
  color: i % 3 === 0 ? "rgba(79,127,255,.35)" : i % 3 === 1 ? "rgba(128,170,255,.28)" : "rgba(255,255,255,.3)",
}));

const Particles = () => (
  <>
    {PARTICLE_DATA.map((p) => (
      <div
        key={p.id}
        style={{
          position: "absolute",
          bottom: -10,
          left: p.left,
          width: p.size,
          height: p.size,
          borderRadius: "50%",
          background: p.color,
          animation: `particleFly ${p.dur} ${p.delay} ease-in infinite`,
          "--tx": p.tx,
          pointerEvents: "none",
        }}
      />
    ))}
  </>
);

/* ══════════════════════════════════════════════════════════════
   KERATON / SOLO SKYLINE SVG ILLUSTRATION
══════════════════════════════════════════════════════════════ */
const SoloSkyline = () => (
  <svg viewBox="0 0 440 320" fill="none" style={{ width: "100%", maxWidth: 400, filter: "drop-shadow(0 16px 32px rgba(51,98,232,.2))" }}>
    <defs>
      <linearGradient id="sg1" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#C2D8FF" />
        <stop offset="100%" stopColor="#E8F2FF" />
      </linearGradient>
      <linearGradient id="sg2" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#4F7FFF" />
        <stop offset="100%" stopColor="#7AAAFF" />
      </linearGradient>
      <linearGradient id="sg3" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="100%" stopColor="#EEF5FF" />
      </linearGradient>
      <linearGradient id="sg4" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#D4E8FF" />
        <stop offset="100%" stopColor="#BFDBFF" />
      </linearGradient>
      <linearGradient id="sg5" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#3B6BFF" stopOpacity=".9" />
        <stop offset="100%" stopColor="#6090FF" stopOpacity=".7" />
      </linearGradient>
      <filter id="sf1" x="-15%" y="-15%" width="130%" height="130%">
        <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#3362E8" floodOpacity=".18" />
      </filter>
      <filter id="sf2" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#3362E8" floodOpacity=".22" />
      </filter>
    </defs>

    {/* Sky */}
    <rect width="440" height="320" rx="22" fill="url(#sg1)" />

    {/* Background soft gradient orb */}
    <ellipse cx="220" cy="130" rx="200" ry="140" fill="#C8DBFF" opacity=".35" />

    {/* Sun/Moon */}
    <circle cx="360" cy="52" r="32" fill="#FFF4CC" opacity=".9" style={{ animation: "floatB 8s ease-in-out infinite" }} />
    <circle cx="360" cy="52" r="22" fill="#FFE566" opacity=".95" />
    {[0, 60, 120, 180, 240, 300].map((a, i) => (
      <line
        key={i}
        x1={360 + Math.cos((a * Math.PI) / 180) * 26}
        y1={52 + Math.sin((a * Math.PI) / 180) * 26}
        x2={360 + Math.cos((a * Math.PI) / 180) * 36}
        y2={52 + Math.sin((a * Math.PI) / 180) * 36}
        stroke="#FFD700"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity=".7"
        style={{ animation: `starTwinkle ${2.5 + i * 0.4}s ease-in-out infinite`, animationDelay: `${i * 0.3}s` }}
      />
    ))}

    {/* Clouds */}
    <g style={{ animation: "floatB 9s ease-in-out infinite" }}>
      <ellipse cx="75" cy="68" rx="46" ry="21" fill="white" opacity=".92" />
      <ellipse cx="50" cy="75" rx="30" ry="18" fill="white" opacity=".92" />
      <ellipse cx="104" cy="75" rx="28" ry="17" fill="white" opacity=".92" />
    </g>
    <g style={{ animation: "floatB 12s ease-in-out infinite", animationDelay: "3s" }}>
      <ellipse cx="240" cy="44" rx="38" ry="17" fill="white" opacity=".75" />
      <ellipse cx="218" cy="50" rx="26" ry="14" fill="white" opacity=".75" />
      <ellipse cx="264" cy="50" rx="22" ry="13" fill="white" opacity=".75" />
    </g>

    {/* Stars */}
    {[
      [42, 38],
      [408, 30],
      [170, 28],
      [300, 20],
    ].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r="2.5" fill="#3362E8" opacity=".4" style={{ animation: `starTwinkle ${2 + i * 0.5}s ease-in-out infinite`, animationDelay: `${i * 0.6}s` }} />
    ))}

    {/* Ground wave */}
    <path d="M0 268 Q55 252 110 268 Q165 284 220 268 Q275 252 330 268 Q385 284 440 268 L440 320 L0 320 Z" fill="url(#sg4)" opacity=".6" />
    <path d="M0 278 Q55 264 110 278 Q165 292 220 278 Q275 264 330 278 Q385 292 440 278 L440 320 L0 320 Z" fill="url(#sg4)" opacity=".8" />

    {/* ── KERATON SURAKARTA (center piece) ── */}
    <g filter="url(#sf2)" style={{ animation: "floatB 10s ease-in-out infinite" }}>
      {/* Base platform */}
      <rect x="98" y="238" width="244" height="46" rx="8" fill="#EEF5FF" />
      <rect x="108" y="230" width="224" height="16" rx="6" fill="#D4E8FF" />

      {/* Main hall */}
      <rect x="136" y="168" width="168" height="80" rx="4" fill="url(#sg3)" />

      {/* Center tower */}
      <rect x="186" y="120" width="68" height="62" rx="4" fill="url(#sg3)" />
      {/* Center roof - tiered like Joglo */}
      <path d="M168 124 L220 88 L272 124 Z" fill="url(#sg2)" />
      <path d="M178 132 L220 100 L262 132 Z" fill="url(#sg2)" opacity=".85" />
      <path d="M190 140 L220 116 L250 140 Z" fill="url(#sg2)" opacity=".75" />
      {/* Finial */}
      <rect x="218" y="78" width="4" height="16" rx="2" fill="#3362E8" />
      <polygon points="220,66 224,78 216,78" fill="#5B8AFF" />
      <circle cx="220" cy="64" r="4" fill="#3362E8" style={{ animation: "starTwinkle 3s ease-in-out infinite" }} />

      {/* Left wing roof */}
      <path d="M118 174 L152 150 L186 174 Z" fill="url(#sg2)" opacity=".8" />
      <path d="M126 178 L152 158 L178 178 Z" fill="url(#sg2)" opacity=".65" />
      {/* Right wing roof */}
      <path d="M254 174 L288 150 L322 174 Z" fill="url(#sg2)" opacity=".8" />
      <path d="M262 178 L288 158 L314 178 Z" fill="url(#sg2)" opacity=".65" />

      {/* Columns */}
      {[148, 162, 176, 264, 278, 292].map((x, i) => (
        <rect key={i} x={x} y={174} width="7" height="60" rx="3.5" fill="#C8D8F8" />
      ))}

      {/* Main door arch */}
      <rect x="204" y="198" width="32" height="46" rx="4" fill="#3B6BFF" opacity=".9" />
      <path d="M204 202 Q220 190 236 202" fill="#3B6BFF" opacity=".9" />
      <rect x="210" y="204" width="10" height="38" rx="3" fill="#6090FF" opacity=".55" />
      <rect x="222" y="204" width="10" height="38" rx="3" fill="#6090FF" opacity=".55" />
      <circle cx="220" cy="220" r="3" fill="#C8D8F8" />

      {/* Side doors */}
      {[
        [146, 206, 16, 36],
        [278, 206, 16, 36],
      ].map(([x, y, w, h], i) => (
        <g key={i}>
          <rect x={x} y={y} width={w} height={h} rx="3" fill="#5B8AFF" opacity=".7" />
          <rect x={x + 3} y={y + 3} width={w - 6} height={h - 6} rx="2" fill="#7AAAFF" opacity=".5" />
        </g>
      ))}

      {/* Windows row */}
      {[
        [196, 174],
        [208, 174],
        [220, 174],
        [232, 174],
      ].map(([wx, wy], i) => (
        <rect key={i} x={wx} y={wy} width="8" height="10" rx="2" fill="#C8DAFF" opacity=".8" />
      ))}
      {/* Side windows */}
      {[
        [140, 182],
        [158, 182],
        [282, 182],
        [300, 182],
      ].map(([wx, wy], i) => (
        <rect key={i} x={wx} y={wy} width="10" height="12" rx="2.5" fill="#C8DAFF" opacity=".7" />
      ))}

      {/* Ornamental fence */}
      {Array.from({ length: 19 }, (_, i) => (
        <rect key={i} x={108 + i * 14} y={238} width="5" height="14" rx="2.5" fill="#8FAADC" opacity=".6" />
      ))}

      {/* Path to door */}
      <rect x="212" y="276" width="16" height="30" rx="4" fill="#C8D8F8" opacity=".6" />
    </g>

    {/* Left smaller building */}
    <g style={{ animation: "floatC 13s ease-in-out infinite" }}>
      <rect x="32" y="210" width="68" height="80" rx="6" fill="url(#sg3)" opacity=".8" />
      <path d="M22 216 L66 182 L110 216 Z" fill="url(#sg2)" opacity=".7" />
      <path d="M30 220 L66 190 L102 220 Z" fill="url(#sg2)" opacity=".55" />
      {[
        [46, 220],
        [62, 220],
        [72, 220],
      ].map(([x, y], i) => (
        <rect key={i} x={x} y={y} width="8" height="10" rx="2" fill="#C8DAFF" opacity=".7" />
      ))}
      <rect x="54" y="252" width="14" height="30" rx="3" fill="#5B8AFF" opacity=".6" />
    </g>

    {/* Right smaller building */}
    <g style={{ animation: "floatC 11s ease-in-out infinite", animationDelay: "2s" }}>
      <rect x="340" y="218" width="64" height="72" rx="6" fill="url(#sg3)" opacity=".78" />
      <path d="M330 224 L372 194 L414 224 Z" fill="url(#sg2)" opacity=".65" />
      <path d="M338 228 L372 202 L406 228 Z" fill="url(#sg2)" opacity=".52" />
      {[
        [352, 228],
        [366, 228],
        [376, 228],
      ].map(([x, y], i) => (
        <rect key={i} x={x} y={y} width="8" height="10" rx="2" fill="#C8DAFF" opacity=".65" />
      ))}
      <rect x="360" y="260" width="14" height="30" rx="3" fill="#5B8AFF" opacity=".55" />
    </g>

    {/* Floating badge: Jl. Slamet Riyadi */}
    <g style={{ animation: "floatA 5s ease-in-out infinite" }} filter="url(#sf1)">
      <rect x="12" y="146" width="100" height="42" rx="14" fill="white" />
      <text x="22" y="163" fontFamily="Cabinet Grotesk" fontSize="10" fontWeight="800" fill="#3362E8">
        📍 Lokasi
      </text>
      <text x="18" y="179" fontFamily="Cabinet Grotesk" fontSize="9" fontWeight="700" fill="#6A8FC4">
        Jl. Slamet Riyadi
      </text>
    </g>

    {/* Floating badge: Harga */}
    <g style={{ animation: "floatA 6s ease-in-out infinite", animationDelay: "1.5s" }} filter="url(#sf1)">
      <rect x="330" y="134" width="100" height="42" rx="14" fill="#3362E8" />
      <text x="343" y="151" fontFamily="Cabinet Grotesk" fontSize="10" fontWeight="800" fill="white">
        💰 Mulai
      </text>
      <text x="339" y="167" fontFamily="Cabinet Grotesk" fontSize="9" fontWeight="700" fill="#A0C0FF">
        Rp 500rb/bln
      </text>
    </g>

    {/* Floating badge: Rating */}
    <g style={{ animation: "floatB 7s ease-in-out infinite", animationDelay: ".8s" }} filter="url(#sf1)">
      <rect x="158" y="36" width="84" height="40" rx="14" fill="white" />
      <text x="172" y="53" fontFamily="Cabinet Grotesk" fontSize="10" fontWeight="800" fill="#3362E8">
        ⭐ 4.9
      </text>
      <text x="166" y="69" fontFamily="Cabinet Grotesk" fontSize="9" fontWeight="600" fill="#8FAADC">
        Top di Solo
      </text>
    </g>

    {/* Warungs/food stalls at base */}
    {[
      [112, 270],
      [316, 272],
    ].map(([bx, by], bi) => (
      <g key={bi} style={{ animation: `floatC ${7 + bi * 2}s ease-in-out infinite`, animationDelay: `${bi}s` }}>
        <rect x={bx} y={by} width="30" height="18" rx="3" fill={bi === 0 ? "#5B8AFF" : "#7AAAFF"} opacity=".5" />
        <path d={`M${bx - 4} ${by} L${bx + 15} ${by - 8} L${bx + 34} ${by} Z`} fill={bi === 0 ? "#3362E8" : "#5B8AFF"} opacity=".6" />
      </g>
    ))}
  </svg>
);

/* ══════════════════════════════════════════════════════════════
   APARTMENT SCENE (for Pemilik)
══════════════════════════════════════════════════════════════ */
const SoloApartment = () => (
  <svg viewBox="0 0 440 320" fill="none" style={{ width: "100%", maxWidth: 400, filter: "drop-shadow(0 16px 32px rgba(51,98,232,.2))" }}>
    <defs>
      <linearGradient id="ag1" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#C2D8FF" />
        <stop offset="100%" stopColor="#E8F2FF" />
      </linearGradient>
      <linearGradient id="ag2" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="100%" stopColor="#EEF5FF" />
      </linearGradient>
      <linearGradient id="ag3" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#4F7FFF" />
        <stop offset="100%" stopColor="#7AAAFF" />
      </linearGradient>
      <linearGradient id="ag4" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#D4E8FF" />
        <stop offset="100%" stopColor="#BFDBFF" />
      </linearGradient>
      <filter id="af1">
        <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#3362E8" floodOpacity=".2" />
      </filter>
      <filter id="af2">
        <feDropShadow dx="0" dy="12" stdDeviation="14" floodColor="#3362E8" floodOpacity=".25" />
      </filter>
    </defs>

    <rect width="440" height="320" rx="22" fill="url(#ag1)" />
    <ellipse cx="220" cy="140" rx="190" ry="130" fill="#C8DBFF" opacity=".3" />

    {/* Sun */}
    <circle cx="60" cy="56" r="28" fill="#FFF4CC" opacity=".88" style={{ animation: "floatB 9s ease-in-out infinite" }} />
    <circle cx="60" cy="56" r="19" fill="#FFE566" opacity=".95" />

    {/* Clouds */}
    <g style={{ animation: "floatB 10s ease-in-out infinite", animationDelay: "1s" }}>
      <ellipse cx="300" cy="58" rx="44" ry="20" fill="white" opacity=".88" />
      <ellipse cx="276" cy="65" rx="28" ry="17" fill="white" opacity=".88" />
      <ellipse cx="328" cy="65" rx="26" ry="16" fill="white" opacity=".88" />
    </g>

    {/* Ground */}
    <path d="M0 272 Q55 256 110 272 Q165 288 220 272 Q275 256 330 272 Q385 288 440 272 L440 320 L0 320 Z" fill="url(#ag4)" opacity=".7" />

    {/* Road */}
    <rect x="0" y="295" width="440" height="25" fill="#C8D8F8" opacity=".55" />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <rect key={i} x={14 + i * 74} y="305" width="44" height="4" rx="2" fill="white" opacity=".45" />
    ))}

    {/* Main tall apartment */}
    <g filter="url(#af2)" style={{ animation: "floatB 11s ease-in-out infinite" }}>
      <rect x="162" y="80" width="116" height="218" rx="12" fill="url(#ag2)" />
      {/* Roof levels */}
      <rect x="170" y="72" width="100" height="14" rx="7" fill="#4F7FFF" opacity=".85" />
      <rect x="182" y="64" width="76" height="12" rx="6" fill="#6090FF" opacity=".75" />
      <rect x="196" y="56" width="48" height="12" rx="6" fill="#80AAFF" opacity=".65" />
      {/* Antenna */}
      <rect x="218" y="40" width="4" height="20" rx="2" fill="#4F7FFF" />
      <circle cx="220" cy="38" r="5" fill="#3B6BFF" />
      <circle cx="220" cy="38" r="2.5" fill="white" style={{ animation: "starTwinkle 2s ease-in-out infinite" }} />
      {/* Pulse rings around antenna */}
      <circle cx="220" cy="38" r="10" fill="none" stroke="#4F7FFF" strokeWidth="1.5" opacity=".4" style={{ animation: "ringPulse 2s ease-out infinite" }} />
      <circle cx="220" cy="38" r="10" fill="none" stroke="#4F7FFF" strokeWidth="1.5" opacity=".4" style={{ animation: "ringPulse 2s .7s ease-out infinite" }} />

      {/* Windows - 5 floors x 3 cols */}
      {[0, 1, 2, 3, 4].map((row) =>
        [0, 1, 2].map((col) => {
          const wx = 178 + col * 32,
            wy = 92 + row * 36;
          const lit = (row + col) % 3 !== 2;
          return (
            <g key={`${row}-${col}`}>
              <rect x={wx} y={wy} width="22" height="24" rx="5" fill={lit ? "#C2D8FF" : "#EEF5FF"} />
              {lit && <rect x={wx + 2} y={wy + 2} width="8" height="8" rx="2.5" fill="white" opacity=".9" />}
              {lit && <rect x={wx + 12} y={wy + 14} width="8" height="8" rx="2.5" fill="white" opacity=".55" />}
            </g>
          );
        }),
      )}

      {/* Lobby */}
      <rect x="188" y="268" width="64" height="30" rx="8" fill="#7AAAFF" opacity=".5" />
      <rect x="200" y="274" width="40" height="24" rx="6" fill="#4F7FFF" opacity=".55" />
      <rect x="208" y="280" width="24" height="18" rx="4" fill="#3362E8" opacity=".5" />
      <circle cx="220" cy="290" r="2.5" fill="white" opacity=".8" />

      {/* Balconies */}
      {[1, 2, 3].map((r) => (
        <rect key={r} x={157} y={88 + r * 36} width="10" height={30} rx="3" fill="#D4E8FF" opacity=".7" />
      ))}
      {[1, 2, 3].map((r) => (
        <rect key={r} x={273} y={88 + r * 36} width="10" height={30} rx="3" fill="#D4E8FF" opacity=".7" />
      ))}
    </g>

    {/* Left building */}
    <g filter="url(#af1)" style={{ animation: "floatC 14s ease-in-out infinite" }}>
      <rect x="46" y="154" width="88" height="154" rx="10" fill="url(#ag2)" opacity=".88" />
      <rect x="52" y="147" width="76" height="12" rx="6" fill="#6090FF" opacity=".65" />
      <rect x="60" y="140" width="60" height="11" rx="5" fill="#7AAAFF" opacity=".55" />
      {[0, 1, 2, 3].map((r) => [0, 1].map((c) => <rect key={`l${r}${c}`} x={60 + c * 32} y={162 + r * 30} width="18" height="20" rx="4" fill={(r + c) % 2 === 0 ? "#C2D8FF" : "#EEF5FF"} opacity=".88" />))}
      <rect x="68" y="280" width="36" height="28" rx="6" fill="#6090FF" opacity=".5" />
    </g>

    {/* Right building */}
    <g filter="url(#af1)" style={{ animation: "floatC 12s ease-in-out infinite", animationDelay: "2s" }}>
      <rect x="306" y="168" width="80" height="140" rx="10" fill="url(#ag2)" opacity=".84" />
      <rect x="312" y="161" width="68" height="11" rx="5" fill="#6090FF" opacity=".6" />
      {[0, 1, 2].map((r) => [0, 1].map((c) => <rect key={`r${r}${c}`} x={318 + c * 28} y={175 + r * 30} width="16" height="18" rx="4" fill={r === 1 ? "#C2D8FF" : "#EEF5FF"} opacity=".82" />))}
      <rect x="322" y="280" width="32" height="28" rx="6" fill="#6090FF" opacity=".45" />
    </g>

    {/* Street lamps */}
    {[
      [140, 264],
      [300, 264],
    ].map(([lx, ly], i) => (
      <g key={i}>
        <rect x={lx - 2} y={ly} width="4" height="38" rx="2" fill="#7AAAFF" opacity=".6" />
        <ellipse cx={lx} cy={ly} rx="10" ry="5" fill="#7AAAFF" opacity=".4" />
        <circle cx={lx} cy={ly - 2} r="6" fill="#FFEEBB" opacity=".9" style={{ animation: "starTwinkle 3s ease-in-out infinite" }} />
        <circle cx={lx} cy={ly - 2} r="14" fill="#FFEEBB" opacity=".12" style={{ animation: "starTwinkle 3s ease-in-out infinite" }} />
      </g>
    ))}

    {/* Floating badges */}
    <g filter="url(#af1)" style={{ animation: "floatA 5s ease-in-out infinite" }}>
      <rect x="14" y="140" width="100" height="44" rx="14" fill="white" />
      <text x="24" y="158" fontFamily="Cabinet Grotesk" fontSize="10" fontWeight="800" fill="#3362E8">
        📊 Pendapatan
      </text>
      <text x="20" y="174" fontFamily="Cabinet Grotesk" fontSize="9" fontWeight="700" fill="#22c55e">
        +32% bulan ini
      </text>
    </g>
    <g filter="url(#af1)" style={{ animation: "floatA 6.5s ease-in-out infinite", animationDelay: "1.5s" }}>
      <rect x="326" y="130" width="104" height="44" rx="14" fill="#3362E8" />
      <text x="338" y="148" fontFamily="Cabinet Grotesk" fontSize="10" fontWeight="800" fill="white">
        🏠 Hunian
      </text>
      <text x="334" y="164" fontFamily="Cabinet Grotesk" fontSize="9" fontWeight="700" fill="#A0C0FF">
        16/16 Terisi ✓
      </text>
    </g>
    <g filter="url(#af1)" style={{ animation: "floatB 7s ease-in-out infinite", animationDelay: ".5s" }}>
      <rect x="150" y="30" width="96" height="40" rx="14" fill="white" />
      <text x="164" y="48" fontFamily="Cabinet Grotesk" fontSize="10" fontWeight="800" fill="#3362E8">
        🏙 Area Solo
      </text>
      <text x="162" y="62" fontFamily="Cabinet Grotesk" fontSize="9" fontWeight="600" fill="#8FAADC">
        Surakarta, Jawa Tengah
      </text>
    </g>
  </svg>
);

/* ══════════════════════════════════════════════════════════════
   ICONS
══════════════════════════════════════════════════════════════ */
const Ic = (p) => (
  <svg width={p.s || 20} height={p.s || 20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={p.w || 1.9} strokeLinecap="round" strokeLinejoin="round">
    {p.ch}
  </svg>
);
const HomeIco = ({ s = 22 }) => (
  <Ic
    s={s}
    ch={
      <>
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </>
    }
  />
);
const SearchIco = ({ s = 22 }) => (
  <Ic
    s={s}
    ch={
      <>
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </>
    }
  />
);
const UserIco = ({ s = 17 }) => (
  <Ic
    s={s}
    ch={
      <>
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </>
    }
  />
);
const MailIco = ({ s = 17 }) => (
  <Ic
    s={s}
    ch={
      <>
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </>
    }
  />
);
const PhoneIco = ({ s = 17 }) => (
  <Ic
    s={s}
    ch={
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.41 2 2 0 0 1 3.6 1.25h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.9a16 16 0 0 0 6.29 6.29l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    }
  />
);
const LockIco = ({ s = 17 }) => (
  <Ic
    s={s}
    ch={
      <>
        <rect x="3" y="11" width="18" height="11" rx="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </>
    }
  />
);
const EyeIco = ({ open }) =>
  open ? (
    <Ic
      s={17}
      ch={
        <>
          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
          <circle cx="12" cy="12" r="3" />
        </>
      }
    />
  ) : (
    <Ic
      s={17}
      ch={
        <>
          <path d="M17.94 17.94A10 10 0 0 1 12 20c-7 0-11-8-11-8a18.5 18.5 0 0 1 5.06-5.94" />
          <path d="M9.9 4.24A9.1 9.1 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
          <line x1="1" y1="1" x2="23" y2="23" />
        </>
      }
    />
  );
const ChevR = ({ s = 17 }) => <Ic s={s} w={2.3} ch={<path d="M9 18l6-6-6-6" />} />;
const ChevL = ({ s = 17 }) => <Ic s={s} w={2.3} ch={<path d="M15 18l-6-6 6-6" />} />;
const CheckIco = () => (
  <svg width={13} height={13} viewBox="0 0 12 12" fill="none">
    <path d="M2 6l3 3 5-5" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const TickIco = () => (
  <svg width={36} height={36} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);
const GoogleIco = () => (
  <svg width={19} height={19} viewBox="0 0 24 24">
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
  </svg>
);

/* ══════════════════════════════════════════════════════════════
   FIELD
══════════════════════════════════════════════════════════════ */
function Field({ label, type = "text", ph, value, onChange, error, leftIco, eyeState, onEye }) {
  return (
    <div style={{ marginBottom: 13 }}>
      <label style={{ display: "block", fontSize: 13, fontWeight: 800, color: "#1A2B5E", marginBottom: 7, letterSpacing: 0.1 }}>{label}</label>
      <div style={{ position: "relative" }}>
        {leftIco && <div style={{ position: "absolute", left: 15, top: "50%", transform: "translateY(-50%)", color: "#A0C0E8", pointerEvents: "none", display: "flex" }}>{leftIco}</div>}
        <input
          className={`inp${!leftIco ? " nol" : ""}${error ? " er" : ""}`}
          type={eyeState !== undefined ? (eyeState ? "text" : "password") : type}
          placeholder={ph}
          value={value}
          onChange={onChange}
          style={{ paddingRight: eyeState !== undefined ? 46 : 16 }}
        />
        {eyeState !== undefined && (
          <button
            type="button"
            onClick={onEye}
            style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "#A0C0E8", display: "flex", transition: "color .2s" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#3362E8")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#A0C0E8")}
          >
            <EyeIco open={eyeState} />
          </button>
        )}
      </div>
      {error && (
        <p style={{ fontSize: 12, color: "#FB7185", marginTop: 5, fontWeight: 700, display: "flex", alignItems: "center", gap: 5 }}>
          <span>⚠️</span>
          {error}
        </p>
      )}
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════
   ROLE SELECTOR PAGE
══════════════════════════════════════════════════════════════ */
function RoleSelector({ onSelect }) {
  const [hov, setHov] = useState(null);
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setTick((x) => x + 1), 80);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={{ display: "flex", height: "100vh", overflow: "hidden" }}>
      {/* ── LEFT HERO ── */}
      <div
        style={{
          flex: 1,
          position: "relative",
          overflow: "hidden",
          background: "linear-gradient(145deg,#dceeff 0%,#c2d8ff 40%,#b0cbff 100%)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          padding: "44px 36px",
        }}
      >
        {/* Animated orbs */}
        <div
          style={{
            position: "absolute",
            width: 480,
            height: 480,
            borderRadius: "50%",
            background: "radial-gradient(circle,rgba(79,127,255,.22),transparent 68%)",
            top: "45%",
            left: "50%",
            transform: "translate(-50%,-50%)",
            animation: "orbMove 16s ease-in-out infinite",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 300,
            height: 300,
            borderRadius: "50%",
            background: "radial-gradient(circle,rgba(51,98,232,.15),transparent 65%)",
            bottom: "8%",
            right: "-4%",
            animation: "orbMove2 20s ease-in-out infinite",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 200,
            height: 200,
            borderRadius: "50%",
            background: "radial-gradient(circle,rgba(128,170,255,.18),transparent 65%)",
            top: "5%",
            left: "-3%",
            animation: "orbMove 24s ease-in-out infinite reverse",
            pointerEvents: "none",
          }}
        />

        {/* Particles */}
        <Particles />

        {/* Logo */}
        <div className="s1" style={{ marginBottom: 28, textAlign: "center", position: "relative", zIndex: 2 }}>
          <div style={{ position: "relative", display: "inline-block", marginBottom: 12 }}>
            <div
              style={{
                width: 76,
                height: 76,
                borderRadius: 26,
                background: "linear-gradient(135deg,#3362E8,#6090FF)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
                margin: "0 auto",
                boxShadow: "0 14px 40px rgba(51,98,232,.4)",
                animation: "pulseGlow 3s ease-in-out infinite",
              }}
            >
              <HomeIco s={32} />
            </div>
            {/* Pulse rings */}
            <div style={{ position: "absolute", inset: -8, borderRadius: 34, border: "2px solid rgba(51,98,232,.25)", animation: "ringPulse 2.5s ease-out infinite" }} />
            <div style={{ position: "absolute", inset: -8, borderRadius: 34, border: "2px solid rgba(51,98,232,.25)", animation: "ringPulse 2.5s .8s ease-out infinite" }} />
          </div>
          <h1 style={{ lineHeight: 1.05, marginBottom: 2 }}>
            <span style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: "italic", fontWeight: 700, fontSize: 52, color: "#1A2B5E", letterSpacing: "-1.5px", display: "block" }}>Kost</span>
            <span style={{ fontFamily: "'Clash Display',sans-serif", fontWeight: 700, fontSize: 56, color: "#3362E8", letterSpacing: "-2px", display: "block", lineHeight: 0.95 }}>Solo</span>
          </h1>
          <p style={{ color: "#5A7FBB", marginTop: 8, fontSize: 14, fontWeight: 700, letterSpacing: 0.3, fontFamily: "'Cabinet Grotesk',sans-serif" }}>Platform Kost #1 di Surakarta</p>
          {/* Tagline chip */}
          <div
            style={{ display: "inline-flex", alignItems: "center", gap: 7, background: "rgba(255,255,255,.75)", backdropFilter: "blur(8px)", borderRadius: 99, padding: "7px 16px", marginTop: 12, border: "1.5px solid rgba(79,127,255,.25)" }}
          >
            <span style={{ fontSize: 13 }}>🏙</span>
            <span style={{ fontSize: 12.5, fontWeight: 800, color: "#3362E8" }}>Jl. Slamet Riyadi · UNS · ISI · UMS</span>
          </div>
        </div>

        {/* Illustration */}
        <div className="s2" style={{ width: "100%", maxWidth: 400, position: "relative", zIndex: 2 }}>
          <SoloSkyline />
        </div>

        {/* Trust chips */}
        <div className="s3" style={{ display: "flex", gap: 10, marginTop: 22, flexWrap: "wrap", justifyContent: "center", position: "relative", zIndex: 2 }}>
          {[
            ["🏠", "8.000+ Kost"],
            ["📍", "Seluruh Solo"],
            ["⭐", "4.9 Rating"],
            ["✅", "100% Gratis"],
          ].map(([e, t]) => (
            <div
              key={t}
              style={{
                background: "rgba(255,255,255,.8)",
                backdropFilter: "blur(6px)",
                borderRadius: 99,
                padding: "7px 14px",
                border: "1.5px solid rgba(79,127,255,.22)",
                display: "flex",
                alignItems: "center",
                gap: 7,
                boxShadow: "0 2px 10px rgba(51,98,232,.1)",
              }}
            >
              <span style={{ fontSize: 14 }}>{e}</span>
              <span style={{ fontSize: 12, fontWeight: 800, color: "#3362E8" }}>{t}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── RIGHT SELECTOR ── */}
      <div style={{ width: 480, background: "white", display: "flex", flexDirection: "column", justifyContent: "center", padding: "52px 48px", overflowY: "auto", borderLeft: "1px solid #E0ECFF", position: "relative" }}>
        {/* Decorative top-right gradient */}
        <div style={{ position: "absolute", top: 0, right: 0, width: 200, height: 200, borderRadius: "0 0 0 100%", background: "linear-gradient(225deg,#EBF3FF,transparent)", pointerEvents: "none" }} />

        <div className="sl1" style={{ position: "relative", zIndex: 1 }}>
          {/* Live badge */}
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#EBF3FF", borderRadius: 99, padding: "7px 16px", marginBottom: 22, border: "1.5px solid #C2D8FF" }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#22c55e", animation: "pulseGlow 2s ease-in-out infinite", boxShadow: "0 0 0 3px rgba(34,197,94,.2)" }} />
            <span style={{ fontSize: 12, fontWeight: 800, color: "#3362E8", letterSpacing: 0.5 }}>SELAMAT DATANG DI KOST SOLO</span>
          </div>

          <h2 style={{ fontSize: 34, fontWeight: 700, color: "#1A2B5E", marginBottom: 10, lineHeight: 1.1, fontFamily: "'Clash Display',sans-serif", letterSpacing: "-1px" }}>Saya seorang...</h2>
          <p style={{ fontSize: 14, color: "#8FAADC", fontWeight: 500, marginBottom: 34, lineHeight: 1.7 }}>Pilih peran Anda agar Kost Solo dapat memberikan pengalaman terbaik untuk kebutuhan Anda.</p>

          {/* Role cards */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 36 }}>
            {[
              { key: "pencari", emoji: "🔍", title: "Pencari Kost", desc: "Cari kost di Solo sesuai kebutuhan & anggaran", color: "#3362E8", bg: "#EBF3FF", border: "#C2D8FF" },
              { key: "pemilik", emoji: "🏠", title: "Pemilik Kost", desc: "Daftarkan & kelola properti kost Anda di Solo", color: "#0891b2", bg: "#ECFEFF", border: "#A5F3FC" },
            ].map((r, i) => (
              <button
                key={r.key}
                className="rcard"
                style={{
                  borderColor: hov === r.key ? r.color : r.border,
                  boxShadow: hov === r.key ? `0 14px 38px ${r.color}26` : "none",
                  transition: "all .28s cubic-bezier(.22,.68,0,1.2)",
                  animationDelay: `${i * 0.1}s`,
                }}
                onMouseEnter={() => setHov(r.key)}
                onMouseLeave={() => setHov(null)}
                onClick={() => onSelect(r.key)}
              >
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 18,
                    background: hov === r.key ? r.bg : "#F4F8FF",
                    border: `2px solid ${hov === r.key ? r.color + "50" : "#DDE8FF"}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 26,
                    flexShrink: 0,
                    transition: "all .28s",
                  }}
                >
                  {r.emoji}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
                    <span style={{ fontWeight: 800, fontSize: 16, color: "#1A2B5E" }}>{r.title}</span>
                    <span style={{ fontSize: 11, fontWeight: 800, color: "#16a34a", background: "#f0fdf4", padding: "3px 10px", borderRadius: 99, border: "1px solid #bbf7d0" }}>Gratis</span>
                  </div>
                  <span style={{ fontSize: 13.5, color: "#8FAADC", fontWeight: 500, lineHeight: 1.5 }}>{r.desc}</span>
                </div>
                <div style={{ color: hov === r.key ? r.color : "#C2D8FF", transition: "all .25s", flexShrink: 0, transform: hov === r.key ? "translateX(5px) scale(1.1)" : "none" }}>
                  <ChevR s={18} />
                </div>
              </button>
            ))}
          </div>

          {/* Area chips */}
          <div style={{ background: "#F4F8FF", borderRadius: 16, padding: "14px 16px", border: "1.5px solid #DDE8FF", marginBottom: 26 }}>
            <p style={{ fontSize: 11.5, fontWeight: 800, color: "#8FAADC", marginBottom: 10, letterSpacing: 0.5 }}>AREA YANG TERSEDIA DI SOLO</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
              {["Laweyan", "Banjarsari", "Jebres", "Pasar Kliwon", "Serengan", "UNS", "UMS", "ISI Surakarta"].map((a) => (
                <span key={a} style={{ fontSize: 12, fontWeight: 700, color: "#3362E8", background: "white", padding: "4px 12px", borderRadius: 99, border: "1.5px solid #C2D8FF" }}>
                  {a}
                </span>
              ))}
            </div>
          </div>

          <p style={{ fontSize: 12.5, color: "#C2D8FF", textAlign: "center", fontWeight: 600 }}>
            Dengan melanjutkan, Anda menyetujui <span style={{ color: "#3362E8", cursor: "pointer", textDecoration: "underline" }}>Syarat & Ketentuan</span> Kost Solo
          </p>
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════
   AUTH FORM
══════════════════════════════════════════════════════════════ */
function AuthForm({ role, onBack }) {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ nama: "", email: "", hp: "", password: "", confirm: "", agreed: false });
  const [showPw, setShowPw] = useState(false);
  const [showCf, setShowCf] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const isLogin = mode === "login";
  const isPencari = role === "pencari";
  const roleLabel = isPencari ? "Pencari Kost" : "Pemilik Kost";
  const roleColor = isPencari ? "#3362E8" : "#0891b2";
  const roleBg = isPencari ? "#EBF3FF" : "#ECFEFF";
  const roleBorder = isPencari ? "#C2D8FF" : "#A5F3FC";
  const roleEmoji = isPencari ? "🔍" : "🏠";

  const upd = (k) => (e) => {
    const v = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((er) => ({ ...er, [k]: "" }));
  };

  const validate = () => {
    const e = {};
    if (!isLogin && !form.nama.trim()) e.nama = "Nama lengkap wajib diisi";
    if (!form.email.trim()) e.email = "Email atau nomor HP wajib diisi";
    if (form.password.length < 6) e.password = "Password minimal 6 karakter";
    if (!isLogin && form.password !== form.confirm) e.confirm = "Konfirmasi password tidak cocok";
    if (!isLogin && !form.agreed) e.agreed = "Centang persetujuan untuk melanjutkan";
    return e;
  };

  const submit = async () => {
    const e = validate();
    if (Object.keys(e).length) {
      setErrors(e);
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1400));
    setLoading(false);
    setSuccess(true);
  };

  const sw = (m) => {
    setMode(m);
    setErrors({});
    setSuccess(false);
    setForm({ nama: "", email: "", hp: "", password: "", confirm: "", agreed: false });
  };

  return (
    <div style={{ display: "flex", height: "100vh", overflow: "hidden" }}>
      {/* ── LEFT PANEL ── */}
      <div
        style={{
          width: 430,
          flexShrink: 0,
          position: "relative",
          overflow: "hidden",
          background: "linear-gradient(150deg,#dceeff 0%,#c2d8ff 50%,#b0cbff 100%)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "36px 32px 32px",
        }}
      >
        {/* Orbs */}
        <div
          style={{
            position: "absolute",
            width: 360,
            height: 360,
            borderRadius: "50%",
            background: "radial-gradient(circle,rgba(79,127,255,.2),transparent 65%)",
            top: "40%",
            left: "50%",
            transform: "translate(-50%,-50%)",
            animation: "orbMove 18s ease-in-out infinite",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 220,
            height: 220,
            borderRadius: "50%",
            background: "radial-gradient(circle,rgba(51,98,232,.14),transparent 65%)",
            bottom: "5%",
            right: "-5%",
            animation: "orbMove2 22s ease-in-out infinite",
            pointerEvents: "none",
          }}
        />
        <Particles />

        {/* Logo */}
        <div style={{ position: "relative", zIndex: 2 }} className="s1">
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 16,
                background: "linear-gradient(135deg,#3362E8,#6090FF)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
                boxShadow: "0 8px 24px rgba(51,98,232,.35)",
              }}
            >
              <HomeIco s={20} />
            </div>
            <div>
              <span style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: "italic", fontWeight: 700, fontSize: 14, color: "#1A2B5E", letterSpacing: "-0.3px", display: "inline" }}>Kost </span>
              <span style={{ fontFamily: "'Clash Display',sans-serif", fontWeight: 700, fontSize: 20, color: "#3362E8", letterSpacing: "-0.8px", display: "inline" }}>Solo</span>
              <span style={{ fontSize: 11, fontWeight: 700, color: "#5A7FBB", letterSpacing: 0.3, display: "block", fontFamily: "'Cabinet Grotesk',sans-serif" }}>Surakarta, Jawa Tengah</span>
            </div>
          </div>
        </div>

        {/* Illustration */}
        <div style={{ position: "relative", zIndex: 2, flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "12px 0" }} className="s2">
          {isPencari ? <SoloSkyline /> : <SoloApartment />}
        </div>

        {/* Info card */}
        <div className="s3" style={{ position: "relative", zIndex: 2, background: "rgba(255,255,255,.78)", backdropFilter: "blur(14px)", borderRadius: 20, padding: "18px 20px", border: "1.5px solid rgba(79,127,255,.2)" }}>
          <h3 style={{ fontSize: 17, fontWeight: 700, color: "#1A2B5E", marginBottom: 12, lineHeight: 1.2, fontFamily: "'Clash Display',sans-serif", letterSpacing: "-.5px" }}>
            {isPencari ? "🏡 Kost terbaik di Solo, untukmu!" : "🏢 Kelola kost Solo dengan mudah!"}
          </h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            {(isPencari
              ? [
                  ["📍", "Laweyan & Banjarsari"],
                  ["🏫", "Dekat UNS & UMS"],
                  ["💰", "Mulai Rp500rb/bln"],
                  ["🔒", "100% Gratis & Aman"],
                ]
              : [
                  ["📊", "Dashboard Real-time"],
                  ["👥", "Kelola Penyewa"],
                  ["💰", "Laporan Pendapatan"],
                  ["📱", "Notifikasi Instan"],
                ]
            ).map(([e, t]) => (
              <div key={t} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, fontWeight: 700, color: "#3362E8" }}>
                <span style={{ fontSize: 13 }}>{e}</span>
                <span style={{ color: "#5A7FBB", fontWeight: 600, fontSize: 11.5, lineHeight: 1.3 }}>{t}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── RIGHT FORM PANEL ── */}
      <div style={{ flex: 1, background: "white", display: "flex", flexDirection: "column", overflowY: "auto", borderLeft: "1px solid #E0ECFF", position: "relative" }}>
        {/* Decorative blob top-right */}
        <div style={{ position: "absolute", top: 0, right: 0, width: 240, height: 240, borderRadius: "0 0 0 100%", background: "linear-gradient(225deg,#EBF3FF,transparent 70%)", pointerEvents: "none", zIndex: 0 }} />

        {/* Sticky topbar */}
        <div
          style={{
            position: "sticky",
            top: 0,
            zIndex: 20,
            background: "rgba(255,255,255,.92)",
            backdropFilter: "blur(16px)",
            borderBottom: "1px solid #E8F0FF",
            padding: "13px 40px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <button className="back" onClick={onBack}>
            <ChevL s={15} /> Ganti Peran
          </button>
          <div style={{ display: "flex", alignItems: "center", gap: 8, background: roleBg, borderRadius: 99, padding: "6px 16px", border: `1.5px solid ${roleBorder}` }}>
            <span style={{ fontSize: 13 }}>{roleEmoji}</span>
            <span style={{ fontSize: 12.5, fontWeight: 800, color: roleColor }}>{roleLabel}</span>
            <span style={{ fontSize: 11, fontWeight: 800, color: "#16a34a", background: "#f0fdf4", padding: "2px 9px", borderRadius: 99, border: "1px solid #bbf7d0" }}>Gratis</span>
          </div>
        </div>

        {/* Main form */}
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "24px 40px", position: "relative", zIndex: 1 }}>
          <div className="sl1" style={{ width: "100%", maxWidth: 408 }}>
            {/* Heading */}
            <div style={{ marginBottom: 24 }} className="s1">
              <div style={{ display: "flex", alignItems: "center", gap: 13, marginBottom: 12 }}>
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 17,
                    background: `linear-gradient(135deg,${roleColor},${roleColor}99)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "white",
                    boxShadow: `0 8px 22px ${roleColor}40`,
                  }}
                >
                  {isPencari ? <SearchIco s={22} /> : <HomeIco s={22} />}
                </div>
                <div>
                  <p style={{ fontSize: 11.5, fontWeight: 800, color: roleColor, letterSpacing: 0.8, textTransform: "uppercase", marginBottom: 2 }}>{roleLabel} — Kost Solo</p>
                  <h2 style={{ fontSize: 28, fontWeight: 700, color: "#1A2B5E", letterSpacing: "-1px", lineHeight: 1.05, fontFamily: "'Clash Display',sans-serif" }}>{isLogin ? "Halo, Selamat\nDatang! 👋" : "Daftar Akun\nBaru ✨"}</h2>
                </div>
              </div>
              <p style={{ fontSize: 13.5, color: "#8FAADC", fontWeight: 500, lineHeight: 1.65 }}>{isLogin ? "Masuk ke akun Kost Solo Anda dan nikmati semua fitur terbaik." : "Daftar gratis — hanya butuh 1 menit, tanpa biaya apapun!"}</p>
            </div>

            {/* Tabs */}
            <div className="tabbar s2" style={{ marginBottom: 20 }}>
              {[
                ["login", "🔑  Masuk"],
                ["register", "📝  Daftar Gratis"],
              ].map(([m, lbl]) => (
                <button key={m} className={`tab${mode === m ? " on" : ""}`} onClick={() => sw(m)}>
                  {lbl}
                </button>
              ))}
            </div>

            {success ? (
              <div className="fi" style={{ textAlign: "center", padding: "28px 0 12px" }}>
                <div style={{ position: "relative", display: "inline-block", marginBottom: 18 }}>
                  <div
                    style={{
                      width: 84,
                      height: 84,
                      borderRadius: "50%",
                      background: `linear-gradient(135deg,${roleColor},${roleColor}AA)`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      margin: "0 auto",
                      boxShadow: `0 14px 40px ${roleColor}45`,
                      animation: "popIn .45s cubic-bezier(.22,.68,0,1.3) both",
                    }}
                  >
                    <TickIco />
                  </div>
                  <div style={{ position: "absolute", inset: -8, borderRadius: "50%", border: `2px solid ${roleColor}40`, animation: "ringPulse 2s ease-out infinite" }} />
                </div>
                <h3 style={{ fontSize: 28, fontWeight: 700, color: "#1A2B5E", marginBottom: 8, fontFamily: "'Clash Display',sans-serif", letterSpacing: "-1px" }}>{isLogin ? "Berhasil Masuk! 🎉" : "Pendaftaran Berhasil! 🎉"}</h3>
                <p style={{ fontSize: 13.5, color: "#8FAADC", marginBottom: 26, lineHeight: 1.75, fontWeight: 500 }}>
                  Selamat datang di Kost Solo{form.nama ? `, ${form.nama}` : ""}!<br />
                  {isPencari ? "Temukan kost impianmu di Surakarta sekarang." : "Mulai kelola properti kost Solo Anda."}
                </p>
                <button
                  className="btn-main"
                  onClick={() => {
                    setSuccess(false);
                    setForm({ nama: "", email: "", hp: "", password: "", confirm: "", agreed: false });
                  }}
                >
                  Kembali ke Beranda
                </button>
              </div>
            ) : (
              <div className="s3">
                {!isLogin && <Field label="Nama Lengkap" ph="Contoh: Budi Santoso" value={form.nama} onChange={upd("nama")} error={errors.nama} leftIco={<UserIco />} />}

                <Field label={isLogin ? "Email / Nomor HP" : "Email"} ph={isLogin ? "email@kamu.com atau 08xx-xxxx" : "email@kamu.com"} value={form.email} onChange={upd("email")} error={errors.email} leftIco={<MailIco />} />

                {!isLogin && <Field label="Nomor HP" type="tel" ph="08xx-xxxx-xxxx" value={form.hp} onChange={upd("hp")} leftIco={<PhoneIco />} />}

                <Field label="Password" ph="Minimal 6 karakter" value={form.password} onChange={upd("password")} error={errors.password} leftIco={<LockIco />} eyeState={showPw} onEye={() => setShowPw((p) => !p)} />

                {!isLogin && <Field label="Konfirmasi Password" ph="Ketik ulang password" value={form.confirm} onChange={upd("confirm")} error={errors.confirm} leftIco={<LockIco />} eyeState={showCf} onEye={() => setShowCf((p) => !p)} />}

                {isLogin && (
                  <div style={{ textAlign: "right", marginTop: -4, marginBottom: 18 }}>
                    <button style={{ background: "none", border: "none", fontSize: 13, color: roleColor, fontWeight: 800, cursor: "pointer", fontFamily: "'Cabinet Grotesk',sans-serif" }}>Lupa password?</button>
                  </div>
                )}

                {!isLogin && (
                  <div className="s4" style={{ margin: "8px 0 18px", padding: "15px 16px", background: "#F4F8FF", borderRadius: 16, border: "2px solid #DDE8FF" }}>
                    <label style={{ display: "flex", gap: 12, cursor: "pointer", alignItems: "flex-start" }} onClick={() => setForm((f) => ({ ...f, agreed: !f.agreed }))}>
                      <div className={`ck${form.agreed ? " on" : ""}`} style={{ marginTop: 2, flexShrink: 0 }}>
                        {form.agreed && (
                          <div style={{ animation: "checkBounce .3s cubic-bezier(.22,.68,0,1.3) both" }}>
                            <CheckIco />
                          </div>
                        )}
                      </div>
                      <span style={{ fontSize: 13, color: "#2D4080", lineHeight: 1.8, fontWeight: 500 }}>
                        Dengan klik <strong style={{ color: "#1A2B5E", fontWeight: 900 }}>Setujui & Daftar</strong>, saya menyatakan telah membaca dan menyetujui{" "}
                        <span style={{ color: roleColor, textDecoration: "underline", cursor: "pointer", fontWeight: 800 }}>Syarat & Ketentuan</span> serta{" "}
                        <span style={{ color: roleColor, textDecoration: "underline", cursor: "pointer", fontWeight: 800 }}>Kebijakan Privasi</span> Kost Solo.
                      </span>
                    </label>
                    {errors.agreed && (
                      <p style={{ fontSize: 12, color: "#FB7185", marginTop: 8, fontWeight: 700, display: "flex", alignItems: "center", gap: 5 }}>
                        <span>⚠️</span>
                        {errors.agreed}
                      </p>
                    )}
                  </div>
                )}

                {isLogin && <div style={{ marginBottom: 4 }} />}

                <button className="btn-main s5" onClick={submit} disabled={loading}>
                  {loading ? (
                    <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
                      <svg style={{ animation: "spin .8s linear infinite", display: "inline" }} width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2.5} strokeLinecap="round">
                        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                      </svg>
                      Memproses...
                    </span>
                  ) : isLogin ? (
                    "Masuk Sekarang →"
                  ) : (
                    "Setujui & Daftar Gratis →"
                  )}
                </button>

                <div className="dv s5" style={{ margin: "16px 0" }}>
                  atau masuk dengan
                </div>

                <button className="btn-g">
                  <GoogleIco /> Lanjutkan dengan Google
                </button>

                <p style={{ textAlign: "center", fontSize: 13.5, color: "#8FAADC", marginTop: 20, fontWeight: 600 }}>
                  {isLogin ? "Belum punya akun? " : "Sudah punya akun? "}
                  <button onClick={() => sw(isLogin ? "register" : "login")} style={{ background: "none", border: "none", color: roleColor, fontWeight: 900, cursor: "pointer", fontFamily: "'Cabinet Grotesk',sans-serif", fontSize: 13.5 }}>
                    {isLogin ? "Daftar Gratis Sekarang" : "Masuk di Sini"}
                  </button>
                </p>

                {/* Footer */}
                <div style={{ marginTop: 22, paddingTop: 16, borderTop: "1.5px solid #EEF5FF", textAlign: "center" }}>
                  <p style={{ fontSize: 11.5, color: "#C2D8FF", fontWeight: 600 }}>
                    🏙 Kost Solo · Melayani seluruh wilayah Surakarta
                    <br />
                    <span style={{ color: "#8FAADC" }}>Laweyan · Banjarsari · Jebres · Pasar Kliwon · Serengan</span>
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════
   APP
══════════════════════════════════════════════════════════════ */
export default function App() {
  const [role, setRole] = useState(null);
  return (
    <>
      <Styles />
      {!role ? <RoleSelector onSelect={setRole} /> : <AuthForm role={role} onBack={() => setRole(null)} />}
    </>
  );
}
