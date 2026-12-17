<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>DC-SDI REAL-TIME MONITORING | RACK 61, 77 & 139</title>
<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cstyle%3E:root%7B--a:%2322D3EE;--b:%23818CF8;--c:%23C084FC;--body:%230E1626;--ink:%23060A14;--slot:%23111C34;--ss:%232A4170%7D%40media (prefers-color-scheme:light)%7B:root%7B--a:%230B63F6;--b:%236D5BF6;--c:%23B15CF0;--body:%23FFFFFF;--ink:%230A1224;--slot:%23E6EEFF;--ss:%239DB8EC%7D%7D%3C/style%3E%3Cdefs%3E%3ClinearGradient id='e' gradientUnits='userSpaceOnUse' x1='6' y1='58' x2='58' y2='6'%3E%3Cstop offset='0' stop-color='var(--a)'/%3E%3Cstop offset='.55' stop-color='var(--b)'/%3E%3Cstop offset='1' stop-color='var(--c)'/%3E%3C/linearGradient%3E%3ClinearGradient id='h' gradientUnits='userSpaceOnUse' x1='19' y1='0' x2='34' y2='0'%3E%3Cstop offset='0' stop-color='var(--a)'/%3E%3Cstop offset='1' stop-color='var(--c)'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d='M6 23h8M50 23h8M23 6v8M23 50v8' stroke='var(--a)' stroke-width='3.4' stroke-linecap='round'/%3E%3Cpath d='M6 32h8M50 32h8M32 6v8M32 50v8' stroke='var(--b)' stroke-width='3.4' stroke-linecap='round'/%3E%3Cpath d='M6 41h8M50 41h8M41 6v8M41 50v8' stroke='var(--c)' stroke-width='3.4' stroke-linecap='round'/%3E%3Crect x='14' y='14' width='36' height='36' rx='9' fill='var(--body)' stroke='url(%23e)' stroke-width='3'/%3E%3Crect x='19' y='21' width='15' height='6' rx='3' fill='var(--slot)' stroke='var(--ss)'/%3E%3Crect x='19' y='29' width='15' height='6' rx='3' fill='var(--slot)' stroke='var(--ss)'/%3E%3Crect x='19' y='37' width='15' height='6' rx='3' fill='url(%23h)'/%3E%3Cpath d='M39.5 22A2.5 2.5 0 0 1 44.5 22V36H39.5Z' fill='var(--body)' stroke='url(%23e)' stroke-width='2.2'/%3E%3Crect x='41' y='26' width='2' height='11' fill='var(--b)'/%3E%3Ccircle cx='42' cy='39' r='4.4' fill='var(--a)' stroke='url(%23e)' stroke-width='2.2'/%3E%3C/svg%3E">
<script src="https://www.gstatic.com/firebasejs/8.10.0/firebase-app.js"></script>
<script src="https://www.gstatic.com/firebasejs/8.10.0/firebase-database.js"></script>
<script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.4/dist/chart.umd.js"></script>
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet">
<script>try{var __t=localStorage.getItem('dcsdi-theme');document.documentElement.setAttribute('data-theme',__t==='light'?'light':'dark')}catch(e){document.documentElement.setAttribute('data-theme','dark')}</script>
<script>try{var __k=JSON.parse(localStorage.getItem('dcsdi-skin-pre')||'null');if(__k&&__k.c){var __h=document.documentElement;__h.setAttribute('data-theme',__k.m);__h.style.cssText=__k.c;__h.setAttribute('data-skin',__k.id);__h.setAttribute('data-skin-fx',__k.fx);__h.setAttribute('data-sk-sq',__k.sq);__h.setAttribute('data-sk-anim',__k.a||'1')}}catch(e){}</script>
<style id="fx-theme">
/* =====================================================================
   DC-SDI · SISTEM DESAIN v3  —  "AURORA GLASS / COMMAND DECK"
   Satu stylesheet menggantikan seluruh CSS utama lama.
   Hitam = Obsidian · Putih = Ceramic.  Semua warna lewat token.
   ===================================================================== */

/* ---------- 0. TOKENS ---------- */
:root,html[data-theme="light"]{
 color-scheme:light;
 --bg-color:#F3F5FB;--card-color:rgba(255,255,255,.78);
 --text-main:#0A1224;--text-dim:#5A6A84;--text-faint:#8794AB;
 --accent-blue:#0B63F6;--accent-green:#059669;--accent-red:#E11D48;--accent-orange:#C2410C;--accent-teal:#0891B2;
 --line:rgba(16,34,72,.10);--navy:#0A1224;
 --fx-accent:#0B63F6;--fx-accent-2:#7C3AED;
 --fx-grad:linear-gradient(120deg,#0B63F6 0%,#6D5BF6 55%,#B15CF0 100%);
 --fx-surface:rgba(255,255,255,.78);--fx-solid:#FFFFFF;--fx-sunken:rgba(10,18,36,.045);--fx-sunken-2:rgba(10,18,36,.08);
 --fx-border:rgba(16,34,72,.10);--fx-border-hi:rgba(11,99,246,.42);--fx-hl:rgba(255,255,255,.95);
 --fx-shadow:0 1px 0 var(--fx-hl) inset,0 1px 2px rgba(16,34,72,.05),0 22px 44px -22px rgba(16,34,72,.22);
 --fx-grid:rgba(16,34,72,.055);--fx-grid2:rgba(11,99,246,.12);
 --fx-a1:rgba(11,99,246,.15);--fx-a2:rgba(124,58,237,.12);--fx-a3:rgba(6,182,212,.13);--fx-scan:rgba(11,99,246,.05);
 --z-cool:#0284C7;--z-ok:#059669;--z-warn:#D97706;--z-crit:#E11D48;--z-off:#64748B;
 /* peta */
 --map-bg:#FBFCFF;--map-dot:rgba(16,34,72,.10);
 --m-frame-fill:#FFFFFF;--m-frame:#0A1224;--m-rk:#E4ECFB;--m-rk-s:#18284A;--m-sl:#C9DBFA;--m-sl-s:#4C79B8;
 --m-cg:#E9F0FC;--m-cg-s:#27447F;--m-nr:#0F4FB8;--m-nr-s:#0A1224;--m-d1:#FF9A92;--m-d1-s:#8B1A1A;--m-d3:#D9B8F8;--m-d3-s:#4A2B7A;--m-line:#111;
 --m-txt:#0A1224;--m-halo:#FFFFFF;--m-txt-dim:#5A6A84;
 --fx-mono:'JetBrains Mono',ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;
 --fx-display:'Space Grotesk',Inter,system-ui,sans-serif;
 /* logo chip */
 --lg1:#0B63F6;--lg2:#6D5BF6;--lg3:#B15CF0;--lg-body:#FFFFFF;--lg-ink:#0A1224;--lg-slot:#E6EEFF;--lg-slot-s:#9DB8EC;
}
html[data-theme="dark"]{
 color-scheme:dark;
 --lg1:#22D3EE;--lg2:#818CF8;--lg3:#C084FC;--lg-body:#0E1626;--lg-ink:#060A14;--lg-slot:#111C34;--lg-slot-s:#2A4170;
 --bg-color:#04060B;--card-color:rgba(13,19,30,.60);
 --text-main:#E9F1FF;--text-dim:#8A9CB8;--text-faint:#5F7290;
 --accent-blue:#4CC9F0;--accent-green:#2EE6A6;--accent-red:#FF5470;--accent-orange:#FFB224;--accent-teal:#22D3EE;
 --line:rgba(140,180,255,.13);--navy:#05080F;
 --fx-accent:#4CC9F0;--fx-accent-2:#A78BFA;
 --fx-grad:linear-gradient(120deg,#22D3EE 0%,#818CF8 55%,#C084FC 100%);
 --fx-surface:rgba(13,19,30,.60);--fx-solid:#0B111B;--fx-sunken:rgba(160,190,255,.05);--fx-sunken-2:rgba(160,190,255,.10);
 --fx-border:rgba(140,180,255,.14);--fx-border-hi:rgba(76,201,240,.55);--fx-hl:rgba(255,255,255,.07);
 --fx-shadow:0 1px 0 var(--fx-hl) inset,0 26px 60px -26px rgba(0,0,0,.9);
 --fx-grid:rgba(120,170,255,.06);--fx-grid2:rgba(56,189,248,.22);
 --fx-a1:rgba(34,211,238,.15);--fx-a2:rgba(129,140,248,.17);--fx-a3:rgba(192,132,252,.11);--fx-scan:rgba(56,189,248,.07);
 --z-cool:#38BDF8;--z-ok:#2EE6A6;--z-warn:#FFC53D;--z-crit:#FF4D6A;--z-off:#6B7A92;
 --map-bg:#060B13;--map-dot:rgba(140,180,255,.13);
 --m-frame-fill:#060B13;--m-frame:#2F7FB8;--m-rk:#0C1A2E;--m-rk-s:#2F7FB8;--m-sl:#163E6B;--m-sl-s:#4FA3E0;
 --m-cg:#0D2038;--m-cg-s:#2F7FB8;--m-nr:#0A3A6E;--m-nr-s:#38BDF8;--m-d1:#7A2530;--m-d1-s:#FF6B7F;--m-d3:#3B2A66;--m-d3-s:#A78BFA;--m-line:#D5E1EF;
 --m-txt:#E9F1FF;--m-halo:#060B13;--m-txt-dim:#8A9CB8;
}

/* ---------- 1. BASE ---------- */
*{box-sizing:border-box}
html{scroll-behavior:smooth;background:var(--bg-color)}
body{margin:0;background:transparent;color:var(--text-main);font-family:Inter,'Segoe UI',system-ui,sans-serif;font-variant-numeric:tabular-nums;
 font-feature-settings:'tnum' 1,'cv11' 1;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
h1,h2{margin:0;font-family:var(--fx-display);letter-spacing:-.015em}
button{font-family:inherit}
::selection{background:color-mix(in srgb,var(--fx-accent) 35%,transparent)}
*{scrollbar-width:thin;scrollbar-color:var(--fx-sunken-2) transparent}
::-webkit-scrollbar{width:8px;height:8px}::-webkit-scrollbar-thumb{background:var(--fx-sunken-2);border-radius:8px}
:focus-visible{outline:2px solid var(--fx-accent);outline-offset:2px}
.logo-led{animation:fxBlip 2.6s ease-in-out infinite}
@keyframes fxBlip{0%,100%{opacity:1}50%{opacity:.3}}
/* logo chip: animasi halus */
.lg-pin{animation:lgPulse 2.1s ease-in-out infinite;animation-delay:var(--d,0s)}
@keyframes lgPulse{0%,100%{opacity:.22}50%{opacity:1}}
.lg-merc{transform-box:fill-box;transform-origin:bottom;animation:lgMerc 3.2s ease-in-out infinite}
@keyframes lgMerc{0%,100%{transform:scaleY(.3)}50%{transform:scaleY(1)}}
.lg-ring{transform-box:fill-box;transform-origin:center;animation:lgRing 2.2s ease-out infinite}
@keyframes lgRing{0%{transform:scale(.9);opacity:1}100%{transform:scale(2.7);opacity:0}}
.head-logo .logo-led{animation-name:lgLed}
@keyframes lgLed{0%,100%{opacity:1}50%{opacity:.12}}
@keyframes fxSpin{to{transform:rotate(360deg)}}
@keyframes fxDrift{0%{transform:translate3d(-2%,-1%,0) scale(1)}100%{transform:translate3d(3%,2%,0) scale(1.08)}}
@keyframes fxScan{0%{transform:translateY(0)}100%{transform:translateY(calc(100vh + 320px))}}
@keyframes fxFloor{to{background-position:0 64px}}
@keyframes fxRise{from{opacity:0;transform:translateY(26px) scale(.985)}to{opacity:1;transform:none}}
@property --ang{syntax:'<angle>';initial-value:0deg;inherits:false}
@keyframes fxAng{to{--ang:360deg}}

/* ---------- 2. LATAR ---------- */
.fx-bg{position:fixed;inset:0;z-index:-1;pointer-events:none;overflow:hidden}
.fx-bg i{display:block;position:absolute}
.fx-grid{inset:0;background-image:linear-gradient(var(--fx-grid) 1px,transparent 1px),linear-gradient(90deg,var(--fx-grid) 1px,transparent 1px);background-size:56px 56px;
 -webkit-mask-image:radial-gradient(ellipse 85% 75% at 50% 0%,#000 25%,transparent 100%);mask-image:radial-gradient(ellipse 85% 75% at 50% 0%,#000 25%,transparent 100%)}
.fx-glow{inset:-20%;background:radial-gradient(38% 34% at 18% 14%,var(--fx-a1),transparent 70%),radial-gradient(34% 38% at 86% 8%,var(--fx-a2),transparent 70%),radial-gradient(40% 40% at 72% 96%,var(--fx-a3),transparent 70%);animation:fxDrift 30s ease-in-out infinite alternate;will-change:transform}
.fx-scan{left:0;right:0;top:-160px;height:160px;background:linear-gradient(180deg,transparent,var(--fx-scan),transparent);animation:fxScan 11s linear infinite}
.fx-bg::after{content:'';position:absolute;left:-60%;right:-60%;bottom:-6%;height:58%;
 background-image:linear-gradient(var(--fx-grid2) 1px,transparent 1px),linear-gradient(90deg,var(--fx-grid2) 1px,transparent 1px);background-size:64px 64px;
 transform:perspective(460px) rotateX(64deg);transform-origin:50% 100%;-webkit-mask-image:linear-gradient(to top,#000 0%,transparent 80%);mask-image:linear-gradient(to top,#000 0%,transparent 80%);animation:fxFloor 5s linear infinite}

/* ---------- 3. LAYOUT ---------- */
.app{min-height:100vh;display:block}
.main{position:relative;max-width:1520px;margin:0 auto;padding:18px clamp(14px,3vw,40px) 150px;display:flex;flex-direction:column;gap:22px;min-width:0}

/* ---------- 4. DOCK ---------- */
.sidebar{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:55;display:flex;flex-direction:row;align-items:center;gap:6px;
 padding:8px 10px;max-width:calc(100vw - 16px);border-radius:24px;background:var(--fx-surface);border:1px solid var(--fx-border);
 -webkit-backdrop-filter:blur(22px) saturate(1.5);backdrop-filter:blur(22px) saturate(1.5);
 box-shadow:0 30px 70px -20px rgba(0,0,0,.55),0 0 0 1px var(--fx-hl) inset,0 0 40px -14px color-mix(in srgb,var(--fx-accent) 50%,transparent);
 transition:transform .45s cubic-bezier(.2,.8,.2,1),opacity .3s}
.sidebar.fx-hide{transform:translate(-50%,150%);opacity:0;pointer-events:none}
.side-nav{display:flex;gap:4px}
.side-nav a{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;width:64px;padding:9px 2px 8px;border-radius:16px;
 font-size:9.5px;font-weight:600;letter-spacing:.07em;text-transform:uppercase;line-height:1;color:var(--text-dim);text-decoration:none;border:1px solid transparent;white-space:nowrap;
 transition:background .2s,color .2s,transform .25s cubic-bezier(.2,.8,.2,1),border-color .2s,box-shadow .2s}
.side-nav a i{font-size:16px;width:auto}
.side-nav a:hover{background:var(--fx-sunken);color:var(--text-main);transform:translateY(-4px) scale(1.08)}
.side-nav a.active{color:var(--text-main);background:linear-gradient(135deg,color-mix(in srgb,var(--fx-accent) 20%,transparent),color-mix(in srgb,var(--fx-accent-2) 16%,transparent));
 border-color:color-mix(in srgb,var(--fx-accent) 45%,transparent);box-shadow:0 0 22px -4px color-mix(in srgb,var(--fx-accent) 45%,transparent),inset 0 1px 0 var(--fx-hl)}
.side-nav a.active i{color:var(--fx-accent);filter:drop-shadow(0 0 6px color-mix(in srgb,var(--fx-accent) 70%,transparent))}
.side-nav a.active::after{content:'';position:absolute;bottom:-5px;left:50%;width:16px;height:3px;margin-left:-8px;border-radius:3px;background:var(--fx-grad);box-shadow:0 0 10px var(--fx-accent)}
.fx-dock-btn{flex:none;width:44px;height:44px;border-radius:16px;border:1px solid var(--fx-border);background:var(--fx-sunken);color:var(--text-main);cursor:pointer;display:grid;place-items:center;font-size:15px;transition:transform .25s,box-shadow .25s,background .2s}
.fx-dock-btn:hover{transform:translateY(-3px);box-shadow:0 0 20px -4px color-mix(in srgb,var(--fx-accent) 60%,transparent);background:var(--fx-sunken-2)}
.fx-dock-sep{width:1px;align-self:stretch;margin:6px 4px;background:var(--fx-border)}
.theme-switch{flex:none;width:44px;height:44px;padding:0;margin:0 0 0 2px;border-radius:16px;border:1px solid var(--fx-border);background:var(--fx-sunken);cursor:pointer;display:flex;align-items:center;justify-content:center;transition:transform .25s,box-shadow .25s}
.theme-switch:hover{transform:translateY(-3px);box-shadow:0 0 20px -4px color-mix(in srgb,var(--fx-accent) 60%,transparent)}
.ts-knob{width:28px;height:28px;border-radius:50%;background:var(--fx-grad);display:flex;align-items:center;justify-content:center;box-shadow:0 0 16px -2px color-mix(in srgb,var(--fx-accent) 70%,transparent)}
.ts-moon,.ts-sun{width:14px;height:14px;color:#fff}.ts-moon{display:block}.ts-sun{display:none}
html[data-theme="dark"] .ts-moon{display:none}html[data-theme="dark"] .ts-sun{display:block}
.side-status{display:flex;flex-direction:row;gap:12px;padding:8px 12px;border-radius:16px;margin-left:2px;background:var(--fx-sunken);border:1px solid var(--fx-border)}
.side-status b,.side-txt{display:none}
.side-row{display:flex;flex-direction:column;align-items:center;gap:6px;line-height:1}
.side-tag{font:700 8.5px var(--fx-mono);letter-spacing:.1em;color:var(--text-dim)}
.side-dot{width:8px;height:8px;border-radius:50%;background:var(--z-off);flex:none}
.side-dot.ok{background:var(--z-ok);box-shadow:0 0 10px var(--z-ok);animation:fxBlip 2.4s ease-in-out infinite}
.side-dot.bad{background:var(--z-crit);box-shadow:0 0 10px var(--z-crit)}
.side-dot.warn{background:var(--z-warn);box-shadow:0 0 10px var(--z-warn)}
@media (max-width:480px){.fx-dock-btn{display:none}}
@media (max-width:760px){
 .side-status,.fx-dock-sep{display:none}
 .sidebar{bottom:10px;padding:6px 8px;gap:2px}
 .side-nav{gap:0}.side-nav a{width:40px;font-size:0;padding:12px 0}.side-nav a i{font-size:17px}
 .theme-switch,.fx-dock-btn{width:42px;height:42px}
 body:has(.map-panel.map-editing) .sidebar{display:none}
}

/* ---------- 5. HERO ---------- */
.page-head.head-center{position:relative;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,auto);grid-template-areas:"brand actions";
 align-items:center;gap:24px 40px;padding:28px 4px 34px;text-align:left}
.page-head.head-center::after{content:'';position:absolute;left:0;right:0;bottom:0;height:1px;background:linear-gradient(90deg,transparent,var(--fx-border-hi),transparent)}
.head-brand{grid-area:brand;display:grid;grid-template-columns:auto minmax(0,1fr);column-gap:26px;row-gap:3px;align-items:center;justify-items:start}
.head-logo{grid-row:1/3;position:relative;display:grid;place-items:center}
.head-logo::before{content:'';position:absolute;inset:-12px;border-radius:50%;background:conic-gradient(from 0deg,var(--fx-accent),var(--fx-accent-2),#22D3EE,var(--fx-accent));filter:blur(20px);opacity:.42;animation:fxSpin 9s linear infinite}
.head-logo-svg{position:relative;z-index:1;display:block;width:92px;height:92px;overflow:visible;filter:drop-shadow(0 10px 24px color-mix(in srgb,var(--fx-accent) 40%,transparent))}
.head-center h1{font-size:clamp(30px,4.1vw,62px);font-weight:700;line-height:1;letter-spacing:-.045em;white-space:nowrap;align-self:end}
.head-center h1 span{background:var(--fx-grad);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;filter:drop-shadow(0 0 18px color-mix(in srgb,var(--fx-accent) 40%,transparent))}
.head-center .sub-line{display:block;margin:0;font:500 10.5px var(--fx-mono);letter-spacing:.34em;text-transform:uppercase;color:var(--text-dim);align-self:center}
.head-actions{grid-area:actions;display:flex;flex-wrap:wrap;align-items:center;justify-content:flex-end;gap:12px;max-width:560px}
.indicators{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:8px;width:100%}
.head-actions .audio-row{display:flex;flex-wrap:wrap;gap:10px}
.indicator{display:inline-flex;align-items:center;gap:8px;padding:8px 15px;border-radius:999px;font:600 11px var(--fx-mono);letter-spacing:.12em;color:var(--z-ok);
 background:color-mix(in srgb,var(--z-ok) 9%,var(--fx-solid));border:1px solid color-mix(in srgb,var(--z-ok) 38%,transparent);box-shadow:0 0 22px -8px color-mix(in srgb,var(--z-ok) 70%,transparent)}
.indicator .dot-icon{text-shadow:0 0 10px currentColor;animation:fxBlip 2s ease-in-out infinite}
.indicator.offline{color:var(--z-crit);background:color-mix(in srgb,var(--z-crit) 10%,var(--fx-solid));border-color:color-mix(in srgb,var(--z-crit) 45%,transparent);box-shadow:0 0 22px -8px color-mix(in srgb,var(--z-crit) 75%,transparent)}
.dot-icon{font-size:12px;line-height:1;display:inline-flex;align-items:center}
.dot-icon.offline-circle,.dot-icon.offline-exclaim{justify-content:center;width:17px;height:17px;border-radius:50%;background:var(--z-crit);color:#fff;font-size:10px;font-weight:800;animation:redPulse 1.5s ease-in-out infinite}
@keyframes redPulse{0%,100%{box-shadow:0 0 0 0 color-mix(in srgb,var(--z-crit) 55%,transparent)}50%{box-shadow:0 0 0 5px transparent}}
.audio-btn{display:inline-flex;align-items:center;min-height:42px;padding:0 15px;border-radius:12px;background:var(--fx-sunken);border:1px solid var(--fx-border);cursor:pointer;font:600 11px var(--fx-mono);letter-spacing:.08em;color:var(--text-main);transition:border-color .25s,box-shadow .25s,background .25s,transform .25s}
.audio-btn:hover{background:var(--fx-sunken-2);box-shadow:0 0 24px -6px color-mix(in srgb,var(--fx-accent) 55%,transparent);transform:translateY(-1px)}
.audio-btn>div{display:flex;align-items:center;gap:8px;white-space:nowrap}
.audio-btn b{font-weight:600;color:var(--text-dim)}
.audio-btn.active{border-color:color-mix(in srgb,var(--z-ok) 50%,transparent)}

@media (max-width:1100px){
 .page-head.head-center{grid-template-columns:1fr;grid-template-areas:"brand" "actions";text-align:center;justify-items:center;gap:22px}
 .head-brand{grid-template-columns:1fr;justify-items:center;text-align:center}
 .head-logo{grid-row:auto}
 .head-center h1{align-self:center}
 .head-actions{justify-content:center;max-width:none}.indicators{justify-content:center}
}

/* ---------- 6. PERMUKAAN ---------- */
.card,.panel{background:var(--fx-surface);border:1px solid var(--fx-border);border-radius:26px;box-shadow:var(--fx-shadow);min-width:0;
 -webkit-backdrop-filter:blur(18px) saturate(1.4);backdrop-filter:blur(18px) saturate(1.4);transition:border-color .35s,box-shadow .35s,transform .35s,opacity .7s}
.card{--gc:var(--fx-accent);position:relative;padding:22px 24px 20px;display:flex;flex-direction:column;gap:14px}
.panel{padding:24px;display:flex;flex-direction:column;gap:18px;border-radius:28px}
.panel.map-panel{position:relative;-webkit-backdrop-filter:none;backdrop-filter:none}
.card::after{content:'';position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:0;transition:opacity .35s;
 background:radial-gradient(380px circle at var(--mx,50%) var(--my,0%),color-mix(in srgb,var(--gc) 14%,transparent),transparent 62%)}
.card:hover::after{opacity:1}
html.fx-js .panel:not(.map-panel){opacity:0;transform:translateY(28px)}
html.fx-js .panel.fx-in:not(.map-panel){opacity:1;transform:none;transition:opacity .8s cubic-bezier(.2,.8,.2,1),transform .8s cubic-bezier(.2,.8,.2,1),border-color .35s,box-shadow .35s}
.card-label,.k,.stat-k{font:600 10px var(--fx-mono);letter-spacing:.14em;text-transform:uppercase;color:var(--text-dim)}
.panel-head{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px}
.main{counter-reset:sec}
.panel-head h2{font-size:21px;font-weight:600;display:flex;align-items:center;gap:12px}
.panel-head h2::before{counter-increment:sec;content:'0' counter(sec);font:700 10px var(--fx-mono);letter-spacing:.1em;color:var(--fx-accent);padding:4px 7px;border-radius:7px;border:1px solid color-mix(in srgb,var(--fx-accent) 40%,transparent);background:color-mix(in srgb,var(--fx-accent) 10%,transparent)}
.panel-head .sub{display:block;font-size:12px;color:var(--text-dim);margin-top:5px}
#activity .panel-head h2::before,#incidents .panel-head h2::before{content:'';counter-increment:none;width:3px;height:16px;padding:0;border:0;border-radius:3px;background:var(--fx-grad);box-shadow:0 0 12px color-mix(in srgb,var(--fx-accent) 70%,transparent)}

/* ---------- 7. KARTU RACK ---------- */
.rack-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:18px}
.rack-grid>.card:not(.kpi-panel){overflow:hidden;border-radius:30px;animation:fxRise .9s cubic-bezier(.2,.8,.2,1) backwards}
.rack-grid>.card:nth-child(2){animation-delay:.08s}.rack-grid>.card:nth-child(3){animation-delay:.16s}.rack-grid>.card:nth-child(4){animation-delay:.24s}
.rack-grid>.card:not(.kpi-panel)::before{content:'';position:absolute;inset:0;border-radius:inherit;padding:2px;pointer-events:none;
 background:conic-gradient(from var(--ang),transparent 0%,transparent 62%,color-mix(in srgb,var(--gc) 35%,transparent) 80%,var(--gc) 94%,transparent 100%);
 -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0);animation:fxAng 5.5s linear infinite}
.card.device-offline{opacity:.45;filter:grayscale(1)}
.card.device-offline::before{display:none}
.card.device-offline .records-info{pointer-events:none}
#card-temp-61,#card-temp-77,#card-temp-139{cursor:pointer}
.rack-grid>.card:not(.kpi-panel):hover{transform:translateY(-4px)}
.card.glow-blue{--gc:var(--z-cool);border-color:color-mix(in srgb,var(--z-cool) 55%,transparent)!important;box-shadow:0 0 0 1px color-mix(in srgb,var(--z-cool) 18%,transparent),0 0 46px -10px color-mix(in srgb,var(--z-cool) 55%,transparent),var(--fx-shadow)!important}
.card.glow-green{--gc:var(--z-ok);border-color:color-mix(in srgb,var(--z-ok) 50%,transparent)!important;box-shadow:0 0 0 1px color-mix(in srgb,var(--z-ok) 16%,transparent),0 0 46px -12px color-mix(in srgb,var(--z-ok) 55%,transparent),var(--fx-shadow)!important}
.card.glow-yellow{--gc:var(--z-warn);border-color:color-mix(in srgb,var(--z-warn) 65%,transparent)!important;box-shadow:0 0 0 1px color-mix(in srgb,var(--z-warn) 25%,transparent),0 0 52px -8px color-mix(in srgb,var(--z-warn) 60%,transparent),var(--fx-shadow)!important}
.card.glow-red{--gc:var(--z-crit);border-color:color-mix(in srgb,var(--z-crit) 70%,transparent)!important;box-shadow:0 0 0 1px color-mix(in srgb,var(--z-crit) 30%,transparent),0 0 56px -6px color-mix(in srgb,var(--z-crit) 65%,transparent),var(--fx-shadow)!important}
.card.glow-red:not(.device-offline){animation:fxAlert 1.6s ease-in-out infinite}
@keyframes fxAlert{0%,100%{box-shadow:0 0 0 1px color-mix(in srgb,var(--z-crit) 30%,transparent),0 0 40px -8px color-mix(in srgb,var(--z-crit) 55%,transparent),var(--fx-shadow)}50%{box-shadow:0 0 0 1px color-mix(in srgb,var(--z-crit) 55%,transparent),0 0 70px -2px color-mix(in srgb,var(--z-crit) 80%,transparent),var(--fx-shadow)}}
.rack-head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding-left:4px}
.rack-name{display:flex;align-items:center;gap:10px}
.rack-name h2{font-size:17px;font-weight:600}
.chip-dev{font:600 10px var(--fx-mono);letter-spacing:.06em;color:var(--text-dim);border:1px solid var(--fx-border);background:var(--fx-sunken);border-radius:7px;padding:2px 8px}
.status-wrapper{display:flex;align-items:center;gap:6px}
.status-tag{display:inline-block;padding:5px 11px;border-radius:999px;font:700 10px var(--fx-mono);letter-spacing:.14em;text-transform:uppercase;white-space:nowrap;background:var(--fx-sunken)!important;border:1px solid var(--fx-border);color:var(--text-dim)}
.status-tag::before{content:'';display:inline-block;width:6px;height:6px;border-radius:50%;background:currentColor;margin-right:7px;vertical-align:1px;box-shadow:0 0 8px currentColor}
.status-tag[style*="accent-blue"]{color:var(--z-cool)!important;background:color-mix(in srgb,var(--z-cool) 12%,transparent)!important;border-color:color-mix(in srgb,var(--z-cool) 40%,transparent)}
.status-tag[style*="accent-green"]{color:var(--z-ok)!important;background:color-mix(in srgb,var(--z-ok) 12%,transparent)!important;border-color:color-mix(in srgb,var(--z-ok) 40%,transparent)}
.status-tag[style*="accent-orange"]{color:var(--z-warn)!important;background:color-mix(in srgb,var(--z-warn) 13%,transparent)!important;border-color:color-mix(in srgb,var(--z-warn) 45%,transparent)}
.status-tag[style*="accent-red"]{color:var(--z-crit)!important;background:color-mix(in srgb,var(--z-crit) 13%,transparent)!important;border-color:color-mix(in srgb,var(--z-crit) 50%,transparent)}
.trend-icon{font:700 15px/1 var(--fx-mono);text-shadow:0 0 10px currentColor}
.rack-main{display:flex;align-items:flex-end;justify-content:space-between;gap:12px}
.card-value{font:700 clamp(52px,5.2vw,78px)/1 var(--fx-mono);letter-spacing:-.06em;white-space:nowrap;
 background:linear-gradient(180deg,var(--text-main) 40%,color-mix(in srgb,var(--gc) 80%,var(--text-main)) 140%);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent}
.unit{font:500 20px var(--fx-mono);letter-spacing:0;margin-left:5px;color:var(--text-dim);-webkit-text-fill-color:var(--text-dim)}
.rack-hum{display:flex;flex-direction:column;align-items:flex-end;gap:5px}
.v{font:600 19px var(--fx-mono)}.v small{font-size:11px;color:var(--text-dim);font-weight:500;margin-left:2px}
.records-info{display:flex;flex-direction:column;gap:10px;border-top:1px dashed var(--fx-border);padding:12px 10px 10px;cursor:pointer;border-radius:14px;user-select:none;transition:background .2s}
.records-info:hover{background:var(--fx-sunken)}
.rec-head{display:flex;align-items:center;justify-content:space-between;gap:8px}
.rec-title{font:700 10px var(--fx-mono);letter-spacing:.14em;color:var(--fx-accent)}.rec-title span{margin-left:4px;opacity:.7}
.rec-date{font:600 10px var(--fx-mono);color:var(--text-dim);letter-spacing:.06em}
.rec-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.rec-box{display:flex;flex-direction:column;gap:3px}
.rec-val{font:600 17px var(--fx-mono)}
.rec-time{font:500 11px var(--fx-mono);color:var(--text-dim)}
/* thermo-bar LED */
.fx-thermo{margin:8px 2px 12px}
.fx-th-wrap{position:relative;height:10px;--grad:linear-gradient(90deg,var(--z-cool) 0 13.33%,var(--z-ok) 13.33% 66.67%,var(--z-warn) 66.67% 73.33%,var(--z-crit) 73.33% 100%);--led:repeating-linear-gradient(90deg,#000 0 5px,transparent 5px 7px)}
.fx-th-track{position:absolute;inset:0;border-radius:4px;opacity:.2;background:var(--grad);-webkit-mask:var(--led);mask:var(--led)}
.fx-th-wrap::before{content:'';position:absolute;inset:0;border-radius:4px;background:var(--grad);-webkit-mask:var(--led);mask:var(--led);clip-path:inset(0 calc(100% - var(--p,0%)) 0 0);transition:clip-path .9s cubic-bezier(.2,.8,.2,1)}
.fx-th-mark{position:absolute;top:-5px;width:4px;height:20px;border-radius:3px;left:var(--p,0%);transform:translateX(-50%);background:var(--text-main);box-shadow:0 0 14px var(--gc),0 0 3px var(--gc);transition:left .9s cubic-bezier(.2,.8,.2,1)}
.fx-thermo.idle .fx-th-mark{opacity:0}.fx-thermo.idle .fx-th-wrap::before{clip-path:inset(0 100% 0 0)}
.fx-th-scale{position:relative;height:12px;margin-top:9px;font:500 9px/1 var(--fx-mono);color:var(--text-dim)}
.fx-th-scale span{position:absolute;top:0;transform:translateX(-50%)}.fx-th-scale span:first-child{transform:none}.fx-th-scale span:last-child{transform:translateX(-100%)}

/* KPI */
.kpi-panel{padding:0;overflow:hidden;border-radius:28px;border-color:var(--fx-border-hi)}
.kpi-grid{display:grid;grid-template-columns:1fr 1fr;flex:1}
.kpi{position:relative;display:flex;flex-direction:column;gap:6px;padding:16px 18px;min-width:0}
.kpi::before{content:'';position:absolute;left:0;top:22%;bottom:22%;width:2px;border-radius:2px;background:var(--fx-grad);opacity:.85}
.kpi-grid .kpi:nth-child(n+3){border-top:1px solid var(--line)}
.kpi-value{font:700 clamp(24px,2.4vw,34px)/1.1 var(--fx-mono);letter-spacing:-.04em}
.kpi-value small{font-size:13px;font-weight:500;color:var(--text-dim);margin-left:4px;letter-spacing:0}
.kpi-sub{font-size:12px;color:var(--text-dim)}
@media (min-width:1024px){
 .rack-grid{grid-template-columns:repeat(3,minmax(0,1fr))}
 .kpi-panel{grid-column:1 / -1}
 .kpi-grid{grid-template-columns:repeat(4,minmax(0,1fr))}
 .kpi{padding:22px 26px}.kpi-grid .kpi:nth-child(n+3){border-top:0}
}
@media (min-width:1024px) and (max-width:1279px){
 .rack-grid>.card:not(.kpi-panel){padding:18px 16px}
 .card-value{font-size:44px}.unit{font-size:15px}
 .rack-head{flex-wrap:nowrap}.rack-name{gap:7px}.rack-name h2{font-size:15px;white-space:nowrap}
 .chip-dev{font-size:9px;padding:2px 6px}.status-tag{letter-spacing:.04em;padding:4px 8px;font-size:9.5px}.status-tag::before{margin-right:5px}
}
@media (min-width:641px) and (max-width:1023px){
 .rack-head{flex-wrap:nowrap}.rack-name{gap:7px}.rack-name h2{font-size:15px;white-space:nowrap}
 .chip-dev{font-size:9px;padding:2px 6px}.status-tag{letter-spacing:.04em;padding:4px 8px;font-size:9.5px}.status-tag::before{margin-right:5px}
}
@media (max-width:640px){.card-value{font-size:56px}}

/* ---------- 8. TOMBOL & TAB ---------- */
.btn-mini{display:flex;align-items:center;justify-content:center;gap:6px;min-height:34px;padding:8px 12px;border-radius:10px;background:var(--fx-sunken);border:1px solid var(--fx-border);color:var(--fx-accent);font:600 10px var(--fx-mono);letter-spacing:.1em;cursor:pointer;transition:border-color .2s,box-shadow .2s,background .2s,transform .2s}
.btn-mini:hover{background:color-mix(in srgb,var(--fx-accent) 10%,transparent);border-color:var(--fx-border-hi);box-shadow:0 0 18px -4px color-mix(in srgb,var(--fx-accent) 55%,transparent);transform:translateY(-1px)}
.btn-mini:active{transform:none}
.btn-mini:disabled{opacity:.45;cursor:not-allowed}
.tabs{display:flex;gap:4px;padding:4px;border-radius:14px;background:var(--fx-sunken);border:1px solid var(--fx-border)}
.tab,.log-tab{display:inline-flex;align-items:center;gap:8px;border:0;cursor:pointer;min-height:36px;padding:0 14px;border-radius:10px;font:600 11px var(--fx-mono);letter-spacing:.06em;background:transparent;color:var(--text-dim);white-space:nowrap;transition:color .2s,background .2s,box-shadow .2s}
.tab:hover,.log-tab:hover{color:var(--text-main)}
.tab.active,.log-tab.active{color:#fff;background:var(--fx-grad);box-shadow:0 6px 22px -6px color-mix(in srgb,var(--fx-accent) 75%,transparent),inset 0 1px 0 rgba(255,255,255,.25)}
html[data-theme="dark"] .tab.active,html[data-theme="dark"] .log-tab.active{color:#041018}
.chart-dot{width:8px;height:8px;border-radius:50%;background:#94A3B8;flex:none;transition:background .4s;box-shadow:0 0 9px currentColor}
@media (max-width:640px){.tabs{width:100%}.tab,.log-tab{flex:1;justify-content:center;padding:0 8px}}

/* ---------- 9. TREND ---------- */
.trend-section{min-width:0}
.chart-panes{display:flex;flex-direction:column;gap:14px}
.chart-pane{display:none;min-width:0;padding:0}.chart-pane.active{display:block}
.pane-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:12px}
.pane-title{font:600 13px var(--fx-mono);letter-spacing:.06em;text-transform:uppercase}
.chart-stats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-bottom:12px}
.stat{background:var(--fx-sunken);border:1px solid var(--fx-border);border-radius:14px;padding:9px 12px;min-width:0}
.stat-v{display:block;margin-top:4px;font:600 15px var(--fx-mono);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.chart-wrap{position:relative;width:100%;height:220px}
.chart-wrap canvas{width:100%!important;height:100%!important}
.chart-win{display:block;margin-top:8px;font:600 10px var(--fx-mono);letter-spacing:.12em;color:var(--text-dim)}
.zone-legend{display:flex;flex-wrap:wrap;gap:6px 18px;font:500 11px var(--fx-mono);color:var(--text-dim);padding-top:14px;border-top:1px dashed var(--fx-border)}
.zone-legend span{display:inline-flex;align-items:center}
.zone-legend i{display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:7px;box-shadow:0 0 9px var(--c,transparent)}
.zone-legend i[style*="#0369A1"]{--c:var(--z-cool);background:var(--c)!important}
.zone-legend i[style*="#0B7A4B"]{--c:var(--z-ok);background:var(--c)!important}
.zone-legend i[style*="#EAB308"],.zone-legend i[style*="#D97706"]{--c:var(--z-warn);background:var(--c)!important}
.zone-legend i[style*="#B42318"]{--c:var(--z-crit);background:var(--c)!important}
.zone-legend i[style*="#64748B"]{--c:var(--z-off);background:var(--c)!important}
.live-pulse{position:absolute;width:10px;height:10px;margin:-5px 0 0 -5px;border-radius:50%;background:var(--pc,#0369A1);border:2px solid var(--fx-solid);box-shadow:0 0 0 1px var(--pc,#0369A1);pointer-events:none;display:none;z-index:2}
.live-pulse::after{content:'';position:absolute;inset:-4px;border-radius:50%;border:2px solid var(--pc,#0369A1);animation:livePing 1.8s ease-out infinite}
@keyframes livePing{0%{transform:scale(.8);opacity:.9}100%{transform:scale(3);opacity:0}}
.chart-pane.is-offline .live-pulse{display:none!important}
.chart-pane.is-offline .chart-wrap,.chart-pane.is-offline .chart-stats{opacity:.45;filter:grayscale(.8)}
@media (max-width:640px){.chart-wrap{height:200px}.chart-stats{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (min-width:760px){
 .trend-head .tabs{display:none}
 .chart-panes{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0}
 .chart-pane,.chart-pane.active{display:block;padding:4px 16px;border-left:1px dashed var(--fx-border)}
 .chart-pane:first-child{border-left:0;padding-left:0}.chart-pane:last-child{padding-right:0}
 .pane-head{flex-wrap:wrap}
}

/* ---------- 10. INSIDEN & AKTIVITAS ---------- */
.ops-grid{display:flex;flex-direction:column;gap:18px;align-items:start}
.log-stack{display:flex;flex-direction:column;gap:14px;min-width:0}
@media (min-width:641px) and (max-width:1199px){.log-stack{max-width:680px}}
@media (min-width:1200px){.ops-grid{flex-direction:row;align-items:stretch}.log-stack{order:-1;flex:1 1 0}#incidents{flex:1 1 0}#incidents:not(.open){align-self:flex-start}}
.inc-toggle{cursor:pointer;user-select:none;border-radius:12px}
.inc-actions{display:flex;align-items:center;gap:12px}
.inc-chev{font-size:14px;color:var(--text-dim);transition:transform .25s}
#incidents.open .inc-chev{transform:rotate(180deg)}
.inc-badge{display:inline-block;min-width:24px;padding:2px 8px;margin-left:4px;border-radius:999px;background:var(--fx-sunken-2);color:var(--text-dim);font:700 11px var(--fx-mono);text-align:center}
.inc-badge.has{background:color-mix(in srgb,var(--z-crit) 16%,transparent);color:var(--z-crit);box-shadow:0 0 12px -2px color-mix(in srgb,var(--z-crit) 60%,transparent)}
.notification-list{max-height:138px;overflow-y:auto;font-size:13px}
.notification-list:empty::before{content:'No incidents recorded';display:block;padding:14px 0;color:var(--text-dim);font-size:13px}
#incidents:not(.open) .notification-list{display:none}
#incidents:not(.open){gap:0}
#incidents.open .notification-list{display:block;flex:1 1 0;min-height:0;max-height:none;overflow-y:auto}
.notification-item{display:flex;flex-wrap:wrap;gap:4px 12px;align-items:center;justify-content:space-between;padding:8px 0;border-top:1px dashed var(--fx-border)}
.notification-time{color:var(--text-dim);font:600 11px var(--fx-mono);white-space:nowrap}
.notification-detail{display:flex;flex:1;flex-wrap:wrap;align-items:center;justify-content:flex-end;gap:8px;font-size:12px;font-weight:600;min-width:0}
.notification-type{padding:2px 9px;border-radius:999px;font:700 10px var(--fx-mono);letter-spacing:.08em;white-space:nowrap}
.notification-type.warning{background:color-mix(in srgb,var(--z-warn) 14%,transparent);color:var(--z-warn);border:1px solid color-mix(in srgb,var(--z-warn) 35%,transparent)}
.notification-type.critical{background:color-mix(in srgb,var(--z-crit) 13%,transparent);color:var(--z-crit);border:1px solid color-mix(in srgb,var(--z-crit) 35%,transparent)}
.notification-type.verycritical{background:color-mix(in srgb,var(--z-crit) 24%,transparent);color:var(--z-crit);border:1px solid color-mix(in srgb,var(--z-crit) 55%,transparent)}
.notification-type.emergency{background:var(--z-crit);color:#fff;box-shadow:0 0 18px color-mix(in srgb,var(--z-crit) 70%,transparent);animation:pulse 1s infinite}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.6}}
.log-pane{display:none;flex-direction:column;gap:12px;min-width:0}.log-pane.active{display:flex}
.log-head{display:flex;align-items:center;justify-content:space-between;gap:8px}
.log-status{display:flex;align-items:center;flex-wrap:wrap;gap:3px 8px;padding:8px 12px;border-radius:12px;background:var(--fx-sunken);border:1px solid var(--fx-border);font:500 11px var(--fx-mono);color:var(--text-dim)}
.ls-dot{width:7px;height:7px;border-radius:50%;background:currentColor;flex:none;box-shadow:0 0 9px currentColor}
.ls-state{font-weight:800;letter-spacing:.12em}.ls-info{flex:1 1 auto}.ls-info b{color:var(--text-main)}.ls-count{margin-left:auto;white-space:nowrap}
.log-status.ls-live .ls-dot,.log-status.ls-live .ls-state{color:var(--z-ok)}
.log-status.ls-live .ls-dot{animation:fxBlip 1.6s ease-in-out infinite}
.log-status.ls-delay .ls-dot,.log-status.ls-delay .ls-state{color:var(--z-warn)}
.log-status.ls-off .ls-dot,.log-status.ls-off .ls-state{color:var(--z-crit)}
.log-status.ls-wait .ls-dot,.log-status.ls-wait .ls-state{color:var(--text-dim)}
.log-list{font:500 12px var(--fx-mono);min-height:128px;max-height:152px;overflow-y:auto}
.log-row{display:flex;align-items:center;flex-wrap:wrap;gap:2px 10px;padding:5px 0;border-bottom:1px dashed var(--fx-border)}
.log-row:last-child{border-bottom:none}
.log-row:first-child{background:linear-gradient(90deg,color-mix(in srgb,var(--fx-accent) 13%,transparent),transparent);border-radius:8px;padding-left:8px}
.lr-time{color:var(--text-dim);min-width:56px;font-weight:600}
.lr-lvl{font-size:9px;font-weight:800;letter-spacing:.08em;padding:2px 6px;border-radius:6px;min-width:74px;text-align:center}
.lvl-cool{color:var(--z-cool);background:color-mix(in srgb,var(--z-cool) 14%,transparent)}
.lvl-ok{color:var(--z-ok);background:color-mix(in srgb,var(--z-ok) 14%,transparent)}
.lvl-warn{color:var(--z-warn);background:color-mix(in srgb,var(--z-warn) 15%,transparent)}
.lvl-crit{color:var(--z-crit);background:color-mix(in srgb,var(--z-crit) 15%,transparent)}
.lr-temp{font-weight:700;min-width:48px}.lr-delta{min-width:52px;font-weight:600}
.lr-delta.up{color:var(--z-warn)}.lr-delta.down{color:var(--z-cool)}.lr-delta.flat{color:var(--text-dim)}
.lr-hum{color:var(--fx-accent);margin-left:auto;font-weight:600}
@media (max-width:640px){
 .log-row{flex-wrap:nowrap;gap:2px 6px}.lr-time{min-width:0;font-size:11px}
 .lr-lvl{min-width:0;padding:2px 5px;font-size:8px}.lr-temp,.lr-delta{min-width:0}.lr-delta{font-size:11px}.lr-hum{font-size:11px;white-space:nowrap}
}

/* ---------- 11. PETA ---------- */
.map-scroll{width:100%;padding:10px;border:1px solid var(--fx-border);border-radius:20px;background:radial-gradient(circle at 1px 1px,var(--map-dot) 1px,transparent 1.4px) 0 0/22px 22px,var(--map-bg)}
.map-head-btns{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:flex-end}
.map-svg{display:block;width:100%;max-width:1100px;height:auto;margin:0 auto}
.map-svg .frame{fill:var(--m-frame-fill);stroke:var(--m-frame);stroke-width:9}
html[data-theme="dark"] .map-svg .frame{filter:drop-shadow(0 0 10px rgba(56,189,248,.45))}
.map-svg #mapGrid{opacity:0;transition:opacity .25s}
.map-svg #mapGridPat path{stroke:var(--map-dot);stroke-width:4;fill:none}
html[data-theme="dark"] .map-svg #mapGridPat path{stroke:rgba(180,210,240,.2)}
@media (max-width:640px){.map-svg #mapGridPat path{stroke-width:1}}
.map-panel.grid-on .map-svg #mapGrid{opacity:1}
#mapGridBtn[aria-pressed="true"],#mapSnapBtn[aria-pressed="true"]{color:var(--fx-accent);border-color:var(--fx-border-hi);background:color-mix(in srgb,var(--fx-accent) 14%,transparent)}
.map-svg .rk{fill:var(--m-rk);stroke:var(--m-rk-s);stroke-width:3.5;cursor:pointer}
.map-svg .sl{fill:var(--m-sl);stroke:var(--m-sl-s);stroke-width:2.5}
.map-svg .sl:not(.hot){cursor:pointer}
.map-svg .sl.hot{fill:var(--zc,#64748B);stroke:var(--zc,#64748B);stroke-width:2;transition:fill .4s,stroke .4s;filter:drop-shadow(0 0 7px var(--zc,transparent))}
.map-svg .slt{font:800 28px var(--fx-mono);fill:#fff;text-anchor:middle;pointer-events:none}
.map-svg .nr{fill:var(--m-nr);stroke:var(--m-nr-s);stroke-width:3;cursor:pointer}
.map-svg .cg{fill:var(--m-cg);stroke:var(--m-cg-s);stroke-width:3;cursor:pointer}
.map-svg .d1{fill:var(--m-d1);stroke:var(--m-d1-s);stroke-width:3}
.map-svg .d2{fill:var(--m-cg);stroke:var(--m-cg-s);stroke-width:3}
.map-svg .d3{fill:var(--m-d3);stroke:var(--m-d3-s);stroke-width:3}
.map-svg .d1,.map-svg .d2,.map-svg .d3{cursor:pointer}
.map-svg .dw{fill:none;stroke:var(--m-line);stroke-width:3.5;pointer-events:none}
.map-svg .dl{stroke:var(--m-line);stroke-width:3.5;pointer-events:none}
html[data-theme="dark"] .map-svg [data-key][style*="fill"]{fill-opacity:.4;stroke-opacity:.95}
.map-svg .co{--zc:#64748B;--zbg:#F1F5F9;--zt:#475569}
.map-svg .cob{fill:color-mix(in srgb,var(--zc) 13%,var(--map-bg));stroke:var(--zc);stroke-width:4;transition:fill .4s,stroke .4s}
.map-svg .cb{filter:drop-shadow(0 0 14px color-mix(in srgb,var(--zc) 50%,transparent))}
.map-svg .arh{stroke:var(--map-bg);stroke-width:14;stroke-linecap:round}
.map-svg .arl{stroke:var(--zc);stroke-width:7;stroke-linecap:round;transition:stroke .4s;filter:drop-shadow(0 0 6px var(--zc))}
.map-svg .arp{fill:var(--zc);stroke:var(--map-bg);stroke-width:3;stroke-linejoin:round;transition:fill .4s}
.map-svg .cot{font:600 28px var(--fx-mono);fill:var(--m-txt-dim);letter-spacing:.08em}
.map-svg .cov{font:700 50px var(--fx-mono);fill:var(--m-txt);letter-spacing:-.03em}
.map-svg .cos{font:700 22px var(--fx-mono);fill:var(--zc);letter-spacing:.1em}
.map-svg .co.pulse .cob{animation:mapPulse 1.2s ease-in-out infinite}
.map-svg .co.pulse .cov{animation:tempBlink 1.2s ease-in-out infinite}
@keyframes mapPulse{0%,100%{stroke-opacity:1}50%{stroke-opacity:.35}}
@keyframes tempBlink{0%,100%{opacity:1}50%{opacity:.25}}
.map-svg .bx-name{font:700 32px var(--fx-display);fill:var(--m-txt);stroke:var(--m-halo);stroke-width:6px;paint-order:stroke;stroke-linejoin:round;pointer-events:none}
.map-svg .bxn{transform:scale(var(--cs,1));transform-box:fill-box;transform-origin:50% 50%}
.map-svg .bx-name.bx-in{fill:#fff;stroke:none;font-size:28px}
.map-svg .bx-name.bx-in.bx-cage{fill:var(--m-txt);stroke:none}
.map-svg .bx-name.bx-in.bx-door{fill:#0B1B2B;stroke:#fff;stroke-width:5px;paint-order:stroke;stroke-linejoin:round}
/* ===== lantai Basement + overlay EDIT GARIS ===== */
.map-panel.floor-basement .map-svg > g.co,.map-panel.floor-basement .map-svg rect.sl.hot,.map-panel.floor-basement .map-svg text.slt,.map-panel.floor-basement .map-svg .mlbl-layer,.map-panel.floor-basement #hvMapLayer,.map-panel.floor-basement #hvacBtn{display:none !important}
.map-panel.floor-basement .map-svg rect.cg{stroke:#0B0F19 !important;stroke-width:6 !important}
.map-panel.floor-basement [data-act="rot"],.map-panel.floor-basement [data-act="txt"],.map-panel.floor-basement [data-act="del"],.map-panel.floor-basement [data-act="addsensor"],.map-panel.floor-basement [data-act="delsensor"],.map-panel.floor-basement [data-act="copy-desk"],.map-panel.floor-basement [data-bact="addrack"],.map-panel.floor-basement [data-bact="plus"],.map-panel.floor-basement [data-bact="minus"]{display:none !important}
.map-panel.floor-basement #mapEditBar .map-edit-info{display:none}
#mapFloorBtn[aria-pressed="true"]{color:var(--fx-accent);border-color:var(--fx-border-hi);background:color-mix(in srgb,var(--fx-accent) 14%,transparent)}
.bed-overlay{position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;background:#0B1520}
.bed-overlay[hidden]{display:none!important}
.bed-bar{display:flex;align-items:center;gap:12px;padding:8px 14px;background:#0F1D2E;color:#E6EEF8;font:700 12px Inter,Arial,sans-serif;letter-spacing:1px;flex-wrap:wrap}
.bed-bar span{opacity:.7;font-weight:500;letter-spacing:0}
.bed-bar .bed-close{margin-left:auto}
.bed-frame{flex:1;width:100%;min-height:0;border:0;background:#fff}
.map-panel:not(.map-editing) .map-svg g[id^="mapC"]{cursor:pointer}
.map-hint{display:none;font-size:11px;font-weight:600;color:var(--text-dim)}
.map-full-btn{white-space:nowrap}
.map-fs-bar{display:none}
.map-fs-title{display:flex;align-items:center;gap:8px;line-height:1;font:700 12px var(--fx-mono);letter-spacing:.14em}
.map-fs-clock{font:800 13px/1 var(--fx-mono);letter-spacing:.14em;color:var(--text-main)}
.map-fs-close{display:inline-flex;align-items:center;gap:8px;min-height:36px;padding:0 14px;border-radius:10px;border:1px solid var(--fx-border);background:var(--fx-sunken);color:var(--text-main);font:700 12px Inter,Arial,sans-serif;cursor:pointer}
.map-fs-close:hover{background:var(--fx-sunken-2)}
.map-panel:fullscreen,.map-panel.is-fs{background:var(--map-bg);border:0;border-radius:0;box-shadow:none;padding:0;margin:0;width:100vw;max-width:none;height:100vh;display:flex;flex-direction:column;justify-content:center;align-items:stretch;gap:0;overflow:hidden}
.map-panel.is-fs{position:fixed;inset:0;z-index:10000}
.map-panel:fullscreen .panel-head,.map-panel.is-fs .panel-head,.map-panel:fullscreen .map-legend,.map-panel.is-fs .map-legend,.map-panel:fullscreen .map-hint,.map-panel.is-fs .map-hint{display:none!important}
.map-panel:fullscreen .map-fs-bar,.map-panel.is-fs .map-fs-bar{display:flex;position:absolute;top:14px;left:20px;right:20px;z-index:3;align-items:center;justify-content:flex-start;gap:10px;color:var(--text-main)}
.map-panel:fullscreen .map-fs-close,.map-panel.is-fs .map-fs-close{margin-left:auto}
.map-panel:fullscreen .map-scroll,.map-panel.is-fs .map-scroll{flex:1 1 auto;min-height:0;display:flex;align-items:center;justify-content:center;overflow:visible;margin:0;padding:56px 16px 16px;width:100%;height:100%;border:0;border-radius:0}
.map-panel:fullscreen .map-svg,.map-panel.is-fs .map-svg{width:min(calc(100vw - 32px),calc((100vh - 72px) * var(--map-ratio,2.2556)));max-width:none;min-width:0;height:auto}
@media (min-width:641px){.map-panel:not(.is-fs):not(:fullscreen) .map-svg{width:min(100%,calc((100vh - 230px) * var(--map-ratio,2.2556)));margin-left:auto;margin-right:auto}}
@media (max-width:640px){
 .map-svg{width:100%;min-width:0;max-width:none}
 .map-svg .cb{transform:scale(var(--cs,1));transform-box:fill-box;transform-origin:center}
 .map-panel:not(.is-fs):not(:fullscreen){padding-left:10px;padding-right:10px}
 .map-panel:not(.is-fs):not(:fullscreen) .map-svg #mapC61 .cb{transform-origin:0% 50%}
 .map-panel:not(.is-fs):not(:fullscreen) .map-svg .cot{font-size:28px}
 .map-panel:not(.is-fs):not(:fullscreen) .map-svg .cos{font-size:24px}
 .map-panel:not(.is-fs):not(:fullscreen) .map-svg .slt{font-size:40px}
}
/* mode edit (warna menimpa blok CSS edit di bawah) */
.map-edit-bar{background:color-mix(in srgb,var(--fx-accent) 7%,transparent)!important;border:1px dashed var(--fx-border-hi)!important;border-radius:16px!important;color:var(--text-main)!important}
.map-edit-info{color:var(--text-dim)!important}
.map-palette>.sw-grid{background:var(--fx-solid)!important;border-color:var(--fx-border)!important;border-radius:12px}
.sw.on{outline-color:var(--text-main)!important}
.map-svg .mlbl-bg{fill:#334155;stroke:var(--m-halo)}
.hist-float{display:none}
.map-panel.map-editing .hist-float{display:flex;position:fixed;left:50%;bottom:calc(14px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:60;gap:10px;background:var(--fx-solid);border:1px solid var(--fx-border);border-radius:18px;padding:8px;box-shadow:0 14px 40px rgba(0,0,0,.4)}
.hist-float .btn-mini{min-height:44px;min-width:104px;justify-content:center;font-size:12px}
@media (min-width:641px){.hist-float{display:none!important}}

/* ---------- 12. MODAL · TOAST · PALET PERINTAH ---------- */
.toast-container{position:fixed;bottom:104px;right:20px;display:flex;flex-direction:column-reverse;gap:10px;z-index:9999;max-width:340px;width:calc(100% - 40px);pointer-events:none}
.toast-card{pointer-events:auto;background:var(--fx-solid);color:var(--text-main);border:1px solid var(--fx-border);border-left:3px solid var(--z-crit);border-radius:16px;padding:12px 15px;display:none;
 box-shadow:0 20px 50px -12px rgba(0,0,0,.45),0 0 30px -8px color-mix(in srgb,var(--z-crit) 55%,transparent);animation:slideInRight .4s cubic-bezier(.16,1,.3,1) forwards}
.toast-card:not(.critical){border-left-color:var(--z-warn);box-shadow:0 20px 50px -12px rgba(0,0,0,.45),0 0 30px -8px color-mix(in srgb,var(--z-warn) 55%,transparent)}
@keyframes slideInRight{from{transform:translateX(110%);opacity:0}to{transform:translateX(0);opacity:1}}
.modal-overlay{position:fixed;inset:0;display:none;align-items:center;justify-content:center;z-index:1000;background:rgba(2,5,10,.62);-webkit-backdrop-filter:blur(10px) saturate(1.2);backdrop-filter:blur(10px) saturate(1.2)}
html[data-theme="light"] .modal-overlay{background:rgba(236,241,250,.55)}
.modal-content{background:var(--fx-solid);color:var(--text-main);border:1px solid var(--fx-border);border-radius:28px;padding:22px;width:360px;max-width:92%;max-height:92vh;overflow-y:auto;box-shadow:0 40px 90px -20px rgba(0,0,0,.6),0 0 0 1px var(--fx-hl) inset}
@keyframes alertPulse{0%,100%{box-shadow:0 0 0 0 rgba(239,68,68,.5),0 24px 60px rgba(11,27,43,.35)}50%{box-shadow:0 0 0 12px rgba(239,68,68,0),0 24px 60px rgba(11,27,43,.35)}}
.month-grid-ui{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:15px}
.day-grid-ui{display:grid;grid-template-columns:repeat(7,1fr);gap:5px;margin-top:10px}
.btn-day{background:var(--fx-sunken);border:1px solid var(--fx-border);color:var(--text-main);border-radius:10px;padding:6px 0;cursor:pointer;transition:.2s;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.1}
.btn-day:hover{background:var(--fx-grad);border-color:transparent;color:#fff}
.btn-day span.d-num{font:800 13px var(--fx-mono)}.btn-day span.d-name{font-size:8px;text-transform:uppercase;font-weight:600;opacity:.7}
.year-select{background:var(--fx-sunken);color:var(--text-main);border:1px solid var(--fx-border);border-radius:8px;padding:4px 8px;font:700 11px var(--fx-mono);cursor:pointer}
html[data-theme="dark"] [style*="background:#fff;"],html[data-theme="dark"] [style*="background:#F6F8FB"]{background:var(--fx-sunken)!important;border-color:var(--fx-border)!important}
html[data-theme="dark"] [style*="background:#E3F2FB"]{background:color-mix(in srgb,var(--fx-accent) 13%,transparent)!important}

.fx-pal{position:fixed;inset:0;z-index:20000;display:none;align-items:flex-start;justify-content:center;padding:14vh 16px 16px;background:rgba(2,5,10,.55);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}
html[data-theme="light"] .fx-pal{background:rgba(236,241,250,.6)}
.fx-pal.open{display:flex}
.fx-pal-box{width:min(620px,100%);background:var(--fx-solid);border:1px solid var(--fx-border-hi);border-radius:24px;box-shadow:0 50px 100px -20px rgba(0,0,0,.65),0 0 60px -20px color-mix(in srgb,var(--fx-accent) 60%,transparent);overflow:hidden;animation:fxRise .35s cubic-bezier(.2,.8,.2,1)}
.fx-pal-in{display:flex;align-items:center;gap:12px;padding:16px 20px;border-bottom:1px solid var(--fx-border)}
.fx-pal-in i{color:var(--fx-accent)}
.fx-pal-in input{flex:1;background:transparent;border:0;outline:0;color:var(--text-main);font:500 16px Inter,system-ui,sans-serif}
.fx-pal-in kbd,.fx-kbd{font:600 10px var(--fx-mono);padding:3px 7px;border-radius:6px;border:1px solid var(--fx-border);background:var(--fx-sunken);color:var(--text-dim)}
.fx-pal-list{max-height:min(52vh,420px);overflow-y:auto;padding:8px}
.fx-pal-grp{font:600 9px var(--fx-mono);letter-spacing:.2em;text-transform:uppercase;color:var(--text-faint);padding:10px 12px 4px}
.fx-pal-it{display:flex;align-items:center;gap:12px;padding:11px 12px;border-radius:14px;cursor:pointer;color:var(--text-main);font-size:14px;font-weight:500}
.fx-pal-it i{width:20px;text-align:center;color:var(--text-dim)}
.fx-pal-it small{margin-left:auto;font:500 10px var(--fx-mono);color:var(--text-faint);letter-spacing:.08em}
.fx-pal-it.sel{background:linear-gradient(135deg,color-mix(in srgb,var(--fx-accent) 18%,transparent),color-mix(in srgb,var(--fx-accent-2) 14%,transparent));box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--fx-accent) 40%,transparent)}
.fx-pal-it.sel i{color:var(--fx-accent)}
.fx-pal-empty{padding:26px;text-align:center;color:var(--text-dim);font-size:13px}
.fx-pal-ft{display:flex;gap:14px;padding:10px 18px;border-top:1px solid var(--fx-border);font:500 10px var(--fx-mono);color:var(--text-faint);letter-spacing:.06em}

/* ---------- 13. RESPONSIF & GERAK ---------- */
@media (max-width:640px){
 .panel{padding:16px;border-radius:24px}
 .fx-bg::after,.fx-scan{display:none}
 .head-logo-svg{width:80px;height:80px}
 .head-center .sub-line{letter-spacing:.2em}
 .panel-head h2{font-size:18px}
}
@media (max-width:640px){
 .page-head.head-center{padding:18px 0 24px;gap:16px}
 .head-center .sub-line{font-size:8.5px;letter-spacing:.14em;white-space:nowrap}
 .head-actions{gap:8px}
 .indicators{flex-wrap:nowrap;gap:5px}
 .indicator{flex:1 1 0;min-width:0;justify-content:center;gap:5px;padding:7px 4px;font-size:8.5px;letter-spacing:.03em;white-space:nowrap}
 .indicator .dot-icon{font-size:9px}
 .dot-icon.offline-circle,.dot-icon.offline-exclaim{width:13px;height:13px;font-size:8px;flex:none}
 .audio-btn{flex:1 1 0;min-width:0;min-height:36px;padding:0 8px;justify-content:center;font-size:8.5px;letter-spacing:.02em}
 .audio-btn>div{gap:5px}
}
@media (prefers-reduced-motion:reduce){
 *,*::before,*::after{animation-duration:.001ms!important;animation-iteration-count:1!important;transition-duration:.001ms!important;scroll-behavior:auto!important}
 html.fx-js .panel:not(.map-panel){opacity:1;transform:none}
}

/* ===== LAYOUT STUDIO (simulasi; dashboard asli tidak berubah) ===== */
.nav-layout i{color:var(--fx-accent,#38BDF8)}
.ls-overlay{position:fixed;inset:0;z-index:10000;display:flex;flex-direction:column;background:#0A121C;color:#E6EEF8;font:500 12px Inter,Arial,sans-serif}
.ls-overlay[hidden]{display:none!important}
.ls-overlay *{box-sizing:border-box}
.ls-top{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;padding:8px 12px;background:#0F1D2E;border-bottom:1px solid #1E3350}
.ls-title{font:800 13px Inter,Arial,sans-serif;letter-spacing:1.2px;white-space:nowrap}
.ls-badge{font-size:10.5px;color:#7DD3FC;border:1px solid #1E4A6B;background:#0B2438;border-radius:99px;padding:3px 9px}
.ls-grp{display:flex;align-items:center;gap:4px;flex-wrap:wrap}
.ls-b{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:30px;padding:0 10px;border-radius:8px;border:1px solid #2A4468;background:#122740;color:#E6EEF8;font:700 11px Inter,Arial,sans-serif;letter-spacing:.4px;cursor:pointer}
.ls-b:hover{background:#18365a}.ls-b:disabled{opacity:.35;cursor:default}
.ls-b.on{border-color:#38BDF8;color:#38BDF8;background:#0E2F4A}
.ls-b.dg{border-color:#7A2E3A;color:#FCA5A5}
.ls-sel,.ls-num{min-height:30px;border-radius:8px;border:1px solid #2A4468;background:#0B1A2B;color:#E6EEF8;font:600 11px Inter,Arial,sans-serif;padding:0 6px}
.ls-num{width:64px}
.ls-sp{flex:1 1 auto}
.ls-overlay.ls-nopanel .ls-panel{display:none}
.ls-body{flex:1;display:flex;min-height:0}
.ls-stage{flex:1;min-width:0;overflow:auto;padding:12px;background:repeating-conic-gradient(#0D1826 0 25%,#0A121C 0 50%) 0 0/20px 20px}
.ls-wrap{margin:0 auto;position:relative;box-shadow:0 0 0 1px #2A4468,0 10px 40px rgba(0,0,0,.5);background:#fff;overflow:hidden}
.ls-wrap iframe{display:block;border:0;background:#fff;transform-origin:0 0}
.ls-panel{width:310px;flex:0 0 310px;overflow:auto;background:#0F1D2E;border-left:1px solid #1E3350;padding:10px 12px 40px}
.ls-panel h4{margin:14px 0 6px;font:800 10px Inter,Arial,sans-serif;letter-spacing:1.4px;color:#7DD3FC;text-transform:uppercase}
.ls-panel h4:first-child{margin-top:0}
.ls-sel-name{font:700 12px ui-monospace,Menlo,monospace;word-break:break-all;color:#FBBF24}
.ls-hint{color:#8FA5BF;font-size:11px;line-height:1.45;margin:4px 0}
.ls-g2{display:grid;grid-template-columns:1fr 1fr;gap:6px}
.ls-g4{display:grid;grid-template-columns:repeat(4,1fr);gap:4px}
.ls-f{display:grid;gap:3px;font-size:9.5px;color:#8FA5BF;letter-spacing:.5px;text-transform:uppercase}
.ls-f input[type=number]{width:100%;min-height:30px;border-radius:7px;border:1px solid #2A4468;background:#0B1A2B;color:#E6EEF8;font:600 12px ui-monospace,Menlo,monospace;padding:0 6px}
.ls-f input:focus,.ls-sel:focus,.ls-num:focus{outline:2px solid #38BDF8;outline-offset:0}
.ls-chk{display:flex;align-items:center;gap:8px;font-size:12px;margin:6px 0}
.ls-row{display:flex;flex-wrap:wrap;gap:5px;margin:6px 0}
.ls-chips{display:flex;flex-wrap:wrap;gap:4px}
.ls-chip{border:1px solid #2A4468;background:#0B1A2B;color:#CFE3F7;border-radius:6px;padding:3px 7px;font:600 10.5px ui-monospace,Menlo,monospace;cursor:pointer;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ls-chip:hover{border-color:#38BDF8}.ls-chip.cur{border-color:#F59E0B;color:#FBBF24}
.ls-kids{max-height:170px;overflow:auto;display:grid;gap:3px}
.ls-kids .ls-chip{text-align:left;width:100%}
@media (max-width:820px){
 .ls-body{flex-direction:column}
 .ls-panel{width:auto;flex:0 0 44%;border-left:0;border-top:1px solid #1E3350}
 .ls-badge{display:none}
}

</style>
<style>
/* ===== EDIT PETA ===== */
.map-head-btns{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:flex-end}
.map-edit-bar{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;margin:12px 0 0;padding:10px 12px;border:1px dashed #38BDF8;border-radius:10px;background:#F0F9FF;font-size:12px;color:#0B1B2B}
.map-edit-bar[hidden]{display:none}
.map-edit-info{font-weight:600;color:#334155;flex:1 1 360px}
.map-edit-acts{display:flex;flex-wrap:wrap;gap:6px}
.map-edit-bar .btn-mini:disabled{opacity:.45;cursor:not-allowed}
.map-panel.map-editing .map-svg{touch-action:pan-x pan-y pinch-zoom;user-select:none;-webkit-user-select:none}
.map-panel.map-editing .map-svg .cb *,.map-panel.map-editing .map-svg rect.sl.hot,.map-panel.map-editing .map-svg .mlbl *{touch-action:none}
.map-panel.map-editing .map-svg .cb,
.map-panel.map-editing .map-svg rect.sl.hot,
.map-panel.map-editing .map-svg .mlbl{cursor:move}
.map-panel.map-editing .map-svg rect.sl:not(.hot){cursor:crosshair}
.map-svg .mlbl-bg{fill:#334155;stroke:#0B1B2B;stroke-width:3}
.map-svg .mlbl.sel .mlbl-bg{stroke:#0EA5E9;stroke-width:7;stroke-dasharray:14 8}
html[data-theme="dark"] .map-svg .mlbl-bg{fill:#475569;stroke:#0B1520}
html[data-theme="dark"] .map-edit-bar{background:#0F2A3F;color:#E6EEF8;border-color:#38BDF8}
html[data-theme="dark"] .map-edit-info{color:#CBD5E1}
.map-panel.is-fs .map-edit-bar,.map-panel:fullscreen .map-edit-bar{display:none!important}
.map-panel.is-fs #mapEditBtn,.map-panel:fullscreen #mapEditBtn{display:none!important}
</style>
<style>
/* ===== EDIT KOTAK ===== */
#mapBoxBar{display:none}
.map-palette{display:flex;flex-direction:column;align-items:flex-start;gap:6px;flex:0 0 auto}
.map-pal-btn{list-style:none}
.map-pal-btn::-webkit-details-marker{display:none}
.map-palette:not([open]) > .sw-grid{display:none}
.map-palette > .sw-grid{display:grid;grid-template-columns:repeat(12,22px);gap:4px;background:#fff;border:1px solid #D5DEE9;border-radius:10px;padding:8px;width:max-content;box-sizing:border-box}
@media (max-width:420px){.map-palette > .sw-grid{grid-template-columns:repeat(8,22px)}}
.sw{width:22px;height:22px;border-radius:5px;border:1px solid rgba(15,23,42,.28);padding:0;cursor:pointer;background:var(--sw);box-shadow:inset 0 0 0 1px rgba(255,255,255,.35)}
.sw:disabled{opacity:.35;cursor:default}
.sw.on{outline:2px solid #0B1B2B;outline-offset:2px}
.map-panel.map-editing #mapBoxBar{display:flex;margin-top:8px}
.map-svg .bsel{stroke:#0EA5E9 !important;stroke-width:7 !important;stroke-dasharray:14 8}
.map-svg .bh{fill:#0EA5E9;stroke:#FFFFFF;stroke-width:2;cursor:nwse-resize}
.map-svg .ovl{stroke:#DC2626 !important;stroke-width:6 !important;stroke-dasharray:10 6}
.map-svg .vhd{fill:#0EA5E9;stroke:#FFFFFF;stroke-width:2;cursor:ew-resize;opacity:.9}
.map-svg .vhd.vv{cursor:ns-resize}
.map-panel.map-editing .map-svg .vhd,.map-panel.map-editing .map-svg #mapBoxes *{touch-action:none}
</style>

<style id="logo-enhancement">
/* Logo DC-SDI: ukuran mengikuti teks judul, animasi tegas tapi kecil */
.head-brand{column-gap:clamp(14px,1.6vw,22px)}
.head-logo{--logo:clamp(80px,6.4vw,108px)}
.head-logo-svg{
  width:var(--logo);height:var(--logo);
  filter:drop-shadow(0 0 7px color-mix(in srgb,var(--fx-accent) 50%,transparent)) drop-shadow(0 8px 20px color-mix(in srgb,var(--fx-accent) 42%,transparent));
}
.head-logo::before{inset:-16px;filter:blur(22px);opacity:.55}
.lg-scan{display:none;opacity:0;filter:drop-shadow(0 0 2px var(--lg1))}
.head-logo .lg-pin{animation-name:lgPinContrast;animation-duration:2.1s}
@keyframes lgPinContrast{0%,100%{opacity:.5;filter:drop-shadow(0 0 1px currentColor)}50%{opacity:1;filter:drop-shadow(0 0 4px currentColor)}}
.head-logo .lg-ring{animation-name:lgRingContrast;animation-duration:1.9s;stroke-width:2}
@keyframes lgRingContrast{0%{transform:scale(.82);opacity:.95}100%{transform:scale(2.8);opacity:0}}
.head-logo .lg-merc{animation-duration:2.5s;filter:drop-shadow(0 0 3px var(--lg1))}
.head-logo .logo-led{animation-name:lgLedContrast;animation-duration:1.8s}
@keyframes lgLedContrast{0%,100%{opacity:.45}50%{opacity:1}}

/* Semua ukuran layar: cincin orbit, logo "mengambang", sapuan cahaya, reaksi hover */
  .head-logo::after{
    content:'';position:absolute;inset:-9px;border-radius:50%;pointer-events:none;
    border:1.5px solid transparent;border-top-color:var(--lg1);border-right-color:var(--lg3);
    filter:drop-shadow(0 0 4px var(--lg1));opacity:.85;animation:fxSpin 6s linear infinite;
  }
  .head-logo-svg{animation:lgFloat 5.5s ease-in-out infinite;transition:transform .35s cubic-bezier(.2,.8,.2,1)}
  @keyframes lgFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
  .head-logo:hover .head-logo-svg{animation-play-state:paused;transform:scale(1.07)}
  .head-logo:hover::after{animation-duration:2.2s}
  .head-logo .lg-scan{display:block;animation:lgScan 4.2s ease-in-out infinite}
  @keyframes lgScan{0%,18%{transform:translateY(0);opacity:0}30%{opacity:.9}70%{opacity:.9}82%,100%{transform:translateY(20px);opacity:0}}
@media (max-width:1100px){.head-logo{--logo:104px;margin:12px 0 20px}}
@media (max-width:640px){.head-logo{--logo:88px;margin:10px 0 18px}.head-logo::before{inset:-12px}}
/* Animasi logo tetap jalan walau OS/browser memakai "reduce motion" (aturan global .001ms ditimpa khusus logo) */
@media (prefers-reduced-motion:reduce){
  .head-logo::before{animation-duration:9s!important;animation-iteration-count:infinite!important}
  .head-logo .lg-pin{animation-duration:2.1s!important;animation-iteration-count:infinite!important}
  .head-logo .lg-ring{animation-duration:1.9s!important;animation-iteration-count:infinite!important}
  .head-logo .lg-merc{animation-duration:2.5s!important;animation-iteration-count:infinite!important}
  .head-logo .logo-led{animation-duration:1.8s!important;animation-iteration-count:infinite!important}
    .head-logo::after{animation-duration:6s!important;animation-iteration-count:infinite!important}
    .head-logo:hover::after{animation-duration:2.2s!important}
    .head-logo-svg{animation-duration:5.5s!important;animation-iteration-count:infinite!important;transition-duration:.35s!important}
    .head-logo .lg-scan{animation-duration:4.2s!important;animation-iteration-count:infinite!important}
}
</style>

<style id="hvac-log">
/* Catatan HVAC manual: ON = ungu, OFF = abu (hijau/biru/kuning/merah dikhususkan untuk indikator suhu) */
#hvacModal .modal-content{width:440px;padding:18px 18px 16px}
.hv-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px}
.hv-head h3{font:700 14px var(--fx-mono);letter-spacing:.08em;text-transform:uppercase;margin:0}
.hv-x{border:0;background:var(--fx-sunken);color:var(--text-dim);width:32px;height:32px;border-radius:10px;cursor:pointer;font-size:14px}
.hv-x:hover{background:var(--fx-sunken-2);color:var(--text-main)}
.hv-tabs{display:flex;gap:4px;padding:4px;border-radius:12px;background:var(--fx-sunken);margin-bottom:14px}
.hv-tabs button{flex:1;border:0;cursor:pointer;min-height:34px;border-radius:9px;background:transparent;color:var(--text-dim);font:600 11px var(--fx-mono);letter-spacing:.06em}
.hv-tabs button.on{background:var(--fx-solid);color:var(--text-main);box-shadow:0 1px 6px rgba(0,0,0,.18)}
.hv-f{display:grid;gap:12px}
.hv-f label{display:grid;gap:5px;font:600 10px var(--fx-mono);letter-spacing:.12em;color:var(--text-dim);text-transform:uppercase}
.hv-in,.hv-f select,.hv-f textarea{width:100%;box-sizing:border-box;min-height:42px;padding:0 12px;border-radius:11px;border:1px solid var(--fx-border);background:var(--fx-sunken);color:var(--text-main);font:600 14px var(--fx-mono);outline:none}
.hv-f textarea{padding:10px 12px;min-height:60px;resize:vertical;font-weight:500;font-size:13px}
.hv-in:focus,.hv-f select:focus,.hv-f textarea:focus{border-color:var(--lg3,#B15CF0);box-shadow:0 0 0 3px color-mix(in srgb,var(--lg3,#B15CF0) 22%,transparent)}
.hv-row{display:grid;grid-template-columns:1fr auto;gap:8px;align-items:end}
.hv-seq-unit{display:grid;grid-template-columns:1fr 1fr;gap:10px;align-items:end}.hv-seq-unit>label,.hv-seq-unit .hv-row>label{min-width:0}.hv-seq-unit .hv-in{min-width:0}@media(max-width:400px){.hv-seq-unit{gap:7px}.hv-seq-unit .hv-add{width:36px}}
.hv-add{height:42px;width:42px;border-radius:11px;border:1px dashed var(--fx-border-hi);background:transparent;color:var(--text-main);font-size:18px;cursor:pointer}
.hv-add:hover{background:var(--fx-sunken-2)}
.hv-round{display:grid;gap:7px;padding:10px 11px;border-radius:12px;border:1px solid var(--fx-border);background:var(--fx-sunken)}
.hv-round[hidden]{display:none}
.hv-round .hr-t{display:flex;justify-content:space-between;align-items:baseline;font:600 10px var(--fx-mono);letter-spacing:.1em;text-transform:uppercase;color:var(--text-dim)}
.hv-round .hr-t b{color:var(--text-main);font-size:11px;letter-spacing:.04em}
.hv-round .hr-bar{height:5px;border-radius:5px;background:var(--fx-sunken-2);overflow:hidden}
.hv-round .hr-bar i{display:block;height:100%;border-radius:5px;background:var(--lg3,#B15CF0);transition:width .35s}
.hv-round .hr-c{display:flex;flex-wrap:nowrap;gap:5px}
.hv-round .hr-c button{flex:1 1 0;min-width:0;min-height:30px;padding:0 2px;border-radius:9px;border:1px solid var(--fx-border);background:transparent;color:var(--text-dim);font:700 10px var(--fx-mono);letter-spacing:0;white-space:nowrap;overflow:hidden;text-overflow:clip;cursor:pointer}
.hv-round .hr-c button.on{background:color-mix(in srgb,var(--lg3,#B15CF0) 20%,var(--fx-solid));border-color:var(--lg3,#B15CF0);color:var(--text-main)}
.hv-round .hr-c button.cur{box-shadow:0 0 0 2px color-mix(in srgb,var(--lg3,#B15CF0) 55%,transparent);color:var(--text-main)}
.hv-round .hr-n{font:500 10px var(--fx-mono);color:var(--text-faint,var(--text-dim))}
.hv-seg{display:grid;grid-template-columns:1fr 1fr;gap:6px}
.hv-cmp{display:grid;grid-template-columns:1fr;gap:6px}.hv-cmp button{min-height:42px;border-radius:11px;border:1px solid var(--fx-border);background:var(--fx-sunken);color:var(--text-dim);font:700 11px var(--fx-mono);cursor:pointer}.hv-cmp button.on{background:color-mix(in srgb,var(--lg3,#B15CF0) 20%,var(--fx-solid));border-color:var(--lg3,#B15CF0);color:var(--text-main)}
.hv-seg button{min-height:42px;border-radius:11px;border:1px solid var(--fx-border);background:var(--fx-sunken);color:var(--text-dim);font:700 13px var(--fx-mono);letter-spacing:.1em;cursor:pointer}
.hv-seg button.on[data-v="on"]{background:color-mix(in srgb,var(--lg3,#B15CF0) 20%,var(--fx-solid));border-color:var(--lg3,#B15CF0);color:var(--text-main)}
.hv-seg button.on[data-v="off"]{background:var(--fx-sunken-2);border-color:var(--text-faint);color:var(--text-main)}
.hv-when{display:flex;align-items:center;justify-content:space-between;gap:8px;font:500 11px var(--fx-mono);color:var(--text-dim)}
.hv-when b{color:var(--text-main);font-weight:600}
.hv-when button{border:0;background:none;color:var(--lg3,#B15CF0);font:600 11px var(--fx-mono);cursor:pointer;text-decoration:underline}
.hv-save{min-height:46px;border:0;border-radius:12px;cursor:pointer;font:700 12px var(--fx-mono);letter-spacing:.12em;color:#fff;background:linear-gradient(90deg,var(--lg2,#6D5BF6),var(--lg3,#B15CF0))}
.hv-save:disabled{opacity:.5;cursor:default}
.hv-msg{min-height:16px;font:500 11px var(--fx-mono);color:var(--text-dim)}
.hv-tools{display:flex;gap:8px;margin-bottom:10px}
.hv-tools select{flex:1;min-height:36px;font-size:12px;border-radius:10px;border:1px solid var(--fx-border);background:var(--fx-sunken);color:var(--text-main);padding:0 10px;font-family:var(--fx-mono)}
.hv-tools button{min-height:36px;padding:0 12px;border-radius:10px;border:1px solid var(--fx-border);background:var(--fx-sunken);color:var(--text-main);font:600 11px var(--fx-mono);cursor:pointer}
.hv-list{display:grid;gap:8px;max-height:min(52vh,420px);overflow:auto}
.hv-it{display:grid;grid-template-columns:1fr auto;gap:2px 10px;padding:10px 12px;border-radius:12px;border:1px solid var(--fx-border);background:var(--fx-sunken)}
.hv-it .u{font:700 13px var(--fx-mono)}
.hv-it .t{font:700 15px var(--fx-mono);text-align:right}
.hv-it .w{font:500 11px var(--fx-mono);color:var(--text-dim)}
.hv-it .n{grid-column:1/-1;font:500 12px var(--fx-mono);color:var(--text-dim);word-break:break-word}
.hv-it .d{border:0;background:none;color:var(--text-faint);cursor:pointer;font-size:12px;padding:0 0 0 6px}
.hv-pill{display:inline-block;margin-left:6px;padding:1px 8px;border-radius:99px;font:700 10px var(--fx-mono);letter-spacing:.1em;vertical-align:1px}
.hv-pill.on{color:var(--text-main);background:color-mix(in srgb,var(--lg3,#B15CF0) 24%,transparent);border:1px solid var(--lg3,#B15CF0)}
.hv-pill.off{color:var(--text-dim);background:var(--fx-sunken-2);border:1px solid var(--fx-border)}
.hv-empty{padding:26px 10px;text-align:center;color:var(--text-dim);font:500 12px var(--fx-mono)}
</style>
<style id="hvac-v18">
.hv-tools2{display:flex;gap:6px;margin-bottom:8px}
.hv-tools2[hidden]{display:none}
.hv-tools2 button{flex:1;min-height:34px;border-radius:10px;border:1px solid var(--fx-border);background:var(--fx-sunken);color:var(--text-main);font:700 10.5px var(--fx-mono);letter-spacing:.07em;cursor:pointer}
.hv-tools2 button:hover{background:var(--fx-sunken-2)}
.hv-tools2 button.dg{color:#EC4899;border-color:color-mix(in srgb,#EC4899 55%,transparent)}
.hv-tools2 button:disabled{opacity:.4;cursor:default}
.hv-it.pk{position:relative;padding-left:36px;cursor:pointer}
.hv-it .ck{position:absolute;left:11px;top:50%;margin-top:-8px;width:16px;height:16px;accent-color:#EC4899;pointer-events:none}
.hv-it.sl{border-color:#EC4899;background:color-mix(in srgb,#EC4899 10%,var(--fx-sunken))}
.hv-it.gs{margin-top:6px}
.hv-ss{position:relative;display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:12px;padding:12px 14px;border-radius:14px;border:1px solid var(--fx-border);background:var(--fx-sunken);cursor:pointer;-webkit-tap-highlight-color:transparent}
.hv-ss:hover,.hv-ss:focus-visible{border-color:var(--lg3,#B15CF0);outline:0}
.hv-ss .tm{font:800 21px var(--fx-mono);letter-spacing:.02em;min-width:66px}
.hv-ss .l1{display:flex;align-items:center;gap:8px;font:700 13px var(--fx-mono)}
.hv-ss .l1 .hv-sh{margin-left:0}
.hv-ss .l2{font:500 11px var(--fx-mono);color:var(--text-dim);margin-top:3px}
.hv-ss .ch{color:var(--text-faint);font-size:12px}
.hv-ss.pk{padding-left:42px}
.hv-ss .ck{position:absolute;left:14px;top:50%;margin-top:-8px;width:16px;height:16px;accent-color:#EC4899;pointer-events:none}
.hv-ss.sl{border-color:#EC4899;background:color-mix(in srgb,#EC4899 10%,var(--fx-sunken))}
.hv-dh{display:flex;align-items:center;gap:12px;margin-bottom:2px}
.hv-back{flex:0 0 auto;min-height:36px;padding:0 12px;border-radius:10px;border:1px solid var(--fx-border);background:var(--fx-sunken);color:var(--text-main);font:700 10.5px var(--fx-mono);letter-spacing:.07em;cursor:pointer}
.hv-dh .dt b{display:block;font:800 21px/1.1 var(--fx-mono)}
.hv-dh .dt small{font:500 11px var(--fx-mono);color:var(--text-dim)}
#hvListWrap.hv-detail .hv-tools,#hvListWrap.hv-detail .hv-tools2{display:none!important}
@media (max-width:640px){.hv-list{max-height:calc(100dvh - 262px)}}
</style>
<style id="hvac-v16">
.hv-shift{border:1px solid var(--fx-border);background:var(--fx-sunken);border-radius:12px;padding:8px 10px;display:grid;gap:8px}
.hv-shift .hs-main{display:flex;align-items:center;gap:10px}
.hv-shift .hs-ic{width:30px;height:30px;border-radius:9px;display:grid;place-items:center;background:color-mix(in srgb,var(--lg3,#B15CF0) 20%,var(--fx-solid));color:var(--lg3,#B15CF0);font-size:13px;flex:none}
.hv-shift .hs-t{flex:1;min-width:0;display:grid;gap:1px}
.hv-shift b{font:700 12px var(--fx-mono);letter-spacing:.08em}
.hv-shift small{font:500 10.5px var(--fx-mono);color:var(--text-dim)}
.hv-shift .hs-b{border:0;background:none;color:var(--lg3,#B15CF0);font:600 11px var(--fx-mono);cursor:pointer;text-decoration:underline;padding:4px}
.hv-shift .hs-cfg{display:grid;gap:8px;padding-top:8px;border-top:1px dashed var(--fx-border)}
.hv-shift .hs-cfg[hidden]{display:none}
.hv-f{grid-template-columns:minmax(0,1fr)}.hv-shift{min-width:0}
.hs-g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
.hs-g label{display:grid;align-content:start;gap:4px;line-height:1.35;font:600 9.5px var(--fx-mono);letter-spacing:.1em;color:var(--text-dim);text-transform:uppercase}
.hs-g input{min-width:0;min-height:36px;padding:0 4px;border-radius:9px;border:1px solid var(--fx-border);background:var(--fx-solid);color:var(--text-main);font:600 13px var(--fx-mono);width:100%;box-sizing:border-box}
.hv-f .hs-rem,.hs-rem{display:flex;flex-direction:row;align-items:flex-start;gap:8px;line-height:1.4;font:500 11px var(--fx-mono);color:var(--text-dim)}
.hs-rem input{accent-color:var(--lg3,#B15CF0);flex:0 0 auto;width:16px;height:16px;margin:1px 0 0}
.hs-sv{min-height:34px;border-radius:9px;border:1px solid var(--lg3,#B15CF0);background:color-mix(in srgb,var(--lg3,#B15CF0) 18%,var(--fx-solid));color:var(--text-main);font:700 11px var(--fx-mono);letter-spacing:.08em;cursor:pointer}
.hv-gh{display:flex;justify-content:space-between;align-items:center;gap:8px;margin:8px 2px 0;font:700 10px var(--fx-mono);letter-spacing:.09em;text-transform:uppercase;color:var(--text-dim)}
.hv-gh:first-child{margin-top:0}
.hv-gh em{font-style:normal;color:var(--text-main);padding:1px 8px;border-radius:99px;border:1px solid var(--fx-border);background:var(--fx-sunken-2)}
.hv-gh em.full{border-color:var(--lg3,#B15CF0);background:color-mix(in srgb,var(--lg3,#B15CF0) 22%,transparent)}
.hv-it .ac{text-align:right;white-space:nowrap}
.hv-sh{font:700 9px var(--fx-mono);letter-spacing:.1em;color:var(--lg3,#B15CF0);margin-left:4px}
.hv-tools select#hvShFilter{flex:0 0 auto;max-width:110px}
#hvRemind{position:fixed;top:12px;left:50%;transform:translateX(-50%);width:max-content;z-index:900;display:flex;align-items:center;gap:10px;max-width:min(94vw,560px);padding:8px 8px 8px 14px;border-radius:16px;background:var(--fx-solid);color:var(--text-main);border:1px solid var(--lg3,#B15CF0);box-shadow:0 18px 50px -14px rgba(0,0,0,.6),0 0 24px -6px color-mix(in srgb,var(--lg3,#B15CF0) 60%,transparent);font:600 12px/1.35 var(--fx-mono)}
#hvRemind[hidden]{display:none}
#hvRemind i.fa-bell{color:var(--lg3,#B15CF0);animation:hvRing 1.8s ease-in-out infinite;transform-origin:50% 0}
@keyframes hvRing{0%,60%,100%{transform:rotate(0)}10%,30%,50%{transform:rotate(14deg)}20%,40%{transform:rotate(-14deg)}}
#hvRemind .rm-go{border:0;border-radius:10px;min-height:32px;padding:0 12px;color:#fff;font:700 10.5px var(--fx-mono);letter-spacing:.08em;cursor:pointer;background:linear-gradient(90deg,var(--lg2,#6D5BF6),var(--lg3,#B15CF0))}
#hvRemind .rm-x{border:0;background:var(--fx-sunken);color:var(--text-dim);width:32px;height:32px;border-radius:10px;cursor:pointer}
@media (max-width:640px){
 #hvacModal .modal-content{padding:14px 12px 12px;max-height:calc(100dvh - 16px);max-width:96%}
 .hv-head{margin-bottom:8px}.hv-tabs{margin-bottom:10px}
 .hv-tools{margin-bottom:8px}.hv-tools select{font-size:11px;padding:0 6px}
 .hv-list{gap:5px;max-height:calc(100dvh - 215px)}
 .hv-it{padding:7px 10px;gap:1px 8px;border-radius:11px}
 .hv-it .u{font-size:12.5px}.hv-it .t{font-size:14px}.hv-it .w{font-size:10.5px}
 .hv-it .d{font-size:13px;padding:0 0 0 12px}
 .hv-pill{padding:0 6px;font-size:9px;margin-left:5px}
 .hv-it .w,.hv-it .t{white-space:nowrap}
 #hvRemind{font-size:11px;gap:8px;padding:7px 7px 7px 11px;left:10px;right:10px;transform:none;width:auto;max-width:none}
 #hvRemind #hvRemTxt{flex:1;min-width:0}
}
@media (max-width:400px){.hv-it .w{font-size:9.5px;letter-spacing:-.3px}.hv-it .d{padding-left:7px}.hv-it .u,.hv-it .t{font-size:12px}.hv-it .t{font-size:13.5px}}
.hv-config-grid{display:grid;grid-template-columns:1fr 1fr 1.25fr;gap:8px;align-items:end}.hv-config-grid label{min-width:0}.hv-config-grid .hv-in{min-height:38px;padding:0 8px;font-size:11px}.hv-config-grid .hv-seg{gap:4px}.hv-config-grid .hv-seg button{min-height:38px;font-size:11px;padding:0 4px}.hv-cmp{grid-template-columns:repeat(2,minmax(0,1fr))}.hv-cmp button{min-width:0;padding:0 5px;font-size:10px;white-space:nowrap}.hv-cmp button[hidden]{display:none!important}@media(max-width:480px){.hv-config-grid{grid-template-columns:1fr 1fr}.hv-config-grid label:last-child{grid-column:1/-1}.hv-config-grid label:last-child .hv-in{min-height:36px}}
</style>
<style id="hvac-v4">
#hvacModal .hv-2{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.hv-it .t small{font-weight:600;font-size:11px;color:var(--text-dim)}
.hv-badge{display:inline-grid;place-items:center;min-width:17px;height:17px;padding:0 5px;margin-left:4px;border-radius:9px;background:var(--lg3,#B15CF0);color:#fff;font:700 10px var(--fx-mono)}
.hv-badge[hidden]{display:none}
.hv-spin{animation:fxSpin 3.2s linear infinite;color:var(--lg3,#B15CF0)}
.nav-hvac i,.nav-storage i{color:var(--lg3,#B15CF0)}
@media (max-width:400px){.side-nav a{width:35px!important}.theme-switch{width:38px!important;height:38px!important}}
.del-zone{display:flex;align-items:center;gap:8px;margin-top:12px;padding:9px 10px;border-radius:10px;border:1px dashed var(--fx-border);font:600 10px var(--fx-mono);color:var(--text-dim);flex-wrap:wrap}
.del-zone span{flex:1 1 100%;letter-spacing:.06em;text-transform:uppercase}
.del-sel{flex:1;min-width:0;min-height:32px;border-radius:8px;border:1px solid var(--fx-border);background:var(--fx-sunken);color:var(--text-main);font:600 11px var(--fx-mono);padding:0 8px}
.del-btn{border-color:var(--text-dim)!important;color:var(--text-main)!important}
.del-btn:hover:not(:disabled){background:var(--fx-sunken-2)}
.dl-ico{width:52px;height:52px;border-radius:16px;display:grid;place-items:center;margin:0 auto 10px;font-size:20px;background:var(--fx-sunken-2);color:var(--text-main)}
.dl-t{margin:0 0 8px;text-align:center;font:700 15px var(--fx-mono);letter-spacing:.04em}
.dl-p{margin:0 0 8px;text-align:center;font:500 12px/1.5 var(--fx-mono)}
.dl-w{margin:0 0 12px;padding:9px 11px;border-radius:10px;background:var(--fx-sunken);font:500 11px/1.5 var(--fx-mono);color:var(--text-dim)}
.dl-l{display:grid;gap:6px;font:500 11px var(--fx-mono);color:var(--text-dim);margin-bottom:12px}
.dl-b{display:flex;gap:8px;justify-content:flex-end}
.dl-b .btn-mini{min-height:40px;padding:0 14px}
.dl-go:disabled{opacity:.4;cursor:not-allowed}
.dl-go:not(:disabled){background:var(--text-main)!important;color:var(--fx-solid)!important}
/* Desktop: tombol HVAC di bagian Map dibuat menonjol */
@media (min-width:1101px){
  .hv-map-btn{min-height:38px;padding:0 16px;border-radius:12px;border:1px solid color-mix(in srgb,var(--lg3,#B15CF0) 55%,transparent)!important;background:linear-gradient(135deg,color-mix(in srgb,var(--lg2,#6D5BF6) 20%,transparent),color-mix(in srgb,var(--lg3,#B15CF0) 16%,transparent))!important;color:var(--text-main)!important;box-shadow:0 6px 20px -10px var(--lg3,#B15CF0);letter-spacing:.1em}
  .hv-map-btn i{color:var(--lg3,#B15CF0)}
  .hv-map-btn:hover{transform:translateY(-1px);box-shadow:0 10px 26px -10px var(--lg3,#B15CF0)}
}
@media (prefers-reduced-motion:reduce){.hv-spin{animation-duration:3.2s!important;animation-iteration-count:infinite!important}}
</style>
<style id="hvac-compressor-mobile-fix">
#hvacModal .hv-cmp{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;width:100%;min-width:0;}
#hvacModal .hv-cmp button{box-sizing:border-box;display:flex;align-items:center;justify-content:center;width:100%;min-width:0;min-height:42px;padding:0 3px;text-align:center;white-space:nowrap;font-family:var(--fx-mono);font-size:clamp(8px,2.5vw,10px);font-weight:700;letter-spacing:0;line-height:1.1;border-radius:11px;}
#hvacModal .hv-cmp button[hidden]{display:none!important;}
@media(max-width:380px){#hvacModal .hv-cmp{gap:5px;}#hvacModal .hv-cmp button{font-size:8px;padding-inline:1px;}}
</style>
<style id="hvac-v5">
.hv-cmp{display:grid;grid-template-columns:1fr 1fr;gap:6px}
.hv-cmp button{min-height:42px;border-radius:11px;border:1px solid var(--fx-border);background:var(--fx-sunken);color:var(--text-dim);font:700 11px var(--fx-mono);letter-spacing:.06em;cursor:pointer}
.hv-cmp button.on{background:color-mix(in srgb,var(--lg3,#B15CF0) 20%,var(--fx-solid));border-color:var(--lg3,#B15CF0);color:var(--text-main)}
.hv-meta{font-size:11px!important}
.hv-card{position:fixed;z-index:900;width:290px;padding:14px;border-radius:18px;background:var(--fx-solid);color:var(--text-main);border:1px solid var(--fx-border);box-shadow:0 30px 70px -20px rgba(0,0,0,.6),0 0 0 1px var(--fx-hl) inset;font-family:var(--fx-mono)}
.hv-card[hidden]{display:none}
.hc-h{display:flex;align-items:center;gap:8px;margin-bottom:10px}.hc-h b{font-size:14px;letter-spacing:.04em}.hc-h .hv-pill{margin-left:0}
.hc-x{margin-left:auto;border:0;background:var(--fx-sunken);color:var(--text-dim);width:28px;height:28px;border-radius:9px;cursor:pointer}
.hc-g{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:10px}
.hc-g>div{padding:8px 6px;border-radius:11px;background:var(--fx-sunken);text-align:center}
.hc-g small{display:block;font-size:8.5px;letter-spacing:.1em;color:var(--text-dim);margin-bottom:3px}
.hc-g b{font-size:17px}.hc-g em{display:block;font-style:normal;font-size:10px;color:var(--text-dim);margin-top:1px}
.hc-k{display:flex;justify-content:space-between;gap:8px;font-size:11px;color:var(--text-dim);margin-bottom:8px}.hc-k .hv-pill{margin-left:4px;font-style:normal}
.hc-m{font-size:10.5px;color:var(--text-dim)}.hc-m.old{color:var(--text-main);font-weight:700}
.hc-n{margin-top:6px;font-size:11.5px;color:var(--text-dim);word-break:break-word}
.hc-b{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:12px}
.hc-b .hv-save{grid-column:1/-1}
.hc-b button{min-height:36px;border-radius:10px;border:1px solid var(--fx-border);background:var(--fx-sunken);color:var(--text-main);font:700 9.5px var(--fx-mono);letter-spacing:.06em;cursor:pointer;padding:0 4px}
.hc-b .hv-save{min-height:36px;border:0;color:#fff;font-size:9.5px;background:linear-gradient(90deg,var(--lg2,#6D5BF6),var(--lg3,#B15CF0))}
.map-svg .hv-mt{font-family:var(--fx-mono);font-weight:700;fill:var(--m-txt);stroke:var(--m-halo);stroke-width:5px;paint-order:stroke;stroke-linejoin:round}
.map-svg .hv-md.on{fill:var(--lg3,#B15CF0)}.map-svg .hv-md.off{fill:#94A3B8}
</style>
<style id="hvac-v6">
.map-svg .hvco{--zc:#3B82F6}
.map-svg .hvco.off{--zc:#64748B}
.map-svg .hvco.old .cb{opacity:.6}
.map-svg .hvco .cb{cursor:pointer}
.map-svg .hvco .cov{font-size:52px}
.map-panel.map-editing .map-svg .hvco .cb{cursor:move}
.map-panel.map-editing .map-svg .hvco .cb *{touch-action:none}
#hvToast{position:fixed;left:50%;top:18px;bottom:auto;transform:translate(-50%,-16px);max-width:min(92vw,520px);padding:11px 16px;border-radius:14px;background:var(--fx-solid);color:var(--text-main);border:1px solid var(--lg3,#B15CF0);box-shadow:0 18px 50px -14px rgba(0,0,0,.6);font:600 12px/1.45 var(--fx-mono);z-index:1300;opacity:0;pointer-events:none;transition:opacity .25s,transform .25s}
#hvToast.show{opacity:1;transform:translate(-50%,0)}
</style>
<style id="hvac-v8">
.hv-edit{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:9px 12px;border-radius:11px;border:1px solid var(--lg3,#B15CF0);background:color-mix(in srgb,var(--lg3,#B15CF0) 14%,transparent);font:600 11px var(--fx-mono);color:var(--text-main)}
.hv-edit[hidden]{display:none}
.hv-edit button{border:0;background:none;color:var(--lg3,#B15CF0);font:700 10px var(--fx-mono);letter-spacing:.06em;text-decoration:underline;cursor:pointer;white-space:nowrap}
.hv-it .d{font-size:13px;padding:0 0 0 10px}.hv-it .d:hover{color:var(--text-main)}
</style>
<style id="hvac-v9">
.st-link{flex:1 1 100%;border:0;background:none;color:var(--text-dim);font:600 10px var(--fx-mono);text-align:left;cursor:pointer;padding:2px 0;text-decoration:underline}
.st-link:hover{color:var(--text-main)}
.st-sec{padding:12px;border-radius:12px;border:1px solid var(--fx-border);background:var(--fx-sunken);margin-bottom:10px;display:grid;gap:8px}
.st-chk{display:flex;gap:10px;align-items:flex-start;font:500 12px/1.4 var(--fx-mono);cursor:pointer}.st-chk input{margin-top:2px;accent-color:var(--lg3,#B15CF0)}
.st-row{font:500 11.5px/1.7 var(--fx-mono);color:var(--text-dim)}
.st-row select{min-height:28px;border-radius:8px;border:1px solid var(--fx-border);background:var(--fx-solid);color:var(--text-main);font:700 11px var(--fx-mono);padding:0 6px}
.st-note{font:500 10.5px/1.5 var(--fx-mono);color:var(--text-dim)}
.st-status{font:500 11px/1.6 var(--fx-mono);color:var(--text-dim);margin:2px 0 12px}
</style>
<style id="hvac-v10">
.st-map-btn{min-width:38px;padding:0 10px!important}
.st-map-btn i{color:var(--lg3,#B15CF0)}
.si-top{display:flex;align-items:flex-end;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:8px}
.si-big{font:700 22px var(--fx-mono);letter-spacing:.02em}
.si-lim{font:500 11px var(--fx-mono);color:var(--text-dim)}
.si-lim select{min-height:30px;border-radius:8px;border:1px solid var(--fx-border);background:var(--fx-sunken);color:var(--text-main);font:600 11px var(--fx-mono);padding:0 6px}
.si-bar{height:12px;border-radius:99px;background:var(--fx-sunken-2);overflow:hidden;margin-bottom:6px}
.si-bar i{display:block;height:100%;width:0;border-radius:99px;background:linear-gradient(90deg,var(--lg2,#6D5BF6),var(--lg3,#B15CF0));transition:width .5s}
.si-bar.w i{background:linear-gradient(90deg,#C026D3,#D946EF)}.si-bar.x i{background:linear-gradient(90deg,#DB2777,#EC4899)}
.si-sub{font:600 11px/1.5 var(--fx-mono);color:var(--text-dim);margin-bottom:12px}
.si-tbl{display:grid;gap:8px;margin-bottom:12px}
.si-r{padding:9px 11px;border-radius:11px;border:1px solid var(--fx-border);background:var(--fx-sunken)}
.si-r summary,.si-r .si-h{display:grid;grid-template-columns:1fr auto;gap:2px 10px;cursor:default;list-style:none}
.si-r summary{cursor:pointer}.si-r summary::-webkit-details-marker{display:none}
.si-n{font:700 12px var(--fx-mono)}.si-v{font:700 12px var(--fx-mono);text-align:right}
.si-d{grid-column:1/-1;font:500 10.5px var(--fx-mono);color:var(--text-dim)}
.si-m{height:5px;border-radius:9px;background:var(--fx-sunken-2);margin-top:6px;grid-column:1/-1;overflow:hidden}.si-m i{display:block;height:100%;background:var(--lg3,#B15CF0);opacity:.85}
.si-mm{display:grid;grid-template-columns:70px 1fr auto;gap:8px;align-items:center;margin-top:6px;font:500 10.5px var(--fx-mono);color:var(--text-dim)}
.si-mm span:nth-child(2){height:5px;border-radius:9px;background:var(--fx-sunken-2);overflow:hidden}.si-mm span:nth-child(2) i{display:block;height:100%;background:var(--lg2,#6D5BF6)}
.si-info{font:500 11px/1.7 var(--fx-mono);color:var(--text-dim);margin-bottom:12px;display:grid;gap:4px}.si-info b{color:var(--text-main)}
.si-foot{margin-top:10px;font:500 10px/1.6 var(--fx-mono);color:var(--text-dim)}.si-foot a{color:var(--lg3,#B15CF0)}
.si-load{padding:26px 10px;text-align:center;font:500 12px var(--fx-mono);color:var(--text-dim)}
</style>
</head>
<body>
<div class="fx-bg" aria-hidden="true"><i class="fx-grid"></i><i class="fx-glow"></i><i class="fx-scan"></i></div>
<div class="app">

<style id="menu-css">
.side-nav a.nav-lite{cursor:pointer}
.side-nav a.nav-lite i{color:var(--lg3,#B15CF0)}
.side-nav a.nav-lite[aria-pressed="true"],.side-nav a.nav-lite[aria-pressed="true"] i{color:var(--z-ok,#22C55E)}
.side-nav a.nav-lite[aria-pressed="true"]{border-color:color-mix(in srgb,var(--z-ok,#22C55E) 55%,transparent);background:color-mix(in srgb,var(--z-ok,#22C55E) 16%,transparent)}
/* menu di HP: panah kecil untuk memunculkan tombol tambahan */
#dockMore{display:none}
@media (max-width:480px){
 .sidebar{width:max-content}
 #dockMore{display:grid;place-items:center;flex:none;width:22px;height:42px;padding:0;border:0;background:none;color:var(--text-main);font-size:13px;cursor:pointer}
 #dockMore i{transition:transform .2s}
 .sidebar.dock-open #dockMore i{transform:rotate(180deg)}
 .sidebar.dock-open .fx-dock-btn{display:grid;position:absolute;bottom:calc(100% + 10px);right:56px;background:var(--fx-solid)}
 .sidebar.dock-open .fx-dock-btn.nav-storage{right:6px}
}
@media (max-width:400px){.side-nav a{width:32px!important}.theme-switch{width:36px!important;height:36px!important}}
/* layar sentuh: efek "terangkat" tidak boleh tertinggal setelah diketuk */
@media (hover:none){
 .sidebar .side-nav a:hover,.sidebar .fx-dock-btn:hover,.sidebar .theme-switch:hover{transform:none}
 .sidebar .side-nav a:hover:not(.active):not([aria-pressed="true"]){background:transparent;border-color:transparent}
}
</style>
<aside class="sidebar">
 
 <nav class="side-nav" aria-label="Primary">
  <a href="#top" class="active"><i class="fa-solid fa-table-cells-large"></i>Overview</a>
  <a href="#racks"><i class="fa-solid fa-server"></i>Racks</a>
  <a href="#map"><i class="fa-solid fa-map-location-dot"></i>Map</a>
  <a href="#trends"><i class="fa-solid fa-chart-line"></i>Trends</a>
  <a href="#incidents"><i class="fa-solid fa-bell"></i>Incidents</a>
  <a href="#activity"><i class="fa-solid fa-list"></i>Activity</a>
  <a href="#hvac" class="nav-hvac" onclick="event.preventDefault();openHvac()" title="HVAC Log"><i class="fa-solid fa-fan"></i>HVAC</a>
  <a id="liteToggle" class="nav-lite" role="button" tabindex="0" aria-label="Performance Mode" aria-pressed="false" title="Performance Mode: OFF (click to enable)"><i class="fa-solid fa-feather"></i>Perf</a>
 </nav>
 <a href="#storage" class="fx-dock-btn nav-storage" onclick="event.preventDefault();stInfoOpen()" title="Firebase Storage" aria-label="Firebase Storage"><i class="fa-solid fa-database"></i></a>
 <button type="button" class="theme-switch" id="themeToggle" onclick="toggleTheme()" aria-label="Toggle Theme" title="Toggle Theme" aria-pressed="false"><span class="ts-knob"><svg class="ts-moon" viewBox="0 0 24 24" width="11" height="11" aria-hidden="true"><path fill="currentColor" d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg><svg class="ts-sun" viewBox="0 0 24 24" width="11" height="11" aria-hidden="true"><circle cx="12" cy="12" r="4.5" fill="currentColor"/><path stroke="currentColor" stroke-width="2.2" stroke-linecap="round" d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg></span></button>

 <div class="side-status">
  <b>SYSTEM</b>
  <div class="side-row"><span class="side-dot" id="dbDot"></span><span class="side-txt" id="dbText">Connecting…</span><span class="side-tag">DB</span></div>
  <div class="side-row"><span class="side-dot" id="sensorDot"></span><span class="side-txt" id="sensorText">Sensors: waiting</span><span class="side-tag">SENSOR</span></div>
  <div class="side-row"><span class="side-dot" id="dataDot"></span><span class="side-txt" id="dataText">Data: waiting</span><span class="side-tag">DATA</span></div>
 </div>
 <button type="button" id="dockMore" aria-label="More Options" aria-expanded="false"><i class="fa-solid fa-chevron-up"></i></button>
</aside>

<main class="main" id="top">
 <header class="page-head head-center">
  <div class="head-brand">
   <div class="head-logo"><svg class="head-logo-svg" width="72" height="72" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="DC-SDI chip, server and thermometer logo"><defs><linearGradient id="lgEH" gradientUnits="userSpaceOnUse" x1="6" y1="58" x2="58" y2="6"><stop offset="0" style="stop-color:var(--lg1)"/><stop offset=".55" style="stop-color:var(--lg2)"/><stop offset="1" style="stop-color:var(--lg3)"/></linearGradient><linearGradient id="lgHH" gradientUnits="userSpaceOnUse" x1="19" y1="0" x2="34" y2="0"><stop offset="0" style="stop-color:var(--lg1)"/><stop offset="1" style="stop-color:var(--lg3)"/></linearGradient><linearGradient id="lgVH" gradientUnits="userSpaceOnUse" x1="0" y1="50" x2="0" y2="22"><stop offset="0" style="stop-color:var(--lg1)"/><stop offset=".55" style="stop-color:var(--lg2)"/><stop offset="1" style="stop-color:var(--lg3)"/></linearGradient></defs><path class="lg-pin" style="--d:0.00s;stroke:var(--lg1)" d="M6 23h8M50 23h8M23 6v8M23 50v8" stroke-width="2.4" stroke-linecap="round"/><path class="lg-pin" style="--d:0.35s;stroke:var(--lg2)" d="M6 32h8M50 32h8M32 6v8M32 50v8" stroke-width="2.4" stroke-linecap="round"/><path class="lg-pin" style="--d:0.70s;stroke:var(--lg3)" d="M6 41h8M50 41h8M41 6v8M41 50v8" stroke-width="2.4" stroke-linecap="round"/><rect x="14" y="14" width="36" height="36" rx="9" style="fill:var(--lg-body)" stroke="url(#lgEH)" stroke-width="2.4"/><rect class="lg-scan" x="18" y="18" width="19" height="1.4" rx=".7" style="fill:var(--lg1)"/><rect x="19" y="21" width="15" height="6" rx="3" style="fill:var(--lg-slot);stroke:var(--lg-slot-s)" stroke-width="1"/><circle class="logo-led" cx="23.4" cy="24" r="1.4" style="fill:var(--lg1)"/><rect x="19" y="29" width="15" height="6" rx="3" style="fill:var(--lg-slot);stroke:var(--lg-slot-s)" stroke-width="1"/><circle class="logo-led" style="animation-delay:.5s;fill:var(--lg1)" cx="23.4" cy="32" r="1.4"/><rect x="19" y="37" width="15" height="6" rx="3" fill="url(#lgHH)"/><circle class="logo-led" style="animation-delay:1s;fill:var(--lg-ink)" cx="23.4" cy="40" r="1.4"/><path d="M40 22A2 2 0 0 1 44 22V36H40Z" style="fill:var(--lg-body)" stroke="url(#lgEH)" stroke-width="2" stroke-linejoin="round"/><rect class="lg-merc" x="40.9" y="24" width="2.2" height="13" rx="1.1" fill="url(#lgVH)"/><circle class="lg-ring" cx="42" cy="39" r="4" fill="none" style="stroke:var(--lg1)" stroke-width="1.4"/><circle cx="42" cy="39" r="4" style="fill:var(--lg1)" stroke="url(#lgEH)" stroke-width="2"/><circle cx="42" cy="39" r="1.5" style="fill:var(--lg-ink)"/></svg></div>
   <h1>DC-SDI <span>REAL-TIME</span></h1>
   <span class="sub-line">Thermal monitoring system &bull; Infrastructure</span>
  </div>
  <div class="head-actions">
   <div class="indicators">
    <div id="ind1" class="indicator"><span class="dot-icon">●</span> RACK 61 CONNECTING…</div>
    <div id="ind77" class="indicator"><span class="dot-icon">●</span> RACK 77 CONNECTING…</div>
    <div id="ind2" class="indicator"><span class="dot-icon">●</span> RACK 139 CONNECTING…</div>
   </div>
   <button type="button" class="audio-btn active" id="audioToggle" onclick="toggleAudio()"><div><i class="fa-solid fa-volume-high" id="audioIcon" style="color:var(--accent-green);"></i><b>THERMAL ALARM:</b><span id="audioStatusText" style="color:var(--accent-green);font-weight:800;">ACTIVE</span></div></button>
   <button type="button" class="audio-btn" id="pipToggleBtn" onclick="togglePiPWidget()"><div><i class="fa-solid fa-window-restore" id="pipIcon" style="color:var(--accent-blue);"></i><b>TELEMETRY OVERLAY:</b><span id="pipStatusText" style="color:var(--text-dim);font-weight:800;">OFF</span></div></button>
  </div>
 </header>

 <section class="rack-grid" id="racks" aria-label="Racks">
  <article class="card r61-group" id="card-temp-61">
   <div class="rack-head">
    <div class="rack-name"><h2>Rack 61</h2><span class="chip-dev">ESP8266</span></div>
    <div class="status-wrapper"><span id="trend-61" class="trend-icon">—</span><span id="status-61" class="status-tag">WAITING</span></div>
   </div>
   <div class="rack-main">
    <div class="card-value"><span id="val1">--</span><span class="unit">°C</span></div>
    <div class="rack-hum"><span class="k">Humidity</span><span class="v"><span id="hum1">--</span><small>%</small></span></div>
   </div>
   <div class="records-info" onclick="resetRekor('61')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();resetRekor('61');}" title="Click to reset today's daily range for Rack 61" role="button" tabindex="0">
    <div class="rec-head"><span class="rec-title">RECORDS 61<span>↺</span></span><span id="dateRekor61" class="rec-date">--/--/--</span></div>
    <div class="rec-grid">
     <div class="rec-box"><span class="k"><i class="fa-solid fa-snowflake" style="color:var(--accent-blue)"></i> Min</span><span class="rec-val"><span id="min61">--</span>°C</span><span id="timeMin61" class="rec-time">--:--</span></div>
     <div class="rec-box"><span class="k"><i class="fa-solid fa-fire" style="color:var(--accent-orange)"></i> Max</span><span class="rec-val"><span id="max61">--</span>°C</span><span id="timeMax61" class="rec-time">--:--</span></div>
    </div>
   </div>
  </article>
  <article class="card r77-group" id="card-temp-77">
   <div class="rack-head">
    <div class="rack-name"><h2>Rack 77</h2><span class="chip-dev">ESP32</span></div>
    <div class="status-wrapper"><span id="trend-77" class="trend-icon">—</span><span id="status-77" class="status-tag">WAITING</span></div>
   </div>
   <div class="rack-main">
    <div class="card-value"><span id="val77">--</span><span class="unit">°C</span></div>
    <div class="rack-hum"><span class="k">Humidity</span><span class="v"><span id="hum77">--</span><small>%</small></span></div>
   </div>
   <div class="records-info" onclick="resetRekor('77')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();resetRekor('77');}" title="Click to reset today's daily range for Rack 77" role="button" tabindex="0">
    <div class="rec-head"><span class="rec-title">RECORDS 77<span>↺</span></span><span id="dateRekor77" class="rec-date">--/--/--</span></div>
    <div class="rec-grid">
     <div class="rec-box"><span class="k"><i class="fa-solid fa-snowflake" style="color:var(--accent-blue)"></i> Min</span><span class="rec-val"><span id="min77">--</span>°C</span><span id="timeMin77" class="rec-time">--:--</span></div>
     <div class="rec-box"><span class="k"><i class="fa-solid fa-fire" style="color:var(--accent-orange)"></i> Max</span><span class="rec-val"><span id="max77">--</span>°C</span><span id="timeMax77" class="rec-time">--:--</span></div>
    </div>
   </div>
  </article>
  <article class="card r139-group" id="card-temp-139">
   <div class="rack-head">
    <div class="rack-name"><h2>Rack 139</h2><span class="chip-dev">ESP32</span></div>
    <div class="status-wrapper"><span id="trend-139" class="trend-icon">—</span><span id="status-139" class="status-tag">WAITING</span></div>
   </div>
   <div class="rack-main">
    <div class="card-value"><span id="val2">--</span><span class="unit">°C</span></div>
    <div class="rack-hum"><span class="k">Humidity</span><span class="v"><span id="hum2">--</span><small>%</small></span></div>
   </div>
   <div class="records-info" onclick="resetRekor('139')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();resetRekor('139');}" title="Click to reset today's daily range for Rack 139" role="button" tabindex="0">
    <div class="rec-head"><span class="rec-title">RECORDS 139<span>↺</span></span><span id="dateRekor139" class="rec-date">--/--/--</span></div>
    <div class="rec-grid">
     <div class="rec-box"><span class="k"><i class="fa-solid fa-snowflake" style="color:var(--accent-blue)"></i> Min</span><span class="rec-val"><span id="min139">--</span>°C</span><span id="timeMin139" class="rec-time">--:--</span></div>
     <div class="rec-box"><span class="k"><i class="fa-solid fa-fire" style="color:var(--accent-orange)"></i> Max</span><span class="rec-val"><span id="max139">--</span>°C</span><span id="timeMax139" class="rec-time">--:--</span></div>
    </div>
   </div>
  </article>
  <article class="card kpi-panel" aria-label="Key metrics">
   <div class="kpi-grid">
    <div class="kpi"><span class="card-label">Fleet status</span><span class="kpi-value" id="kpiFleet">--</span><span class="kpi-sub" id="kpiFleetSub">Awaiting first reading…</span></div>
    <div class="kpi"><span class="card-label">Average temperature</span><span class="kpi-value"><span id="kpiAvg">--</span><small>°C</small></span><span class="kpi-sub" id="kpiAvgSub">Across online racks</span></div>
    <div class="kpi"><span class="card-label">Hottest rack</span><span class="kpi-value" id="kpiHot">--</span><span class="kpi-sub" id="kpiHotSub">—</span></div>
    <div class="kpi"><span class="card-label">Telemetry</span><span class="kpi-value"><span id="kpiOnline">0 / 3</span><small>online</small></span><span class="kpi-sub" id="kpiOnlineSub">Awaiting first reading…</span></div>
   </div>
  </article>
 </section>


 <section class="map-section" id="map" aria-label="Rack location map">
 <div class="panel map-panel" id="mapPanel">
  <div class="map-fs-bar">
   <span class="map-fs-title"><i class="fa-solid fa-map-location-dot"></i> RACK LOCATION MAP · LIVE</span>
   <span class="map-fs-clock" id="mapFsClock">--:--:--</span>
   <button type="button" class="map-fs-close" onclick="toggleMapFullscreen(false)" aria-label="Keluar dari layar penuh"><i class="fa-solid fa-xmark"></i></button>
  </div>
  <div class="panel-head">
   <div>
    <h2 id="mapTitle">Rack location map</h2>
    <span class="sub">Live thermal condition · <span id="mapUpd">menunggu data…</span></span>
   </div>
   <div class="map-head-btns">
   <button type="button" class="btn-mini hv-map-btn" id="hvacBtn" onclick="openHvac()" title="Log HVAC temperature &amp; humidity"><i class="fa-solid fa-fan" id="hvFan"></i> LOG HVAC <span class="hv-badge" id="hvBadge" hidden></span></button>
   <button type="button" class="btn-mini" id="mapFloorBtn" aria-pressed="false" title="Switch between the data center map and the basement map"><i class="fa-solid fa-layer-group"></i> BASEMENT</button>
   <button type="button" class="btn-mini" id="mapEditBtn" aria-pressed="false" title="Atur posisi kartu suhu, tag sensor, dan label kotak"><i class="fa-solid fa-pen-ruler"></i> MODIFY MAP</button>   <button type="button" class="btn-mini map-full-btn" id="mapFullBtn" aria-pressed="false" title="Tampilkan peta layar penuh" onclick="toggleMapFullscreen()"><i class="fa-solid fa-expand"></i> FULLSCREEN</button>
   </div>
  </div>
  <div class="hist-float" id="histFloat" role="group" aria-label="Batal dan ulang"><button type="button" class="btn-mini" data-hist="undo"><i class="fa-solid fa-rotate-left"></i> BATAL</button><button type="button" class="btn-mini" data-hist="redo"><i class="fa-solid fa-rotate-right"></i> ULANG</button></div><div class="map-scroll"><svg class="map-svg" viewBox="-1150 -230 3000 1330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Denah rack dengan status suhu live"><rect x="-1122" y="0" width="2939.9" height="882" class="frame"/><rect data-key="o0" x="-1110" y="150" width="90" height="185" rx="7" class="nr"/><rect data-key="o1" x="-1110" y="390" width="90" height="185" rx="7" class="nr"/><rect data-key="o2" x="1716" y="156" width="88" height="187.5" rx="7" class="nr"/><rect data-key="o3" x="1716" y="402" width="88" height="185" rx="7" class="nr"/><rect data-key="o4" x="-12" y="54" width="185" height="80" rx="7" class="nr"/><rect data-key="rk18" x="-708" y="318" width="376.2" height="100" rx="17" class="rk"/><rect data-key="rk18-0" x="-684.65" y="325.5" width="36" height="85" rx="3" class="sl"/><rect data-key="rk18-1" x="-625.95" y="325.5" width="36" height="85" rx="3" class="sl"/><rect data-key="rk18-2" x="-567.25" y="325.5" width="36" height="85" rx="3" class="sl"/><rect data-key="rk18-3" x="-508.55" y="325.5" width="36" height="85" rx="3" class="sl"/><rect data-key="rk18-4" x="-449.85" y="325.5" width="36" height="85" rx="3" class="sl"/><rect data-key="rk18-5" x="-391.15" y="325.5" width="36" height="85" rx="3" class="sl"/><rect data-key="rk19" x="-984" y="384" width="258.8" height="100" rx="17" class="rk"/><rect data-key="rk19-0" x="-960.65" y="391.5" width="36" height="85" rx="3" class="sl"/><rect data-key="rk19-1" x="-901.95" y="391.5" width="36" height="85" rx="3" class="sl"/><rect data-key="rk19-2" x="-843.25" y="391.5" width="36" height="85" rx="3" class="sl"/><rect data-key="rk19-3" x="-784.55" y="391.5" width="36" height="85" rx="3" class="sl"/><rect data-key="rk20" x="216" y="48" width="493.6" height="100" rx="17" class="rk"/><rect data-key="rk20-0" x="239.35" y="55.5" width="36" height="85" rx="3" class="sl"/><rect data-key="rk20-1" x="298.05" y="55.5" width="36" height="85" rx="3" class="sl"/><rect data-key="rk20-2" x="356.75" y="55.5" width="36" height="85" rx="3" class="sl"/><rect data-key="rk20-3" x="415.45" y="55.5" width="36" height="85" rx="3" class="sl"/><rect data-key="rk20-4" x="474.15" y="55.5" width="36" height="85" rx="3" class="sl"/><rect data-key="rk20-5" x="532.85" y="55.5" width="36" height="85" rx="3" class="sl"/><rect data-key="rk20-6" x="591.55" y="55.5" width="36" height="85" rx="3" class="sl"/><rect data-key="rk20-7" x="650.25" y="55.5" width="36" height="85" rx="3" class="sl"/><rect data-key="rk21" x="-300" y="180" width="552.3" height="100" rx="17" class="rk"/><rect data-key="rk21-0" x="-276.65" y="187.5" width="36" height="85" rx="3" class="sl"/><rect data-key="rk21-1" x="-217.95" y="187.5" width="36" height="85" rx="3" class="sl"/><rect data-key="rk21-2" x="-159.25" y="187.5" width="36" height="85" rx="3" class="sl"/><rect data-key="rk21-3" x="-100.55" y="187.5" width="36" height="85" rx="3" class="sl"/><rect data-key="rk21-4" x="-41.85" y="187.5" width="36" height="85" rx="3" class="sl"/><rect data-key="rk21-5" x="16.85" y="187.5" width="36" height="85" rx="3" class="sl"/><rect data-key="rk21-6" x="75.55" y="187.5" width="36" height="85" rx="3" class="sl"/><rect data-key="rk21-7" x="134.25" y="187.5" width="36" height="85" rx="3" class="sl"/><rect data-key="rk21-8" x="192.95" y="187.5" width="36" height="85" rx="3" class="sl"/><rect data-key="rk22" x="654" y="462" width="200.1" height="100" rx="17" class="rk"/><rect data-key="rk22-0" x="677.35" y="469.5" width="36" height="85" rx="3" class="sl"/><rect data-key="rk22-1" x="736.05" y="469.5" width="36" height="85" rx="3" class="sl"/><rect data-key="rk22-2" x="794.75" y="469.5" width="36" height="85" rx="3" class="sl"/><rect data-key="rk23" x="846" y="48" width="963.2" height="100" rx="17" class="rk"/><rect data-key="rk23-0" x="869.35" y="55.5" width="36" height="85" rx="3" class="sl"/><rect data-key="rk23-1" x="928.05" y="55.5" width="36" height="85" rx="3" class="sl"/><rect data-key="rk23-2" x="986.75" y="55.5" width="36" height="85" rx="3" class="sl"/><rect data-key="rk23-3" x="1045.45" y="55.5" width="36" height="85" rx="3" class="sl"/><rect data-key="rk23-4" x="1104.15" y="55.5" width="36" height="85" rx="3" class="sl"/><rect data-key="rk23-5" x="1162.85" y="55.5" width="36" height="85" rx="3" class="sl"/><rect data-key="rk23-6" x="1221.55" y="55.5" width="36" height="85" rx="3" class="sl"/><rect data-key="rk23-7" x="1280.25" y="55.5" width="36" height="85" rx="3" class="sl"/><rect data-key="rk23-8" x="1338.95" y="55.5" width="36" height="85" rx="3" class="sl"/><rect data-key="rk23-9" x="1397.65" y="55.5" width="36" height="85" rx="3" class="sl"/><rect data-key="rk23-10" x="1456.35" y="55.5" width="36" height="85" rx="3" class="sl"/><rect data-key="rk23-11" x="1515.05" y="55.5" width="36" height="85" rx="3" class="sl"/><rect data-key="rk23-12" x="1573.75" y="55.5" width="36" height="85" rx="3" class="sl"/><rect data-key="rk23-13" x="1632.45" y="55.5" width="36" height="85" rx="3" class="sl"/><rect data-key="rk23-14" x="1691.15" y="55.5" width="36" height="85" rx="3" class="sl"/><rect data-key="rk23-15" x="1749.85" y="55.5" width="36" height="85" rx="3" class="sl"/><rect data-key="rk24" x="300" y="462" width="317.5" height="100" rx="17" class="rk"/><rect data-key="rk24-0" x="323.35" y="469.5" width="36" height="85" rx="3" class="sl"/><rect data-key="rk24-1" x="382.05" y="469.5" width="36" height="85" rx="3" class="sl"/><rect data-key="rk24-2" x="440.75" y="469.5" width="36" height="85" rx="3" class="sl"/><rect data-key="rk24-3" x="499.45" y="469.5" width="36" height="85" rx="3" class="sl"/><rect data-key="rk24-4" x="558.15" y="469.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b4x2cxp" x="-1014" y="54" width="669.7" height="100" rx="17" class="rk"/><rect data-key="b4x2cxp-0" x="-990.65" y="61.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b4x2cxp-1" x="-931.95" y="61.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b4x2cxp-2" x="-873.25" y="61.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b4x2cxp-3" x="-814.55" y="61.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b4x2cxp-4" x="-755.85" y="61.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b4x2cxp-5" x="-697.15" y="61.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b4x2cxp-6" x="-638.45" y="61.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b4x2cxp-7" x="-579.75" y="61.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b4x2cxp-8" x="-521.05" y="61.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b4x2cxp-9" x="-462.35" y="61.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b4x2cxp-10" x="-403.65" y="61.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b6xypza" x="-996" y="180" width="317.5" height="100" rx="17" class="rk"/><rect data-key="b6xypza-0" x="-972.65" y="187.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b6xypza-1" x="-913.95" y="187.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b6xypza-2" x="-855.25" y="187.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b6xypza-3" x="-796.55" y="187.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b6xypza-4" x="-737.85" y="187.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b7xlo5b" x="-660" y="180" width="317.5" height="100" rx="17" class="rk"/><rect data-key="b7xlo5b-0" x="-636.65" y="187.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b7xlo5b-1" x="-577.95" y="187.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b7xlo5b-2" x="-519.25" y="187.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b7xlo5b-3" x="-460.55" y="187.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b7xlo5b-4" x="-401.85" y="187.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b8xkuov" x="-708" y="456" width="376.2" height="100" rx="17" class="rk"/><rect data-key="b8xkuov-0" x="-684.65" y="463.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b8xkuov-1" x="-625.95" y="463.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b8xkuov-2" x="-567.25" y="463.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b8xkuov-3" x="-508.55" y="463.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b8xkuov-4" x="-449.85" y="463.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b8xkuov-5" x="-391.15" y="463.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b9xz3ly" x="-300" y="456" width="552.3" height="100" rx="17" class="rk"/><rect data-key="b9xz3ly-0" x="-276.65" y="463.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b9xz3ly-1" x="-217.95" y="463.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b9xz3ly-2" x="-159.25" y="463.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b9xz3ly-3" x="-100.55" y="463.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b9xz3ly-4" x="-41.85" y="463.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b9xz3ly-5" x="16.85" y="463.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b9xz3ly-6" x="75.55" y="463.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b9xz3ly-7" x="134.25" y="463.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b9xz3ly-8" x="192.95" y="463.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b10xudq5" x="-300" y="318" width="552.3" height="100" rx="17" class="rk"/><rect data-key="b10xudq5-0" x="-276.65" y="325.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b10xudq5-1" x="-217.95" y="325.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b10xudq5-2" x="-159.25" y="325.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b10xudq5-3" x="-100.55" y="325.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b10xudq5-4" x="-41.85" y="325.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b10xudq5-5" x="16.85" y="325.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b10xudq5-6" x="75.55" y="325.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b10xudq5-7" x="134.25" y="325.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b10xudq5-8" x="192.95" y="325.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b11xjkk8" x="306" y="180" width="552.3" height="100" rx="17" class="rk"/><rect data-key="b11xjkk8-0" x="329.35" y="187.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b11xjkk8-1" x="388.05" y="187.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b11xjkk8-2" x="446.75" y="187.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b11xjkk8-3" x="505.45" y="187.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b11xjkk8-4" x="564.15" y="187.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b11xjkk8-5" x="622.85" y="187.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b11xjkk8-6" x="681.55" y="187.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b11xjkk8-7" x="740.25" y="187.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b11xjkk8-8" x="798.95" y="187.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b12xh0g5" x="300" y="318" width="552.3" height="100" rx="17" class="rk"/><rect data-key="b12xh0g5-0" x="323.35" y="325.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b12xh0g5-1" x="382.05" y="325.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b12xh0g5-2" x="440.75" y="325.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b12xh0g5-3" x="499.45" y="325.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b12xh0g5-4" x="558.15" y="325.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b12xh0g5-5" x="616.85" y="325.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b12xh0g5-6" x="675.55" y="325.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b12xh0g5-7" x="734.25" y="325.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b12xh0g5-8" x="792.95" y="325.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b13xf1jk" x="1038" y="186" width="434.9" height="100" rx="17" class="rk"/><rect data-key="b13xf1jk-0" x="1061.35" y="193.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b13xf1jk-1" x="1120.05" y="193.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b13xf1jk-2" x="1178.75" y="193.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b13xf1jk-3" x="1237.45" y="193.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b13xf1jk-4" x="1296.15" y="193.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b13xf1jk-5" x="1354.85" y="193.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b13xf1jk-6" x="1413.55" y="193.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b14xcvi8" x="1494" y="186" width="200.1" height="100" rx="17" class="rk"/><rect data-key="b14xcvi8-0" x="1517.35" y="193.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b14xcvi8-1" x="1576.05" y="193.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b14xcvi8-2" x="1634.75" y="193.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b15xxf00" x="1032" y="324" width="434.9" height="100" rx="17" class="rk"/><rect data-key="b15xxf00-0" x="1055.35" y="331.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b15xxf00-1" x="1114.05" y="331.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b15xxf00-2" x="1172.75" y="331.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b15xxf00-3" x="1231.45" y="331.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b15xxf00-4" x="1290.15" y="331.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b15xxf00-5" x="1348.85" y="331.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b15xxf00-6" x="1407.55" y="331.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b16x7ogv" x="1026" y="468" width="434.9" height="100" rx="17" class="rk"/><rect data-key="b16x7ogv-0" x="1049.35" y="475.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b16x7ogv-1" x="1108.05" y="475.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b16x7ogv-2" x="1166.75" y="475.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b16x7ogv-3" x="1225.45" y="475.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b16x7ogv-4" x="1284.15" y="475.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b16x7ogv-5" x="1342.85" y="475.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b16x7ogv-6" x="1401.55" y="475.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b17xjzt8" x="1488" y="324" width="200.1" height="100" rx="17" class="rk"/><rect data-key="b17xjzt8-0" x="1511.35" y="331.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b17xjzt8-1" x="1570.05" y="331.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b17xjzt8-2" x="1628.75" y="331.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b18x8251" x="1494" y="468" width="200.1" height="100" rx="17" class="rk"/><rect data-key="b18x8251-0" x="1517.35" y="475.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b18x8251-1" x="1576.05" y="475.5" width="36" height="85" rx="3" class="sl"/><rect data-key="b18x8251-2" x="1634.75" y="475.5" width="36" height="85" rx="3" class="sl"/><rect id="mapSlot61" x="-974.65" y="182" width="40" height="96" rx="6" class="sl hot"/><text id="mapL61" class="slt" x="-954.65" y="230" transform="rotate(-90 -954.65 230)" dominant-baseline="central">61</text><rect id="mapSlot77" x="190.95" y="458" width="40" height="96" rx="6" class="sl hot"/><text id="mapL77" class="slt" x="210.95" y="506" transform="rotate(-90 210.95 506)" dominant-baseline="central">77</text><rect id="mapSlot139" x="1399.55" y="470" width="40" height="96" rx="6" class="sl hot"/><text id="mapL139" class="slt" x="1419.55" y="518" transform="rotate(-90 1419.55 518)" dominant-baseline="central">139</text><rect data-key="o30" x="570" y="672" width="290" height="203.5" rx="12" class="cg"/><rect data-key="b1xmmyu" x="264" y="672" width="290" height="203.5" rx="12" class="cg"/><rect data-key="b2xxkqt" x="-468" y="672" width="290" height="203.5" rx="12" class="cg"/><rect data-key="b4xd0jw" x="-774" y="672" width="290" height="203.5" rx="12" class="cg"/><rect data-key="b5x5bj1" x="-1110" y="624" width="324" height="258" rx="12" class="cg"/><rect data-key="b6xl203" x="-42" y="672" width="290" height="203.5" rx="12" class="cg"/><rect data-key="o31" x="894" y="666" width="180" height="210" rx="8" class="d1" style="fill:#FF9A92;stroke:#8B1A1A"/><path d="M902,868 A164,194 0 0 1 1066,674" class="dw"/><line x1="902" y1="868" x2="1066" y2="868" class="dl"/><rect data-key="o32" x="1308" y="678" width="180" height="200" rx="8" class="d2" style="fill:#C7DCF8;stroke:#1D3B6B"/><path d="M1480,870 A164,184 0 0 0 1316,686" class="dw"/><line x1="1316" y1="870" x2="1480" y2="870" class="dl"/><rect data-key="o33" x="1626" y="666" width="180" height="210" rx="8" class="d3" style="fill:#FBDF94;stroke:#8A6A00"/><path d="M1798,868 A164,194 0 0 0 1634,674" class="dw"/><line x1="1634" y1="868" x2="1798" y2="868" class="dl"/><rect data-key="o34" x="1098" y="696" width="140" height="180" rx="8" class="d2" style="fill:#CBD5E1;stroke:#475569"/><path d="M1230,868 A124,164 0 0 0 1106,704" class="dw"/><line x1="1106" y1="868" x2="1230" y2="868" class="dl"/><g class="co" id="mapC61"><line x1="-954.65" y1="-66" x2="-954.65" y2="157" class="arh"/><line x1="-954.65" y1="-66" x2="-954.65" y2="157" class="arl"/><polygon points="-954.65,183 -969.65,157 -939.65,157" class="arp"/><g class="cb"><rect x="-1089.65" y="-196" width="270" height="130" rx="18" class="cob"/><text x="-1069.65" y="-162" class="cot">RACK 61</text><text x="-1069.65" y="-112" class="cov" id="mapT61">-- °C</text><text x="-1069.65" y="-80" class="cos" id="mapS61">WAITING</text></g></g><g class="co" id="mapC77"><line x1="210.95" y1="930" x2="210.95" y2="578.5" class="arh"/><line x1="210.95" y1="930" x2="210.95" y2="578.5" class="arl"/><polygon points="210.95,552.5 195.95,578.5 225.95,578.5" class="arp"/><g class="cb"><rect x="75.95" y="930" width="270" height="130" rx="18" class="cob"/><text x="95.95" y="964" class="cot">RACK 77</text><text x="95.95" y="1014" class="cov" id="mapT77">-- °C</text><text x="95.95" y="1046" class="cos" id="mapS77">WAITING</text></g></g><g class="co" id="mapC139"><line x1="1419.55" y1="930" x2="1419.55" y2="590.5" class="arh"/><line x1="1419.55" y1="930" x2="1419.55" y2="590.5" class="arl"/><polygon points="1419.55,564.5 1404.55,590.5 1434.55,590.5" class="arp"/><g class="cb"><rect x="1284.55" y="930" width="270" height="130" rx="18" class="cob"/><text x="1304.55" y="964" class="cot">RACK 139</text><text x="1304.55" y="1014" class="cov" id="mapT139">-- °C</text><text x="1304.55" y="1046" class="cos" id="mapS139">WAITING</text></g></g></svg></div>
 <div class="map-edit-bar" id="mapEditBar" hidden>
  <span class="map-edit-info">Klik kotak rack untuk membuat label · geser kartu suhu dan tag sensor · klik label untuk memilih</span>
  <div class="map-edit-acts">
   <button type="button" class="btn-mini" data-act="rot" disabled><i class="fa-solid fa-rotate"></i> PUTAR</button>
   <button type="button" class="btn-mini" data-act="txt" disabled><i class="fa-solid fa-pen"></i> GANTI TEKS</button>
   <button type="button" class="btn-mini" data-act="del" disabled><i class="fa-solid fa-trash"></i> HAPUS</button>
   <button type="button" class="btn-mini" data-act="addsensor"><i class="fa-solid fa-plus"></i> TAMBAH SENSOR</button>
   <button type="button" class="btn-mini" data-act="delsensor"><i class="fa-solid fa-minus"></i> HAPUS SENSOR</button>
   <button type="button" class="btn-mini" data-hist="undo" title="Batalkan perubahan terakhir (Ctrl+Z)"><i class="fa-solid fa-rotate-left"></i> BATAL</button>
   <button type="button" class="btn-mini" data-hist="redo" title="Ulangi perubahan (Ctrl+Y)"><i class="fa-solid fa-rotate-right"></i> ULANG</button>
   <button type="button" class="btn-mini" data-act="copy-desk" id="mapCopyDesk" style="display:none"><i class="fa-solid fa-copy"></i> SALIN DARI DESKTOP</button>
   <button type="button" class="btn-mini" data-act="reset"><i class="fa-solid fa-rotate-left"></i> RESET POSISI</button>
   <button type="button" class="btn-mini" id="mapOutlineBtn" title="Ubah garis luar peta (belokan, gambar garis)"><i class="fa-solid fa-draw-polygon"></i> EDIT GARIS</button>
   <button type="button" class="btn-mini" data-act="done"><i class="fa-solid fa-check"></i> DONE EDITING</button>
  </div>
 </div>
 <div class="map-edit-bar map-box-bar" id="mapBoxBar">
  <span class="map-edit-info">Klik atau seret rack/kotak untuk memilih · tambah rack atau kotak baru · perluas latar dengan tombol ◀ ▶ ▲ ▼</span>
  <div class="map-edit-acts">
   <button type="button" class="btn-mini" id="mapGridBtn" aria-pressed="true" title="Tampilkan atau sembunyikan garis grid"><i class="fa-solid fa-border-all"></i> GRID</button>
   <button type="button" class="btn-mini" id="mapSnapBtn" aria-pressed="false" title="Kotak menempel ke garis grid saat digeser (mati = bebas diatur)"><i class="fa-solid fa-magnet"></i> SNAP</button>
   <button type="button" class="btn-mini" data-bact="addrack"><i class="fa-solid fa-plus"></i> RACK BARU</button>
   <button type="button" class="btn-mini" data-bact="addnr"><i class="fa-solid fa-plus"></i> KOTAK BARU</button>
   <button type="button" class="btn-mini" data-bact="copy" disabled><i class="fa-solid fa-copy"></i> SALIN</button>
   <button type="button" class="btn-mini" data-bact="plus" disabled>+1 KOTAK RACK</button>
   <button type="button" class="btn-mini" data-bact="minus" disabled>−1 KOTAK RACK</button>
   <button type="button" class="btn-mini" data-bact="name" disabled><i class="fa-solid fa-tag"></i> NAMA KOTAK</button>
   <button type="button" class="btn-mini" data-bact="del" disabled><i class="fa-solid fa-trash"></i> HAPUS KOTAK</button>
   <button type="button" class="btn-mini" data-bact="rot" disabled>PUTAR 90°</button>
   <button type="button" class="btn-mini" data-bact="flip" disabled>BALIK PINTU</button>
   <details class="map-palette"><summary class="btn-mini map-pal-btn" title="Pilih warna kotak">WARNA &#9662;</summary><div class="sw-grid"><button type="button" class="sw" data-bact="swatch" data-color="#ffffff" title="Putih" aria-label="Putih" style="--sw:#ffffff" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#fee2e2" title="Merah sangat terang" aria-label="Merah sangat terang" style="--sw:#fee2e2" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#ffedd5" title="Oranye sangat terang" aria-label="Oranye sangat terang" style="--sw:#ffedd5" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#fef3c7" title="Kuning sangat terang" aria-label="Kuning sangat terang" style="--sw:#fef3c7" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#ecfccb" title="Lime sangat terang" aria-label="Lime sangat terang" style="--sw:#ecfccb" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#dcfce7" title="Hijau sangat terang" aria-label="Hijau sangat terang" style="--sw:#dcfce7" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#ccfbf1" title="Toska sangat terang" aria-label="Toska sangat terang" style="--sw:#ccfbf1" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#e0f2fe" title="Biru langit sangat terang" aria-label="Biru langit sangat terang" style="--sw:#e0f2fe" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#dbeafe" title="Biru sangat terang" aria-label="Biru sangat terang" style="--sw:#dbeafe" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#e0e7ff" title="Indigo sangat terang" aria-label="Indigo sangat terang" style="--sw:#e0e7ff" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#f3e8ff" title="Ungu sangat terang" aria-label="Ungu sangat terang" style="--sw:#f3e8ff" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#fce7f3" title="Pink sangat terang" aria-label="Pink sangat terang" style="--sw:#fce7f3" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#e2e8f0" title="Abu terang" aria-label="Abu terang" style="--sw:#e2e8f0" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#fecaca" title="Merah terang" aria-label="Merah terang" style="--sw:#fecaca" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#fed7aa" title="Oranye terang" aria-label="Oranye terang" style="--sw:#fed7aa" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#fde68a" title="Kuning terang" aria-label="Kuning terang" style="--sw:#fde68a" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#d9f99d" title="Lime terang" aria-label="Lime terang" style="--sw:#d9f99d" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#bbf7d0" title="Hijau terang" aria-label="Hijau terang" style="--sw:#bbf7d0" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#99f6e4" title="Toska terang" aria-label="Toska terang" style="--sw:#99f6e4" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#bae6fd" title="Biru langit terang" aria-label="Biru langit terang" style="--sw:#bae6fd" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#bfdbfe" title="Biru terang" aria-label="Biru terang" style="--sw:#bfdbfe" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#c7d2fe" title="Indigo terang" aria-label="Indigo terang" style="--sw:#c7d2fe" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#e9d5ff" title="Ungu terang" aria-label="Ungu terang" style="--sw:#e9d5ff" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#fbcfe8" title="Pink terang" aria-label="Pink terang" style="--sw:#fbcfe8" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#94a3b8" title="Abu cerah" aria-label="Abu cerah" style="--sw:#94a3b8" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#f87171" title="Merah cerah" aria-label="Merah cerah" style="--sw:#f87171" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#fb923c" title="Oranye cerah" aria-label="Oranye cerah" style="--sw:#fb923c" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#fbbf24" title="Kuning cerah" aria-label="Kuning cerah" style="--sw:#fbbf24" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#a3e635" title="Lime cerah" aria-label="Lime cerah" style="--sw:#a3e635" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#4ade80" title="Hijau cerah" aria-label="Hijau cerah" style="--sw:#4ade80" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#2dd4bf" title="Toska cerah" aria-label="Toska cerah" style="--sw:#2dd4bf" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#38bdf8" title="Biru langit cerah" aria-label="Biru langit cerah" style="--sw:#38bdf8" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#60a5fa" title="Biru cerah" aria-label="Biru cerah" style="--sw:#60a5fa" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#818cf8" title="Indigo cerah" aria-label="Indigo cerah" style="--sw:#818cf8" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#c084fc" title="Ungu cerah" aria-label="Ungu cerah" style="--sw:#c084fc" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#f472b6" title="Pink cerah" aria-label="Pink cerah" style="--sw:#f472b6" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#64748b" title="Abu sedang" aria-label="Abu sedang" style="--sw:#64748b" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#ef4444" title="Merah sedang" aria-label="Merah sedang" style="--sw:#ef4444" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#f97316" title="Oranye sedang" aria-label="Oranye sedang" style="--sw:#f97316" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#f59e0b" title="Kuning sedang" aria-label="Kuning sedang" style="--sw:#f59e0b" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#84cc16" title="Lime sedang" aria-label="Lime sedang" style="--sw:#84cc16" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#22c55e" title="Hijau sedang" aria-label="Hijau sedang" style="--sw:#22c55e" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#14b8a6" title="Toska sedang" aria-label="Toska sedang" style="--sw:#14b8a6" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#0ea5e9" title="Biru langit sedang" aria-label="Biru langit sedang" style="--sw:#0ea5e9" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#3b82f6" title="Biru sedang" aria-label="Biru sedang" style="--sw:#3b82f6" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#6366f1" title="Indigo sedang" aria-label="Indigo sedang" style="--sw:#6366f1" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#a855f7" title="Ungu sedang" aria-label="Ungu sedang" style="--sw:#a855f7" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#ec4899" title="Pink sedang" aria-label="Pink sedang" style="--sw:#ec4899" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#334155" title="Abu gelap" aria-label="Abu gelap" style="--sw:#334155" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#b91c1c" title="Merah gelap" aria-label="Merah gelap" style="--sw:#b91c1c" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#c2410c" title="Oranye gelap" aria-label="Oranye gelap" style="--sw:#c2410c" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#b45309" title="Kuning gelap" aria-label="Kuning gelap" style="--sw:#b45309" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#4d7c0f" title="Lime gelap" aria-label="Lime gelap" style="--sw:#4d7c0f" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#15803d" title="Hijau gelap" aria-label="Hijau gelap" style="--sw:#15803d" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#0f766e" title="Toska gelap" aria-label="Toska gelap" style="--sw:#0f766e" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#0369a1" title="Biru langit gelap" aria-label="Biru langit gelap" style="--sw:#0369a1" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#1d4ed8" title="Biru gelap" aria-label="Biru gelap" style="--sw:#1d4ed8" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#4338ca" title="Indigo gelap" aria-label="Indigo gelap" style="--sw:#4338ca" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#7e22ce" title="Ungu gelap" aria-label="Ungu gelap" style="--sw:#7e22ce" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#be185d" title="Pink gelap" aria-label="Pink gelap" style="--sw:#be185d" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#0f172a" title="Abu sangat gelap" aria-label="Abu sangat gelap" style="--sw:#0f172a" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#7f1d1d" title="Merah sangat gelap" aria-label="Merah sangat gelap" style="--sw:#7f1d1d" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#7c2d12" title="Oranye sangat gelap" aria-label="Oranye sangat gelap" style="--sw:#7c2d12" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#78350f" title="Kuning sangat gelap" aria-label="Kuning sangat gelap" style="--sw:#78350f" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#365314" title="Lime sangat gelap" aria-label="Lime sangat gelap" style="--sw:#365314" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#14532d" title="Hijau sangat gelap" aria-label="Hijau sangat gelap" style="--sw:#14532d" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#134e4a" title="Toska sangat gelap" aria-label="Toska sangat gelap" style="--sw:#134e4a" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#0c4a6e" title="Biru langit sangat gelap" aria-label="Biru langit sangat gelap" style="--sw:#0c4a6e" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#1e3a8a" title="Biru sangat gelap" aria-label="Biru sangat gelap" style="--sw:#1e3a8a" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#312e81" title="Indigo sangat gelap" aria-label="Indigo sangat gelap" style="--sw:#312e81" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#581c87" title="Ungu sangat gelap" aria-label="Ungu sangat gelap" style="--sw:#581c87" disabled></button><button type="button" class="sw" data-bact="swatch" data-color="#831843" title="Pink sangat gelap" aria-label="Pink sangat gelap" style="--sw:#831843" disabled></button></div></details>
   <button type="button" class="btn-mini" data-bact="color-reset" disabled>WARNA ASLI</button>
   <button type="button" class="btn-mini" data-bact="view-reset">RESET LATAR</button>
   <button type="button" class="btn-mini" data-bact="box-reset">RESET KOTAK</button>
  </div>
 </div>
  <span class="map-hint"><i class="fa-solid fa-arrows-left-right"></i> Geser ke samping untuk melihat seluruh denah</span>
  <div class="zone-legend map-legend"><span><i style="background:#0369A1"></i>Below range</span><span><i style="background:#0B7A4B"></i>Nominal</span><span><i style="background:#EAB308"></i>Elevated</span><span><i style="background:#B42318"></i>Critical</span><span><i style="background:#64748B"></i>Offline</span></div>
 </div>
</section>

 <section class="trend-section" id="trends" aria-label="Thermal trend">
  <div class="panel">
   <div class="panel-head trend-head">
    <div><h2>Thermal trend</h2><span class="sub">Live window · colored zones show operating thresholds</span></div>
    <div class="tabs" role="group" aria-label="Select rack">
     <button type="button" class="tab active" data-rack="61" aria-pressed="true" onclick="selectChartTab('61')"><span class="chart-dot" id="dot-61"></span>Rack 61</button>
     <button type="button" class="tab" data-rack="77" aria-pressed="false" onclick="selectChartTab('77')"><span class="chart-dot" id="dot-77"></span>Rack 77</button>
     <button type="button" class="tab" data-rack="139" aria-pressed="false" onclick="selectChartTab('139')"><span class="chart-dot" id="dot-139"></span>Rack 139</button>
    </div>
   </div>
   <div class="chart-panes">
   <div class="chart-pane active" id="chartcard-61" data-rack="61">
    <div class="pane-head"><span class="pane-title">Rack 61</span><button type="button" class="btn-mini" onclick="openGraphModal('rack_61')"><i class="fa-solid fa-chart-area"></i> FULL HISTORY</button></div>
    <div class="chart-stats" title="Based on the visible chart window (not the daily range)">
     <div class="stat"><span class="stat-k">NOW</span><span class="stat-v" id="st-now-61">--</span></div>
     <div class="stat"><span class="stat-k">CHANGE</span><span class="stat-v" id="st-trend-61">—</span></div>
     <div class="stat"><span class="stat-k">AVG</span><span class="stat-v" id="st-avg-61">--</span></div>
     <div class="stat"><span class="stat-k">RANGE</span><span class="stat-v" id="st-range-61">--</span></div>
    </div>
    <div class="chart-wrap"><canvas id="chart1"></canvas></div>
    <span class="chart-win" id="win-61">WINDOW --</span>
   </div>
   <div class="chart-pane" id="chartcard-77" data-rack="77">
    <div class="pane-head"><span class="pane-title">Rack 77</span><button type="button" class="btn-mini" onclick="openGraphModal('rack_77')"><i class="fa-solid fa-chart-area"></i> FULL HISTORY</button></div>
    <div class="chart-stats" title="Based on the visible chart window (not the daily range)">
     <div class="stat"><span class="stat-k">NOW</span><span class="stat-v" id="st-now-77">--</span></div>
     <div class="stat"><span class="stat-k">CHANGE</span><span class="stat-v" id="st-trend-77">—</span></div>
     <div class="stat"><span class="stat-k">AVG</span><span class="stat-v" id="st-avg-77">--</span></div>
     <div class="stat"><span class="stat-k">RANGE</span><span class="stat-v" id="st-range-77">--</span></div>
    </div>
    <div class="chart-wrap"><canvas id="chart77"></canvas></div>
    <span class="chart-win" id="win-77">WINDOW --</span>
   </div>
   <div class="chart-pane" id="chartcard-139" data-rack="139">
    <div class="pane-head"><span class="pane-title">Rack 139</span><button type="button" class="btn-mini" onclick="openGraphModal('rack_139')"><i class="fa-solid fa-chart-area"></i> FULL HISTORY</button></div>
    <div class="chart-stats" title="Based on the visible chart window (not the daily range)">
     <div class="stat"><span class="stat-k">NOW</span><span class="stat-v" id="st-now-139">--</span></div>
     <div class="stat"><span class="stat-k">CHANGE</span><span class="stat-v" id="st-trend-139">—</span></div>
     <div class="stat"><span class="stat-k">AVG</span><span class="stat-v" id="st-avg-139">--</span></div>
     <div class="stat"><span class="stat-k">RANGE</span><span class="stat-v" id="st-range-139">--</span></div>
    </div>
    <div class="chart-wrap"><canvas id="chart2"></canvas></div>
    <span class="chart-win" id="win-139">WINDOW --</span>
   </div>
   </div>
   <div class="zone-legend"><span><i style="background:#0369A1"></i>Below range &lt;17 °C</span><span><i style="background:#0B7A4B"></i>Nominal 17–25 °C</span><span><i style="background:#D97706"></i>Elevated 25–26 °C</span><span><i style="background:#B42318"></i>Critical &gt;26 °C</span></div>
  </div>
 </section>

 <section class="ops-grid">
  <div class="panel" id="incidents">
   <div class="panel-head inc-toggle" id="incToggle" role="button" tabindex="0" aria-expanded="false" aria-controls="notificationList" title="Click to show / hide incidents" onclick="toggleIncidents()" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();toggleIncidents();}">
    <div><h2>Incident log <span class="inc-badge" id="incCount">0</span></h2><span class="sub">Temperature trend alerts · click to expand</span></div>
    <div class="inc-actions"><button type="button" class="btn-mini" onclick="clearNotificationHistory(event)" title="Clear all incident history"><i class="fa-solid fa-trash"></i> CLEAR</button><i class="fa-solid fa-chevron-down inc-chev" aria-hidden="true"></i></div>
   </div>
   <div id="notificationList" class="notification-list"></div>
  </div>
  <div class="panel log-stack" id="activity" aria-label="Activity log">
   <div class="panel-head"><div><h2>Activity log</h2><span class="sub">Live readings · select a rack to view</span></div>
    <div class="tabs log-tabs" role="group" aria-label="Select rack activity log">
     <button type="button" class="log-tab active" data-rack="61" aria-pressed="true" onclick="selectLogTab('61')">Rack 61</button>
     <button type="button" class="log-tab" data-rack="77" aria-pressed="false" onclick="selectLogTab('77')">Rack 77</button>
     <button type="button" class="log-tab" data-rack="139" aria-pressed="false" onclick="selectLogTab('139')">Rack 139</button>
    </div>
   </div>
  <div class="log-pane active" data-rack="61">
   <div class="log-head"><span class="card-label">Rack 61 · live readings</span><button type="button" onclick="openModal('rack_61')" class="btn-mini"><i class="fa-solid fa-download"></i> EXPORT CSV</button></div>
   <div id="logStatus61" class="log-status ls-wait"><span class="ls-dot"></span><span class="ls-state">WAITING</span><span class="ls-info">Waiting for first reading…</span></div>
   <div id="logList1" class="log-list"></div>
  </div>
  <div class="log-pane" data-rack="77">
   <div class="log-head"><span class="card-label">Rack 77 · live readings</span><button type="button" onclick="openModal('rack_77')" class="btn-mini"><i class="fa-solid fa-download"></i> EXPORT CSV</button></div>
   <div id="logStatus77" class="log-status ls-wait"><span class="ls-dot"></span><span class="ls-state">WAITING</span><span class="ls-info">Waiting for first reading…</span></div>
   <div id="logList77" class="log-list"></div>
  </div>
  <div class="log-pane" data-rack="139">
   <div class="log-head"><span class="card-label">Rack 139 · live readings</span><button type="button" onclick="openModal('rack_139')" class="btn-mini"><i class="fa-solid fa-download"></i> EXPORT CSV</button></div>
   <div id="logStatus139" class="log-status ls-wait"><span class="ls-dot"></span><span class="ls-state">WAITING</span><span class="ls-info">Waiting for first reading…</span></div>
   <div id="logList2" class="log-list"></div>
  </div>
  </div>
 </section>
</main>
</div>

<div class="toast-container" id="toastContainer">
    <div class="toast-card" id="toast-61-1"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;"><span style="font-weight:800;font-size:11px;color:var(--accent-orange);"><i class="fa-solid fa-triangle-exclamation"></i> RACK 61 ALERT (15 MIN)</span><i class="fa-solid fa-xmark" onclick="hideToast('61')" style="cursor:pointer;font-size:14px;color:var(--text-dim);"></i></div><div id="toast-msg-61-1" style="font-size:10px;color:var(--text-dim);line-height:1.4;">⏱️ Temperature has not dropped for 15 minutes.</div></div>
    <div class="toast-card critical" id="toast-61-2"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;"><span style="font-weight:800;font-size:11px;color:var(--accent-red);"><i class="fa-solid fa-circle-exclamation"></i> RACK 61 CRITICAL (30 MIN)</span><i class="fa-solid fa-xmark" onclick="hideToast('61')" style="cursor:pointer;font-size:14px;color:var(--text-dim);"></i></div><div id="toast-msg-61-2" style="font-size:10px;color:var(--text-dim);line-height:1.4;">🔴 CRITICAL CONDITION!</div></div>
    <div class="toast-card critical" id="toast-61-3"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;"><span style="font-weight:800;font-size:11px;color:var(--accent-red);"><i class="fa-solid fa-circle-exclamation"></i> RACK 61 SEVERE (45 MIN)</span><i class="fa-solid fa-xmark" onclick="hideToast('61')" style="cursor:pointer;font-size:14px;color:var(--text-dim);"></i></div><div id="toast-msg-61-3" style="font-size:10px;color:var(--text-dim);line-height:1.4;">🔴🔴 SEVERE!</div></div>
    <div class="toast-card critical" id="toast-61-4"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;"><span style="font-weight:800;font-size:11px;color:var(--accent-red);"><i class="fa-solid fa-circle-exclamation"></i> RACK 61 EMERGENCY (60 MIN)</span><i class="fa-solid fa-xmark" onclick="hideToast('61')" style="cursor:pointer;font-size:14px;color:var(--text-dim);"></i></div><div id="toast-msg-61-4" style="font-size:10px;color:var(--text-dim);line-height:1.4;">🔴🔴🔴 EMERGENCY! A full hour!</div></div>
    <div class="toast-card" id="toast-77-1"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;"><span style="font-weight:800;font-size:11px;color:var(--accent-orange);"><i class="fa-solid fa-triangle-exclamation"></i> RACK 77 ALERT (15 MIN)</span><i class="fa-solid fa-xmark" onclick="hideToast('77')" style="cursor:pointer;font-size:14px;color:var(--text-dim);"></i></div><div id="toast-msg-77-1" style="font-size:10px;color:var(--text-dim);line-height:1.4;">⏱️ Temperature has not dropped.</div></div>
    <div class="toast-card critical" id="toast-77-2"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;"><span style="font-weight:800;font-size:11px;color:var(--accent-red);"><i class="fa-solid fa-circle-exclamation"></i> RACK 77 CRITICAL (30 MIN)</span><i class="fa-solid fa-xmark" onclick="hideToast('77')" style="cursor:pointer;font-size:14px;color:var(--text-dim);"></i></div><div id="toast-msg-77-2" style="font-size:10px;color:var(--text-dim);line-height:1.4;">🔴 CRITICAL CONDITION!</div></div>
    <div class="toast-card critical" id="toast-77-3"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;"><span style="font-weight:800;font-size:11px;color:var(--accent-red);"><i class="fa-solid fa-circle-exclamation"></i> RACK 77 SEVERE (45 MIN)</span><i class="fa-solid fa-xmark" onclick="hideToast('77')" style="cursor:pointer;font-size:14px;color:var(--text-dim);"></i></div><div id="toast-msg-77-3" style="font-size:10px;color:var(--text-dim);line-height:1.4;">🔴🔴 SEVERE!</div></div>
    <div class="toast-card critical" id="toast-77-4"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;"><span style="font-weight:800;font-size:11px;color:var(--accent-red);"><i class="fa-solid fa-circle-exclamation"></i> RACK 77 EMERGENCY (60 MIN)</span><i class="fa-solid fa-xmark" onclick="hideToast('77')" style="cursor:pointer;font-size:14px;color:var(--text-dim);"></i></div><div id="toast-msg-77-4" style="font-size:10px;color:var(--text-dim);line-height:1.4;">🔴🔴🔴 EMERGENCY! A full hour!</div></div>
    <div class="toast-card" id="toast-139-1"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;"><span style="font-weight:800;font-size:11px;color:var(--accent-orange);"><i class="fa-solid fa-triangle-exclamation"></i> RACK 139 ALERT (15 MIN)</span><i class="fa-solid fa-xmark" onclick="hideToast('139')" style="cursor:pointer;font-size:14px;color:var(--text-dim);"></i></div><div id="toast-msg-139-1" style="font-size:10px;color:var(--text-dim);line-height:1.4;">⏱️ Temperature has not dropped.</div></div>
    <div class="toast-card critical" id="toast-139-2"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;"><span style="font-weight:800;font-size:11px;color:var(--accent-red);"><i class="fa-solid fa-circle-exclamation"></i> RACK 139 CRITICAL (30 MIN)</span><i class="fa-solid fa-xmark" onclick="hideToast('139')" style="cursor:pointer;font-size:14px;color:var(--text-dim);"></i></div><div id="toast-msg-139-2" style="font-size:10px;color:var(--text-dim);line-height:1.4;">🔴 CRITICAL CONDITION!</div></div>
    <div class="toast-card critical" id="toast-139-3"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;"><span style="font-weight:800;font-size:11px;color:var(--accent-red);"><i class="fa-solid fa-circle-exclamation"></i> RACK 139 SEVERE (45 MIN)</span><i class="fa-solid fa-xmark" onclick="hideToast('139')" style="cursor:pointer;font-size:14px;color:var(--text-dim);"></i></div><div id="toast-msg-139-3" style="font-size:10px;color:var(--text-dim);line-height:1.4;">🔴🔴 SEVERE!</div></div>
    <div class="toast-card critical" id="toast-139-4"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;"><span style="font-weight:800;font-size:11px;color:var(--accent-red);"><i class="fa-solid fa-circle-exclamation"></i> RACK 139 EMERGENCY (60 MIN)</span><i class="fa-solid fa-xmark" onclick="hideToast('139')" style="cursor:pointer;font-size:14px;color:var(--text-dim);"></i></div><div id="toast-msg-139-4" style="font-size:10px;color:var(--text-dim);line-height:1.4;">🔴🔴🔴 EMERGENCY! A full hour!</div></div>
</div>

<div id="monthModal" class="modal-overlay">
    <div class="modal-content">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:15px;"><span style="color:var(--accent-blue);font-size:13px;font-weight:800;"><i class="fa-solid fa-download"></i> EXPORT DATA (<span id="modalTargetRack"></span>)</span><i class="fa-solid fa-xmark" onclick="closeModal()" style="cursor:pointer;color:var(--accent-red);font-size:18px;"></i></div>
        <div id="viewBulan">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;"><span style="color:var(--text-dim);font-size:10px;">Step 1: Select year &amp; month</span><select class="year-select"></select></div>
            <div class="month-grid-ui">
                <button class="btn-mini" onclick="selectMonth('01','JANUARY')">JAN</button>
                <button class="btn-mini" onclick="selectMonth('02','FEBRUARY')">FEB</button>
                <button class="btn-mini" onclick="selectMonth('03','MARCH')">MAR</button>
                <button class="btn-mini" onclick="selectMonth('04','APRIL')">APR</button>
                <button class="btn-mini" onclick="selectMonth('05','MAY')">MAY</button>
                <button class="btn-mini" onclick="selectMonth('06','JUNE')">JUN</button>
                <button class="btn-mini" onclick="selectMonth('07','JULY')">JUL</button>
                <button class="btn-mini" onclick="selectMonth('08','AUGUST')">AUG</button>
                <button class="btn-mini" onclick="selectMonth('09','SEPTEMBER')">SEP</button>
                <button class="btn-mini" onclick="selectMonth('10','OCTOBER')">OCT</button>
                <button class="btn-mini" onclick="selectMonth('11','NOVEMBER')">NOV</button>
                <button class="btn-mini" onclick="selectMonth('12','DECEMBER')">DEC</button>
            </div>
        </div>
        <div id="viewHari" style="display:none;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:15px;"><span style="color:var(--accent-green);font-size:12px;font-weight:bold;">🗓️ <span id="labelBulanTerpilih"></span></span><button class="btn-mini" onclick="backToBulan()" style="padding:4px 8px;font-size:9px;border-color:var(--text-dim);color:var(--text-dim);"><i class="fa-solid fa-arrow-left"></i> BACK</button></div>
            <button class="btn-mini" onclick="executeDownloadMonthFull(this)" style="width:100%;margin-bottom:15px;padding:10px;background:#E3F2FB;font-size:11px;"><i class="fa-solid fa-file-excel"></i> DOWNLOAD FULL MONTH</button>
            <div style="background:#F6F8FB;padding:10px;border-radius:8px;border:1px solid #E1E8F0;">
                <div style="color:var(--text-dim);font-size:10px;margin-bottom:5px;">Or download a single day:</div>
                <div class="day-grid-ui" id="csvDayGridUI"></div>
            </div>
            <div class="del-zone"><span><i class="fa-solid fa-triangle-exclamation"></i> Hapus data rack</span><select class="del-sel" id="delSelCsv"></select><button type="button" class="btn-mini del-btn" onclick="delFromSel('delSelCsv')"><i class="fa-solid fa-trash"></i> HAPUS</button><button type="button" class="st-link" onclick="stOpen()"><i class="fa-solid fa-database"></i> Penyimpanan &amp; pembersihan otomatis</button></div>
        </div>
    </div>
</div>

<div id="cardHistModal" class="modal-overlay" onclick="if(event.target===this) closeCardHist()">
  <div class="modal-content" style="width:680px;max-width:95%;">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:8px;">
      <span id="cardHistTitle" style="color:var(--accent-blue);font-size:13px;font-weight:800;"></span>
      <button type="button" class="btn-mini" onclick="closeCardHist()"><i class="fa-solid fa-xmark"></i> TUTUP</button>
    </div>
    <div id="cardHistDay" style="font-size:12px;color:var(--text-dim);margin-bottom:8px;"></div>
    <div style="height:300px;background:#fff;border-radius:8px;padding:10px;box-sizing:border-box;border:1px solid #E1E8F0;position:relative;"><canvas id="cardHistChart"></canvas></div>
    <div id="cardHistDetail" style="margin-top:10px;font-size:12px;color:var(--text-dim);background:#fff;border:1px solid #E1E8F0;border-radius:8px;padding:8px 10px;max-height:150px;overflow:auto;white-space:pre;font-family:ui-monospace,Menlo,Consolas,monospace;">Sentuh atau arahkan kursor ke titik grafik untuk melihat rincian per menit dan per detik.</div>
    <div id="cardHistEmpty" style="display:none;font-size:13px;color:var(--text-dim);margin-top:10px;">Belum ada data hari ini.</div>
    <div style="font-size:11px;color:var(--text-dim);margin-top:8px;">Satu titik per jam, diambil dari data thermal trend hari ini (mulai 00:00 WIB).</div>
  </div>
</div>
<div id="graphModal" class="modal-overlay">
    <div class="modal-content" style="width:700px;max-width:95%;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:15px;"><span style="color:var(--accent-blue);font-size:13px;font-weight:800;"><i class="fa-solid fa-chart-line"></i> HISTORY CHART (<span id="graphModalTargetRack"></span>)</span><i class="fa-solid fa-xmark" onclick="closeGraphModal()" style="cursor:pointer;color:var(--accent-red);font-size:18px;"></i></div>
        <div id="graphSelectionArea">
            <div id="graphViewBulan">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;"><span style="color:var(--text-dim);font-size:10px;">Step 1: Select year &amp; month</span><select class="year-select"></select></div>
                <div class="month-grid-ui">
                    <button class="btn-mini" onclick="selectGraphMonth('01','JANUARY')">JAN</button>
                    <button class="btn-mini" onclick="selectGraphMonth('02','FEBRUARY')">FEB</button>
                    <button class="btn-mini" onclick="selectGraphMonth('03','MARCH')">MAR</button>
                    <button class="btn-mini" onclick="selectGraphMonth('04','APRIL')">APR</button>
                    <button class="btn-mini" onclick="selectGraphMonth('05','MAY')">MAY</button>
                    <button class="btn-mini" onclick="selectGraphMonth('06','JUNE')">JUN</button>
                    <button class="btn-mini" onclick="selectGraphMonth('07','JULY')">JUL</button>
                    <button class="btn-mini" onclick="selectGraphMonth('08','AUGUST')">AUG</button>
                    <button class="btn-mini" onclick="selectGraphMonth('09','SEPTEMBER')">SEP</button>
                    <button class="btn-mini" onclick="selectGraphMonth('10','OCTOBER')">OCT</button>
                    <button class="btn-mini" onclick="selectGraphMonth('11','NOVEMBER')">NOV</button>
                    <button class="btn-mini" onclick="selectGraphMonth('12','DECEMBER')">DEC</button>
                </div>
            </div>
            <div id="graphViewHari" style="display:none;">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:15px;"><span style="color:var(--accent-green);font-size:12px;font-weight:bold;">🗓️ <span id="graphLabelBulanTerpilih"></span></span><button class="btn-mini" onclick="backToGraphBulan()" style="padding:4px 8px;font-size:9px;border-color:var(--text-dim);color:var(--text-dim);"><i class="fa-solid fa-arrow-left"></i> BACK</button></div>
                <button class="btn-mini" onclick="renderGraphData('FULL')" style="width:100%;margin-bottom:15px;padding:10px;background:#E3F2FB;font-size:11px;"><i class="fa-solid fa-chart-area"></i> VIEW FULL MONTH</button>
                <div style="background:#F6F8FB;padding:10px;border-radius:8px;border:1px solid #E1E8F0;">
                    <div style="color:var(--text-dim);font-size:10px;margin-bottom:5px;">Or view a single day:</div>
                    <div class="day-grid-ui" id="graphDayGridUI"></div>
                </div>
            <div class="del-zone"><span><i class="fa-solid fa-triangle-exclamation"></i> Hapus data rack</span><select class="del-sel" id="delSelGraph"></select><button type="button" class="btn-mini del-btn" onclick="delFromSel('delSelGraph')"><i class="fa-solid fa-trash"></i> HAPUS</button><button type="button" class="st-link" onclick="stOpen()"><i class="fa-solid fa-database"></i> Penyimpanan &amp; pembersihan otomatis</button></div>
            </div>
        </div>
        <div id="graphViewerArea" style="display:none;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;"><span style="color:var(--text-main);font-size:11px;font-weight:bold;" id="graphViewerTitle">TEMPERATURE DATA</span><div style="display:flex;gap:5px;"><button class="btn-mini" onclick="backToGraphSelection()" style="border-color:var(--text-dim);color:var(--text-dim);"><i class="fa-solid fa-arrow-left"></i> BACK</button><button class="btn-mini del-btn" onclick="delViewed()" title="Hapus data periode yang sedang ditampilkan"><i class="fa-solid fa-trash"></i> HAPUS</button><button class="btn-mini" onclick="downloadGraphImage()" style="background:var(--accent-green);color:#fff;border:none;font-weight:900;"><i class="fa-solid fa-camera"></i> SAVE IMAGE</button></div></div>
            <div class="chart-stats" id="modalStats"></div>
            <div class="chart-wrap" style="height:320px;background:#fff;border-radius:8px;padding:10px;box-sizing:border-box;border:1px solid #E1E8F0;"><canvas id="modalViewChart"></canvas></div>
        </div>
        <div id="graphLoadingMsg" style="display:none;text-align:center;color:var(--accent-blue);margin-top:15px;font-size:11px;font-weight:bold;"><i class="fa-solid fa-spinner fa-spin" style="margin-right:5px;"></i> Loading chart data…</div>
    </div>
</div>

<div id="siModal" class="modal-overlay" style="z-index:1100" onclick="if(event.target===this) stInfoClose()">
 <div class="modal-content" role="dialog" aria-modal="true" aria-label="Pemakaian penyimpanan Firebase" style="width:560px;max-height:90vh;overflow:auto">
  <div class="hv-head"><h3><i class="fa-solid fa-database"></i> Penyimpanan Firebase</h3><button type="button" class="hv-x" onclick="stInfoClose()" aria-label="Tutup">✕</button></div>
  <div class="si-top">
   <div class="si-big" id="siTotal">—</div>
   <div class="si-lim"><label>Batas paket <select id="siLimit" onchange="siLimitChange()"><option value="1024">1 GB (Spark gratis)</option><option value="2048">2 GB</option><option value="5120">5 GB</option><option value="10240">10 GB</option><option value="51200">50 GB</option></select></label></div>
  </div>
  <div class="si-bar"><i id="siBar"></i></div>
  <div class="si-sub" id="siSub"></div>
  <div class="si-tbl" id="siRows"></div>
  <div class="si-info" id="siInfo"></div>
  <div class="dl-b"><button type="button" class="btn-mini" onclick="stOpen()">AUTOMATIC CLEANUP</button><button type="button" class="btn-mini del-btn" id="siRecalc" onclick="siRun(true)"><i class="fa-solid fa-rotate"></i> HITUNG ULANG</button></div>
  <div class="si-foot">Ini <b>perkiraan</b> (±10–20%) dari sampel data, bukan angka resmi. Angka persis ada di <a id="siConsole" href="https://console.firebase.google.com/" target="_blank" rel="noopener">Firebase Console → Realtime Database → Usage</a>.</div>
 </div>
</div>
<div id="stModal" class="modal-overlay" style="z-index:1150" onclick="if(event.target===this) stClose()">
 <div class="modal-content" role="dialog" aria-modal="true" aria-label="Penyimpanan Firebase" style="width:470px">
  <div class="hv-head"><h3><i class="fa-solid fa-database"></i> Penyimpanan Firebase</h3><button type="button" class="hv-x" onclick="stClose()" aria-label="Tutup">✕</button></div>
  <div class="st-sec">
   <label class="st-chk"><input type="checkbox" id="stRetOn" onchange="stSave(this)"><span><b>Hapus otomatis riwayat suhu yang lama</b></span></label>
   <div class="st-row">Simpan bulan berjalan + <select id="stRetM" onchange="stSave(this)"><option>1</option><option>2</option><option>3</option><option>4</option><option>6</option><option>9</option><option>12</option></select> bulan sebelumnya</div>
   <div class="st-note" id="stRetNote"></div>
  </div>
  <div class="st-sec">
   <label class="st-chk"><input type="checkbox" id="stThinOn" onchange="stSave(this)"><span><b>Rapatkan data lama</b> (hemat besar, bentuk grafik tetap)</span></label>
   <div class="st-row">Data lebih tua dari <select id="stThinD" onchange="stSave(this)"><option>3</option><option>7</option><option>14</option><option>30</option></select> hari: simpan 1 catatan per <select id="stThinM" onchange="stSave(this)"><option>1</option><option>5</option><option>10</option><option>15</option></select> menit</div>
  </div>
  <div class="st-status" id="stStatus"></div>
  <div class="dl-b"><button type="button" class="btn-mini" onclick="stClose()">TUTUP</button><button type="button" class="btn-mini del-btn" onclick="stRunNow()"><i class="fa-solid fa-broom"></i> JALANKAN SEKARANG</button></div>
 </div>
</div>
<div id="delModal" class="modal-overlay" style="z-index:1200" onclick="if(event.target===this) delClose()">
 <div class="modal-content" role="alertdialog" aria-modal="true" aria-labelledby="delTitle" style="width:420px">
  <div class="dl-ico"><i class="fa-solid fa-trash-can"></i></div>
  <h3 id="delTitle" class="dl-t">Hapus data rack?</h3>
  <p class="dl-p" id="delInfo"></p>
  <p class="dl-w">Data yang dihapus <b>tidak bisa dikembalikan</b> dan hilang dari grafik serta unduhan CSV. Sebaiknya unduh CSV dulu sebagai cadangan.</p>
  <label class="dl-l"><span>Ketik <b>HAPUS</b> untuk melanjutkan</span><input id="delInput" class="hv-in" autocomplete="off" placeholder="HAPUS"></label>
  <div class="dl-b"><button type="button" class="btn-mini" onclick="delClose()">BATAL</button><button type="button" class="btn-mini del-btn dl-go" id="delGo" disabled onclick="delRun()"><i class="fa-solid fa-trash"></i> HAPUS PERMANEN</button></div>
  <div class="hv-msg" id="delMsg"></div>
 </div>
</div>
<div id="hvacModal" class="modal-overlay" onclick="if(event.target===this) hvTryClose()">
 <div class="modal-content" role="dialog" aria-modal="true" aria-label="HVAC temperature log">
  <div class="hv-head"><h3><i class="fa-solid fa-fan"></i> HVAC Log</h3><button type="button" class="hv-x" onclick="hvTryClose()" aria-label="Close">✕</button></div>
  <div class="hv-tabs"><button type="button" class="on" id="hvTabForm" onclick="hvTab('form')">LOG ENTRY</button><button type="button" id="hvTabList" onclick="hvTab('list')">HISTORY <span id="hvCount"></span></button></div>
  <div id="hvForm" class="hv-f">
   <div class="hv-edit" id="hvEditBar" hidden><span id="hvEditTxt"></span><button type="button" onclick="hvEditCancel()">CANCEL EDIT</button></div>
   <div class="hv-shift" id="hvShift"><div class="hs-main"><span class="hs-ic"><i class="fa-solid fa-clock"></i></span><div class="hs-t"><b id="hvShName">SHIFT</b><small id="hvShSub">—</small></div><button type="button" class="hs-b" onclick="hvShCfg()">EDIT</button></div>
    <div class="hs-cfg" id="hvShCfgBox" hidden><div class="hs-g"><label><span>Morning<br>Start</span><input type="time" id="hvShA"></label><label><span>Afternoon<br>Start</span><input type="time" id="hvShB"></label><label><span>Night<br>Start</span><input type="time" id="hvShC"></label></div>
     <label class="hs-rem"><input type="checkbox" id="hvShRem" onchange="hvRemSet(this.checked)"> Shift reminder alarm for all devices (off by default)</label><button type="button" class="hs-sv" onclick="hvShSave()">SAVE SHIFT SCHEDULE</button></div></div>
   <div class="hv-seq-unit"><label>Operating Sequence<select id="hvSequence" class="hv-in"><option value="Standard">Standard</option><option value="1 - 5 - 2 - 4 - 3">1–5–2–4–3</option></select></label><div class="hv-row"><label>HVAC Unit<select id="hvUnit"></select></label><button type="button" class="hv-add" onclick="hvAddUnit()" title="Add HVAC unit">+</button></div></div>
   <div class="hv-round" id="hvRound" hidden></div>
   <div class="hv-2"><label>Temperature (°C)<input class="hv-in" id="hvTemp" type="number" inputmode="decimal" step="0.1" min="-10" max="80"></label><label>Humidity (%)<input class="hv-in" id="hvHum" type="number" inputmode="decimal" step="0.1" min="0" max="100"></label></div>
   <div class="hv-2"><label>Setpoint (°C)<input class="hv-in" id="hvSp" type="number" inputmode="decimal" step="0.1" min="-10" max="80"></label><label>Pressure Status<select id="hvPressure" class="hv-in" onchange="prPaint()"><option value="Normal">Normal</option><option value="High Press · Com 1">High Press · Com 1</option><option value="High Press · Com 2">High Press · Com 2</option><option value="Low Press · Com 1">Low Press · Com 1</option><option value="Low Press · Com 2">Low Press · Com 2</option><option value="High Press" hidden>High Press</option><option value="Low Press" hidden>Low Press</option></select></label></div>
   <div class="hv-2"><label>Compressor Status<div class="hv-cmp"><button type="button" id="hvK1" class="on" onclick="hvK(1)">COMP 1 · ON</button><button type="button" id="hvK2" class="on" onclick="hvK(2)" hidden>COMP 2 · ON</button></div></label><label>Operating Status<div class="hv-seg"><button type="button" data-v="on" class="on" onclick="hvStatus('on')">ON</button><button type="button" data-v="off" onclick="hvStatus('off')">OFF</button></div></label></div>
   <div class="hv-when"><span>Time: <b id="hvWhen">—</b></span><button type="button" onclick="hvEditTime()">change</button></div>
   <input class="hv-in" id="hvTime" type="datetime-local" style="display:none">
   <button type="button" class="hv-save" id="hvSave" onclick="hvSubmit()">SAVE ENTRY</button>
   <label>Notes (optional)<textarea id="hvNote" maxlength="200"></textarea></label>
   <div class="hv-msg" id="hvMsg"></div>
  </div>
  <div id="hvListWrap" style="display:none">
   <div class="hv-tools"><select id="hvFilter" onchange="hvRender()"></select><select id="hvShFilter" onchange="hvRender()"><option value="">All shifts</option><option value="pagi">Morning</option><option value="siang">Afternoon</option><option value="malam">Night</option></select><button type="button" onclick="hvCsv()"><i class="fa-solid fa-download"></i> CSV</button></div>
   <div class="hv-tools2" id="hvTools2"><button type="button" onclick="hvSelMode(true)"><i class="fa-solid fa-square-check"></i> SELECT</button><button type="button" class="dg" onclick="hvDelAll()"><i class="fa-solid fa-trash"></i> DELETE ALL</button></div>
   <div class="hv-tools2" id="hvSelBar" hidden><button type="button" onclick="hvSelAll()">SELECT ALL</button><button type="button" class="dg" id="hvSelDel" onclick="hvDelSel()" disabled>DELETE (0)</button><button type="button" onclick="hvSelMode(false)">CANCEL</button></div>
   <div class="hv-list" id="hvList"></div>
  </div>
 </div>
</div>
<div id="hvRemind" hidden role="status"><i class="fa-solid fa-bell"></i><span id="hvRemTxt"></span><button type="button" class="rm-go" onclick="hvRemGo()">LOG ENTRY</button><button type="button" class="rm-x" onclick="hvRemX()" aria-label="Snooze reminder">✕</button></div>
<div id="alertPopUp" class="modal-overlay" onclick="closeAlertPopUp(event)">
    <div class="modal-content" id="alertPopUpBox" style="text-align:center;border-color:var(--accent-red);box-shadow:0 0 60px rgba(239,68,68,.6);max-width:350px;transition:.3s;position:relative;animation:alertPulse .8s ease-in-out infinite;" onclick="event.stopPropagation()">
        <button onclick="closeAlertPopUp(event,true)" style="position:absolute;top:15px;right:15px;background:rgba(239,68,68,.2);border:2px solid var(--accent-red);color:var(--accent-red);width:40px;height:40px;border-radius:50%;cursor:pointer;font-size:20px;font-weight:bold;display:flex;align-items:center;justify-content:center;">✕</button>
        <i id="alertPopUpIcon" class="fa-solid fa-triangle-exclamation" style="font-size:55px;color:var(--accent-red);margin-bottom:15px;animation:pulse .6s ease-in-out infinite;text-shadow:0 0 20px rgba(239,68,68,.8);"></i>
        <h2 id="alertPopUpTitle" style="margin:0 0 5px 0;color:var(--text-main);font-weight:900;font-size:18px;">THERMAL ALERT TRIGGERED</h2>
        <p id="alertPopUpMessage" style="font-size:12px;color:var(--text-dim);line-height:1.6;margin-bottom:20px;">Rack temperature reached the critical limit.</p>
        <button id="alertPopUpBtn" onclick="closeAlertPopUp(event,true)" class="btn-mini" style="width:100%;padding:12px 10px;background:rgba(239,68,68,.15);border:2px solid var(--accent-red);color:var(--accent-red);font-size:11px;font-weight:900;cursor:pointer;border-radius:8px;">ACKNOWLEDGE — STOP ALARM</button>
    </div>
</div>


<script>
const firebaseConfig = { databaseURL: "https://monitoring-suhu-dc---sdi-default-rtdb.asia-southeast1.firebasedatabase.app" };
firebase.initializeApp(firebaseConfig);
const db = firebase.database();

let lastUpdateR61 = 0, lastUpdateR77 = 0, lastUpdateR139 = 0;
const OFFLINE_TIMEOUT = 300000;
let targetRackExport = "";
let currentSelectedYear = new Date().getFullYear();
let currentSelectedMonthNum = "";
let targetRackGraph = "";
let bigChartInstance = null;
let isAudioEnabled = true;

let audioContext = null;
function initAudioContext() {
    if (!audioContext) {
        try { const AC = window.AudioContext || window.webkitAudioContext; audioContext = new AC(); }
        catch(e) { console.warn("Web Audio API tidak tersedia"); }
    }
    return audioContext;
}
function playPopupBeep() {
    const ctx = initAudioContext(); if (!ctx) return;
    try { const now = ctx.currentTime;
        const o1 = ctx.createOscillator(), g1 = ctx.createGain(); o1.connect(g1); g1.connect(ctx.destination);
        o1.frequency.setValueAtTime(800, now); g1.gain.setValueAtTime(0.3, now); g1.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
        o1.start(now); o1.stop(now + 0.2);
        const o2 = ctx.createOscillator(), g2 = ctx.createGain(); o2.connect(g2); g2.connect(ctx.destination);
        o2.frequency.setValueAtTime(600, now + 0.25); g2.gain.setValueAtTime(0.3, now + 0.25); g2.gain.exponentialRampToValueAtTime(0.01, now + 0.45);
        o2.start(now + 0.25); o2.stop(now + 0.45);
    } catch(e) {}
}
let alarmLoopId = null;
function startAlarmLoop(alarmType) {
    if (alarmLoopId) clearInterval(alarmLoopId);
    const play = () => alarmType === "WARNING" ? playWarningAlarmSound() : playCriticalAlarmSound();
    play();
    alarmLoopId = setInterval(play, alarmType === "WARNING" ? 1900 : 2200);
}
function stopAlarmLoop() { if (alarmLoopId) { clearInterval(alarmLoopId); alarmLoopId = null; } }
function playWarningAlarmSound() {
    const ctx = initAudioContext(); if (!ctx) return;
    try { const now = ctx.currentTime;
        for (let r = 0; r < 4; r++) { const bt = now + r*0.45;
            const o1 = ctx.createOscillator(), g1 = ctx.createGain(); o1.connect(g1); g1.connect(ctx.destination);
            o1.frequency.setValueAtTime(1400, bt); g1.gain.setValueAtTime(0.7, bt); g1.gain.exponentialRampToValueAtTime(0.01, bt + 0.2);
            o1.start(bt); o1.stop(bt + 0.2);
            const o2 = ctx.createOscillator(), g2 = ctx.createGain(); o2.connect(g2); g2.connect(ctx.destination);
            o2.frequency.setValueAtTime(700, bt + 0.22); g2.gain.setValueAtTime(0.7, bt + 0.22); g2.gain.exponentialRampToValueAtTime(0.01, bt + 0.4);
            o2.start(bt + 0.22); o2.stop(bt + 0.4);
        }
    } catch(e) {}
}
function playCriticalAlarmSound() {
    const ctx = initAudioContext(); if (!ctx) return;
    try { const now = ctx.currentTime;
        for (let r = 0; r < 6; r++) { const bt = now + r*0.35;
            const o1 = ctx.createOscillator(), g1 = ctx.createGain(); o1.connect(g1); g1.connect(ctx.destination);
            o1.frequency.setValueAtTime(1800, bt); g1.gain.setValueAtTime(0.8, bt); g1.gain.exponentialRampToValueAtTime(0.01, bt + 0.15);
            o1.start(bt); o1.stop(bt + 0.15);
            const o2 = ctx.createOscillator(), g2 = ctx.createGain(); o2.connect(g2); g2.connect(ctx.destination);
            o2.frequency.setValueAtTime(500, bt + 0.17); g2.gain.setValueAtTime(0.8, bt + 0.17); g2.gain.exponentialRampToValueAtTime(0.01, bt + 0.3);
            o2.start(bt + 0.17); o2.stop(bt + 0.3);
        }
    } catch(e) {}
}
/* ===== TEMA (terang / gelap) ===== */
function isDark(){ return document.documentElement.getAttribute('data-theme') === 'dark'; }
function themeTick(){ return isDark() ? '#8497B3' : '#5A6A84'; }
function themeGrid(){ return isDark() ? 'rgba(140,180,255,.09)' : 'rgba(16,34,72,.07)'; }
function themeCross(){ return isDark() ? 'rgba(56,189,248,.55)' : 'rgba(11,99,246,.40)'; }
function syncChartDefaults(){
  try { if (window.Chart) { Chart.defaults.color = themeTick(); Chart.defaults.borderColor = themeGrid(); Chart.defaults.font.family = "'JetBrains Mono',ui-monospace,Menlo,Consolas,monospace"; } } catch(e) {}
}
syncChartDefaults();
function syncThemeUI(){
  var b = document.getElementById('themeToggle');
  if (b) b.setAttribute('aria-pressed', isDark() ? 'true' : 'false');
}
function applyTheme(mode){
  var dark = mode === 'dark';
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  try { localStorage.setItem('dcsdi-theme', dark ? 'dark' : 'light'); } catch(e) {}
  syncThemeUI();
  syncChartDefaults();
  try { document.dispatchEvent(new Event('themechange')); } catch(e) {}
  try {
    if (window.Chart && Chart.instances) {
      Object.keys(Chart.instances).forEach(function(k){
        var c = Chart.instances[k], sc = c.options && c.options.scales;
        if (!sc) return;
        Object.keys(sc).forEach(function(a){
          var ax = sc[a];
          if (ax.ticks) ax.ticks.color = themeTick();
          if (ax.grid) ax.grid.color = themeGrid();
        });
        c.update('none');
      });
    }
  } catch(e) {}
}
function toggleTheme(){ applyTheme(isDark() ? 'light' : 'dark'); }
document.addEventListener('DOMContentLoaded', syncThemeUI);
function toggleAudio() {
    isAudioEnabled = !isAudioEnabled;
    const btn = document.getElementById('audioToggle');
    const icon = document.getElementById('audioIcon');
    const txt = document.getElementById('audioStatusText');
    if (isAudioEnabled) {
        btn.style.borderColor = 'rgba(16,185,129,0.5)';
        icon.className = 'fa-solid fa-volume-high'; icon.style.color = 'var(--accent-green)';
        txt.innerText = 'ACTIVE'; txt.style.color = 'var(--accent-green)';
        const ctx = initAudioContext();
        if (ctx && ctx.state === 'suspended') ctx.resume().catch(()=>{});
    } else {
        btn.style.borderColor = 'rgba(239,68,68,0.5)';
        icon.className = 'fa-solid fa-volume-xmark'; icon.style.color = 'var(--accent-red)';
        txt.innerText = 'OFF'; txt.style.color = 'var(--accent-red)';
        stopAlarmLoop();
    }
}

db.ref('notifications').limitToLast(50).on('child_added', (snap) => addNotificationItemToDOM(snap.key, snap.val()));

function formatTimestamp(ms) {
    const d = new Date(ms);
    return `${d.getDate().toString().padStart(2,'0')}/${(d.getMonth()+1).toString().padStart(2,'0')}/${d.getFullYear()} ${d.getHours().toString().padStart(2,'0')}:${d.getMinutes().toString().padStart(2,'0')}:${d.getSeconds().toString().padStart(2,'0')}`;
}
function formatTimeRange(s, e) {
    const pad = n => n.toString().padStart(2,'0');
    const sd = new Date(s), ed = new Date(e);
    return `${pad(sd.getHours())}:${pad(sd.getMinutes())} - ${pad(ed.getHours())}:${pad(ed.getMinutes())}`;
}

function addNotificationItemToDOM(key, data) {
    const listEl = document.getElementById('notificationList'); if (!listEl) return;
    let typeClass = 'warning';
    if (data.type === '30 menit') typeClass = 'critical';
    else if (data.type === '45 menit') typeClass = 'verycritical';
    else if (data.type === '60 menit') typeClass = 'emergency';
    const periodText = data.period ? ` | ${data.period}` : '';
    const typeLabel = ({ '15 menit': '15 MIN · ALERT', '30 menit': '30 MIN · CRITICAL', '45 menit': '45 MIN · SEVERE', '60 menit': '60 MIN · EMERGENCY' })[data.type] || data.type;
    const itemDiv = document.createElement('div');
    itemDiv.className = 'notification-item'; itemDiv.id = `notif-${key}`;
    itemDiv.innerHTML = `<span class="notification-time">${formatTimestamp(data.timestamp)}</span><span class="notification-detail"><span style="margin-right:10px;">RACK ${data.rackId} · ${data.temp}°C${periodText}</span><span class="notification-type ${typeClass}">${typeLabel}</span></span>`;
    listEl.prepend(itemDiv);
    while (listEl.children.length > 50) listEl.lastElementChild.remove();
}
function addNotificationHistory(rackId, temp, alertType, period = '') {
    db.ref('notifications').push({ rackId, temp: temp.toFixed(1), type: alertType, timestamp: Date.now(), period });
}
function clearNotificationHistory(event) {
    event.stopPropagation();
    if (confirm('Clear all incident history?')) {
        db.ref('notifications').remove();
        document.getElementById('notificationList').innerHTML = '';
    }
}
function toggleNotificationHistory() {
    const body = document.getElementById('panelBody');
    const arrow = document.getElementById('panelArrow');
    if (body.style.display === 'none') { body.style.display = 'block'; arrow.classList.add('rotated'); }
    else { body.style.display = 'none'; arrow.classList.remove('rotated'); }
}

const RECORD_TZ = 'Asia/Jakarta';
const RACK_IDS = ['61', '77', '139'];
const HISTORY_TZ_OFFSET_H = 7;
const RECORD_VALID_MIN = 5;
const RECORD_VALID_MAX = 60;
const HISTORY_RESYNC_MS = 10 * 60 * 1000;
const recordRefs = {};
const dailyRecordCache = {};
const historyCursor = {};
const historyBusy = {};
let recordDayKey = null;

function wibParts(ms = Date.now()) {
    const o = {};
    new Intl.DateTimeFormat('en-GB', { timeZone: RECORD_TZ, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' })
        .formatToParts(ms).forEach(p => o[p.type] = p.value);
    return o;
}
function wibStamp(ms) {
    const p = wibParts(ms);
    return `${p.hour}:${p.minute}:${p.second}`;
}
function isValidRecordTemp(t) {
    return Number.isFinite(t) && t >= RECORD_VALID_MIN && t <= RECORD_VALID_MAX;
}
function parseHistoryKey(key) {
    const m = /^(\d{4})-(\d{2})-(\d{2})[_ T](\d{2})[-:](\d{2})(?:[-:](\d{2}))?/.exec(String(key));
    if (!m) return null;
    const sec = m[6] ? Number(m[6]) : 0;
    const ts = Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]), Number(m[4]) - HISTORY_TZ_OFFSET_H, Number(m[5]), sec);
    return { ts, stamp: `${m[4]}:${m[5]}:${String(sec).padStart(2, '0')}` };
}

function subscribeDailyRecords() {
    const p = wibParts();
    const key = `${p.year}-${p.month}-${p.day}`;
    if (key === recordDayKey) return;
    RACK_IDS.forEach(id => { if (recordRefs[id]) recordRefs[id].off(); });
    recordDayKey = key;
    RACK_IDS.forEach(id => {
        dailyRecordCache[id] = { loaded: false, data: null };
        updateRecordsUI(id, null);
        recordRefs[id] = db.ref(`records_harian/rack${id}/${key}`);
        recordRefs[id].on('value', snap => {
            dailyRecordCache[id] = { loaded: true, data: snap.val() };
            updateRecordsUI(id, snap.val());
        });
        syncRecordFromHistory(id, true);
    });
}

function updateRecordsUI(rackId, data) {
    const set = (id, txt, tip) => { const el = document.getElementById(id); if (el) { el.innerText = txt; el.title = tip || ''; } };
    const tgl = recordDayKey ? recordDayKey.split('-').reverse().join('/') : '--/--/----';
    const rec = data || {};
    const dateTip = rec.resetTs
        ? `Manually reset at ${wibStamp(Number(rec.resetTs))} WIB — range recalculated from that moment`
        : 'Range calculated since 00:00 WIB (identical on every device)';
    set(`dateRekor${rackId}`, `DAILY RANGE • ${tgl}`, dateTip);
    set(`min${rackId}`, rec.min !== undefined ? Number(rec.min).toFixed(1) : '--');
    set(`max${rackId}`, rec.max !== undefined ? Number(rec.max).toFixed(1) : '--');
    set(`timeMin${rackId}`, rec.timeMin || '--:--:--', rec.timeMin ? `${tgl} ${rec.timeMin} WIB` : '');
    set(`timeMax${rackId}`, rec.timeMax || '--:--:--', rec.timeMax ? `${tgl} ${rec.timeMax} WIB` : '');
}

function mergeEntriesIntoRecord(rackId, dayKey, entries) {
    const ref = db.ref(`records_harian/rack${rackId}/${dayKey}`);
    return ref.transaction(cur => {
        cur = cur || {};
        const from = Number(cur.resetTs) || 0;
        let changed = false;
        for (let i = 0; i < entries.length; i++) {
            const e = entries[i];
            if (e.ts < from) continue;
            if (cur.min === undefined || e.t < cur.min) {
                cur.min = e.t; cur.timeMin = e.stamp; cur.tsMin = e.ts; changed = true;
            } else if (e.t === cur.min && e.ts < (cur.tsMin === undefined ? Infinity : cur.tsMin)) {
                cur.timeMin = e.stamp; cur.tsMin = e.ts; changed = true;
            }
            if (cur.max === undefined || e.t > cur.max) {
                cur.max = e.t; cur.timeMax = e.stamp; cur.tsMax = e.ts; changed = true;
            } else if (e.t === cur.max && e.ts < (cur.tsMax === undefined ? Infinity : cur.tsMax)) {
                cur.timeMax = e.stamp; cur.tsMax = e.ts; changed = true;
            }
        }
        if (changed) cur.date = dayKey.split('-').reverse().join('/');
        return changed ? cur : undefined;
    });
}

async function syncRecordFromHistory(rackId, full) {
    if (!recordDayKey || historyBusy[rackId]) return;
    const dayKey = recordDayKey;
    historyBusy[rackId] = true;
    try {
        const cursor = historyCursor[rackId];
        const startKey = (!full && cursor && cursor.day === dayKey) ? cursor.key : dayKey;
        const snap = await db.ref(`history_suhu/rack_${rackId}`)
            .orderByKey().startAt(startKey).endAt(dayKey + '\uf8ff').once('value');
        const entries = [];
        let lastKey = null;
        snap.forEach(child => {
            const parsed = parseHistoryKey(child.key);
            if (!parsed) return;
            lastKey = child.key;
            const raw = child.val();
            const t = Number(raw !== null && typeof raw === 'object' ? raw.suhu : raw);
            if (!isValidRecordTemp(t)) return;
            entries.push({ ts: parsed.ts, t, stamp: parsed.stamp });
        });
        if (entries.length) await mergeEntriesIntoRecord(rackId, dayKey, entries);
        if (lastKey) historyCursor[rackId] = { day: dayKey, key: lastKey };
    } catch (err) {
        console.warn(`[REKOR] Sinkron riwayat RACK ${rackId} gagal:`, err);
    } finally {
        historyBusy[rackId] = false;
        if (recordDayKey !== dayKey) syncRecordFromHistory(rackId, true);
    }
}

function updateRecordIfNeeded(rackId, currentTemp) {
    subscribeDailyRecords();
    if (!isValidRecordTemp(currentTemp)) return;
    const c = dailyRecordCache[rackId];
    if (!c || !c.loaded) return;
    const rec = c.data || {};
    if (!(rec.min === undefined || currentTemp < rec.min) && !(rec.max === undefined || currentTemp > rec.max)) return;
    const p = wibParts(), ts = Date.now();
    const stamp = `${p.hour}:${p.minute}:${p.second}`;
    recordRefs[rackId].transaction(cur => {
        cur = cur || {}; let changed = false;
        if (cur.min === undefined || currentTemp < cur.min) { cur.min = currentTemp; cur.timeMin = stamp; cur.tsMin = ts; changed = true; }
        if (cur.max === undefined || currentTemp > cur.max) { cur.max = currentTemp; cur.timeMax = stamp; cur.tsMax = ts; changed = true; }
        if (changed) cur.date = `${p.day}/${p.month}/${p.year}`;
        return changed ? cur : undefined;
    });
}

function resetRekor(rackId) {
    if (!recordDayKey) return;
    const tgl = recordDayKey.split('-').reverse().join('/');
    if (confirm(`Reset the daily range for RACK ${rackId} (${tgl})?\n\nToday's MIN/MAX will be cleared and recorded again from NOW (applies on every device).`)) {
        db.ref(`records_harian/rack${rackId}/${recordDayKey}`).set({
            resetTs: firebase.database.ServerValue.TIMESTAMP,
            date: tgl
        });
    }
}
subscribeDailyRecords();
setInterval(() => RACK_IDS.forEach(id => syncRecordFromHistory(id, false)), HISTORY_RESYNC_MS);
document.addEventListener('visibilitychange', () => {
    if (!document.hidden) RACK_IDS.forEach(id => syncRecordFromHistory(id, false));
});

const TREND_RISE_START = 0.2;
const TREND_DROP_RESET = 0.3;
const TREND_LEVELS = [
    { level: 1, min: 15, key: 'alerted15', type: '15 menit', browser: false },
    { level: 2, min: 30, key: 'alerted30', type: '30 menit', browser: false },
    { level: 3, min: 45, key: 'alerted45', type: '45 menit', browser: true },
    { level: 4, min: 60, key: 'alerted60', type: '60 menit', browser: true }
];
const newTracker = () => ({ baseTemp: null, peakTemp: null, riseStartTime: null, alerted15: false, alerted30: false, alerted45: false, alerted60: false });
const tempTrendTrackers = { '61': newTracker(), '77': newTracker(), '139': newTracker() };
const tdiff = (a, b) => Number((a - b).toFixed(2));
function resetTracker(tr, temp) {
    tr.baseTemp = temp; tr.peakTemp = temp; tr.riseStartTime = null;
    tr.alerted15 = tr.alerted30 = tr.alerted45 = tr.alerted60 = false;
}
function evaluateTemperatureTrend(rackId, currentTemp) {
    const tr = tempTrendTrackers[rackId], now = Date.now();
    if (tr.baseTemp === null) { resetTracker(tr, currentTemp); return; }
    if (tr.riseStartTime === null) {
        if (currentTemp < tr.baseTemp) tr.baseTemp = currentTemp;
        else if (tdiff(currentTemp, tr.baseTemp) >= TREND_RISE_START) { tr.riseStartTime = now; tr.peakTemp = currentTemp; }
        return;
    }
    if (currentTemp > tr.peakTemp) tr.peakTemp = currentTemp;
    if (currentTemp <= tr.baseTemp || tdiff(tr.peakTemp, currentTemp) >= TREND_DROP_RESET) {
        const hadAlert = tr.alerted15;
        resetTracker(tr, currentTemp);
        if (hadAlert) hideToast(rackId);
        return;
    }
    const elapsed = now - tr.riseStartTime;
    TREND_LEVELS.forEach(L => {
        if (elapsed >= L.min * 60000 && !tr[L.key]) {
            const period = formatTimeRange(tr.riseStartTime, now);
            showToast(rackId, L.level, period);
            if (L.browser) sendBrowserNotification(rackId, currentTemp, L.level);
            addNotificationHistory(rackId, currentTemp, L.type, period);
            tr[L.key] = true;
        }
    });
}

function sendBrowserNotification(rackId, temp, alertLevel) {
    return; // notifikasi browser dimatikan atas permintaan; hapus baris ini untuk menyalakan lagi
    if (!('Notification' in window)) return;
    if (Notification.permission === 'granted') triggerNotificationDisplay(rackId, temp, alertLevel);
    else if (Notification.permission !== 'denied') {
        Notification.requestPermission().then(p => { if (p === 'granted') triggerNotificationDisplay(rackId, temp, alertLevel); });
    }
}
function triggerNotificationDisplay(rackId, temp, alertLevel) {
    let title, body;
    if (alertLevel === 1) { title = `⚠️ RACK ${rackId} - Alert (15 Min)`; body = `${temp.toFixed(1)}°C`; }
    else if (alertLevel === 2) { title = `🔴 RACK ${rackId} - CRITICAL (30 Min)`; body = `${temp.toFixed(1)}°C`; }
    else if (alertLevel === 3) { title = `🔴🔴 RACK ${rackId} - SEVERE (45 Min)`; body = `${temp.toFixed(1)}°C`; }
    else { title = `🔴🔴🔴 RACK ${rackId} - EMERGENCY (60 Min)`; body = `${temp.toFixed(1)}°C`; }
    try { new Notification(title, { body, tag: `rack-${rackId}-alert-${alertLevel}`, requireInteraction: true }); } catch(e) {}
}

function showToast(rackId, alertLevel, period = '') {
    for (let lvl = 1; lvl <= 4; lvl++) {
        const old = document.getElementById(`toast-${rackId}-${lvl}`);
        if (old) old.style.display = 'none';
    }
    const visible = Array.from(document.querySelectorAll('.toast-card'))
        .filter(t => t.style.display === 'block')
        .sort((a,b) => parseInt(a.dataset.shownAt || '0', 10) - parseInt(b.dataset.shownAt || '0', 10));
    while (visible.length >= 2) {
        const oldest = visible.shift();
        if (oldest) oldest.style.display = 'none';
    }
    const toast = document.getElementById(`toast-${rackId}-${alertLevel}`);
    if (!toast) return;
    const msgEl = document.getElementById(`toast-msg-${rackId}-${alertLevel}`);
    if (msgEl && period) {
        let baseMsg = '';
        if (alertLevel === 1) baseMsg = `⏱️ Temperature has not dropped since ${period}.`;
        else if (alertLevel === 2) baseMsg = `🔴 CRITICAL CONDITION since ${period}.`;
        else if (alertLevel === 3) baseMsg = `🔴🔴 SEVERE since ${period}.`;
        else if (alertLevel === 4) baseMsg = `🔴🔴🔴 EMERGENCY since ${period} (full hour).`;
        msgEl.innerHTML = baseMsg;
    }
    toast.style.display = 'block';
    toast.dataset.shownAt = Date.now().toString();
}
function hideToast(rackId) {
    for (let level = 1; level <= 4; level++) {
        const t = document.getElementById(`toast-${rackId}-${level}`);
        if (t) t.style.display = 'none';
    }
}

let lastFakeHumi61 = 51.0 + (Math.random() * 8);
let lastFakeHumiUpdate = 0;
const FAKE_HUMI_INTERVAL = 30000;

const popUpState = { '61': 0, '77': 0, '139': 0 };
function triggerPopUpAlarm(rackId, temp, status) {
    const modal = document.getElementById('alertPopUp');
    const box = document.getElementById('alertPopUpBox');
    const icon = document.getElementById('alertPopUpIcon');
    const title = document.getElementById('alertPopUpTitle');
    const msg = document.getElementById('alertPopUpMessage');
    const btn = document.getElementById('alertPopUpBtn');
    if (isAudioEnabled) {
        if (status === "WARNING") startAlarmLoop("WARNING");
        else if (status === "CRITICAL") startAlarmLoop("CRITICAL");
        else playPopupBeep();
    }
    if (status === "WARNING") {
        box.style.borderColor = "var(--accent-orange)";
        box.style.boxShadow = "0 0 30px rgba(245,158,11,0.3)";
        icon.style.color = "var(--accent-orange)";
        title.innerText = "⚠️ WARNING ALERT TRIGGERED";
        msg.innerHTML = `Temperature at <b style="color:var(--text-main);">RACK ${rackId}</b> reached <b style="color:var(--accent-orange);">${temp.toFixed(1)}°C</b>.<br><br>The ESP system has sent a Telegram notification.<br><br><b style="color:var(--accent-orange);">🔊 REPEATING ALARM — click ✕ to silence.</b>`;
        btn.style.background = "rgba(245,158,11,0.1)";
        btn.style.borderColor = "var(--accent-orange)";
        btn.style.color = "var(--accent-orange)";
    } else if (status === "CRITICAL") {
        box.style.borderColor = "var(--accent-red)";
        box.style.boxShadow = "0 0 60px rgba(239,68,68,0.6), inset 0 0 20px rgba(239,68,68,0.3)";
        box.style.animation = "alertPulse 0.8s ease-in-out infinite";
        icon.style.color = "var(--accent-red)";
        title.innerText = "🔴 CRITICAL THERMAL ALERT!";
        msg.innerHTML = `Temperature at <b style="color:var(--text-main);">RACK ${rackId}</b> reached <b style="color:var(--accent-red);">${temp.toFixed(1)}°C</b>!<br><br>Critical condition! The ESP system has sent an emergency alarm to Telegram. <b>Please inspect the rack immediately.</b><br><br><b style="color:var(--accent-red);">🔊 LOUD REPEATING ALARM — click ✕ to silence.</b>`;
        btn.style.background = "linear-gradient(135deg, rgba(239,68,68,0.2) 0%, rgba(239,68,68,0.1) 100%)";
        btn.style.borderColor = "var(--accent-red)";
        btn.style.color = "var(--accent-red)";
    }
    modal.style.display = 'flex';
    notifyThermal(rackId, temp, status);
}
function closeAlertPopUp(e, force = false) {
    if (force || e.target.id === 'alertPopUp') {
        stopAlarmLoop();
        document.getElementById('alertPopUpBox').style.animation = "";
        document.getElementById('alertPopUp').style.display = 'none';
    }
}

function checkDeviceStatus() {
    subscribeDailyRecords();
    RACK_IDS.forEach(r => updateLogStatus(r));
    const now = Date.now();
    const racks = [
        { indId:'ind1',  group:'.r61-group',  label:'61',  num:'1', last: lastUpdateR61  },
        { indId:'ind77', group:'.r77-group',  label:'77',  num:'2', last: lastUpdateR77  },
        { indId:'ind2',  group:'.r139-group', label:'139', num:'3', last: lastUpdateR139 }
    ];
    const onlineCount = racks.filter(r => (now - r.last) < OFFLINE_TIMEOUT).length;
    const allOffline = (onlineCount === 0);
    racks.forEach(r => {
        const ind = document.getElementById(r.indId);
        const cards = document.querySelectorAll(r.group);
        const isOnline = (now - r.last) < OFFLINE_TIMEOUT;
        setChartOnline(r.label, isOnline);
        if (!isOnline) {
            if (allOffline) ind.innerHTML = `<span class='dot-icon offline-exclaim'>!</span> RACK ${r.label} OFFLINE`;
            else ind.innerHTML = `<span class='dot-icon offline-circle'>${r.num}</span> RACK ${r.label} OFFLINE`;
            ind.classList.add('offline');
            ind.style.color = ''; ind.style.borderColor = ''; ind.style.borderTopColor = ''; ind.style.background = ''; ind.style.boxShadow = '';
            cards.forEach(c => { c.classList.add('device-offline'); c.classList.remove('glow-blue','glow-green','glow-yellow','glow-red'); c.classList.add('glow-red'); });
        } else {
            ind.innerHTML = `<span class='dot-icon'>●</span> RACK ${r.label} ONLINE`;
            ind.classList.remove('offline');
            ind.style.color = ''; ind.style.borderColor = ''; ind.style.borderTopColor = ''; ind.style.background = ''; ind.style.boxShadow = '';
            cards.forEach(c => { c.classList.remove('device-offline'); const st = document.getElementById(`status-${r.label}`); c.classList.toggle('glow-red', !!st && st.textContent === 'CRITICAL'); });
        }
    });
    updateTabTitle();
    syncPiPWidget();
    updateKpis();
}
(function startTicker() {
    try {
        const code = 'setInterval(function(){ postMessage(1); }, 5000);';
        const w = new Worker(URL.createObjectURL(new Blob([code], { type: 'application/javascript' })));
        w.onmessage = checkDeviceStatus;
    } catch(e) { setInterval(checkDeviceStatus, 5000); }
})();

const LOG_META = { logList1: '61', logList77: '77', logList2: '139' };
const LOG_MAX_ROWS = 5;
const LOG_MIN_INTERVAL_MS = 10000;
const LIVE_MAX_AGE_MS = 30000;
const logState = { '61': { temp: null, humi: null, ts: 0, count: 0 }, '77': { temp: null, humi: null, ts: 0, count: 0 }, '139': { temp: null, humi: null, ts: 0, count: 0 } };

const clockStr = ms => { const d = new Date(ms); return [d.getHours(), d.getMinutes(), d.getSeconds()].map(n => String(n).padStart(2, '0')).join(':'); };
function fmtAge(ms) {
    const s = Math.max(0, Math.round(ms / 1000));
    if (s < 60) return `${s}s ago`;
    const m = Math.floor(s / 60);
    if (m < 60) return `${m}m ago`;
    return `${Math.floor(m / 60)}h ${m % 60}m ago`;
}
function thermalLevel(t) {
    if (t < 17.0) return { label: 'BELOW RANGE', cls: 'lvl-cool' };
    if (t < 25.0) return { label: 'NOMINAL', cls: 'lvl-ok' };
    if (t <= 26.0) return { label: 'ELEVATED', cls: 'lvl-warn' };
    return { label: 'CRITICAL', cls: 'lvl-crit' };
}
function updateLogStatus(rack) {
    const el = document.getElementById(`logStatus${rack}`); if (!el) return;
    const last = { '61': lastUpdateR61, '77': lastUpdateR77, '139': lastUpdateR139 }[rack];
    const st = logState[rack];
    let cls = 'ls-wait', label = 'WAITING', info = 'Waiting for first reading…';
    if (last) {
        const age = Date.now() - last;
        if (age < LIVE_MAX_AGE_MS) { cls = 'ls-live'; label = 'LIVE'; }
        else if (age < OFFLINE_TIMEOUT) { cls = 'ls-delay'; label = 'DELAYED'; }
        else { cls = 'ls-off'; label = 'OFFLINE'; }
        info = `Last update <b>${clockStr(last)}</b> (${fmtAge(age)})`;
    }
    el.className = 'log-status ' + cls;
    el.innerHTML = `<span class="ls-dot"></span><span class="ls-state">${label}</span><span class="ls-info">${info}</span><span class="ls-count">${st.count} logs</span>`;
}
function pushLog(id, temp, humi) {
    const rack = LOG_META[id], st = logState[rack], now = Date.now();
    const t = Number(Number(temp).toFixed(1)), h = Math.round(Number(humi) || 0);
    const unchanged = st.temp !== null && t === st.temp && h === st.humi;
    if (!unchanged || now - st.ts >= LOG_MIN_INTERVAL_MS) {
        const delta = st.temp === null ? null : Number((t - st.temp).toFixed(1));
        const lvl = thermalLevel(t);
        let dCls = 'flat', dTxt = '● 0.0';
        if (delta === null) dTxt = '—';
        else if (delta > 0) { dCls = 'up'; dTxt = `▲ +${delta.toFixed(1)}`; }
        else if (delta < 0) { dCls = 'down'; dTxt = `▼ ${delta.toFixed(1)}`; }
        const list = document.getElementById(id);
        list.insertAdjacentHTML('afterbegin',
            `<div class="log-row" title="${formatTimestamp(now)}">` +
            `<span class="lr-time">${clockStr(now)}</span>` +
            `<span class="lr-lvl ${lvl.cls}">${lvl.label}</span>` +
            `<span class="lr-temp">${t.toFixed(1)}°C</span>` +
            `<span class="lr-delta ${dCls}" title="Change since the previous log entry">${dTxt}</span>` +
            `<span class="lr-hum">RH ${h}%</span></div>`);
        while (list.children.length > LOG_MAX_ROWS) list.lastElementChild.remove();
        st.temp = t; st.humi = h; st.ts = now; st.count++;
    }
    updateLogStatus(rack);
}
function updateAnalytic(rackId, temp, historyArr) {
    historyArr.push(temp); historyArr.shift();
    evaluateTemperatureTrend(rackId, temp);
    const cardEl = document.getElementById(`card-temp-${rackId}`);
    const statusEl = document.getElementById(`status-${rackId}`);
    const trendEl = document.getElementById(`trend-${rackId}`);
    cardEl.classList.remove('glow-blue','glow-green','glow-yellow','glow-red');
    if (temp < 17.0) {
        statusEl.innerText = "BELOW RANGE"; statusEl.style.color = "var(--accent-blue)"; statusEl.style.background = "#E3F2FB";
        cardEl.classList.add('glow-blue'); popUpState[rackId] = 0;
    } else if (temp < 25.0) {
        statusEl.innerText = "NOMINAL"; statusEl.style.color = "var(--accent-green)"; statusEl.style.background = "#E7F6EE";
        cardEl.classList.add('glow-green'); popUpState[rackId] = 0;
    } else if (temp <= 26.0) {
        statusEl.innerText = "ELEVATED"; statusEl.style.color = "var(--accent-orange)"; statusEl.style.background = "#FFF2DC";
        cardEl.classList.add('glow-yellow');
        if (popUpState[rackId] < 1) { triggerPopUpAlarm(rackId, temp, "WARNING"); popUpState[rackId] = 1; }
    } else {
        statusEl.innerText = "CRITICAL"; statusEl.style.color = "var(--accent-red)"; statusEl.style.background = "#FDE8E6";
        cardEl.classList.add('glow-red');
        if (popUpState[rackId] < 2) { triggerPopUpAlarm(rackId, temp, "CRITICAL"); popUpState[rackId] = 2; }
    }
    const diff = Number((temp - historyArr[0]).toFixed(1));
    trendEl.innerText = diff >= 0.1 ? "↑" : diff <= -0.1 ? "↓" : "—";
    trendEl.style.color = diff >= 0.1 ? "var(--accent-red)" : diff <= -0.1 ? "var(--accent-blue)" : "var(--text-dim)";
}

function loadHist(key) {
    try { const a = JSON.parse(localStorage.getItem(key)); if (Array.isArray(a) && a.length === 25) return a.map(v => v === 0 ? null : v); } catch(e) {}
    return Array(25).fill(null);
}
function saveHist(key, arr) { try { localStorage.setItem(key, JSON.stringify(arr)); } catch(e) {} }
let history61 = loadHist('hist61'), history77 = loadHist('hist77'), history139 = loadHist('hist139');
const pluginBackground = {
    id: 'customCanvasBackgroundColor',
    beforeDraw: (chart) => {
        const { ctx } = chart;
        ctx.save(); ctx.globalCompositeOperation = 'destination-over';
        ctx.fillStyle = isDark() ? '#0B111B' : '#ffffff'; ctx.fillRect(0, 0, chart.width, chart.height); ctx.restore();
    }
};

const ZH_L = { cool: '#0284C7', ok: '#059669', warn: '#D97706', crit: '#E11D48' };
const ZH_D = { cool: '#38BDF8', ok: '#2EE6A6', warn: '#FFC53D', crit: '#FF4D6A' };
const ZT_L = { cool: '#0369A1', ok: '#047857', warn: '#B45309', crit: '#BE123C' };
const hexToRgbStr = h => { const n = parseInt(h.slice(1), 16); return `${n >> 16},${(n >> 8) & 255},${n & 255}`; };
const zonePal = (L, D) => ({ get cool() { return (isDark() ? D : L).cool; }, get ok() { return (isDark() ? D : L).ok; }, get warn() { return (isDark() ? D : L).warn; }, get crit() { return (isDark() ? D : L).crit; } });
const ZONE_HEX = zonePal(ZH_L, ZH_D);
const ZONE_TXT = zonePal(ZT_L, ZH_D);
const ZONE_TIP = { cool: '#7DD3FC', ok: '#4FF0B8', warn: '#FFD166', crit: '#FF8BA0' };
const ZONE_RGB = { get cool() { return hexToRgbStr(ZONE_HEX.cool); }, get ok() { return hexToRgbStr(ZONE_HEX.ok); }, get warn() { return hexToRgbStr(ZONE_HEX.warn); }, get crit() { return hexToRgbStr(ZONE_HEX.crit); } };
const ZONE_NAME = { cool: 'BELOW RANGE', ok: 'NOMINAL', warn: 'ELEVATED', crit: 'CRITICAL' };
const zoneOf = t => t < 17.0 ? 'cool' : t < 25.0 ? 'ok' : t <= 26.0 ? 'warn' : 'crit';
const hexA = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
const pad2 = n => String(n).padStart(2, '0');
const fmtSpan = ms => {
    const s = Math.round(ms / 1000);
    if (s < 60) return s + 's';
    const m = Math.floor(s / 60);
    return m < 60 ? `${m}m ${pad2(s % 60)}s` : `${Math.floor(m / 60)}h ${pad2(m % 60)}m`;
};

const zoneBandsPlugin = {
    id: 'zoneBands',
    beforeDatasetsDraw(chart) {
        const { ctx, chartArea: a, scales: { y } } = chart;
        if (!a || !y) return;
        const w = a.right - a.left;
        ctx.save();
        ctx.beginPath(); ctx.rect(a.left, a.top, w, a.bottom - a.top); ctx.clip();
        [[-Infinity, 17, 'cool'], [17, 25, 'ok'], [25, 26, 'warn'], [26, Infinity, 'crit']].forEach(([lo, hi, z]) => {
            const yTop = hi === Infinity ? a.top : y.getPixelForValue(hi);
            const yBot = lo === -Infinity ? a.bottom : y.getPixelForValue(lo);
            if (yBot <= a.top || yTop >= a.bottom) return;
            ctx.fillStyle = `rgba(${ZONE_RGB[z]},${z === 'ok' ? 0.045 : 0.085})`;
            ctx.fillRect(a.left, yTop, w, yBot - yTop);
        });
        ctx.lineWidth = 1; ctx.setLineDash([4, 4]);
        ctx.font = '700 8px "Segoe UI",sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
        [[25, 'warn', '25.0 ELEVATED'], [26, 'crit', '26.0 CRITICAL'], [17, 'cool', '17.0 LOW']].forEach(([v, z, txt]) => {
            const py = y.getPixelForValue(v);
            if (py <= a.top + 1 || py >= a.bottom - 1) return;
            ctx.strokeStyle = `rgba(${ZONE_RGB[z]},.55)`;
            ctx.beginPath(); ctx.moveTo(a.left, py); ctx.lineTo(a.right, py); ctx.stroke();
            ctx.fillStyle = `rgba(${ZONE_RGB[z]},.95)`;
            ctx.fillText(txt, a.left + 5, py - 2);
        });
        ctx.restore();
    }
};

const crosshairPlugin = {
    id: 'crosshair',
    afterDatasetsDraw(chart) {
        const tt = chart.tooltip;
        if (!tt || !tt.getActiveElements || !tt.getActiveElements().length) return;
        const x = tt.getActiveElements()[0].element.x, { ctx, chartArea: a } = chart;
        ctx.save();
        ctx.strokeStyle = themeCross(); ctx.lineWidth = 1; ctx.setLineDash([3, 3]);
        ctx.beginPath(); ctx.moveTo(x, a.top); ctx.lineTo(x, a.bottom); ctx.stroke();
        ctx.restore();
    }
};

const neonGlowPlugin = {
    id: 'neonGlow',
    beforeDatasetDraw(chart) {
        if (!isDark()) return;
        const ctx = chart.ctx; ctx.save();
        ctx.shadowColor = chart.data.datasets[0].borderColor; ctx.shadowBlur = 14;
    },
    afterDatasetDraw(chart) { if (isDark()) chart.ctx.restore(); }
};

const livePulsePlugin = {
    id: 'livePulse',
    afterInit(chart) {
        const el = document.createElement('span');
        el.className = 'live-pulse';
        chart.canvas.parentNode.appendChild(el);
        chart.$pulse = el;
    },
    afterDraw(chart) {
        const el = chart.$pulse; if (!el) return;
        const d = chart.data.datasets[0].data, n = d.length, pt = n ? chart.getDatasetMeta(0).data[n - 1] : null;
        if (!pt || !Number.isFinite(pt.x) || !Number.isFinite(pt.y)) { el.style.display = 'none'; return; }
        el.style.display = 'block';
        el.style.left = pt.x + 'px'; el.style.top = pt.y + 'px';
        el.style.setProperty('--pc', ZONE_HEX[zoneOf(Number(d[n - 1]))]);
    },
    afterDestroy(chart) { if (chart.$pulse) chart.$pulse.remove(); }
};

function fitThermalAxis(scale) {
    const d = scale.chart.data.datasets[0].data;
    if (!d.length) { scale.min = 20; scale.max = 28; return; }
    let lo = scale.min, hi = scale.max;
    const pad = Math.max(hi - lo, 0.6) * 0.3;
    lo -= pad; hi += pad;
    if (hi >= 24.2) hi = Math.max(hi, 26.7);
    if (lo <= 18.0) lo = Math.min(lo, 16.3);
    if (hi - lo < 2) { const m = (hi + lo) / 2; lo = m - 1; hi = m + 1; }
    scale.min = lo; scale.max = hi;
}

function makeThermalConfig(o) {
    const big = !!o.big, fs = big ? 11 : 9;
    return {
        type: 'line',
        plugins: [zoneBandsPlugin, crosshairPlugin, neonGlowPlugin].concat(o.plugins || []),
        data: {
            labels: o.labels,
            datasets: [{
                data: o.data,
                borderColor: o.color, borderWidth: 2.4, fill: true,
                backgroundColor: ctx => {
                    const ch = ctx.chart, a = ch.chartArea; if (!a) return 'transparent';
                    const d = ch.data.datasets[0].data, last = d.length ? Number(d[d.length - 1]) : NaN;
                    const z = Number.isFinite(last) ? zoneOf(last) : 'ok';
                    const base = (z === 'warn' || z === 'crit') ? ZONE_HEX[z] : o.color;
                    const g = ch.ctx.createLinearGradient(0, a.top, 0, a.bottom);
                    g.addColorStop(0, hexA(base, 0.24)); g.addColorStop(1, hexA(base, 0));
                    return g;
                },
                cubicInterpolationMode: 'monotone',
                pointRadius: o.pointRadius || 0, pointBorderWidth: 0, pointBackgroundColor: o.color,
                pointHoverRadius: 5, pointHoverBackgroundColor: '#ffffff', pointHoverBorderColor: o.color, pointHoverBorderWidth: 2,
                segment: {
                    borderColor: c => { const y = c.p1.parsed.y; return y > 26.0 ? ZONE_HEX.crit : y >= 25.0 ? ZONE_HEX.warn : o.color; },
                    borderDash: c => (o.gapFn && o.gapFn(c.p0DataIndex, c.p1DataIndex)) ? [3, 4] : undefined
                }
            }]
        },
        options: {
            responsive: true, maintainAspectRatio: false,
            animation: o.animate === false ? false : { duration: 350, easing: 'easeOutCubic' },
            interaction: { mode: 'index', intersect: false },
            layout: { padding: { top: 6, right: 14, left: 0, bottom: 0 } },
            plugins: {
                legend: { display: false },
                tooltip: {
                    enabled: true, displayColors: false, cornerRadius: 8, padding: { x: 10, y: 8 },
                    backgroundColor: 'rgba(6,10,18,.94)', borderColor: 'rgba(140,180,255,.28)', borderWidth: 1,
                    titleColor: '#94a3b8', titleFont: { size: big ? 11 : 10, weight: '600' },
                    bodyColor: '#ffffff', bodyFont: { size: big ? 14 : 13, weight: '800' },
                    callbacks: {
                        title: items => o.titles ? o.titles(items[0].dataIndex) : items[0].label,
                        label: item => `${Number(item.parsed.y).toFixed(1)} °C`,
                        labelTextColor: item => ZONE_TIP[zoneOf(Number(item.parsed.y))],
                        afterLabel: item => ZONE_NAME[zoneOf(Number(item.parsed.y))]
                    }
                }
            },
            scales: {
                x: {
                    grid: { display: false }, border: { display: false },
                    ticks: {
                        color: themeTick(), font: { size: fs }, maxRotation: 0, autoSkip: true, maxTicksLimit: big ? 10 : 5,
                        callback(v) { const s = this.getLabelForValue(v) || ''; return o.tickFmt ? o.tickFmt(s) : s; }
                    }
                },
                y: {
                    position: 'left', grid: { color: themeGrid() }, border: { display: false },
                    ticks: { color: themeTick(), font: { size: fs }, maxTicksLimit: 5, padding: 6, includeBounds: false, callback: v => Number(v).toFixed(1) },
                    afterDataLimits: fitThermalAxis
                }
            }
        }
    };
}

const CHART_MAX_POINTS = 90;
const CHART_MIN_GAP_MS = 3000;
const CHART_MAX_AGE_MS = 30 * 60 * 1000;
const CHART_GAP_MS = 120000;
const chartMeta = {
    '61': { canvas: 'chart1', color: '#EC4899' },
    '77': { canvas: 'chart77', color: '#8B5CF6' },
    '139': { canvas: 'chart2', color: '#D946EF' }
};
const chartPts = {}, charts = {};

function loadChartPoints(rack) {
    try {
        const a = JSON.parse(localStorage.getItem('chartPts' + rack));
        if (Array.isArray(a)) {
            const minTs = Date.now() - CHART_MAX_AGE_MS;
            return a.filter(p => p && Number.isFinite(p.t) && Number.isFinite(p.ts) && p.ts > minTs).slice(-CHART_MAX_POINTS);
        }
    } catch (e) {}
    return [];
}
function persistChartPoints(rack) {
    try { localStorage.setItem('chartPts' + rack, JSON.stringify(chartPts[rack])); } catch (e) {}
}
function buildThermalChart(rack) {
    const m = chartMeta[rack];
    const pts = chartPts[rack] = loadChartPoints(rack);
    const chart = new Chart(document.getElementById(m.canvas), makeThermalConfig({
        labels: pts.map(p => clockStr(p.ts)),
        data: pts.map(p => p.t),
        color: m.color,
        plugins: [livePulsePlugin],
        gapFn: (i0, i1) => pts[i0] && pts[i1] && (pts[i1].ts - pts[i0].ts) > CHART_GAP_MS,
        titles: i => pts[i] ? formatTimestamp(pts[i].ts) : '',
        tickFmt: s => (pts.length > 1 && pts[pts.length - 1].ts - pts[0].ts >= 600000) ? s.slice(0, 5) : s
    }));
    charts[rack] = chart;
    updateChartStats(rack);
    return chart;
}
function pushChartPoint(rack, t) {
    const pts = chartPts[rack], ch = charts[rack];
    if (!pts || !ch || !isValidRecordTemp(t)) return;
    const now = Date.now(), last = pts[pts.length - 1];
    if (last && last.t === t && now - last.ts < CHART_MIN_GAP_MS) return;
    pts.push({ t, ts: now });
    ch.data.datasets[0].data.push(t);
    ch.data.labels.push(clockStr(now));
    while (pts.length > CHART_MAX_POINTS) { pts.shift(); ch.data.datasets[0].data.shift(); ch.data.labels.shift(); }
    ch.update();
    updateChartStats(rack);
    persistChartPoints(rack);
}
function updateChartStats(rack) {
    const pts = chartPts[rack]; if (!pts || !pts.length) return;
    const $ = id => document.getElementById(id);
    const set = (k, txt, color) => { const e = $(`st-${k}-${rack}`); if (e) { e.textContent = txt; e.style.color = color || ''; } };
    const v = pts.map(p => p.t), now = v[v.length - 1];
    const avg = v.reduce((a, b) => a + b, 0) / v.length, lo = Math.min(...v), hi = Math.max(...v);
    const z = zoneOf(now), d = Number((now - v[0]).toFixed(1));
    set('now', now.toFixed(1) + '°C', ZONE_TXT[z]);
    set('trend', d > 0 ? `▲ +${d.toFixed(1)}` : d < 0 ? `▼ ${d.toFixed(1)}` : '● 0.0',
        d > 0 ? 'var(--accent-orange)' : d < 0 ? 'var(--accent-blue)' : 'var(--text-dim)');
    set('avg', avg.toFixed(1) + '°C');
    set('range', `${lo.toFixed(1)}–${hi.toFixed(1)}`);
    const dot = $(`dot-${rack}`); if (dot) { dot.style.background = ZONE_HEX[z]; dot.style.color = ZONE_HEX[z]; }
    const w = $(`win-${rack}`); if (w) w.textContent = `WINDOW ${fmtSpan(pts[pts.length - 1].ts - pts[0].ts)} · ${pts.length} PTS`;
}
function setChartOnline(rack, online) {
    const el = document.getElementById('chartcard-' + rack);
    if (el) el.classList.toggle('is-offline', !online);
    const dot = document.getElementById('dot-' + rack);
    if (dot && !online) { dot.style.background = '#94A3B8'; dot.style.color = '#94A3B8'; }
}
RACK_IDS.forEach(id => buildThermalChart(id));

function buildModalChart(labels, data, color, isFullMonth, titleFn) {
    return new Chart(document.getElementById('modalViewChart').getContext('2d'), makeThermalConfig({
        labels, data, color, big: true, animate: false, titles: titleFn,
        pointRadius: (isFullMonth || data.length > 150) ? 0 : 2,
        plugins: [pluginBackground]
    }));
}
function renderModalStats(data) {
    const el = document.getElementById('modalStats'); if (!el) return;
    let lo = Infinity, hi = -Infinity, sum = 0;
    data.forEach(v => { if (v < lo) lo = v; if (v > hi) hi = v; sum += v; });
    const box = (k, v, c) => `<div class="stat"><span class="stat-k">${k}</span><span class="stat-v"${c ? ` style="color:${c}"` : ''}>${v}</span></div>`;
    el.innerHTML = box('MIN', lo.toFixed(1) + '°C', ZONE_TXT[zoneOf(lo)]) + box('MAX', hi.toFixed(1) + '°C', ZONE_TXT[zoneOf(hi)])
        + box('AVG', (sum / data.length).toFixed(1) + '°C') + box('SAMPLES', data.length.toLocaleString());
}

let pipMode = 'WHITE';
let pipOrientation = 'HORIZONTAL';
try { const saved = localStorage.getItem('pipMode'); if (saved === 'BLACK' || saved === 'WHITE') pipMode = saved; } catch(e) {}
let pipWindow = null;
let pipClockInterval = null;

const PIP_INITIAL_SIZE = {
    HORIZONTAL: { w: 220, h: 56 },
    VERTICAL:   { w: 200, h: 130 }
};
const PIP_MIN_SIZE = {
    HORIZONTAL: { w: 180, h: 44 },
    VERTICAL:   { w: 150, h: 90 }
};
const PIP_LAYOUT = {
    HORIZONTAL: { labelRatio: 0.5, labelMax: 0.5,  gap: 0.35, padX: 0.30, padTop: 0.06, padBottom: 0.18, spread: 10.5 },
    VERTICAL:   { labelRatio: 0.6, labelMax: 0.75, gap: 0.20, padX: 0.35, padTop: 0.06, padBottom: 0.18, spread: 4.6 }
};
const PIP_HEAD_RATIO = 0.34;
const PIP_HEAD_MIN = 9;
const PIP_OPBAR_MAX = 18;

function applyPipMode() {
    if (!pipWindow || pipWindow.closed) return;
    const doc = pipWindow.document, root = doc.documentElement, body = doc.body;
    if (!root || !body) return;
    if (pipMode === 'BLACK') {
        root.style.cssText = 'background:#050a10 !important; color-scheme:dark;';
        body.style.cssText = 'background:#050a10 !important; background-color:#050a10 !important; background-image:none !important; backdrop-filter:none !important; -webkit-backdrop-filter:none !important;';
        body.classList.remove('mode-white'); body.classList.add('mode-black');
    } else {
        root.style.cssText = 'background:#ffffff !important; color-scheme:light;';
        body.style.cssText = 'background:#ffffff !important; background-color:#ffffff !important; background-image:none !important; backdrop-filter:none !important; -webkit-backdrop-filter:none !important;';
        body.classList.remove('mode-black'); body.classList.add('mode-white');
    }
    const btnW = doc.getElementById('pip-btn-white'), btnB = doc.getElementById('pip-btn-black');
    if (btnW) btnW.classList.toggle('active', pipMode === 'WHITE');
    if (btnB) btnB.classList.toggle('active', pipMode === 'BLACK');
    try { localStorage.setItem('pipMode', pipMode); } catch(e) {}
}
function setPipMode(mode) { pipMode = mode; applyPipMode(); }

function fitPipContent() {
    if (!pipWindow || pipWindow.closed) return;
    try {
        const doc = pipWindow.document;
        const box = doc.getElementById('pip-content');
        const head = doc.getElementById('pip-head');
        const strip = doc.getElementById('rack-strip');
        const title = doc.getElementById('pip-title');
        if (!box || !head || !strip || !title) return;
        const items = Array.from(strip.querySelectorAll('.rack-item'));
        const W = pipWindow.innerWidth, H = pipWindow.innerHeight;
        if (!items.length || !W || !H) return;

        const horiz = pipOrientation === 'HORIZONTAL';
        const L = PIP_LAYOUT[pipOrientation];
        const n = items.length;
        const set = (k, v) => box.style.setProperty(k, String(v));

        set('--lr', L.labelRatio); set('--gap', L.gap); set('--padx', L.padX);
        set('--pt', L.padTop); set('--pb', L.padBottom); set('--spread', L.spread);

        const fitHead = (u) => {
            let hf = Math.max(PIP_HEAD_MIN, u * PIP_HEAD_RATIO);
            set('--hf', hf.toFixed(2) + 'px');
            const gapW = 0.25 * u;
            const availW = W - 2 * 0.12 * u - 2;
            const totalW = title.getBoundingClientRect().width;
            if (totalW > availW && totalW > gapW) {
                hf = Math.max(4, hf * (availW - gapW) / (totalW - gapW));
                set('--hf', hf.toFixed(2) + 'px');
            }
        };

        const measure = (u) => {
            set('--u', u.toFixed(2) + 'px');
            fitHead(u);
            const headH = head.getBoundingClientRect().height;
            let sumW = 0, maxW = 0, sumH = 0, maxH = 0;
            items.forEach(el => {
                const r = el.getBoundingClientRect();
                sumW += r.width; sumH += r.height;
                if (r.width > maxW) maxW = r.width;
                if (r.height > maxH) maxH = r.height;
            });
            return {
                needW: (horiz ? sumW + (n - 1) * L.gap * u : maxW) + 2 * L.padX * u,
                needH: headH + (horiz ? maxH : sumH + (n - 1) * L.gap * u) + (L.padTop + L.padBottom) * u
            };
        };

        let u = parseFloat(box.style.getPropertyValue('--u')) || Math.min(W / 9, H / 2);
        if (!(u > 0)) u = 20;
        let m = measure(u);
        for (let i = 0; i < 8; i++) {
            const r = Math.min(W / m.needW, H / m.needH);
            if (!isFinite(r) || r <= 0 || Math.abs(r - 1) < 0.004) break;
            u = Math.max(6, u * r);
            m = measure(u);
        }
        const rEnd = Math.min(W / m.needW, H / m.needH);
        if (isFinite(rEnd) && rEnd > 0 && rEnd < 1) { u = Math.max(6, u * rEnd); m = measure(u); }

        if (!horiz && L.labelMax > L.labelRatio) {
            const spare = W * 0.98 - m.needW;
            const labelW = Math.max(...items.map(el => el.querySelector('.rack-label').getBoundingClientRect().width));
            if (spare > 2 && labelW > 0) {
                const lr = Math.min(L.labelMax, L.labelRatio * (1 + spare / labelW));
                if (lr > L.labelRatio + 0.005) {
                    set('--lr', lr.toFixed(3));
                    const m2 = measure(u);
                    if (m2.needW > W * 1.002 || m2.needH > H * 1.002) { set('--lr', L.labelRatio); measure(u); }
                }
            }
        }

        fitPipOpBar(doc, W, H);
    } catch (err) {}
}

function fitPipOpBar(doc, W, H) {
    const bar = doc.getElementById('pip-op-bar'), grid = doc.getElementById('pip-op-grid');
    if (!bar || !grid) return;
    const key = W + 'x' + H;
    if (bar.dataset.fit === key) return;

    let ob = Math.min(PIP_OPBAR_MAX, Math.max(4, Math.min(W / 22, H / 7)));

    for (let i = 0; i < 4; i++) {
        bar.style.setProperty('--ob', ob.toFixed(2) + 'px');
        const gw = grid.getBoundingClientRect().width;
        const bh = bar.getBoundingClientRect().height;
        if (!gw || !bh) return;
        const k = Math.min((W * 0.94) / gw, (H * 0.94) / bh);
        if (k >= 1) break;
        ob = Math.max(4, ob * k);
    }
    bar.style.setProperty('--ob', ob.toFixed(2) + 'px');
    bar.dataset.fit = key;
}

let pipClamping = false, pipLastCheck = 0;
function enforcePipMinSize(e) {
    if (!pipWindow || pipWindow.closed) return;
    if (!e || e.type === 'resize') fitPipContent();
    if (pipClamping) return;
    const now = Date.now();
    if (e && e.type !== 'resize' && now - pipLastCheck < 120) return;
    pipLastCheck = now;

    const min = PIP_MIN_SIZE[pipOrientation];
    const iw = pipWindow.innerWidth, ih = pipWindow.innerHeight;
    const dw = iw < min.w ? min.w - iw : 0;
    const dh = ih < min.h ? min.h - ih : 0;
    if (!dw && !dh) return;

    pipClamping = true;
    try { pipWindow.resizeBy(dw, dh); } catch(err) {}
    setTimeout(() => {
        try {
            if (pipWindow && !pipWindow.closed && (pipWindow.innerWidth < min.w || pipWindow.innerHeight < min.h)) {
                pipWindow.resizeTo(
                    pipWindow.outerWidth + Math.max(0, min.w - pipWindow.innerWidth),
                    pipWindow.outerHeight + Math.max(0, min.h - pipWindow.innerHeight)
                );
            }
        } catch(err) {}
        pipClamping = false;
        fitPipContent();
    }, 100);
}

function applyPipOrientation() {
    if (!pipWindow || pipWindow.closed) return;
    const doc = pipWindow.document;
    const strip = doc.getElementById('rack-strip');
    if (strip) { strip.classList.toggle('horizontal', pipOrientation === 'HORIZONTAL'); strip.classList.toggle('vertical', pipOrientation === 'VERTICAL'); }
    fitPipContent();
    try { const s = PIP_INITIAL_SIZE[pipOrientation]; pipWindow.resizeTo(s.w, s.h); } catch(e) {}
    setTimeout(() => { fitPipContent(); enforcePipMinSize(); }, 80);
    const btnH = doc.getElementById('pip-btn-horizontal'), btnV = doc.getElementById('pip-btn-vertical');
    if (btnH) btnH.classList.toggle('active', pipOrientation === 'HORIZONTAL');
    if (btnV) btnV.classList.toggle('active', pipOrientation === 'VERTICAL');
}
function setPipOrientation(ori) { pipOrientation = ori; applyPipOrientation(); }

function notifyThermal(rackId, temp, status) {
    return; // notifikasi browser dimatikan atas permintaan; hapus baris ini untuk menyalakan lagi
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    if (!document.hidden && document.hasFocus()) return;
    try {
        const crit = (status === 'CRITICAL');
        const n = new Notification((crit ? '🔴 CRITICAL' : '⚠️ WARNING') + ' - RACK ' + rackId, {
            body: 'Temperature ' + temp.toFixed(1) + '°C',
            tag: 'thermal-' + rackId + '-' + status,
            requireInteraction: crit
        });
        n.onclick = () => { window.focus(); n.close(); };
    } catch(e) {}
}

function startPipClock() {
    if (pipClockInterval) { clearInterval(pipClockInterval); pipClockInterval = null; }
    const updateClock = () => {
        if (!pipWindow || pipWindow.closed) return;
        const el = pipWindow.document.getElementById('pip-clock');
        if (!el) return;
        const now = new Date();
        el.textContent = now.getHours().toString().padStart(2,'0') + ':' +
                         now.getMinutes().toString().padStart(2,'0') + ':' +
                         now.getSeconds().toString().padStart(2,'0');
    };
    updateClock();
    pipClockInterval = setInterval(updateClock, 1000);
}

async function togglePiPWidget() {
    if (pipWindow && !pipWindow.closed) {
        if (pipClockInterval) { clearInterval(pipClockInterval); pipClockInterval = null; }
        pipWindow.close();
        return;
    }
    if (!('documentPictureInPicture' in window)) {
        alert('⚠️ Floating Monitoring butuh Chrome / Edge / Brave versi 116+ di komputer (desktop).');
        return;
    }
    try {
        pipOrientation = 'HORIZONTAL';
        const initialSize = PIP_INITIAL_SIZE.HORIZONTAL;
        pipWindow = await documentPictureInPicture.requestWindow({ width: initialSize.w, height: initialSize.h });

        const style = pipWindow.document.createElement('style');
        style.textContent = `
            * { box-sizing: border-box; margin: 0; padding: 0; }
            html { background: #ffffff !important; }
            body { --pip-bg: rgba(255,255,255,0.96); background: #ffffff; color: #000; font-family: 'Segoe UI', sans-serif; overflow: hidden; width: 100vw; height: 100vh; margin: 0; padding: 0; position: relative; }
            body.mode-black { --pip-bg: rgba(5,10,16,0.96); }

            #pip-content {
                --u: 30px; --hf: 10px; --lr: .5; --gap: .35; --padx: .3; --pt: .06; --pb: .18; --spread: 10.5;
                position: absolute; top: 0; left: 0; right: 0; bottom: 0;
                display: flex; flex-direction: column;
            }

            .pip-head { position: relative; flex: 0 0 auto; display: flex; align-items: center; justify-content: center; padding: calc(var(--u) * .08) calc(var(--u) * .12) 0; min-width: 0; }
            .pip-title { flex: 0 0 auto; display: flex; align-items: baseline; justify-content: center; gap: calc(var(--u) * .25); width: max-content; font-size: var(--hf); color: #000000; letter-spacing: .04em; font-weight: 800; line-height: 1.15; white-space: nowrap; transition: opacity .2s ease; }
            .pip-title-text { flex: 0 0 auto; }
            .pip-clock { flex: 0 0 auto; font-variant-numeric: tabular-nums; color: #000000; font-weight: 900; letter-spacing: .04em; font-size: 1em; line-height: 1.15; }

            .pip-op-bar { --ob: 10px; position: absolute; top: 0; left: 0; right: 0; z-index: 5; display: flex; align-items: center; justify-content: center; padding: .5em .4em; font-size: var(--ob); background: var(--pip-bg); opacity: 0; pointer-events: none; transition: opacity .2s ease; }
            .pip-op-grid { display: grid; grid-template-columns: repeat(3, max-content); align-items: center; column-gap: .55em; row-gap: .45em; width: max-content; }
            body:hover .pip-title { opacity: 0; }
            body:hover .pip-op-bar { opacity: 1; pointer-events: auto; }
            .pip-op-ico { color: #475569; font-weight: 800; font-size: 1em; line-height: 1.15; letter-spacing: .06em; text-align: right; white-space: nowrap; }
            .pip-mode-btn { font-family: inherit; font-size: 1em; font-weight: 900; line-height: 1.15; letter-spacing: .06em; padding: .36em .8em; border-radius: .45em; border: 1px solid #cbd5e1; background: #f1f5f9; color: #0f172a; cursor: pointer; transition: all .15s ease; display: inline-flex; align-items: center; justify-content: center; gap: .4em; white-space: nowrap; }
            .pip-mode-btn:hover { background: #e2e8f0; border-color: #94a3b8; }
            .pip-mode-btn.active { background: #0284c7; color: #ffffff; border-color: #0369a1; }
            .pip-mode-btn .dot-preview { display: inline-block; flex: 0 0 auto; width: .8em; height: .8em; border-radius: 50%; border: 1px solid #94a3b8; background: #fff; }
            .pip-mode-btn .dot-preview.dark { background: #050a10; }

            .rack-strip { flex: 1 1 auto; min-height: 0; display: flex; gap: calc(var(--u) * var(--gap)); padding: calc(var(--u) * var(--pt)) calc(var(--u) * var(--padx)) calc(var(--u) * var(--pb)); }
            .rack-item { flex: 0 0 auto; display: flex; align-items: center; white-space: nowrap; }

            .rack-strip.horizontal { flex-direction: row; align-items: center; justify-content: space-evenly; width: 100%; max-width: calc(var(--u) * var(--spread)); margin: 0 auto; }
            .rack-strip.horizontal .rack-item { flex-direction: column; gap: calc(var(--u) * .03); }

            .rack-strip.vertical { flex-direction: column; align-items: center; justify-content: space-evenly; max-height: calc(var(--u) * var(--spread)); margin: auto 0; }
            .rack-strip.vertical .rack-item { flex-direction: row; gap: calc(var(--u) * .45); }
            .rack-strip.vertical .rl-num { min-width: 1.8em; text-align: left; }

            .rack-label { display: inline-flex; align-items: baseline; gap: .28em; font-size: calc(var(--u) * var(--lr)); line-height: 1.05; font-weight: 800; color: #000000; letter-spacing: .03em; }
            .rack-temp { display: flex; align-items: center; justify-content: center; height: calc(var(--u) * .9); min-width: calc(var(--u) * 2.5); font-size: var(--u); line-height: 1; font-weight: 800; letter-spacing: -.02em; font-variant-numeric: tabular-nums; transition: color .3s; }
            .rack-strip.vertical .rack-temp { justify-content: flex-end; }

            .ok   { color: #059669; }
            .warn { color: #d97706; }
            .crit { color: #dc2626; animation: pipBlink 1s ease-in-out infinite; }
            .cool { color: #0284c7; }
            .rack-temp.off { color: #64748b; font-size: calc(var(--u) * .6); letter-spacing: .05em; }
            @keyframes pipBlink { 0%,100% { opacity: 1; } 50% { opacity: 0.5; } }

            body.mode-black { background: #050a10 !important; }
            body.mode-black .pip-title { color: #ffffff; text-shadow: 0 0 2px #000, 0 0 4px #000; }
            body.mode-black .pip-clock { color: #ffffff; text-shadow: 0 0 2px #000, 0 0 4px #000, 0 0 8px #000, 0 0 14px rgba(255,255,255,0.6); }
            body.mode-black .rack-label { color: #f1f5f9; text-shadow: 0 0 2px #000, 0 0 3px #000; }
            body.mode-black .rack-temp { color: #e2e8f0; }
            body.mode-black .pip-op-ico { color: #7dd3fc; text-shadow: 0 0 2px #000; }
            body.mode-black .pip-mode-btn { background: rgba(0,0,0,0.55); color: #fff; border-color: rgba(255,255,255,0.5); text-shadow: 0 0 2px #000; }
            body.mode-black .pip-mode-btn:hover { background: rgba(56,189,248,0.85); color: #000; border-color: #38bdf8; text-shadow: none; }
            body.mode-black .pip-mode-btn.active { background: #38bdf8; color: #000; border-color: #fff; text-shadow: none; }
            body.mode-black .pip-mode-btn .dot-preview { border-color: rgba(255,255,255,0.7); }
            body.mode-black .rack-temp.ok { color: #34d399; text-shadow: 0 0 2px #000, 0 0 6px #000, 0 0 14px rgba(16,185,129,0.6); }
            body.mode-black .rack-temp.warn { color: #fbbf24; text-shadow: 0 0 2px #000, 0 0 6px #000, 0 0 16px rgba(245,158,11,0.7); }
            body.mode-black .rack-temp.crit { color: #f87171; text-shadow: 0 0 2px #000, 0 0 6px #000, 0 0 20px rgba(239,68,68,0.9); }
            body.mode-black .rack-temp.cool { color: #7dd3fc; text-shadow: 0 0 2px #000, 0 0 6px #000, 0 0 14px rgba(56,189,248,0.6); }
            body.mode-black .rack-temp.off { color: #e2e8f0; text-shadow: 0 0 2px #000, 0 0 6px #000; }

            body.alarm-warn { box-shadow: inset 0 0 0 3px rgba(245,158,11,0.95); }
            body.alarm-crit { animation: pipAlarm .8s ease-in-out infinite; }
            @keyframes pipAlarm { 0%,100% { box-shadow: inset 0 0 0 3px rgba(239,68,68,1), inset 0 0 22px rgba(239,68,68,0.6); } 50% { box-shadow: inset 0 0 0 3px rgba(239,68,68,0.3), inset 0 0 6px rgba(239,68,68,0.2); } }
        `;
        pipWindow.document.head.appendChild(style);
        pipWindow.document.title = 'DC-SDI Monitor';
        pipWindow.document.body.innerHTML = `
            <div id="pip-content">
                <div class="pip-head" id="pip-head">
                    <span class="pip-title" id="pip-title"><span class="pip-title-text">DC-SDI · LIVE THERMAL TELEMETRY</span><span class="pip-clock" id="pip-clock">--:--:--</span></span>
                </div>
                <div class="rack-strip horizontal" id="rack-strip">
                    <div class="rack-item"><span class="rack-label"><span class="rl-word">RACK</span><span class="rl-num">61</span></span><span class="rack-temp" id="pip-t61">--</span></div>
                    <div class="rack-item"><span class="rack-label"><span class="rl-word">RACK</span><span class="rl-num">77</span></span><span class="rack-temp" id="pip-t77">--</span></div>
                    <div class="rack-item"><span class="rack-label"><span class="rl-word">RACK</span><span class="rl-num">139</span></span><span class="rack-temp" id="pip-t139">--</span></div>
                </div>
                <div class="pip-op-bar" id="pip-op-bar" title="Atur tampilan widget">
                    <div class="pip-op-grid" id="pip-op-grid">
                        <span class="pip-op-ico">COLOR:</span>
                        <button id="pip-btn-black" class="pip-mode-btn" title="Solid black"><span class="dot-preview dark"></span> BLACK</button>
                        <button id="pip-btn-white" class="pip-mode-btn" title="Solid white"><span class="dot-preview"></span> WHITE</button>
                        <span class="pip-op-ico">ORIENTASI:</span>
                        <button id="pip-btn-horizontal" class="pip-mode-btn" title="Memanjang ke samping">➡ HORIZ</button>
                        <button id="pip-btn-vertical" class="pip-mode-btn" title="Menumpuk ke bawah">⬇ VERT</button>
                    </div>
                </div>
            </div>
        `;
        pipWindow.document.getElementById('pip-btn-white').addEventListener('click', () => setPipMode('WHITE'));
        pipWindow.document.getElementById('pip-btn-black').addEventListener('click', () => setPipMode('BLACK'));
        pipWindow.document.getElementById('pip-btn-horizontal').addEventListener('click', () => setPipOrientation('HORIZONTAL'));
        pipWindow.document.getElementById('pip-btn-vertical').addEventListener('click', () => setPipOrientation('VERTICAL'));

        startPipClock();

        ['resize','mousemove','pointerdown','pointerup'].forEach(ev => pipWindow.addEventListener(ev, enforcePipMinSize));
        pipWindow.addEventListener('pagehide', () => {
            document.dispatchEvent(new CustomEvent('dcsdi-overlay', { detail: false }));
            if (pipClockInterval) { clearInterval(pipClockInterval); pipClockInterval = null; }
            pipWindow = null;
            const s = document.getElementById('pipStatusText');
            if (s) { s.innerText = 'OFF'; s.style.color = 'var(--text-dim)'; }
            const btn = document.getElementById('pipToggleBtn');
            if (btn) { btn.style.borderColor = 'rgba(56,189,248,0.3)'; btn.style.borderTopColor = 'rgba(56,189,248,0.5)'; }
            const icon = document.getElementById('pipIcon');
            if (icon) icon.style.color = 'var(--accent-blue)';
        });
        const s = document.getElementById('pipStatusText');
        if (s) { s.innerText = 'ON'; s.style.color = 'var(--accent-green)'; }
        document.dispatchEvent(new CustomEvent('dcsdi-overlay', { detail: true }));
        const btn = document.getElementById('pipToggleBtn');
        if (btn) { btn.style.borderColor = 'rgba(16,185,129,0.5)'; btn.style.borderTopColor = 'rgba(16,185,129,0.8)'; }
        const icon = document.getElementById('pipIcon');
        if (icon) icon.style.color = 'var(--accent-green)';

        if (false) { // izin notifikasi tidak diminta lagi
            try { Notification.requestPermission(); } catch(e) {}
        }
        applyPipMode();
        applyPipOrientation();
        syncPiPWidget();
    } catch(e) { console.error('PiP error:', e); alert('Could not open the floating monitor: ' + e.message); }
}

function syncPiPWidget() {
    if (!pipWindow || pipWindow.closed) return;
    const now = Date.now();
    const racks = [
        { valId:'val1',  tempId:'pip-t61',  last: lastUpdateR61  },
        { valId:'val77', tempId:'pip-t77',  last: lastUpdateR77  },
        { valId:'val2',  tempId:'pip-t139', last: lastUpdateR139 }
    ];
    let worst = 0;
    racks.forEach(r => {
        const val = document.getElementById(r.valId)?.innerText || '--';
        const tempEl = pipWindow.document.getElementById(r.tempId);
        if (!tempEl) return;
        const t = parseFloat(val);
        if (r.last === 0 || isNaN(t)) { tempEl.innerText = '--'; tempEl.className = 'rack-temp'; return; }
        if ((now - r.last) >= OFFLINE_TIMEOUT) { tempEl.innerText = 'OFF'; tempEl.className = 'rack-temp off'; return; }
        tempEl.innerText = t.toFixed(1) + '°';
        let cls = 'ok';
        if (t < 17.0) cls = 'cool';
        else if (t < 25.0) cls = 'ok';
        else if (t <= 26.0) { cls = 'warn'; worst = Math.max(worst, 1); }
        else { cls = 'crit'; worst = Math.max(worst, 2); }
        tempEl.className = 'rack-temp ' + cls;
    });
    const body = pipWindow.document.body;
    body.classList.toggle('alarm-crit', worst === 2);
    body.classList.toggle('alarm-warn', worst === 1);
    fitPipContent();
}

function updateTabTitle() {
    const now = Date.now();
    const online61  = (now - lastUpdateR61)  < OFFLINE_TIMEOUT;
    const online77  = (now - lastUpdateR77)  < OFFLINE_TIMEOUT;
    const online139 = (now - lastUpdateR139) < OFFLINE_TIMEOUT;
    const onlineCount = [online61, online77, online139].filter(Boolean).length;
    let titleText;
    if (onlineCount === 0) titleText = `❗ DC-SDI`;
    else if (onlineCount < 3) {
        const off = [];
        if (!online61) off.push('❶');
        if (!online77) off.push('❷');
        if (!online139) off.push('❸');
        titleText = `${off.join(' ')} DC-SDI`;
    } else titleText = `🟢 DC-SDI`;
    document.title = titleText;
}

function openModal(rack) {
    targetRackExport = rack;
    document.getElementById('modalTargetRack').innerText = rack.toUpperCase().replace('_',' ');
    document.getElementById('viewBulan').style.display = 'block';
    document.getElementById('viewHari').style.display = 'none';
    document.getElementById('monthModal').style.display = 'flex';
}
function closeModal() { document.getElementById('monthModal').style.display = 'none'; }
function selectMonth(monthNum, monthName) {
    currentSelectedMonthNum = monthNum;
    document.getElementById('labelBulanTerpilih').innerText = `${monthName} ${currentSelectedYear}`;
    document.getElementById('viewBulan').style.display = 'none';
    document.getElementById('viewHari').style.display = 'block';
    const daysInMonth = new Date(currentSelectedYear, parseInt(monthNum), 0).getDate();
    const dayNames = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
    let html = "";
    for (let i = 1; i <= daysInMonth; i++) {
        const dayStr = i.toString().padStart(2,'0');
        const dName = dayNames[new Date(`${currentSelectedYear}-${monthNum}-${dayStr}`).getDay()];
        html += `<button class="btn-day" onclick="executeDownloadDailyNum('${dayStr}', this)"><span class="d-num">${i}</span><span class="d-name">${dName}</span></button>`;
    }
    document.getElementById('csvDayGridUI').innerHTML = html;
}
function backToBulan() { document.getElementById('viewHari').style.display = 'none'; document.getElementById('viewBulan').style.display = 'block'; }
function tarikDataFirebase(prefixKeyword, fileNameSuffix, btn) {
    const originalHTML = btn.innerHTML;
    btn.innerHTML = 'Loading...'; btn.disabled = true;
    const restore = () => { btn.innerHTML = originalHTML; btn.disabled = false; };
    db.ref('history_suhu/' + targetRackExport).orderByKey().startAt(prefixKeyword).endAt(prefixKeyword + '\uf8ff').once('value').then(snap => {
        restore();
        if (!snap.exists()) { alert(`No history data is available for this rack yet.`); return; }
        let csv = "Hari, Tanggal, Jam, Suhu, Kelembaban\n"; let hasData = false;
        snap.forEach(c => {
            const fullKey = c.key;
            if (fullKey.startsWith(prefixKeyword)) {
                hasData = true;
                let datePart = "-", timePart = fullKey;
                if (fullKey.includes('_')) { const p = fullKey.split('_'); datePart = p[0]; timePart = p[1].replace('-',':'); }
                else if (fullKey.includes(' ')) { const p = fullKey.split(' '); datePart = p[0]; timePart = p[1]; }
                let hariStr = "";
                if (datePart !== "-") {
                    const d = new Date(datePart);
                    if (!isNaN(d)) { const hArr = ['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu']; hariStr = hArr[d.getDay()] + ", "; }
                }
                const t = c.val().suhu ? c.val().suhu.toString() : "0.000";
                const h = c.val().kelembaban || "0";
                csv += `"${hariStr}${datePart}", ${timePart}, ${t}, ${h}\n`;
            }
        });
        if (!hasData) { alert(`No data found for period: ${prefixKeyword}`); return; }
        const blob = new Blob(["\ufeff" + csv], { type: 'text/csv;charset=utf-8;' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a'); a.href = url; a.download = `Log_${targetRackExport}_${fileNameSuffix}.csv`;
        a.click(); window.URL.revokeObjectURL(url); closeModal();
    }).catch(err => { restore(); alert('Failed to fetch data: ' + err.message); });
}
function executeDownloadMonthFull(btn) { tarikDataFirebase(`${currentSelectedYear}-${currentSelectedMonthNum}`, `Bulan_${currentSelectedYear}-${currentSelectedMonthNum}`, btn); }
function executeDownloadDailyNum(dayStr, btn) { tarikDataFirebase(`${currentSelectedYear}-${currentSelectedMonthNum}-${dayStr}`, `Tanggal_${currentSelectedYear}-${currentSelectedMonthNum}-${dayStr}`, btn); }

let currentGraphFilename = "";
function wibDayKey(ts){ return new Date((ts||Date.now())+7*3600000).toISOString().slice(0,10); }
// Grafik harian kartu membaca history_suhu (sumber thermal trend).
// Tidak ada lagi penulisan riwayat_kartu; cleanupCardHist hanya membersihkan sisa data lama.
function cleanupCardHist(){
  const today=wibDayKey();
  db.ref('riwayat_kartu').once('value').then(function(snap){
    const all=snap.val()||{};
    Object.keys(all).forEach(function(rk){
      Object.keys(all[rk]||{}).forEach(function(dk){ if(dk!==today) db.ref('riwayat_kartu/'+rk+'/'+dk).remove(); });
    });
  }).catch(function(){});
}
let cardHistDay=wibDayKey();
cleanupCardHist();
setInterval(function(){ const k=wibDayKey(); if(k!==cardHistDay){ cardHistDay=k; cleanupCardHist(); } }, 30000);
window.__cardHistChart=null;
function openCardHist(id){
  const day=wibDayKey();
  const info=document.getElementById('cardHistDay'), empty=document.getElementById('cardHistEmpty');
  document.getElementById('cardHistTitle').innerText='Riwayat suhu hari ini · RACK '+id;
  info.innerText='Tanggal '+day+' (WIB) · memuat…';
  empty.style.display='none';
  document.getElementById('cardHistModal').style.display='flex';
  if(typeof db==='undefined' || typeof Chart==='undefined'){
    info.innerText='Tanggal '+day+' (WIB)';
    empty.innerText='Firebase atau grafik belum termuat. Periksa koneksi internet lalu buka ulang halaman.';
    empty.style.display='block'; return;
  }
  /* sumber sama dengan thermal trend: history_suhu/rack_<id>, dibatasi tanggal hari ini (WIB) */
  db.ref('history_suhu/rack_'+id).orderByKey().startAt(day).endAt(day+'').once('value').then(function(snap){
    /* 1 titik per jam: bacaan pertama di setiap jam; baris status memakai bacaan terakhir */
    const byHour={}, hourOrder=[], detail={}; let lastHM=null, lastT=null;
    snap.forEach(function(child){
      const p=parseHistoryKey(child.key); if(!p) return;
      const raw=child.val(); const t=Number(raw!==null && typeof raw==='object' ? raw.suhu : raw);
      if(!isValidRecordTemp(t)) return;
      const hm=p.stamp.slice(0,5), hh=hm.slice(0,2);
      lastHM=hm; lastT=t;
      if(!(hh in byHour)){ hourOrder.push(hh); byHour[hh]=t; detail[hh]=[]; }
      detail[hh].push({stamp:p.stamp, t:t}); /* semua bacaan di jam itu, untuk rincian saat grafik disentuh */
    });
    window.__cardHistDetail=detail; window.__cardHistHours=hourOrder; window.__cardHistSel=null;
    const dBox=document.getElementById('cardHistDetail');
    if(dBox) dBox.textContent='Sentuh atau arahkan kursor ke titik grafik untuk melihat rincian per menit dan per detik.';
    const labels=hourOrder.map(function(hh){ return hh+':00'; });
    const data=hourOrder.map(function(hh){ return byHour[hh]; });
    const n=data.length;
    info.innerText='Tanggal '+day+' (WIB) · '+n+' titik'+(lastHM ? ' · terakhir '+lastHM+' · '+lastT.toFixed(1)+' °C' : '');
    if(window.__cardHistChart) window.__cardHistChart.destroy();
    window.__cardHistChart=new Chart(document.getElementById('cardHistChart').getContext('2d'), {type:'line',
      data:{labels:labels, datasets:[{label:'Suhu (°C)', data:data, borderColor:'#0EA5E9', backgroundColor:'rgba(14,165,233,.12)', fill:true, tension:.25, pointRadius: n<60 ? 3 : 0, pointBackgroundColor:'#0EA5E9', borderWidth:2}]},
      options:{responsive:true, maintainAspectRatio:false, animation:false, interaction:{mode:'index', intersect:false},
        onHover:function(e, els){ if(els && els.length) showHourDetail(els[0].index); },
        onClick:function(e, els){ if(els && els.length) showHourDetail(els[0].index); },
        plugins:{legend:{display:false}}, scales:{x:{ticks:{maxTicksLimit:8}}, y:{title:{display:true, text:'°C'}}}}});
    empty.innerText='Belum ada data suhu hari ini. Grafik ini mengambil data thermal trend mulai 00:00 WIB.';
    empty.style.display = n ? 'none' : 'block';
  }).catch(function(err){
    info.innerText='Tanggal '+day+' (WIB)';
    empty.innerText='Gagal memuat riwayat: '+((err&&err.message)||err);
    empty.style.display='block';
  });
}
function showHourDetail(idx){
  const box=document.getElementById('cardHistDetail'); if(!box) return;
  if(window.__cardHistSel===idx) return; window.__cardHistSel=idx;
  const hh=(window.__cardHistHours||[])[idx];
  const list=(hh!==undefined && window.__cardHistDetail) ? window.__cardHistDetail[hh] : null;
  if(!list || !list.length){ box.textContent='Tidak ada bacaan pada titik ini.'; return; }
  box.textContent='Rincian jam '+hh+':00 WIB · '+list.length+' bacaan\n'+list.map(function(x){ return x.stamp+'   '+x.t.toFixed(2)+' °C'; }).join('\n');
  box.scrollTop=0;
}
function closeCardHist(){ document.getElementById('cardHistModal').style.display='none'; }
function openGraphModal(rack) {
    targetRackGraph = rack;
    document.getElementById('graphModalTargetRack').innerText = rack.toUpperCase().replace('_',' ');
    document.getElementById('graphSelectionArea').style.display = 'block';
    document.getElementById('graphViewerArea').style.display = 'none';
    document.getElementById('graphViewBulan').style.display = 'block';
    document.getElementById('graphViewHari').style.display = 'none';
    document.getElementById('graphModal').style.display = 'flex';
}
function closeGraphModal() { document.getElementById('graphModal').style.display = 'none'; }
function selectGraphMonth(monthNum, monthName) {
    currentSelectedMonthNum = monthNum;
    document.getElementById('graphLabelBulanTerpilih').innerText = `${monthName} ${currentSelectedYear}`;
    document.getElementById('graphViewBulan').style.display = 'none';
    document.getElementById('graphViewHari').style.display = 'block';
    const daysInMonth = new Date(currentSelectedYear, parseInt(monthNum), 0).getDate();
    const dayNames = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
    let html = "";
    for (let i = 1; i <= daysInMonth; i++) {
        const dayStr = i.toString().padStart(2,'0');
        const dName = dayNames[new Date(`${currentSelectedYear}-${monthNum}-${dayStr}`).getDay()];
        html += `<button class="btn-day" onclick="renderGraphData('${dayStr}')"><span class="d-num">${i}</span><span class="d-name">${dName}</span></button>`;
    }
    document.getElementById('graphDayGridUI').innerHTML = html;
}
function backToGraphBulan() { document.getElementById('graphViewHari').style.display = 'none'; document.getElementById('graphViewBulan').style.display = 'block'; }
function backToGraphSelection() { document.getElementById('graphViewerArea').style.display = 'none'; document.getElementById('graphSelectionArea').style.display = 'block'; }
function renderGraphData(dayStr) {
    let prefix = "", isFullMonth = false, namaFileDate = "";
    if (dayStr === "FULL") { prefix = `${currentSelectedYear}-${currentSelectedMonthNum}`; namaFileDate = `Bulan_${prefix}`; isFullMonth = true; }
    else { prefix = `${currentSelectedYear}-${currentSelectedMonthNum}-${dayStr}`; namaFileDate = `Tanggal_${prefix}`; }
    document.getElementById('graphLoadingMsg').style.display = 'block';
    db.ref('history_suhu/' + targetRackGraph).orderByKey().startAt(prefix).endAt(prefix + '\uf8ff').once('value').then(snap => {
        if (!snap.exists()) { alert("No history data found."); document.getElementById('graphLoadingMsg').style.display = 'none'; return; }
        const labelsTime = [], dataTemp = [];
        snap.forEach(c => {
            const fullKey = c.key;
            if (fullKey.startsWith(prefix)) {
                let timePart = fullKey;
                if (fullKey.includes('_')) {
                    if (isFullMonth) {
                        const p = fullKey.split('_');
                        const dPart = p[0].split('-')[2];
                        const tPart = p[1].replace('-',':').substring(0,5);
                        timePart = `${dPart} ${tPart}`;
                    } else { timePart = fullKey.split('_')[1].replace('-',':'); }
                }
                const tv = Number(c.val().suhu); if (!isValidRecordTemp(tv)) return; labelsTime.push(timePart); dataTemp.push(tv);
            }
        });
        if (labelsTime.length === 0) { alert(`No data stored for period: ${prefix}`); document.getElementById('graphLoadingMsg').style.display = 'none'; return; }
        document.getElementById('graphSelectionArea').style.display = 'none';
        document.getElementById('graphViewerArea').style.display = 'block';
        window.__gPrefix = prefix; document.getElementById('graphViewerTitle').innerText = `TEMPERATURE DATA · ${isFullMonth ? currentSelectedYear + '-' + currentSelectedMonthNum : prefix}`;
        currentGraphFilename = `Grafik_Suhu_${targetRackGraph}_${namaFileDate}.png`;
        if (bigChartInstance) bigChartInstance.destroy();
        let lineColor = (chartMeta[String(targetRackGraph).replace('rack_', '')] || {}).color || '#0EA5E9';
        renderModalStats(dataTemp);
        bigChartInstance = buildModalChart(labelsTime, dataTemp, lineColor, isFullMonth,
            i => isFullMonth ? `${prefix}-${labelsTime[i]}` : `${prefix} ${labelsTime[i]}`);
        document.getElementById('graphLoadingMsg').style.display = 'none';
    });
}
function downloadGraphImage() {
    const canvas = document.getElementById('modalViewChart');
    const link = document.createElement('a');
    link.download = currentGraphFilename || 'Grafik_Suhu.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
}

db.ref('live_data').on('value', (snap) => {
    const d = snap.val();
    if (!d) return;

    if (d.ruangan !== undefined && d.ruangan !== null) {
        lastUpdateR61 = Date.now();
        const t = Number(d.ruangan);
        if (!isNaN(t)) {
            document.getElementById('val1').innerText = t.toFixed(1);
            if (Date.now() - lastFakeHumiUpdate > FAKE_HUMI_INTERVAL) {
                lastFakeHumi61 = 51.0 + (Math.random() * 8);
                lastFakeHumiUpdate = Date.now();
            }
            document.getElementById('hum1').innerText = lastFakeHumi61.toFixed(1);
            updateAnalytic('61', t, history61);
            updateRecordIfNeeded('61', t);
            pushChartPoint('61', t);
            saveHist('hist61', history61);
            pushLog('logList1', t, lastFakeHumi61);
        }
    }

    const rack77Data = d.rack_77;
    if (rack77Data !== undefined && rack77Data !== null) {
        const t = typeof rack77Data === 'number' ? rack77Data : Number(rack77Data.suhu);
        const h = typeof rack77Data === 'number' ? 0 : Number(rack77Data.kelembaban || 0);
        if (!isNaN(t)) {
            lastUpdateR77 = Date.now();
            document.getElementById('val77').innerText = t.toFixed(1);
            document.getElementById('hum77').innerText = h.toFixed(1);
            updateAnalytic('77', t, history77);
            updateRecordIfNeeded('77', t);
            pushChartPoint('77', t);
            saveHist('hist77', history77);
            pushLog('logList77', t, h);
        }
    }

    if (d.pac !== undefined && d.pac !== null) {
        lastUpdateR139 = Date.now();
        const t = Number(d.pac);
        if (!isNaN(t)) {
            document.getElementById('val2').innerText = t.toFixed(1);
            document.getElementById('hum2').innerText = Number(d.kelembaban || 0).toFixed(1);
            updateAnalytic('139', t, history139);
            updateRecordIfNeeded('139', t);
            pushChartPoint('139', t);
            saveHist('hist139', history139);
            pushLog('logList2', t, d.kelembaban || 0);
        }
    }

    updateTabTitle();
    syncPiPWidget();
    updateKpis();
});

let currentChartRack = '61';
function selectChartTab(rack) {
    currentChartRack = rack;
    document.querySelectorAll('.tab').forEach(t => {
        const on = t.dataset.rack === rack;
        t.classList.toggle('active', on);
        t.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    document.querySelectorAll('.chart-pane').forEach(p => p.classList.toggle('active', p.dataset.rack === rack));
    const ch = charts[rack];
    if (ch) { ch.resize(); ch.update('none'); }
}

function updateKpis() {
    const $ = id => document.getElementById(id);
    if (!$('kpiFleet')) return;
    const now = Date.now();
    const rows = [
        { id: '61',  last: lastUpdateR61,  el: 'val1'  },
        { id: '77',  last: lastUpdateR77,  el: 'val77' },
        { id: '139', last: lastUpdateR139, el: 'val2'  }
    ].map(r => ({ id: r.id, last: r.last, t: parseFloat($(r.el).textContent), online: r.last > 0 && (now - r.last) < OFFLINE_TIMEOUT }));
    const live = rows.filter(r => r.online && Number.isFinite(r.t));
    const seen = rows.some(r => r.last > 0);
    const offline = rows.filter(r => !r.online);

    $('kpiOnline').textContent = `${rows.filter(r => r.online).length} / 3`;
    $('kpiOnlineSub').textContent = !seen ? 'Awaiting first reading…'
        : offline.length ? offline.map(r => 'Rack ' + r.id).join(', ') + ' offline' : 'All sensors reporting';

    const sd = $('sensorDot'), st = $('sensorText');
    if (sd && st) {
        sd.className = 'side-dot' + (!seen ? '' : offline.length ? ' bad' : ' ok');
        st.textContent = !seen ? 'Sensors: waiting' : `Sensors: ${rows.length - offline.length}/3 online`;
    }

    if (!live.length) {
        $('kpiFleet').textContent = '--'; $('kpiFleet').style.color = '';
        $('kpiFleetSub').textContent = seen ? 'No rack is reporting' : 'Awaiting first reading…';
        $('kpiAvg').textContent = '--'; $('kpiAvgSub').textContent = 'Across online racks';
        $('kpiHot').textContent = '--'; $('kpiHotSub').textContent = '—';
        return;
    }
    const zs = live.map(r => zoneOf(r.t));
    const worst = zs.includes('crit') ? 'crit' : zs.includes('warn') ? 'warn' : zs.includes('cool') ? 'cool' : 'ok';
    $('kpiFleet').textContent = ZONE_NAME[worst].charAt(0) + ZONE_NAME[worst].slice(1).toLowerCase();
    $('kpiFleet').style.color = ZONE_TXT[worst];
    const cnt = z => zs.filter(x => x === z).length;
    $('kpiFleetSub').textContent = ['ok', 'cool', 'warn', 'crit'].filter(cnt).map(z => `${cnt(z)} ${ZONE_NAME[z].toLowerCase()}`).join(' · ');

    const avg = live.reduce((a, r) => a + r.t, 0) / live.length;
    $('kpiAvg').textContent = avg.toFixed(1);
    $('kpiAvgSub').textContent = `Across ${live.length} online rack${live.length > 1 ? 's' : ''}`;
    const hot = live.reduce((a, r) => (r.t > a.t ? r : a));
    $('kpiHot').textContent = 'Rack ' + hot.id;
    $('kpiHotSub').textContent = `${hot.t.toFixed(1)} °C · ${ZONE_NAME[zoneOf(hot.t)]}`;
}

db.ref('.info/connected').on('value', s => {
    const ok = s.val() === true;
    const d = document.getElementById('dbDot'), t = document.getElementById('dbText');
    if (d) d.className = 'side-dot ' + (ok ? 'ok' : 'bad');
    if (t) t.textContent = ok ? 'Database connected' : 'Database offline';
});

(function navSpy() {
    const links = Array.from(document.querySelectorAll('.side-nav a'));
    const map = links.map(a => ({ a, el: document.querySelector(a.getAttribute('href')) })).filter(x => x.el);
    if (!('IntersectionObserver' in window) || !map.length) return;
    const io = new IntersectionObserver(es => {
        es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id)); });
    }, { rootMargin: '-30% 0px -60% 0px' });
    map.forEach(x => io.observe(x.el));
})();

checkDeviceStatus();
updateTabTitle();
if (false) { // izin notifikasi tidak diminta lagi
    try { Notification.requestPermission(); } catch(e) {}
}
window.addEventListener('resize', () => syncPiPWidget());
document.addEventListener('click', function resumeAudioOnce() {
    const ctx = initAudioContext();
    if (ctx && ctx.state === 'suspended') ctx.resume().catch(()=>{});
    document.removeEventListener('click', resumeAudioOnce);
}, { once: true });

const TOAST_AUTO_CLOSE_MS = 10 * 60 * 1000;
setInterval(() => {
    document.querySelectorAll('.toast-card').forEach(t => {
        if (t.style.display === 'block') {
            const shownAt = parseInt(t.dataset.shownAt || '0', 10);
            if (shownAt && (Date.now() - shownAt > TOAST_AUTO_CLOSE_MS)) t.style.display = 'none';
        }
    });
}, 5000);

function buildYearSelects() {
    const y = new Date().getFullYear();
    document.querySelectorAll('.year-select').forEach(sel => {
        sel.innerHTML = '';
        for (let i = y; i >= y - 5; i--) sel.add(new Option(i, i));
        sel.value = currentSelectedYear;
        sel.onchange = () => {
            currentSelectedYear = parseInt(sel.value, 10);
            document.querySelectorAll('.year-select').forEach(s => s.value = currentSelectedYear);
        };
    });
}
buildYearSelects();

console.log('%c✅ DC-SDI Monitoring Ready (Design 2)', 'color:#0369A1;font-size:14px;font-weight:bold;');

</script>
<script>
function selectLogTab(rack) {
    document.querySelectorAll('.log-tab').forEach(t => {
        const on = t.dataset.rack === rack;
        t.classList.toggle('active', on);
        t.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    document.querySelectorAll('.log-pane').forEach(p => p.classList.toggle('active', p.dataset.rack === rack));
}
</script>
<script>
/* ===== Peta rack: warna & status live (zona suhu sama dengan kartu & grafik) + layar penuh ===== */
(function(){
  var Z={
    cool:['#0369A1','#E3F2FB','BELOW RANGE','#0369A1','#FFFFFF'],
    ok:['#0B7A4B','#E7F6EE','NOMINAL','#0B7A4B','#FFFFFF'],
    warn:['#EAB308','#FEF9C3','ELEVATED','#854D0E','#422006'],
    crit:['#B42318','#FDE8E6','CRITICAL','#B42318','#FFFFFF'],
    off:['#64748B','#F1F5F9','OFFLINE','#475569','#FFFFFF'],
    wait:['#64748B','#F1F5F9','WAITING','#475569','#FFFFFF']
  };
  var ZD={
    cool:['#38BDF8','#0B2A3D','BELOW RANGE','#7DD3FC','#04141F'],
    ok:['#2EE6A6','#0B2B22','NOMINAL','#6EF3C5','#03140D'],
    warn:['#FFC53D','#33270A','ELEVATED','#FFD97A','#2A1A00'],
    crit:['#FF4D6A','#3A0F18','CRITICAL','#FF8BA0','#FFFFFF'],
    off:['#6B7A92','#141C28','OFFLINE','#94A3B8','#FFFFFF'],
    wait:['#6B7A92','#141C28','WAITING','#94A3B8','#FFFFFF']
  };
  document.addEventListener('themechange', function(){ setTimeout(function(){ try{ updateRackMap(); }catch(e){} }, 0); });
  var RACKS=[
    {id:'61', val:'val1',  last:function(){return lastUpdateR61;}},
    {id:'77', val:'val77', last:function(){return lastUpdateR77;}},
    {id:'139',val:'val2',  last:function(){return lastUpdateR139;}}
  ];
  var TZ={timeZone:'Asia/Jakarta',hour:'2-digit',minute:'2-digit',second:'2-digit'};
  function hms(ms){ return new Date(ms).toLocaleTimeString('id-ID',TZ); }

  var EXTRA={};
  function extraRacks(){
    return Object.keys(EXTRA).map(function(id){
      var e=EXTRA[id];
      return { id:id, temp:function(){ return e.t; }, last:function(){ return e.last; } };
    });
  }
  window.addEventListener('extraTemp', function(ev){
    var d=ev.detail; if(!d || !d.id) return;
    EXTRA[d.id]={t:d.t, last:d.last}; updateRackMap();
  });
  document.addEventListener('mapSensorsChanged', function(){ updateRackMap(); });
  /* sensor tambahan: sensor_tambahan/<ID> berisi angka suhu, atau {suhu: angka} */
  db.ref('sensor_tambahan').on('value', function(snap){
    var v=snap.val()||{};
    Object.keys(v).forEach(function(id){
      var x=v[id], t=Number((x && typeof x==='object') ? (x.suhu!==undefined ? x.suhu : x.temp) : x);
      if(isFinite(t)) window.dispatchEvent(new CustomEvent('extraTemp', {detail:{id:id, t:t, last:Date.now()}}));
    });
  });
  function updateRackMap(){
    var now=Date.now(), newest=0;
    RACKS.concat(extraRacks()).forEach(function(r){
      var c=document.getElementById('mapC'+r.id), s=document.getElementById('mapSlot'+r.id), l=document.getElementById('mapL'+r.id);
      if(!c||!s||!l) return;
      var last=r.last(), t=r.val ? parseFloat(document.getElementById(r.val).textContent) : r.temp();
      var fresh=last>0 && (now-last)<OFFLINE_TIMEOUT && isFinite(t);
      if(last>newest) newest=last;
      var z= fresh ? zoneOf(t) : (last>0 ? 'off' : 'wait');
      var P=(isDark()?ZD:Z)[z];
      c.style.setProperty('--zc',P[0]); c.style.setProperty('--zbg',P[1]); c.style.setProperty('--zt',P[3]);
      s.style.setProperty('--zc',P[0]);
      l.style.fill=P[4];
      document.getElementById('mapT'+r.id).textContent = fresh ? t.toFixed(1)+' °C' : '-- °C';
      document.getElementById('mapS'+r.id).textContent = P[2];
      c.classList.toggle('pulse', z==='crit'||z==='warn'); c.dataset.z=(z==='off'||z==='wait')?'':z;
    });
    var u=document.getElementById('mapUpd');
    if(u) u.textContent = newest ? 'Last synced '+hms(newest) : 'menunggu data…';
    /* status DATA di kotak SYSTEM: hijau <1 menit, kuning 1-5 menit, merah >5 menit */
    var dd=document.getElementById('dataDot'), dt=document.getElementById('dataText');
    if(dd && dt){
      if(!newest){ dd.className='side-dot'; dt.textContent='Data: waiting'; }
      else{
        var age=now-newest, sec=Math.round(age/1000);
        dd.className='side-dot '+(age<60000 ? 'ok' : (age<OFFLINE_TIMEOUT ? 'warn' : 'bad'));
        dt.textContent='Data: '+(sec<60 ? sec+' dtk lalu' : Math.floor(sec/60)+' mnt lalu');
      }
    }
  }
  var _uk=updateKpis;
  updateKpis=function(){ _uk.apply(this,arguments); updateRackMap(); };
  setInterval(updateRackMap,2000);
  updateRackMap();

  /* ----- Layar penuh: hanya peta dengan latar hitam ----- */
  var panel=document.getElementById('mapPanel'), fsBtn=document.getElementById('mapFullBtn'), fsClock=document.getElementById('mapFsClock');
  if(!panel||!fsBtn) return;
  function nativeFs(){ return document.fullscreenElement||document.webkitFullscreenElement||null; }
  function paintBtn(on){
    fsBtn.innerHTML = on ? '<i class="fa-solid fa-compress"></i> KELUAR' : '<i class="fa-solid fa-expand"></i> FULLSCREEN';
    fsBtn.setAttribute('aria-pressed', on?'true':'false');
  }
  function lockLandscape(on){
    try{
      var o=screen.orientation; if(!o) return;
      if(on && o.lock) o.lock('landscape').catch(function(){});
      else if(!on && o.unlock) o.unlock();
    }catch(e){}
  }
  function enterFs(){
    panel.classList.add('is-fs'); paintBtn(true);
    var req=panel.requestFullscreen||panel.webkitRequestFullscreen;
    if(!req) return;
    try{
      var p=req.call(panel);
      if(p && p.then){ p.then(function(){ panel.dataset.native='1'; lockLandscape(true); }).catch(function(){}); }
    }catch(e){}
  }
  function exitFs(){
    panel.classList.remove('is-fs'); paintBtn(false); panel.dataset.native='0'; lockLandscape(false);
    if(nativeFs()){
      var ex=document.exitFullscreen||document.webkitExitFullscreen;
      try{ var p=ex.call(document); if(p&&p.catch) p.catch(function(){}); }catch(e){}
    }
  }
  window.toggleMapFullscreen=function(force){
    var on=panel.classList.contains('is-fs');
    var want=(typeof force==='boolean')?force:!on;
    if(want&&!on) enterFs(); else if(!want&&on) exitFs();
  };
  function onFsChange(){
    if(!nativeFs() && panel.dataset.native==='1'){
      panel.classList.remove('is-fs'); panel.dataset.native='0'; paintBtn(false); lockLandscape(false);
    }
  }
  document.addEventListener('fullscreenchange',onFsChange);
  document.addEventListener('webkitfullscreenchange',onFsChange);
  document.addEventListener('keydown',function(e){
    if(e.key==='Escape' && panel.classList.contains('is-fs') && !nativeFs()) exitFs();
  });
  function tick(){ if(fsClock) fsClock.textContent=hms(Date.now()); }
  tick(); setInterval(tick,1000);
  paintBtn(false);
  /* ----- Auto-skala: label suhu menyesuaikan lebar peta di tiap layar (HP, laptop, desktop) ----- */
  var svgEl=document.querySelector('#mapPanel .map-svg');
  var calloutBoxes=[].slice.call(document.querySelectorAll('#mapPanel .cb'));
  function fitMap(){
    if(!svgEl) return;
    var w=svgEl.getBoundingClientRect().width;
    if(!w) return;
    var ppu=w/svgEl.viewBox.baseVal.width;                                   /* piksel per satuan SVG */
    var cs=Math.max(1,Math.min(1.5,15/(50*ppu)));     /* angka suhu minimal ~15px */
    calloutBoxes.forEach(function(g){ g.style.setProperty('--cs',cs.toFixed(3)); });
  }
  window.addEventListener('resize',fitMap);
  document.addEventListener('fullscreenchange',function(){ setTimeout(fitMap,60); });
  fitMap();
})();
</script>
<script>
(function(){
  var inc=document.getElementById('incidents'),act=document.getElementById('activity'),tg=document.getElementById('incToggle'),list=document.getElementById('notificationList'),badge=document.getElementById('incCount');
  function sync(){ if(inc.classList.contains('open')) inc.style.height=act.offsetHeight+'px'; else inc.style.height=''; }
  window.toggleIncidents=function(){
    var o=inc.classList.toggle('open');
    tg.setAttribute('aria-expanded',o?'true':'false');
    sync();
  };
  function count(){ var n=list.children.length; badge.textContent=n; badge.classList.toggle('has',n>0); }
  new MutationObserver(count).observe(list,{childList:true}); count();
  if('ResizeObserver' in window) new ResizeObserver(sync).observe(act);
  window.addEventListener('resize',sync);
})();
</script>
<script>
/* ===== NAMA KOTAK & ISI RACK: disimpan di Firebase (semua browser/device ikut), localStorage sebagai cache ===== */
(function(){
  var svg=document.querySelector('#mapPanel .map-svg');
  if(!svg) return;
  var NS='http://www.w3.org/2000/svg';
  function skey(k){ return k.replace(/[.#$\[\]\/]/g,'_'); }
  function readCache(name){ try{ return JSON.parse(localStorage.getItem(name)||'{}')||{}; }catch(e){ return {}; } }
  function writeCache(name,obj){ try{ localStorage.setItem(name, JSON.stringify(obj)); }catch(e){} }
  function fbRef(path){ try{ return db.ref(path); }catch(e){ return null; } }

  /* ---------- kotak besar (baris rack & non-rack) ---------- */
  var BOX_CACHE='dcsdi-box-names-v3', BOX_PATH='denah3/boxNames', boxNames=readCache(BOX_CACHE);
  var NAME_FIX_KEY='dcsdi-names-fix-v63';
  function namesFixed(){ try{ return localStorage.getItem(NAME_FIX_KEY)==='1'; }catch(e){ return false; } }
  /* nama persis "1" dari uji coba lama dibuang; setelah sekali dijalankan tidak dibuang lagi */
  function stripStray(o){
    var hit=false; if(namesFixed()) return hit;
    Object.keys(o).forEach(function(k){ if(String(o[k]).trim()==='1'){ delete o[k]; hit=true; } });
    return hit;
  }
  stripStray(boxNames);
  var layer=document.createElementNS(NS,'g'); layer.setAttribute('class','bx-layer'); svg.appendChild(layer);
  function boxKey(r){ return r.getAttribute('data-key')||''; }
  /* nama kotak Basement disimpan dengan awalan B: agar tidak tertukar dengan kotak Data Center yang kodenya sama */
  function nameKeyOf(r){ var k=boxKey(r); return document.getElementById('mapPanel').classList.contains('floor-basement')?'B:'+k:k; }
  var groups={}, texts={};
  function cs(){
    var w=svg.getBoundingClientRect().width; if(!w) return 1;
    return Math.max(1,Math.min(1.5,15/(50*(w/svg.viewBox.baseVal.width))));
  }
  function fitText(k){
    var t=texts[k]; if(!t || t.getAttribute('class').indexOf('bx-in')<0) return;
    var len=parseFloat(t.getAttribute('data-len')), n=Math.max(1,t.textContent.length);
    t.style.fontSize=Math.max(12,Math.min(28,(len-16)/(0.6*n*cs()))).toFixed(1)+'px';
  }
  function renderBox(r){
    var k=nameKeyOf(r);
    if(groups[k]){ groups[k].parentNode.removeChild(groups[k]); delete groups[k]; delete texts[k]; }
    var name=boxNames[k]; if(!name) return;
    var x=+r.getAttribute('x'), y=+r.getAttribute('y'), w=+r.getAttribute('width'), h=+r.getAttribute('height');
    var g=document.createElementNS(NS,'g'); g.setAttribute('class','bxn');
    var t=document.createElementNS(NS,'text'); t.textContent=name;
    var kind=r.classList.contains('rk')?'rk':r.classList.contains('cg')?'cg':(['d1','d2','d3'].filter(function(c){return r.classList.contains(c);})[0]||'nr');
    if(kind==='rk'){
      t.setAttribute('class','bx-name');
      t.setAttribute('x', x+w-8); t.setAttribute('y', y-9); t.setAttribute('text-anchor','end');
      g.style.transformOrigin='100% 100%';
    } else if(kind==='d1'||kind==='d2'||kind==='d3'){
      /* pintu: nama di dalam kotak pintu, di tengah, mendatar */
      var dcx=x+w/2, dcy=y+h/2;
      t.setAttribute('class','bx-name bx-in bx-door');
      t.setAttribute('x', dcx); t.setAttribute('y', dcy);
      t.setAttribute('text-anchor','middle'); t.setAttribute('dominant-baseline','central');
      t.setAttribute('data-len', w);
      g.style.transformOrigin='50% 50%';
    } else {
      var cx=x+w/2, cy=y+h/2, tall=h>w;
      t.setAttribute('class','bx-name bx-in'+(kind==='cg'?' bx-cage':''));
      t.setAttribute('x', cx); t.setAttribute('y', cy);
      t.setAttribute('text-anchor','middle'); t.setAttribute('dominant-baseline','central');
      if(tall) t.setAttribute('transform','rotate(-90 '+cx+' '+cy+')');
      t.setAttribute('data-len', tall ? h : w);
      g.style.transformOrigin='50% 50%';
    }
    if(kind!=='rk' && /fill:/.test(r.getAttribute('style')||'')){
      var rgbC=(getComputedStyle(r).fill||'').match(/\d+/g);
      if(rgbC && rgbC.length>=3){
        var lumC=(0.299*rgbC[0]+0.587*rgbC[1]+0.114*rgbC[2])/255, darkC=lumC>0.6;
        t.style.fill = darkC ? '#0B1B2B' : '#FFFFFF';
        if(kind==='d1'||kind==='d2'||kind==='d3') t.style.stroke = darkC ? '#FFFFFF' : '#0B1B2B';
      }
    }
    g.appendChild(t); layer.appendChild(g); groups[k]=g; texts[k]=t;
    g.style.setProperty('--cs', cs().toFixed(3));
    fitText(k);
  }
  var boxEls=[].slice.call(svg.querySelectorAll('rect.rk, rect.nr, rect.cg, rect.d1, rect.d2, rect.d3'));
  function renderAllBoxes(){ boxEls.forEach(renderBox); }
  function fitLabels(){
    var v=cs().toFixed(3);
    Object.keys(groups).forEach(function(k){ groups[k].style.setProperty('--cs',v); fitText(k); });
  }
  renderAllBoxes();
  document.addEventListener('mapBoxesChanged', function(){
    while(layer.firstChild) layer.removeChild(layer.firstChild);
    groups={}; texts={};
    boxEls=[].slice.call(svg.querySelectorAll('rect.rk, rect.nr, rect.cg, rect.d1, rect.d2, rect.d3'));
    renderAllBoxes(); fitLabels();
  });
  function askName(r){
    var k=nameKeyOf(r), what=r.classList.contains('rk')?'rack':'kotak';
    var v=window.prompt('Nama '+what+' ini (kosongkan untuk menghapus):', boxNames[k]||'');
    if(v===null) return;
    v=v.trim().slice(0,30);
    if(v) boxNames[k]=v; else delete boxNames[k];
    writeCache(BOX_CACHE, boxNames); renderBox(r);
    var ref=fbRef(BOX_PATH+'/'+k);
    if(ref){ (v ? ref.set(v) : ref.remove()).catch(function(err){ console.warn('Gagal simpan nama kotak', err); }); }
  }
  /* klik biasa (bukan mode edit): kotak selain rack, supaya rack tidak terbuka tanpa sengaja di HP */
  svg.addEventListener('click', function(e){
    if(document.getElementById('mapPanel').classList.contains('map-editing')) return;
    var r=e.target.closest ? e.target.closest('rect.nr, rect.cg, rect.d1, rect.d2, rect.d3') : null;
    if(!r) return;
    askName(r);
  });
  /* mode edit: tombol NAMA KOTAK berlaku untuk semua kotak, termasuk rack */
  document.addEventListener('mapRenameBox', function(e){
    var k=e.detail&&e.detail.key; if(!k) return;
    var r=svg.querySelector('#mapBoxes rect[data-key="'+k+'"]:not(.sl)');
    if(r) askName(r);
  });
  var bRef=fbRef(BOX_PATH);
  if(bRef){ bRef.on('value', function(snap){
    var v=snap.val(), pushLocal=false;
    if(v) boxNames=v;
    else if(Object.keys(boxNames).length) pushLocal=true;
    else boxNames={};
    var changed=stripStray(boxNames);
    writeCache(BOX_CACHE, boxNames); renderAllBoxes();
    if(changed || pushLocal){
      try{ if(Object.keys(boxNames).length) bRef.set(boxNames); else bRef.remove(); }catch(err){}
    }
    try{ localStorage.setItem(NAME_FIX_KEY,'1'); }catch(e){}
  }); }
  window.addEventListener('resize', fitLabels);
  document.addEventListener('fullscreenchange', function(){ setTimeout(fitLabels,60); });

})();
</script>
<script>
/* ===== EDIT PETA: atur sendiri posisi kartu suhu, tag sensor, dan label kotak ===== */
(function(){
  var NS='http://www.w3.org/2000/svg';
  var panel=document.getElementById('mapPanel');
  var svg=panel?panel.querySelector('.map-svg'):null;
  if(!svg) return;
  var btn=document.getElementById('mapEditBtn'), bar=document.getElementById('mapEditBar');
  var PROF=(window.matchMedia&&window.matchMedia('(max-width:640px)').matches)?'mob':'desk';
  var CACHE='dcsdi-map-layout-v3-'+PROF, PATH='denah3/layout_'+PROF;
  var LEG_CACHE='dcsdi-map-layout-v3', LEG_PATH='denah3/layout';
  var BASE_SENSORS=['61','77','139'];
  function allSensors(){ return BASE_SENSORS.concat(state.extras||[]); }
  var TAG_W=40, TAG_H=96, CARD_W=270, CARD_H=130, SNAP=35, PAD=12;
  var state={cards:{},sensors:{},labels:{},extras:[]};
  var defaults={cards:{},sensors:{}}, cells=[];
  var editing=false, selected=null, drag=null, moved=false, suppressClick=false;
  var layer=document.createElementNS(NS,'g');
  layer.setAttribute('class','mlbl-layer');
  svg.insertBefore(layer, svg.querySelector('g.co') || null);

  function fmt(v){ return String(Math.round(v*100)/100); }
  function readCache(){ try{ var o=JSON.parse(localStorage.getItem(CACHE)||'null'); return (o&&typeof o==='object')?o:null; }catch(e){ return null; } }
  function writeCache(o){ try{ localStorage.setItem(CACHE, JSON.stringify(o)); }catch(e){} }
  function ref(){ try{ return db.ref(PATH); }catch(e){ return null; } }
  function readLegacy(){ try{ var o=JSON.parse(localStorage.getItem(LEG_CACHE)||'null'); return (o&&typeof o==='object')?o:null; }catch(e){ return null; } }
  function legacyRef(){ try{ return db.ref(LEG_PATH); }catch(e){ return null; } }
  function deskRef(){ try{ return db.ref('denah3/layout_desk'); }catch(e){ return null; } }
  window.__layoutSnap=function(){ return {cards:state.cards, sensors:state.sensors, labels:state.labels, extras:state.extras||[]}; };
  window.__layoutApply=function(s){ state=normalize(s); renderAll(); save(); };
  function copyFromDesk(){
    if(!window.confirm('Ganti kartu, tag, label, dan susunan kotak di HP dengan yang dari desktop?')) return;
    document.dispatchEvent(new Event('mapCopyBoxesRequest'));
    var dr=deskRef(); if(!dr) return;
    dr.once('value').then(function(sn){
      var v=sn&&sn.val();
      if(!v){ window.alert('Layout desktop belum tersimpan.'); return; }
      state=normalize(v); writeCache(v); renderAll(); save();
    }, function(){ window.alert('Gagal mengambil layout desktop.'); });
  }
  function readDeskLayout(){ try{ var o=JSON.parse(localStorage.getItem('dcsdi-map-layout-v3-desk')||'null'); return (o&&typeof o==='object')?o:null; }catch(e){ return null; } }
  function normalize(o){ o=o||{}; var ex=o.extras; ex=Array.isArray(ex)?ex:(ex?Object.keys(ex).map(function(k){ return ex[k]; }):[]); return { cards:o.cards||{}, sensors:o.sensors||{}, labels:o.labels||{}, extras:ex.filter(function(x){ return typeof x==='string' && x; }) }; }
  function hasOverrides(s){ return Object.keys(s.cards).length+Object.keys(s.sensors).length+Object.keys(s.labels).length+(s.extras||[]).length>0; }
  function cellCenter(r){ return { x:+r.getAttribute('x')+(+r.getAttribute('width'))/2, y:+r.getAttribute('y')+(+r.getAttribute('height'))/2 }; }

  function initDefaults(){
    allSensors().forEach(function(sid){
      var card=document.querySelector('#mapC'+sid+' .cob');
      if(card) defaults.cards[sid]={x:+card.getAttribute('x'), y:+card.getAttribute('y')};
      var t=document.getElementById('mapSlot'+sid);
      if(t) defaults.sensors[sid]={x:+t.getAttribute('x')+TAG_W/2, y:+t.getAttribute('y')+TAG_H/2};
    });
    [].forEach.call(svg.querySelectorAll('rect.sl:not(.hot)'), function(r){ cells.push(cellCenter(r)); });
  }
  function cardPos(sid){ return state.cards[sid]||defaults.cards[sid]; }
  function tagCenter(sid){ return state.sensors[sid]||defaults.sensors[sid]; }
  function nearestCell(p){
    var best=null, bd=Infinity;
    [].forEach.call(svg.querySelectorAll('rect.sl:not(.hot)'), function(r){ var c=cellCenter(r); var d=Math.hypot(c.x-p.x, c.y-p.y); if(d<bd){ bd=d; best=c; } });
    return (best && bd<=SNAP) ? best : null;
  }
  function toSvg(e){
    var ctm=svg.getScreenCTM(); if(!ctm) return {x:0,y:0};
    var pt=svg.createSVGPoint(); pt.x=e.clientX; pt.y=e.clientY;
    return pt.matrixTransform(ctm.inverse());
  }
  /* titik pada tepi kotak (w,h, pusat cx,cy) searah (dx,dy) */
  function edgePoint(w,h,cx,cy,dx,dy){
    var tx=Math.abs(dx)>1e-9?(w/2)/Math.abs(dx):Infinity;
    var ty=Math.abs(dy)>1e-9?(h/2)/Math.abs(dy):Infinity;
    var t=Math.min(tx,ty);
    return { x:cx+dx*t, y:cy+dy*t };
  }

  function renderCallout(sid){
    var g=document.getElementById('mapC'+sid), cardEl=g?g.querySelector('.cb'):null;
    if(!cardEl) return;
    var card=cardPos(sid), tc=tagCenter(sid);
    var ccx=card.x+CARD_W/2, ccy=card.y+CARD_H/2;
    var dx=tc.x-ccx, dy=tc.y-ccy;
    if(Math.abs(dx)+Math.abs(dy)<1) return;
    var s=edgePoint(CARD_W,CARD_H,ccx,ccy,dx,dy);
    var e=edgePoint(TAG_W,TAG_H,tc.x,tc.y,-dx,-dy);
    var ux=e.x-s.x, uy=e.y-s.y, len=Math.hypot(ux,uy)||1; ux/=len; uy/=len;
    var tipX=e.x+ux, tipY=e.y+uy;
    var baseX=tipX-ux*26, baseY=tipY-uy*26;
    var nx=-uy*15, ny=ux*15;
    g.querySelectorAll('line.arh, line.arl').forEach(function(l){
      l.setAttribute('x1',fmt(s.x)); l.setAttribute('y1',fmt(s.y));
      l.setAttribute('x2',fmt(baseX)); l.setAttribute('y2',fmt(baseY));
    });
    var poly=g.querySelector('polygon.arp');
    if(poly) poly.setAttribute('points',
      fmt(tipX)+','+fmt(tipY)+' '+fmt(baseX+nx)+','+fmt(baseY+ny)+' '+fmt(baseX-nx)+','+fmt(baseY-ny));
    cardEl.querySelector('.cob').setAttribute('x',fmt(card.x));
    cardEl.querySelector('.cob').setAttribute('y',fmt(card.y));
    cardEl.querySelector('.cot').setAttribute('x',fmt(card.x+20));
    cardEl.querySelector('.cot').setAttribute('y',fmt(card.y+34));
    cardEl.querySelector('.cov').setAttribute('x',fmt(card.x+20));
    cardEl.querySelector('.cov').setAttribute('y',fmt(card.y+84));
    cardEl.querySelector('.cos').setAttribute('x',fmt(card.x+20));
    cardEl.querySelector('.cos').setAttribute('y',fmt(card.y+116));
  }
  function renderSensor(sid){
    var tc=tagCenter(sid);
    var t=document.getElementById('mapSlot'+sid), l=document.getElementById('mapL'+sid);
    if(t){ t.setAttribute('x',fmt(tc.x-TAG_W/2)); t.setAttribute('y',fmt(tc.y-TAG_H/2)); }
    if(l){ l.setAttribute('x',fmt(tc.x)); l.setAttribute('y',fmt(tc.y)); l.setAttribute('transform','rotate(-90 '+fmt(tc.x)+' '+fmt(tc.y)+')'); }
    renderCallout(sid);
  }

  function labelGroup(lid){ return layer.querySelector('g[data-lid="'+lid+'"]'); }
  function renderLabel(lid){
    var lb=state.labels[lid], g=labelGroup(lid);
    if(!lb){ if(g) g.parentNode.removeChild(g); return; }
    if(!g){
      g=document.createElementNS(NS,'g');
      g.setAttribute('class','mlbl'); g.setAttribute('data-lid',lid);
      var r=document.createElementNS(NS,'rect'); r.setAttribute('class','mlbl-bg'); r.setAttribute('rx','6');
      var t=document.createElementNS(NS,'text'); t.setAttribute('class','slt mlbl-txt'); t.setAttribute('dominant-baseline','central');
      g.appendChild(r); g.appendChild(t); layer.appendChild(g);
    }
    var rect=g.querySelector('rect'), txt=g.querySelector('text');
    txt.textContent=lb.t; txt.removeAttribute('transform');
    txt.setAttribute('x',fmt(lb.x)); txt.setAttribute('y',fmt(lb.y));
    var bb=txt.getBBox(), w, h;
    if(lb.r===90){ w=Math.max(TAG_W, Math.ceil(bb.height)+PAD); h=Math.max(TAG_H, Math.ceil(bb.width)+2*PAD); }
    else { w=Math.max(TAG_W, Math.ceil(bb.width)+2*PAD); h=Math.max(44, Math.ceil(bb.height)+PAD); }
    rect.setAttribute('x',fmt(lb.x-w/2)); rect.setAttribute('y',fmt(lb.y-h/2));
    rect.setAttribute('width',w); rect.setAttribute('height',h);
    if(lb.r===90) txt.setAttribute('transform','rotate(-90 '+fmt(lb.x)+' '+fmt(lb.y)+')');
    return g;
  }
  function markSelected(){
    [].forEach.call(layer.querySelectorAll('g.mlbl'), function(g){ g.classList.toggle('sel', g.getAttribute('data-lid')===selected); });
  }
  function updateBar(){
    if(!bar) return;
    var lb=selected?state.labels[selected]:null;
    bar.querySelectorAll('button[data-act="rot"],button[data-act="txt"],button[data-act="del"]').forEach(function(b){ b.disabled=!lb; });
    var info=bar.querySelector('.map-edit-info');
    if(info) info.textContent = lb
      ? 'Label dipilih: "'+lb.t+'" · R = putar · Delete = hapus · dobel-klik = ganti teks'
      : 'Klik kotak rack untuk membuat label · geser kartu suhu dan tag sensor · klik label untuk memilih';
  }
  function select(lid){ selected=lid||null; markSelected(); updateBar(); }
  function viewCentre(){ var vb=svg.viewBox.baseVal; return { x:vb.x+vb.width/2, y:vb.y+vb.height/2 }; }
  function createSensorDom(sid){
    if(document.getElementById('mapSlot'+sid)) return;
    var t=document.createElementNS(NS,'rect');
    t.setAttribute('id','mapSlot'+sid); t.setAttribute('x',0); t.setAttribute('y',0);
    t.setAttribute('width',TAG_W); t.setAttribute('height',TAG_H); t.setAttribute('rx',6); t.setAttribute('class','sl hot');
    var lt=document.createElementNS(NS,'text');
    lt.setAttribute('id','mapL'+sid); lt.setAttribute('class','slt'); lt.setAttribute('dominant-baseline','central'); lt.textContent=sid;
    var gc=document.createElementNS(NS,'g'); gc.setAttribute('class','co'); gc.setAttribute('id','mapC'+sid);
    function mk(name, attrs, cls){ var n=document.createElementNS(NS,name); Object.keys(attrs).forEach(function(k){ n.setAttribute(k,attrs[k]); }); if(cls) n.setAttribute('class',cls); return n; }
    gc.appendChild(mk('line',{x1:0,y1:0,x2:0,y2:0},'arh'));
    gc.appendChild(mk('line',{x1:0,y1:0,x2:0,y2:0},'arl'));
    gc.appendChild(mk('polygon',{points:'0,0 0,0 0,0'},'arp'));
    var cb=mk('g',{},'cb');
    cb.appendChild(mk('rect',{x:0,y:0,width:CARD_W,height:CARD_H,rx:18},'cob'));
    var tx1=mk('text',{x:0,y:0},'cot'); tx1.textContent='SENSOR '+sid; cb.appendChild(tx1);
    var tx2=mk('text',{x:0,y:0,id:'mapT'+sid},'cov'); tx2.textContent='-- °C'; cb.appendChild(tx2);
    var tx3=mk('text',{x:0,y:0,id:'mapS'+sid},'cos'); tx3.textContent='WAITING'; cb.appendChild(tx3);
    gc.appendChild(cb);
    svg.appendChild(t); svg.appendChild(lt); svg.appendChild(gc);
  }
  function removeSensorDom(sid){
    ['mapSlot'+sid,'mapL'+sid,'mapC'+sid].forEach(function(id){ var n=document.getElementById(id); if(n && n.parentNode) n.parentNode.removeChild(n); });
  }
  function syncExtraDom(){
    allSensors().forEach(function(sid){
      if(BASE_SENSORS.indexOf(sid)<0){
        if(!state.sensors[sid]) state.sensors[sid]=viewCentre();
        if(!state.cards[sid]){ var vc=state.sensors[sid]; state.cards[sid]={x:vc.x+60, y:vc.y-260}; }
      }
      createSensorDom(sid);
    });
    [].slice.call(svg.querySelectorAll('rect[id^="mapSlot"]')).forEach(function(t){
      var sid=t.id.replace('mapSlot','');
      if(BASE_SENSORS.indexOf(sid)<0 && allSensors().indexOf(sid)<0) removeSensorDom(sid);
    });
  }
  function addSensor(){
    var v=window.prompt('ID sensor tambahan (huruf/angka, misal 201). Sensor muncul di tengah layar: geser tag ke rack, kartu ke tempat yang diinginkan.','');
    if(v===null) return;
    v=v.trim().replace(/[^A-Za-z0-9_]/g,'').slice(0,12);
    if(!v) return;
    if(allSensors().indexOf(v)>=0){ window.alert('ID '+v+' sudah dipakai.'); return; }
    var vc=viewCentre();
    state.extras=(state.extras||[]).concat([v]);
    state.sensors[v]={x:vc.x, y:vc.y};
    state.cards[v]={x:vc.x+60, y:vc.y-260};
    renderAll(); save();
  }
  function removeSensor(){
    var v=window.prompt('ID sensor tambahan yang mau dihapus:','');
    if(v===null) return;
    v=v.trim();
    var i=(state.extras||[]).indexOf(v);
    if(i<0){ window.alert('ID '+v+' bukan sensor tambahan.'); return; }
    state.extras.splice(i,1); delete state.sensors[v]; delete state.cards[v];
    removeSensorDom(v); renderAll(); save();
  }
  function renderAll(){
    syncExtraDom();
    allSensors().forEach(function(sid){ renderSensor(sid); });
    document.dispatchEvent(new Event('mapSensorsChanged'));
    Object.keys(state.labels).forEach(function(lid){ renderLabel(lid); });
    [].slice.call(layer.querySelectorAll('g.mlbl')).forEach(function(g){
      if(!state.labels[g.getAttribute('data-lid')]) g.parentNode.removeChild(g);
    });
    if(selected && !state.labels[selected]) selected=null;
    markSelected(); updateBar();
  }

  function save(){
    if(window.histRecord) window.histRecord();
    var obj={cards:state.cards, sensors:state.sensors, labels:state.labels, extras:state.extras||[]};
    writeCache(obj);
    var r=ref();
    if(r){ try{ r.set(obj).catch(function(err){ console.warn('Gagal simpan layout peta', err); }); }catch(err){} }
  }
  function createLabel(cell){
    var v=window.prompt('Teks label untuk kotak ini (misal: 46). Kosongkan untuk batal:','');
    if(v===null) return;
    v=v.trim().slice(0,12);
    if(!v) return;
    var c=cellCenter(cell);
    var lid='L'+Date.now().toString(36)+Math.floor(Math.random()*1296).toString(36);
    state.labels[lid]={t:v, x:c.x, y:c.y, r:90};
    renderLabel(lid); select(lid); save();
  }
  function editText(lid){
    var lb=state.labels[lid]; if(!lb) return;
    var v=window.prompt('Ubah teks label (kosongkan untuk menghapus):', lb.t);
    if(v===null) return;
    v=v.trim().slice(0,12);
    if(!v){ removeLabel(lid); return; }
    lb.t=v; renderLabel(lid); markSelected(); updateBar(); save();
  }
  function rotateLabel(lid){
    var lb=state.labels[lid]; if(!lb) return;
    lb.r = (lb.r===90) ? 0 : 90;
    renderLabel(lid); markSelected(); updateBar(); save();
  }
  function removeLabel(lid){
    delete state.labels[lid];
    renderLabel(lid);
    if(selected===lid) selected=null;
    markSelected(); updateBar(); save();
  }

  /* ----- seret kartu, tag sensor, dan label ----- */
  svg.addEventListener('pointerdown', function(e){
    if(!editing || e.button!==0) return;
    suppressClick=false;
    var t=e.target, p=toSvg(e), d=null;
    var lg=t.closest?t.closest('g.mlbl'):null;
    var tag=t.closest?t.closest('rect.sl.hot'):null;
    var card=t.closest?t.closest('g.cb'):null;
    if(lg){
      var lid=lg.getAttribute('data-lid'), lb=state.labels[lid];
      if(!lb) return;
      d={type:'label', id:lid, ox:p.x-lb.x, oy:p.y-lb.y};
      select(lid);
    } else if(tag){
      var sid=tag.id.replace('mapSlot',''), tc=tagCenter(sid);
      d={type:'sensor', id:sid, ox:p.x-tc.x, oy:p.y-tc.y};
    } else if(card){
      var cid=card.parentNode.id.replace('mapC',''), cp=cardPos(cid);
      d={type:'card', id:cid, ox:p.x-cp.x, oy:p.y-cp.y};
    } else {
      if(!(t.closest && t.closest('rect.sl'))) select(null);
      return;
    }
    drag=d; moved=false;
    e.preventDefault();
  });
  svg.addEventListener('pointermove', function(e){
    if(!drag) return;
    if(!moved){ moved=true; try{ svg.setPointerCapture(e.pointerId); }catch(err){} }
    var p=toSvg(e), x=p.x-drag.ox, y=p.y-drag.oy;
    if(drag.type==='card'){ state.cards[drag.id]={x:x, y:y}; renderCallout(drag.id); }
    else if(drag.type==='sensor'){ state.sensors[drag.id]={x:x, y:y}; renderSensor(drag.id); }
    else if(drag.type==='label'){ var lb=state.labels[drag.id]; if(lb){ lb.x=x; lb.y=y; renderLabel(drag.id); } }
  });
  function endDrag(){
    if(!drag) return;
    var d=drag, wasMoved=moved;
    drag=null; moved=false;
    if(!wasMoved) return;
    suppressClick=true;
    if(d.type==='sensor'){
      var c=nearestCell(state.sensors[d.id]);
      if(c) state.sensors[d.id]={x:c.x, y:c.y};
      renderSensor(d.id);
    } else if(d.type==='label'){
      var lb=state.labels[d.id];
      if(lb){ var c2=nearestCell({x:lb.x, y:lb.y}); if(c2){ lb.x=c2.x; lb.y=c2.y; } renderLabel(d.id); }
    }
    save();
  }
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);

  /* ----- klik kotak = buat label; dobel-klik label = ubah teks ----- */
  svg.addEventListener('click', function(e){
    if(!editing) return;
    if(suppressClick){ suppressClick=false; return; }
    var cell=e.target.closest?e.target.closest('rect.sl:not(.hot)'):null;
    if(cell){ createLabel(cell); return; }
    if(!(e.target.closest && e.target.closest('g.mlbl'))) select(null);
  });
  svg.addEventListener('dblclick', function(e){
    if(!editing) return;
    var g=e.target.closest?e.target.closest('g.mlbl'):null;
    if(g) editText(g.getAttribute('data-lid'));
  });
  document.addEventListener('keydown', function(e){
    if(!editing) return;
    if(e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
    if(selected){
      if(e.key==='Delete' || e.key==='Backspace'){ e.preventDefault(); removeLabel(selected); }
      else if(e.key==='r' || e.key==='R'){ rotateLabel(selected); }
      else if(e.key==='Escape'){ select(null); }
    } else if(e.key==='Escape'){ setEditing(false); }
  });

  /* ----- tombol & bilah edit ----- */
  function setEditing(on){
    editing=!!on;
    panel.classList.toggle('map-editing', editing);
    if(btn){
      btn.setAttribute('aria-pressed', editing?'true':'false');
      btn.innerHTML = editing ? '<i class="fa-solid fa-check"></i> DONE EDITING' : '<i class="fa-solid fa-pen-ruler"></i> MODIFY MAP';
    }
    if(bar) bar.hidden=!editing;
    if(!editing){ drag=null; select(null); }
    updateBar();
  }
  if(btn) btn.addEventListener('click', function(){ var wasEditing=editing; setEditing(!editing); if(wasEditing) save(); });
  if(bar){
    bar.addEventListener('click', function(e){
      var b=e.target.closest?e.target.closest('button[data-act]'):null;
      if(!b || b.disabled) return;
      var act=b.getAttribute('data-act');
      if(act==='rot' && selected) rotateLabel(selected);
      else if(act==='txt' && selected) editText(selected);
      else if(act==='del' && selected) removeLabel(selected);
      else if(act==='copy-desk'){ copyFromDesk(); }
      else if(act==='reset'){ document.dispatchEvent(new Event('mapResetRequest')); }
      else if(act==='addsensor') addSensor();
      else if(act==='delsensor') removeSensor();
      else if(act==='done') setEditing(false);
    });
  }

  document.addEventListener('mapResetLayout', function(){
    state={cards:{}, sensors:{}, labels:{}, extras:[]};
    renderAll(); save();
  });
  /* ----- muat: cache lokal dulu, lalu Firebase (sumber utama bila ada) ----- */
  function load(){
    var cpb=document.getElementById('mapCopyDesk'); if(cpb) cpb.style.display = PROF==='mob' ? '' : 'none';
    var local=readCache() || (PROF==='desk' ? readLegacy() : readDeskLayout());
    if(local) state=normalize(local);
    renderAll();
    var r=ref();
    if(!r) return;
    var legTried=false;
    try{
      r.on('value', function(snap){
        if(drag) return;
        var v=snap.val();
        if(v){ state=normalize(v); writeCache(v); renderAll(); (window.__histMarks=window.__histMarks||{}).l=true; if(window.histMark) window.histMark('l'); }
        else if(!legTried){
          legTried=true;
          var lr=(PROF==='desk')?legacyRef():deskRef();
          var done=function(){ if(hasOverrides(state)) save(); (window.__histMarks=window.__histMarks||{}).l=true; if(window.histMark) window.histMark('l'); };
          if(lr){ lr.once('value').then(function(s){ var lv=s&&s.val(); if(lv && !readCache()){ state=normalize(lv); writeCache(lv); renderAll(); save(); (window.__histMarks=window.__histMarks||{}).l=true; if(window.histMark) window.histMark('l'); } else done(); }, done); }
          else done();
        }
        else if(hasOverrides(state)){ save(); }
      });
    }catch(err){}
  }
  initDefaults();
  setEditing(false);
  load();
})();
</script>
<script>
/* ===== EDIT KOTAK: tambah, salin, geser, ubah isi rack, dan perluas latar ===== */
(function(){
  var NS='http://www.w3.org/2000/svg';
  var panel=document.getElementById('mapPanel');
  var svg=panel?panel.querySelector('.map-svg'):null;
  if(!svg) return;
  var frameEl=svg.querySelector('rect.frame');
  var PROF=(window.matchMedia&&window.matchMedia('(max-width:640px)').matches)?'mob':'desk';
  var BASE_RAW={"outline":[{"x":1020,"y":36},{"x":1726,"y":36.1},{"x":1728.2,"y":618.2},{"x":1440,"y":618},{"x":1440,"y":288},{"x":1020,"y":288}],"items":[{"id":"o1","type":"nr","x":1530,"y":222,"w":66,"h":108},{"id":"o27","type":"cg","x":1374,"y":144,"w":72,"h":72},{"id":"o28","type":"cg","x":1494,"y":360,"w":216,"h":240},{"id":"o29","type":"cg","x":1110,"y":66,"w":72,"h":72},{"id":"o30","type":"cg","x":1458,"y":54,"w":246,"h":162},{"id":"o31","type":"door","x":1296,"y":228,"w":66,"h":54,"fill":"#FF9A92"},{"id":"b1xcxm7","type":"cg","x":1374,"y":54,"w":72,"h":72,"sensor":"4"},{"id":"b2xue0a","type":"cg","x":1110,"y":192,"w":66,"h":48},{"id":"b5xdpxq","type":"cg","x":1446,"y":306,"w":36,"h":42},{"id":"b6xj0fk","type":"cg","x":1176,"y":192,"w":66,"h":48},{"id":"b1xjr2d","type":"cg","x":1044,"y":192,"w":66,"h":48},{"id":"b2xi661","type":"door","x":1638,"y":168,"w":36,"h":48},{"id":"b3x4keg","type":"cg","x":1446,"y":390,"w":36,"h":42},{"id":"b4xnu4u","type":"cg","x":1446,"y":348,"w":36,"h":42}]};
  var CACHE_DC='dcsdi-map-boxes-v3-'+PROF, PATH_DC='denah3/boxlayout_'+PROF, CACHE_B='dcsdi-basement-dc-v2', PATH_B='denah3/basement_layout';
  var CACHE=CACHE_DC, PATH=PATH_DC, CUR_FLOOR='dc', DEF_DC=null, DEF_B=null, STASH={}, bRemoteOn=false;
  var LEG_CACHE='dcsdi-map-boxes-v3', LEG_PATH='denah3/boxlayout';
  var OVL={}, OVN=0, noteTimer=null, profChanged=false;
  var vhg=document.createElementNS(NS,'g'); vhg.setAttribute('id','mapViewHandles');
  var GAP=4;
  var CELL_W=36, CELL_H=85, PITCH=58.7, ROW_H=100, EXT=150;
  var boxes={}, defBoxes={}, view={}, defView={};
  var selBox=null, clip=null, drag=null, moved=false, boxSuppress=false;
  var g=document.createElementNS(NS,'g');
  g.setAttribute('id','mapBoxes');
  svg.insertBefore(g, frameEl.nextSibling);
  /* garis luar polygon: dipakai setelah EDIT GARIS; kalau kosong, bingkai persegi biasa */
  var polyEl=document.createElementNS(NS,'polygon'); polyEl.setAttribute('class','frame'); polyEl.setAttribute('id','mapFramePoly'); polyEl.style.display='none';
  svg.insertBefore(polyEl, frameEl.nextSibling);
  function applyPoly(){
    var P=view.poly, on=!!(P && P.length>2);
    polyEl.style.display=on?'':'none';
    frameEl.style.display=on?'none':'';
    panel.classList.toggle('has-poly', on);
    if(on) polyEl.setAttribute('points', P.map(function(p){ return f(p.x)+','+f(p.y); }).join(' '));
  }
  function ensureFrame(){ if(defView.fx===undefined) return; ['fx','fy','fw','fh'].forEach(function(k){ if(view[k]===undefined) view[k]=defView[k]; }); }
  function frameOf(){
    return { x: view.fx!==undefined?view.fx:defView.fx, y: view.fy!==undefined?view.fy:defView.fy,
             w: view.fw!==undefined?view.fw:defView.fw, h: view.fh!==undefined?view.fh:defView.fh };
  }
  function rectOf(v){ return [{x:v.fx,y:v.fy},{x:v.fx+v.fw,y:v.fy},{x:v.fx+v.fw,y:v.fy+v.fh},{x:v.fx,y:v.fy+v.fh}]; }
  function refsNow(){
    var out=[];
    [].forEach.call(svg.querySelectorAll('rect.rk, rect.nr, rect.cg, rect.d1, rect.d2, rect.d3'), function(r){
      out.push({ x:+r.getAttribute('x'), y:+r.getAttribute('y'), w:+r.getAttribute('width'), h:+r.getAttribute('height') });
    });
    return out;
  }
  function isDefRect(pts){
    if(!pts || pts.length!==4 || defView.fx===undefined || defView.poly) return false;
    var corners=[[defView.fx,defView.fy],[defView.fx+defView.fw,defView.fy],[defView.fx+defView.fw,defView.fy+defView.fh],[defView.fx,defView.fy+defView.fh]];
    return pts.every(function(p){ return corners.some(function(c){ return Math.abs(p.x-c[0])<1 && Math.abs(p.y-c[1])<1; }); });
  }
  function setPoly(pts){
    ensureFrame();
    if(!pts || pts.length<3 || isDefRect(pts)){
      delete view.poly;
      if(defView.fx!==undefined){ view.fx=defView.fx; view.fy=defView.fy; view.fw=defView.fw; view.fh=defView.fh; }
    } else {
      var xs=pts.map(function(p){ return +p.x; }), ys=pts.map(function(p){ return +p.y; });
      var x0=Math.min.apply(null,xs), y0=Math.min.apply(null,ys), x1=Math.max.apply(null,xs), y1=Math.max.apply(null,ys);
      view.poly=pts.map(function(p){ return {x:+p.x, y:+p.y}; });
      view.fx=x0; view.fy=y0; view.fw=x1-x0; view.fh=y1-y0;
      /* kanvas ikut melingkupi garis luar */
      var m=40, nx0=Math.min(view.vx,x0-m), ny0=Math.min(view.vy,y0-m), nx1=Math.max(view.vx+view.vw,x1+m), ny1=Math.max(view.vy+view.vh,y1+m);
      view.vx=nx0; view.vy=ny0; view.vw=nx1-nx0; view.vh=ny1-ny0;
    }
    applyView(); save();
  }
  /* grid latar: garis tipis di belakang kotak; tampil saat GRID dinyalakan atau saat MODIFY MAP */
  /* pengaturan grid dipisah untuk desktop dan HP; nilai lama (kunci tanpa akhiran) diabaikan agar grid selalu tampil dulu */
  var GRID_STEP=30, GRID_KEY='dcsdi-grid-on-'+PROF;
  var defsEl=document.createElementNS(NS,'defs'), patEl=document.createElementNS(NS,'pattern'), lnEl=document.createElementNS(NS,'path');
  patEl.setAttribute('id','mapGridPat'); patEl.setAttribute('width',GRID_STEP); patEl.setAttribute('height',GRID_STEP); patEl.setAttribute('patternUnits','userSpaceOnUse');
  lnEl.setAttribute('d','M '+GRID_STEP+' 0 L 0 0 0 '+GRID_STEP); lnEl.setAttribute('vector-effect','non-scaling-stroke');
  patEl.appendChild(lnEl); defsEl.appendChild(patEl); svg.insertBefore(defsEl, svg.firstChild);
  var gridEl=document.createElementNS(NS,'rect');
  gridEl.setAttribute('id','mapGrid'); gridEl.setAttribute('fill','url(#mapGridPat)'); gridEl.setAttribute('pointer-events','none');
  svg.insertBefore(gridEl, g);
  /* menempel ke garis grid hanya kalau posisi kotak sudah dekat garis (sekitar 10px di layar) */
  function gridSnap(v){
    var vb=svg.viewBox.baseVal, rw=svg.getBoundingClientRect().width;
    var k=rw>0 ? vb.width/rw : 1;
    var s=Math.round(v/GRID_STEP)*GRID_STEP;
    return Math.abs(v-s) <= 10*k ? s : v;
  }
  function setMapGrid(on){
    panel.classList.toggle('grid-on', !!on);
    var gb=document.getElementById('mapGridBtn'); if(gb) gb.setAttribute('aria-pressed', on?'true':'false');
    try{ localStorage.setItem(GRID_KEY, on?'1':'0'); }catch(e){}
  }
  try{ setMapGrid(localStorage.getItem(GRID_KEY)!=='0'); }catch(e){ setMapGrid(true); }
  var gridBtn=document.getElementById('mapGridBtn');
  if(gridBtn) gridBtn.addEventListener('click', function(){ setMapGrid(!panel.classList.contains('grid-on')); });
  /* SNAP mati secara default: kotak bisa ditempatkan bebas (misal jarak 1.5 kotak). Pilihan dipisah untuk desktop dan HP */
  var SNAP_KEY='dcsdi-grid-snap-'+PROF;
  function setSnap(on){
    panel.classList.toggle('snap-on', !!on);
    var sb=document.getElementById('mapSnapBtn'); if(sb) sb.setAttribute('aria-pressed', on?'true':'false');
    try{ localStorage.setItem(SNAP_KEY, on?'1':'0'); }catch(e){}
  }
  try{ setSnap(localStorage.getItem(SNAP_KEY)==='1'); }catch(e){ setSnap(false); }
  var snapBtn=document.getElementById('mapSnapBtn');
  if(snapBtn) snapBtn.addEventListener('click', function(){ setSnap(!panel.classList.contains('snap-on')); });
  svg.appendChild(vhg);

  function f(v){ return String(Math.round(v*100)/100); }
  function copy(o){ return JSON.parse(JSON.stringify(o)); }
  function readCache(){ try{ var o=JSON.parse(localStorage.getItem(CACHE)||'null'); return (o&&typeof o==='object')?o:null; }catch(e){ return null; } }
  function writeCache(o){ try{ localStorage.setItem(CACHE, JSON.stringify(o)); }catch(e){} }
  function ref(){ try{ return db.ref(PATH); }catch(e){ return null; } }
  function readLegacy(){ try{ var o=JSON.parse(localStorage.getItem(LEG_CACHE)||'null'); return (o&&typeof o==='object')?o:null; }catch(e){ return null; } }
  function legacyRef(){ try{ return db.ref(LEG_PATH); }catch(e){ return null; } }
  function newId(c){ var id=(c==='rk'?'r':'k')+Math.random().toString(36).slice(2,7); return boxes[id]?newId(c):id; }
  function isEditing(){ return panel.classList.contains('map-editing'); }

  /* baca susunan awal dari halaman (hasil build dari JSON editor) */
  function readDefaults(){
    var counts={};
    [].forEach.call(svg.querySelectorAll('rect.sl:not(.hot)'), function(c){
      var k=c.getAttribute('data-key')||''; var p=k.slice(0,k.lastIndexOf('-'));
      counts[p]=(counts[p]||0)+1;
    });
    function base(r){ return { x:+r.getAttribute('x'), y:+r.getAttribute('y'), w:+r.getAttribute('width'), h:+r.getAttribute('height') }; }
    [].forEach.call(svg.querySelectorAll('rect.rk'), function(r){
      var id=r.getAttribute('data-key'), b=base(r); b.c='rk'; b.n=counts[id]||1; defBoxes[id]=b;
    });
    [].forEach.call(svg.querySelectorAll('rect.nr'), function(r){ var b=base(r); b.c='nr'; defBoxes[r.getAttribute('data-key')]=b; });
    [].forEach.call(svg.querySelectorAll('rect.cg'), function(r){ var b=base(r); b.c='cg'; defBoxes[r.getAttribute('data-key')]=b; });
    [].forEach.call(svg.querySelectorAll('rect.d1, rect.d2, rect.d3'), function(r){
      var b=base(r), st=r.getAttribute('style')||'';
      var fm=st.match(/fill:\s*([^;]+)/), sm=st.match(/stroke:\s*([^;]+)/);
      b.c='d'; b.cls=r.getAttribute('class');
      b.fill=fm?fm[1].trim():'#C7DCF8'; b.stroke=sm?sm[1].trim():'#1D3B6B';
      b.arc=(b.cls==='d1')?'A':'B';
      defBoxes[r.getAttribute('data-key')]=b;
    });
    defView={ fx:+frameEl.getAttribute('x'), fy:+frameEl.getAttribute('y'), fw:+frameEl.getAttribute('width'), fh:+frameEl.getAttribute('height') };
    var vb=svg.getAttribute('viewBox').trim().split(/\s+/).map(Number);
    defView.vx=vb[0]; defView.vy=vb[1]; defView.vw=vb[2]; defView.vh=vb[3];
    /* hapus salinan asli dari halaman; semua kotak sekarang digambar ulang dari data */
    ['rect.rk','rect.sl:not(.hot)','rect.nr','rect.cg','rect.d1','rect.d2','rect.d3','path.dw','line.dl'].forEach(function(sel){
      [].slice.call(svg.querySelectorAll(sel)).forEach(function(n){ n.parentNode.removeChild(n); });
    });
  }

  function el(name, attrs, cls){
    var e=document.createElementNS(NS,name);
    Object.keys(attrs).forEach(function(k){ e.setAttribute(k, attrs[k]); });
    if(cls) e.setAttribute('class', cls);
    return e;
  }
  function arcPath(b){
    var x=b.x, y=b.y, w=b.w, h=b.h;
    if(b.arc==='A') return 'M'+f(x+8)+','+f(y+h-8)+' A'+f(w-16)+','+f(h-16)+' 0 0 1 '+f(x+w-8)+','+f(y+8);
    return 'M'+f(x+w-8)+','+f(y+h-8)+' A'+f(w-16)+','+f(h-16)+' 0 0 0 '+f(x+8)+','+f(y+8);
  }
  function inRoom(d){ var r=boxes.o30; return !!r && d.x+d.w/2>r.x && d.x+d.w/2<r.x+r.w && d.y+d.h/2>r.y && d.y+d.h/2<r.y+r.h; }
  function drawDoorSwing(b){
    var base=CUR_FLOOR==='basement';
    if(base && inRoom(b)){ /* pintu di kotak besar: merah, transparan, arah dibalik */
      g.lastChild.setAttribute('style','fill:#FF9A92;fill-opacity:.45;stroke:#8B1A1A');
      g.appendChild(el('path',{d:arcPath({x:b.x,y:b.y,w:b.w,h:b.h,arc:'A'})},'dw'));
    } else if(base && b.cls==='d1'){ /* Front Door: dua daun, ukuran kotak tetap */
      var L=b.x+8, R=b.x+b.w-8, M=b.x+b.w/2, T=b.y+8, B=b.y+b.h-8, rx=f((b.w-16)/2), ry=f(b.h-16);
      g.appendChild(el('path',{d:'M'+f(L)+','+f(B)+' L'+f(L)+','+f(T)+' A'+rx+','+ry+' 0 0 1 '+f(M)+','+f(B)},'dw'));
      g.appendChild(el('path',{d:'M'+f(R)+','+f(B)+' L'+f(R)+','+f(T)+' A'+rx+','+ry+' 0 0 0 '+f(M)+','+f(B)},'dw'));
    } else g.appendChild(el('path',{d:arcPath(b)},'dw'));
  }
  function drawBox(id){
    var b=boxes[id]; if(!b) return;
    if(b.c==='rk'){
      var rkA={'data-key':id,x:f(b.x),y:f(b.y),width:f(b.w),height:f(b.h),rx:17}; if(b.color) rkA.style='fill:'+b.color;
      g.appendChild(el('rect',rkA,'rk'+ovlCls(id)));
      var left=(b.w-((b.n-1)*PITCH+CELL_W))/2, cy=b.y+(ROW_H-CELL_H)/2;
      for(var k=0;k<b.n;k++){
        var clA={'data-key':id+'-'+k,x:f(b.x+left+k*PITCH),y:f(cy),width:CELL_W,height:CELL_H,rx:3}; if(b.color) clA.style='fill:'+b.color;
        g.appendChild(el('rect',clA,'sl'));
      }
    } else if(b.c==='d'){
      g.appendChild(el('rect',{'data-key':id,x:f(b.x),y:f(b.y),width:f(b.w),height:f(b.h),rx:8,style:'fill:'+(b.color||b.fill)+';stroke:'+b.stroke},b.cls+ovlCls(id)));
      drawDoorSwing(b);
      g.appendChild(el('line',{x1:f(b.x+8),y1:f(b.y+b.h-8),x2:f(b.x+b.w-8),y2:f(b.y+b.h-8)},'dl'));
    } else {
      var bxA={'data-key':id,x:f(b.x),y:f(b.y),width:f(b.w),height:f(b.h),rx:(b.c==='cg'?12:7)}; if(b.color) bxA.style='fill:'+b.color;
      g.appendChild(el('rect',bxA,b.c+ovlCls(id)));
    }
  }
  function applySel(){
    [].forEach.call(g.querySelectorAll('.bsel,.bh'), function(e){ e.classList.remove('bsel'); if(e.parentNode && e.classList.contains('bh')) e.parentNode.removeChild(e); });
    if(!selBox) return;
    var e=g.querySelector('[data-key="'+selBox+'"]:not(.sl)');
    if(e) e.classList.add('bsel');
    var sb=boxes[selBox];
    if(e && sb && sb.c!=='rk' && isEditing()){
      g.appendChild(el('rect',{x:f(sb.x+sb.w-9),y:f(sb.y+sb.h-9),width:18,height:18,rx:4},'bh'));
    }
  }
  function ensureRoomDoor(){
    var r=boxes.o30; if(!r||view.roomDoorMade) return;
    var has=Object.keys(boxes).some(function(k){ var d=boxes[k]; return d.c==='d' && d.x+d.w/2>r.x && d.x+d.w/2<r.x+r.w && d.y+d.h/2>r.y && d.y+d.h/2<r.y+r.h; });
    view.roomDoorMade=true;
    if(has) return; /* sudah ada pintu; kalau nanti dihapus, tidak dibuat lagi */
    boxes.roomdoor={x:Math.round(r.x+r.w*0.77-33), y:Math.round(r.y+r.h*0.76-27), w:66, h:54, c:'d', cls:'d1', fill:'#FF9A92', stroke:'#8B1A1A', arc:'A'};
  }
  function renderBoxes(){
    while(g.firstChild) g.removeChild(g.firstChild);
    computeOverlaps();
    if(CUR_FLOOR==='basement') ensureRoomDoor();
    var ids=Object.keys(boxes);
    if(CUR_FLOOR==='basement') ids.sort(function(a,b){ return (boxes[a].c==='d')-(boxes[b].c==='d'); }); /* pintu digambar paling atas */
    ids.forEach(drawBox);

    applySel(); updateBoxBar();
    document.dispatchEvent(new Event('mapBoxesChanged'));
  }
  function applyView(){
    /* garis hitam tepi tidak pernah berubah ukuran; yang diperluas hanya kanvas di sekelilingnya */
    ensureFrame(); var FR=frameOf();
    frameEl.setAttribute('x',f(FR.x)); frameEl.setAttribute('y',f(FR.y));
    frameEl.setAttribute('width',f(FR.w)); frameEl.setAttribute('height',f(FR.h));
    if(gridEl){ gridEl.setAttribute('x',f(FR.x)); gridEl.setAttribute('y',f(FR.y)); gridEl.setAttribute('width',f(FR.w)); gridEl.setAttribute('height',f(FR.h)); }
    applyPoly();
    svg.setAttribute('viewBox',[view.vx,view.vy,view.vw,view.vh].map(f).join(' '));
    document.documentElement.style.setProperty('--map-ratio', (view.vw/view.vh).toFixed(4));
    window.dispatchEvent(new Event('resize'));
    renderViewHandles();
  }

  /* ----- seret rack atau kotak (dari celah maupun dari kotak isi) ----- */
  function toSvg(e){
    var ctm=svg.getScreenCTM(); if(!ctm) return {x:0,y:0};
    var pt=svg.createSVGPoint(); pt.x=e.clientX; pt.y=e.clientY;
    return pt.matrixTransform(ctm.inverse());
  }
  svg.addEventListener('pointerdown', function(e){
    boxSuppress=false;
    if(!isEditing() || e.button!==0) return;
    var t=e.target;
    if(t.closest && (t.closest('g.mlbl') || t.closest('rect.sl.hot') || t.closest('g.cb'))) return;
    if(t.classList && t.classList.contains('bh') && selBox && boxes[selBox]){
      /* seret titik pojok: ubah lebar dan tinggi kotak ini saja */
      var pr=toSvg(e), bb=boxes[selBox];
      drag={id:selBox, resize:true, p0:pr, w0:bb.w, h0:bb.h};
      moved=false; return;
    }
    if(t.classList && t.classList.contains('vhd')){
      /* seret pegangan biru di tepi latar: perluas atau persempit kanvas */
      drag={view:true, side:t.getAttribute('data-vside'), p0:toSvg(e), v0:copy(view)};
      moved=false; return;
    }
    var hit=t.closest?t.closest('#mapBoxes [data-key]'):null;
    if(!hit){ selBox=null; applySel(); updateBoxBar(); return; }
    var key=hit.getAttribute('data-key');
    var id=hit.classList.contains('sl') ? key.slice(0,key.lastIndexOf('-')) : key;
    if(!boxes[id]) return;
    selBox=id; applySel(); updateBoxBar();
    var p=toSvg(e), b=boxes[id];
    drag={id:id, p0:p, ox:p.x-b.x, oy:p.y-b.y};
    moved=false;
  });
  svg.addEventListener('pointermove', function(e){
    if(!drag) return;
    var p=toSvg(e);
    if(!moved){
      if(Math.hypot(p.x-drag.p0.x, p.y-drag.p0.y)<3) return;
      moved=true;
      try{ svg.setPointerCapture(e.pointerId); }catch(err){}
    }
    if(drag.view){ viewDrag(p); return; }
    var b=boxes[drag.id]; if(!b) return;
    if(drag.resize){
      var nw=Math.max(20,Math.round(drag.w0+(p.x-drag.p0.x))), nh=Math.max(20,Math.round(drag.h0+(p.y-drag.p0.y)));
      if(!hits(drag.id,b.x,b.y,nw,nh)){ b.w=nw; b.h=nh; }
      else if(!hits(drag.id,b.x,b.y,nw,b.h)){ b.w=nw; }
      else if(!hits(drag.id,b.x,b.y,b.w,nh)){ b.h=nh; }
      renderBoxes(); return;
    }
    /* kotak berhenti di tepi kotak lain; kalau salah satu sumbu masih bebas, kotak tetap bergeser di sumbu itu */
    var nx=p.x-drag.ox, ny=p.y-drag.oy;
    /* saat MODIFY MAP dengan grid menyala, kotak coba menempel ke garis grid dulu; kalau menabrak, pakai posisi asli agar kotak tetap bisa digeser */
    if(isEditing() && panel.classList.contains('snap-on')){ nx=gridSnap(nx); ny=gridSnap(ny); }
    b.x=nx; b.y=ny;   /* bebas: boleh melewati kotak lain selama diseret */
    renderBoxes();
  });
  function nearestFree(id,w,h,x,y){
    var STEP=6, best=null;
    for(var r=1;r<=260;r++){
      for(var i=-r;i<=r;i++) for(var j=-r;j<=r;j++){
        if(Math.max(Math.abs(i),Math.abs(j))!==r) continue;
        var cx=x+i*STEP, cy=y+j*STEP;
        if(!hits(id,cx,cy,w,h)){ var d=i*i+j*j; if(!best||d<best.d) best={x:cx,y:cy,d:d}; }
      }
      if(best) return best;
    }
    return {x:x,y:y};
  }
  function endBox(){
    if(!drag) return;
    var wasMoved=moved, d=drag;
    drag=null; moved=false;
    if(wasMoved){
      if(d.id && !d.resize && !d.view && boxes[d.id]){
        var bb=boxes[d.id];
        if(hits(d.id,bb.x,bb.y,bb.w,bb.h)){ var at=nearestFree(d.id,bb.w,bb.h,bb.x,bb.y); bb.x=at.x; bb.y=at.y; renderBoxes(); }
      }
      boxSuppress=true; save();
    }
  }
  window.addEventListener('pointerup', endBox);
  window.addEventListener('pointercancel', endBox);
  /* setelah seret, klik yang ikut terjadi jangan membuat label */
  svg.addEventListener('click', function(e){
    if(boxSuppress){ boxSuppress=false; e.stopImmediatePropagation(); e.preventDefault(); }
  }, true);

  /* ----- bilah kotak: tambah, salin, ubah isi rack, hapus, perluas latar ----- */
  function updateBoxBar(){
    var bar=document.getElementById('mapBoxBar'); if(!bar) return;
    var b=selBox?boxes[selBox]:null;
    function en(act,on){ var x=bar.querySelector('[data-bact="'+act+'"]'); if(x) x.disabled=!on; }
    en('copy',!!b); en('del',!!b); en('name',!!b); en('plus',!!b && b.c==='rk'); en('minus',!!b && b.c==='rk' && b.n>1);
    en('rot',!!b && b.c!=='rk'); en('flip',!!b && b.c==='d');
    en('color-reset',!!b && !!b.color);
    bar.querySelectorAll('[data-bact="swatch"]').forEach(function(s){ s.disabled=!b; s.classList.toggle('on', !!b && !!b.color && b.color.toLowerCase()===s.getAttribute('data-color')); });
    var info=bar.querySelector('.map-edit-info');
    if(info){
      var nama={rk:'rack ('+(b?b.n:0)+' kotak)', d:'pintu', cg:'cage', nr:'kotak'};
      var lay=(PROF==='mob'?'HP':'desktop');
      info.textContent = ('Layout '+lay+' · ' + (b
        ? ('Dipilih: '+(nama[b.c]||'kotak')+' · seret titik biru di pojok untuk ubah ukuran · NAMA KOTAK untuk memberi nama')
        : 'Klik atau seret rack/kotak untuk memilih · perluas latar: seret pegangan biru di tepi latar'))
        + (OVN ? ' · ⚠ '+OVN+' pasang kotak saling menimpa (merah): geser salah satu' : '');
    }
  }
  /* tumpang tindih: kotak tidak boleh saling menimpa; yang sudah menimpa ditandai merah */
  var FORCE_HIT=false;
  function isBase(){ return panel.classList.contains('floor-basement'); }
  function hits(id, x, y, w, h){
    if(isBase()&&!FORCE_HIT) return false;   /* basement: kotak bebas digeser/diubah ukurannya, boleh saling menempel atau menimpa */
    for(var k in boxes){ if(k===id) continue; var o=boxes[k];
      if(x < o.x+o.w+GAP && o.x < x+w+GAP && y < o.y+o.h+GAP && o.y < y+h+GAP) return true; }
    return false;
  }
  function computeOverlaps(){
    OVL={}; OVN=0;
    if(isBase()) return;
    var keys=Object.keys(boxes);
    for(var i=0;i<keys.length;i++) for(var j=i+1;j<keys.length;j++){
      var a=boxes[keys[i]], b=boxes[keys[j]];
      if(a.x < b.x+b.w && b.x < a.x+a.w && a.y < b.y+b.h && b.y < a.y+a.h){ OVL[keys[i]]=true; OVL[keys[j]]=true; OVN++; }
    }
  }
  function ovlCls(id){ return OVL[id]?' ovl':''; }
  function freeSpot(w,h,x,y){ FORCE_HIT=true; try{ return freeSpot2(w,h,x,y); } finally{ FORCE_HIT=false; } }
  function freeSpot2(w,h,x,y){
    if(!hits(null,x,y,w,h)) return {x:x,y:y};
    for(var r=1;r<=80;r++) for(var i=-r;i<=r;i++) for(var j=-r;j<=r;j++){
      if(Math.max(Math.abs(i),Math.abs(j))!==r) continue;
      var cx=x+i*40, cy=y+j*40;
      if(!hits(null,cx,cy,w,h)) return {x:cx,y:cy};
    }
    return {x:x,y:y};
  }
  function showNote(msg){
    var bar=document.getElementById('mapBoxBar'), info=bar&&bar.querySelector('.map-edit-info');
    if(!info) return;
    info.textContent=msg; clearTimeout(noteTimer); noteTimer=setTimeout(updateBoxBar, 2200);
  }
  /* pegangan biru di keempat tepi latar, dibuat ulang setiap ukuran layar atau kanvas berubah */
  function renderViewHandles(){
    while(vhg.firstChild) vhg.removeChild(vhg.firstChild);
    if(view.vw===undefined || !isEditing() || panel.classList.contains('is-fs')) return;
    var ctm=svg.getScreenCTM(); if(!ctm || !ctm.a) return;
    var k=ctm.a, L=Math.round(110/k), T=Math.round(18/k), P=Math.round(6/k);
    var cx=view.vx+view.vw/2, cy=view.vy+view.vh/2;
    var hs={
      R:{x:view.vx+view.vw-T-P, y:cy-L/2, w:T, h:L, c:''},
      L:{x:view.vx+P, y:cy-L/2, w:T, h:L, c:''},
      U:{x:cx-L/2, y:view.vy+P, w:L, h:T, c:' vv'},
      D:{x:cx-L/2, y:view.vy+view.vh-T-P, w:L, h:T, c:' vv'}
    };
    Object.keys(hs).forEach(function(s){ var p=hs[s];
      vhg.appendChild(el('rect',{'data-vside':s,x:f(p.x),y:f(p.y),width:f(p.w),height:f(p.h),rx:f(T/2)},'vhd'+p.c));
    });
  }
  /* seret pegangan: kanvas boleh diperluas bebas, tapi tidak boleh lebih sempit dari garis hitam tepi */
  function viewDrag(p){
    var dx=p.x-drag.p0.x, dy=p.y-drag.p0.y, v0=drag.v0, m=40, s=drag.side;
    var fr=defView.fx+defView.fw, fb=defView.fy+defView.fh;
    if(s==='R'){ view.vw=Math.max(fr+m-view.vx, v0.vw+dx); }
    else if(s==='L'){ var nx=Math.min(v0.vx+dx, defView.fx-m); view.vx=nx; view.vw=v0.vx+v0.vw-nx; }
    else if(s==='D'){ view.vh=Math.max(fb+m-view.vy, v0.vh+dy); }
    else if(s==='U'){ var ny=Math.min(v0.vy+dy, defView.fy-m); view.vy=ny; view.vh=v0.vy+v0.vh-ny; }
    applyView();
  }
  function centerView(){ return { x:view.vx+view.vw/2, y:view.vy+view.vh/2 }; }
  function addRack(){
    var v=window.prompt('Jumlah kotak di rack baru (1–40):','5');
    if(v===null) return;
    var n=parseInt(v,10); if(!(n>=1 && n<=40)) return;
    var c=centerView(), w=n*PITCH+24, id=newId('rk'), at=freeSpot(w,ROW_H,c.x-w/2,c.y-ROW_H/2);
    boxes[id]={c:'rk', x:at.x, y:at.y, w:w, h:ROW_H, n:n};
    selBox=id; renderBoxes(); save();
  }
  function addBox(){
    var c=centerView(), id=newId('nr'), at=freeSpot(150,90,c.x-75,c.y-45);
    boxes[id]={c:'nr', x:at.x, y:at.y, w:150, h:90};
    selBox=id; renderBoxes(); save();
  }
  function pasteClip(){
    if(!clip) return;
    var nb=copy(clip), id=newId(nb.c), at=freeSpot(nb.w,nb.h,clip.x+40,clip.y+40);
    nb.x=at.x; nb.y=at.y;
    clip=copy(nb);
    boxes[id]=nb; selBox=id; renderBoxes(); save();
  }
  function copySel(){ if(!selBox) return; clip=copy(boxes[selBox]); pasteClip(); }
  function addCell(d){
    var b=selBox?boxes[selBox]:null; if(!b || b.c!=='rk') return;
    var n=b.n+d; if(n<1 || n>40) return;
    b.n=n; b.w=n*PITCH+24;
    renderBoxes(); save();
  }
  function rotateSel(){
    var b=selBox?boxes[selBox]:null; if(!b || b.c==='rk') return;
    var cx=b.x+b.w/2, cy=b.y+b.h/2, nw=b.h, nh=b.w, nx=cx-nw/2, ny=cy-nh/2;
    if(hits(selBox,nx,ny,nw,nh)){ showNote('Tidak bisa diputar: hasilnya akan menimpa kotak lain.'); return; }
    b.w=nw; b.h=nh; b.x=nx; b.y=ny;
    renderBoxes(); save();
  }
  function flipSel(){
    var b=selBox?boxes[selBox]:null; if(!b || b.c!=='d') return;
    b.arc=(b.arc==='A')?'B':'A';
    renderBoxes(); save();
  }
  function renameSel(){ if(!selBox) return; document.dispatchEvent(new CustomEvent('mapRenameBox',{detail:{key:selBox}})); }
  function deleteBox(){
    if(!selBox) return;
    delete boxes[selBox]; selBox=null;
    renderBoxes(); save();
  }
  /* satu reset untuk semuanya: kotak, warna, latar, kartu, tag, label, dan sensor tambahan kembali ke susunan file ini */
  function resetBoxes(){ document.dispatchEvent(new Event('mapResetRequest')); }
  function resetView(){ document.dispatchEvent(new Event('mapResetRequest')); }
  function resetEverything(){
    if(CUR_FLOOR==='basement'){
      if(!window.confirm('Kembalikan kotak dan garis luar basement ke susunan awal? Data Center tidak ikut berubah.')) return;
      boxes=copy(defBoxes); view=copy(defView); selBox=null; clip=null;
      applyView(); renderBoxes(); save(); return;
    }
    if(!window.confirm('Kembalikan SEMUA ke susunan awal? Kotak, warna, latar, kartu suhu, tag, label, dan sensor tambahan akan kembali seperti semula. Nama kotak tidak ikut berubah.')) return;
    boxes=copy(defBoxes); view=copy(defView); selBox=null; clip=null;
    applyView(); renderBoxes(); save();
    document.dispatchEvent(new Event('mapResetLayout'));
  }
  document.addEventListener('mapResetRequest', resetEverything);
  var histUndo=[], histRedo=[], histLast=null, histReady=false, histRestoring=false, histMarks={b:!!(window.__histMarks&&window.__histMarks.b), l:!!(window.__histMarks&&window.__histMarks.l)};
  function histSnap(){ return JSON.stringify({ b:{boxes:boxes, view:view}, l: window.__layoutSnap ? window.__layoutSnap() : null }); }
  function histBase(){ histLast=histSnap(); histReady=true; }
  window.histMark=function(k){ histMarks[k]=true; if(histMarks.b && histMarks.l && !histReady) histBase(); };
  if(histMarks.b && histMarks.l) histBase();
  setTimeout(function(){ if(!histReady) histBase(); }, 4000);
  window.histRecord=function(){ if(!histReady||histRestoring) return; var cur=histSnap(); if(cur!==histLast){ histUndo.push(histLast); if(histUndo.length>60) histUndo.shift(); histRedo=[]; histLast=cur; } };
  function histGo(str){ var s=JSON.parse(str); histRestoring=true; try{ boxes=copy(s.b.boxes); view=copy(s.b.view); selBox=null; clip=null; applyView(); renderBoxes(); save(); if(s.l && window.__layoutApply) window.__layoutApply(s.l); } finally{ histRestoring=false; } histLast=str; }
  function histUndoDo(){ if(!histUndo.length) return; histRedo.push(histLast); histGo(histUndo.pop()); }
  function histRedoDo(){ if(!histRedo.length) return; histUndo.push(histLast); histGo(histRedo.pop()); }
  document.addEventListener('click', function(e){ var b=e.target.closest && e.target.closest('[data-hist]'); if(!b) return; if(b.getAttribute('data-hist')==='undo') histUndoDo(); else histRedoDo(); });
  document.addEventListener('keydown', function(e){ if(!isEditing()) return; var t=e.target; if(t && (t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.isContentEditable)) return; var k=(e.key||'').toLowerCase(); if((e.ctrlKey||e.metaKey) && k==='z' && !e.shiftKey){ e.preventDefault(); histUndoDo(); } else if((e.ctrlKey||e.metaKey) && (k==='y' || (k==='z' && e.shiftKey))){ e.preventDefault(); histRedoDo(); } });
  document.addEventListener('mapCopyBoxesRequest', function(){
    db.ref('denah3/boxlayout_desk').once('value').then(function(sn){
      var v=sn&&sn.val(); if(!v||!v.boxes||CUR_FLOOR!=='dc') return;
      boxes=copy(v.boxes); view=copy(v.view||defView); selBox=null; clip=null;
      applyView(); renderBoxes(); save();
    }, function(){});
  });

  var bar=document.getElementById('mapBoxBar');
  if(bar){
    bar.addEventListener('click', function(e){
      var b=e.target.closest?e.target.closest('button[data-bact]'):null;
      if(!b || b.disabled) return;
      var a=b.getAttribute('data-bact');
      if(a==='addrack') addRack();
      else if(a==='addnr') addBox();
      else if(a==='copy') copySel();
      else if(a==='plus') addCell(1);
      else if(a==='minus') addCell(-1);
      else if(a==='name') renameSel();
      else if(a==='del') deleteBox();
      else if(a==='view-reset') resetView();
      else if(a==='box-reset') resetBoxes();
      else if(a==='rot') rotateSel();
      else if(a==='flip') flipSel();
      else if(a==='color-reset') resetColor();
      else if(a==='swatch'){ setColorSel(b.getAttribute('data-color'), true); var pal=b.closest('details'); if(pal) pal.open=false; }
    });
  }

  function setColorSel(hex, persist){
    var b=selBox?boxes[selBox]:null; if(!b) return;
    b.color=hex; renderBoxes(); if(persist) save();
  }
  function resetColor(){
    var b=selBox?boxes[selBox]:null; if(!b) return;
    delete b.color; renderBoxes(); save();
  }
  /* ----- keyboard: panah geser kotak, Delete hapus kotak, Ctrl+C / Ctrl+V salin ----- */
  document.addEventListener('keydown', function(e){
    if(!isEditing()) return;
    if(e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
    var ctrl=e.ctrlKey||e.metaKey, k=e.key;
    if(ctrl && (k==='c'||k==='C') && selBox){ clip=copy(boxes[selBox]); return; }
    if(ctrl && (k==='v'||k==='V') && clip){ e.preventDefault(); pasteClip(); return; }
    if(!selBox || document.querySelector('g.mlbl.sel')) return;
    var b=boxes[selBox], s=e.shiftKey?20:4, dx=0, dy=0;
    if(k==='ArrowLeft') dx=-s;
    else if(k==='ArrowRight') dx=s;
    else if(k==='ArrowUp') dy=-s;
    else if(k==='ArrowDown') dy=s;
    else if(k==='Delete' || k==='Backspace'){ e.preventDefault(); deleteBox(); return; }
    else return;
    e.preventDefault();
    if(hits(selBox,b.x+dx,b.y+dy,b.w,b.h)){ showNote('Tidak bisa digeser: akan menimpa kotak lain.'); return; }
    b.x+=dx; b.y+=dy; renderBoxes(); save();
  });
  /* keluar mode edit: pilihan kotak dilepas */
  new MutationObserver(function(){
    renderViewHandles();
    if(!isEditing()){ selBox=null; applySel(); updateBoxBar(); if(profChanged) location.reload(); }
  }).observe(panel, { attributes:true, attributeFilter:['class'] });

  /* ----- simpan & muat: localStorage dan Firebase (denah3/boxlayout) ----- */
  function save(){
    if(window.histRecord) window.histRecord();
    var obj={boxes:boxes, view:view}; if(CUR_FLOOR==='basement') obj.floor='basement';
    writeCache(obj);
    var r=ref();
    if(r){ try{ r.set(obj).catch(function(err){ console.warn('Gagal simpan kotak peta', err); }); }catch(err){} }
  }
  function apply(){ renderBoxes(); applyView(); }
  function load(){
    var local=readCache() || (PROF==='desk' ? readLegacy() : null), hadLocal=!!(local && local.boxes);
    if(hadLocal){ boxes=local.boxes; view=local.view||copy(defView); }
    else { boxes=copy(defBoxes); view=copy(defView); }
    apply();
    var r=ref(); if(!r) return;
    var legTried=false;
    try{
      r.on('value', function(snap){
        if(drag) return;
        var v=snap.val();
        if(CUR_FLOOR!=='dc'){ if(v && v.boxes){ try{ localStorage.setItem(CACHE_DC, JSON.stringify(v)); }catch(e){} } return; }
        if(v && v.boxes){ boxes=v.boxes; view=v.view||copy(defView); writeCache(v); apply(); (window.__histMarks=window.__histMarks||{}).b=true; if(window.histMark) window.histMark('b'); }
        else if(!legTried){
          legTried=true;
          var lr=(PROF==='desk')?legacyRef():null;
          var done=function(){ if(hadLocal) save(); (window.__histMarks=window.__histMarks||{}).b=true; if(window.histMark) window.histMark('b'); };
          if(lr){ lr.once('value').then(function(s){ var lv=s&&s.val(); if(lv && lv.boxes && !readCache()){ boxes=lv.boxes; view=lv.view||copy(defView); writeCache(lv); apply(); save(); (window.__histMarks=window.__histMarks||{}).b=true; if(window.histMark) window.histMark('b'); } else done(); }, done); }
          else done();
        }
        else if(hadLocal){ save(); }
      });
    }catch(err){}
  }
  try{ window.matchMedia('(max-width:640px)').addEventListener('change', function(){ profChanged=true; if(!isEditing()) location.reload(); }); }catch(e){}
  window.addEventListener('resize', renderViewHandles);
  if(window.ResizeObserver) new ResizeObserver(function(){ renderViewHandles(); }).observe(svg);
  readDefaults();
  DEF_DC={boxes:copy(defBoxes), view:copy(defView)};
  DEF_B=makeBaseDef();

  /* ----- lantai: Data Center dan Basement memakai editor yang sama (kotak, warna, nama, garis luar) ----- */
  function makeBaseDef(){
    var R=BASE_RAW, bx={}, ox0=Infinity, oy0=Infinity, ox1=-Infinity, oy1=-Infinity;
    R.outline.forEach(function(p){ ox0=Math.min(ox0,p.x); oy0=Math.min(oy0,p.y); ox1=Math.max(ox1,p.x); oy1=Math.max(oy1,p.y); });
    var minx=ox0, miny=oy0, maxx=ox1, maxy=oy1;
    R.items.forEach(function(it){
      var b={x:it.x, y:it.y, w:it.w, h:it.h};
      if(it.type==='nr') b.c='nr';
      else if(it.type==='door'){ var d1=(it.fill==='#FF9A92'); b.c='d'; b.cls=d1?'d1':'d2'; b.fill=d1?'#FF9A92':'#C7DCF8'; b.stroke=d1?'#8B1A1A':'#1D3B6B'; b.arc=d1?'A':'B'; }
      else b.c='cg';
      bx[it.id]=b;
      minx=Math.min(minx,b.x); miny=Math.min(miny,b.y); maxx=Math.max(maxx,b.x+b.w); maxy=Math.max(maxy,b.y+b.h);
    });
    var PAD=60;
    return { boxes:bx, view:{ fx:ox0, fy:oy0, fw:ox1-ox0, fh:oy1-oy0, vx:minx-PAD, vy:miny-PAD, vw:(maxx-minx)+2*PAD, vh:(maxy-miny)+2*PAD, poly:R.outline.map(function(p){ return {x:p.x,y:p.y}; }) } };
  }
  function loadBasementRemote(){
    if(bRemoteOn) return; bRemoteOn=true;
    var r; try{ r=db.ref(PATH_B); }catch(e){ return; }
    r.on('value', function(snap){
      if(drag) return;
      var v=snap.val();
      if(v && v.boxes){
        v.floor='basement';
        if(CUR_FLOOR==='basement'){ boxes=v.boxes; view=v.view||copy(defView); writeCache(v); apply(); }
        else { try{ localStorage.setItem(CACHE_B, JSON.stringify(v)); }catch(e){} STASH.basement=null; }
      } else if(CUR_FLOOR==='basement'){ var lc=readCache(); if(lc && lc.boxes) save(); }
    });
  }
  function switchFloor(name){
    if(name===CUR_FLOOR || isEditing()) return;
    STASH[CUR_FLOOR]={boxes:boxes, view:view};
    CUR_FLOOR=name;
    var D=(name==='basement')?DEF_B:DEF_DC;
    CACHE=(name==='basement')?CACHE_B:CACHE_DC;
    PATH=(name==='basement')?PATH_B:PATH_DC;
    defBoxes=copy(D.boxes); defView=copy(D.view);
    var local=readCache();
    if(local && local.boxes && (name!=='basement' || local.floor==='basement')){ boxes=local.boxes; view=local.view||copy(defView); }
    else if(STASH[name]){ boxes=STASH[name].boxes; view=STASH[name].view; }
    else { boxes=copy(defBoxes); view=copy(defView); }
    selBox=null; clip=null; drag=null;
    histUndo=[]; histRedo=[]; histLast=histSnap();
    panel.classList.toggle('floor-basement', name==='basement');
    applyView(); renderBoxes(); updateBoxBar();
    if(name==='basement') loadBasementRemote();
  }
  window.__dcFloor={ set:switchFloor, get:function(){ return CUR_FLOOR; } };
  window.__dcOutline={
    get:function(){ return { outline: view.poly ? copy(view.poly) : null, defOutline: defView.poly ? copy(defView.poly) : rectOf(defView), refs: refsNow() }; },
    set:function(pts){ setPoly(pts); }
  };
  load();
  updateBoxBar();
})();
</script>
<script>
document.addEventListener('click', function(e){
  if(!e.target || !e.target.closest) return;
  /* kartu suhu di baris atas (card-temp-61) dan kartu suhu di dalam peta (g#mapC61) */
  var c=e.target.closest('[id^="card-temp-"], g[id^="mapC"]');
  if(!c) return;
  if(document.querySelector('.map-panel.map-editing')) return;
  var id = c.id.indexOf('card-temp-')===0 ? c.id.slice('card-temp-'.length) : c.id.slice('mapC'.length);
  if(['61','77','139'].indexOf(id) < 0) return;
  if(typeof openCardHist==='function') openCardHist(id);
});
</script>
<script>
(function(){
 var $=function(id){return document.getElementById(id)};
 var root=document.documentElement;
 function zoneOf(n){return n<17?'cool':n<=25?'ok':n<=26?'warn':'crit'}

 /* ---------- thermo-bar LED per kartu ---------- */
 [['val1','card-temp-61'],['val77','card-temp-77'],['val2','card-temp-139']].forEach(function(m){
  var card=$(m[1]), v=$(m[0]); if(!card||!v) return;
  var main=card.querySelector('.rack-main'); if(!main) return;
  var w=document.createElement('div'); w.className='fx-thermo idle'; w.setAttribute('aria-hidden','true');
  w.innerHTML='<div class="fx-th-wrap"><div class="fx-th-track"></div><i class="fx-th-mark"></i></div><div class="fx-th-scale"><span style="left:0">15</span><span style="left:13.33%">17</span><span style="left:66.67%">25</span><span style="left:73.33%">26</span><span style="left:100%">30°</span></div>';
  main.insertAdjacentElement('afterend',w);
  var mk=w.querySelector('.fx-th-wrap');
  function upd(){var n=parseFloat(v.textContent); if(isNaN(n)){w.classList.add('idle');return;} w.classList.remove('idle'); mk.style.setProperty('--p',(Math.max(0,Math.min(1,(n-15)/15))*100)+'%');}
  try{ new MutationObserver(upd).observe(v,{childList:true,characterData:true,subtree:true}); }catch(e){} upd();
 });

 /* ---------- spotlight kursor ---------- */
 document.addEventListener('pointermove',function(e){var c=e.target.closest&&e.target.closest('.card'); if(!c) return; var r=c.getBoundingClientRect(); c.style.setProperty('--mx',(e.clientX-r.left)+'px'); c.style.setProperty('--my',(e.clientY-r.top)+'px');},{passive:true});

 /* ---------- reveal saat scroll ---------- */
 if('IntersectionObserver' in window){
  root.classList.add('fx-js');
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('fx-in');io.unobserve(e.target);}})},{threshold:.06,rootMargin:'0px 0px -6% 0px'});
  [].forEach.call(document.querySelectorAll('.panel:not(.map-panel)'),function(p){io.observe(p)});
  // jaring pengaman: tampilkan semua setelah 4 dtk bila observer tidak terpicu
  setTimeout(function(){[].forEach.call(document.querySelectorAll('.panel:not(.fx-in)'),function(p){var r=p.getBoundingClientRect(); if(r.top<innerHeight) p.classList.add('fx-in');});},4000);
 }

 /* ---------- dock auto-sembunyi ---------- */
 var dock=document.querySelector('.sidebar');
 if(dock){
  var ly=scrollY, tk2=0;
  addEventListener('scroll',function(){
   if(tk2) return; tk2=requestAnimationFrame(function(){
    tk2=0; var y=scrollY, d=y-ly;
    var nearEnd=y+innerHeight>=document.documentElement.scrollHeight-60;
    if(y<80||d<-6||nearEnd) dock.classList.remove('fx-hide');
    else if(d>10) dock.classList.add('fx-hide');
    ly=y;
   });
  },{passive:true});
  dock.addEventListener('pointerenter',function(){dock.classList.remove('fx-hide')});
  addEventListener('pointermove',function(e){ if(e.clientY>innerHeight-70) dock.classList.remove('fx-hide'); },{passive:true});
 }

 /* ---------- palet perintah ---------- */
 var CMDS=window.__fxCmds=[
  ['Navigasi','Overview','fa-table-cells-large',function(){go('top')}],
  ['Navigasi','Racks','fa-server',function(){go('racks')}],
  ['Navigasi','Peta ruangan','fa-map-location-dot',function(){go('map')}],
  ['Navigasi','Tren suhu','fa-chart-line',function(){go('trends')}],
  ['Navigasi','Insiden','fa-bell',function(){go('incidents')}],
  ['Navigasi','Log aktivitas','fa-list',function(){go('activity')}],
  ['Aksi','Toggle Theme (Dark / Light)','fa-circle-half-stroke',function(){window.toggleTheme&&toggleTheme()}],
  ['Aksi','Nyalakan / matikan suara alarm','fa-volume-high',function(){window.toggleAudio&&toggleAudio()}],
  ['Aksi','Widget mengambang (PiP)','fa-window-restore',function(){window.togglePiPWidget&&togglePiPWidget()}],
  ['Aksi','Telemetry Notification (ON / OFF)','fa-bell',function(){window.dcsdiTelemetryToggle&&dcsdiTelemetryToggle()}],
  ['Aksi','Telemetry Media Notification (ON / OFF)','fa-photo-film',function(){window.dcsdiMediaToggle&&dcsdiMediaToggle()}],
  ['Aksi','Skin (ganti tampilan)','fa-palette',function(){window.openSkins&&openSkins()}],
  ['Aksi','Skin acak','fa-shuffle',function(){window.skinShuffle&&skinShuffle()}],
  ['Aksi','Layout Studio (edit layout, simulasi)','fa-ruler-combined',function(){window.openLayoutStudio&&openLayoutStudio()}],
  ['Aksi','Peta layar penuh','fa-expand',function(){go('map');setTimeout(function(){var b=$('mapFullBtn'); if(b) b.click();},500)}],
  ['Riwayat','Riwayat Rack 61','fa-clock-rotate-left',function(){window.openModal&&openModal('rack_61')}],
  ['Riwayat','Riwayat Rack 77','fa-clock-rotate-left',function(){window.openModal&&openModal('rack_77')}],
  ['Riwayat','Riwayat Rack 139','fa-clock-rotate-left',function(){window.openModal&&openModal('rack_139')}]
 ];
 function go(id){var e=$(id); if(e) e.scrollIntoView({behavior:'smooth',block:'start'});}
 var pal=document.createElement('div'); pal.className='fx-pal'; pal.setAttribute('role','dialog'); pal.setAttribute('aria-label','Command Palette');
 pal.innerHTML='<div class="fx-pal-box"><div class="fx-pal-in"><i class="fa-solid fa-magnifying-glass"></i><input type="text" placeholder="Ketik perintah atau tujuan…" aria-label="Cari perintah" autocomplete="off" spellcheck="false"><kbd>ESC</kbd></div><div class="fx-pal-list"></div><div class="fx-pal-ft"><span>↑↓ pilih</span><span>↵ jalankan</span><span>/ atau Ctrl+K buka</span></div></div>';
 document.body.appendChild(pal);
 var inp=pal.querySelector('input'), list=pal.querySelector('.fx-pal-list'), sel=0, vis=[];
 function render(){
  var q=inp.value.trim().toLowerCase(); vis=CMDS.filter(function(c){return !q||(c[1]+' '+c[0]).toLowerCase().indexOf(q)>-1});
  if(sel>=vis.length) sel=Math.max(0,vis.length-1);
  if(!vis.length){list.innerHTML='<div class="fx-pal-empty">Tidak ada hasil</div>';return;}
  var h='',last='';
  vis.forEach(function(c,i){ if(c[0]!==last){h+='<div class="fx-pal-grp">'+c[0]+'</div>';last=c[0];}
   h+='<div class="fx-pal-it'+(i===sel?' sel':'')+'" data-i="'+i+'"><i class="fa-solid '+c[2]+'"></i>'+c[1]+'</div>'; });
  list.innerHTML=h;
  var s=list.querySelector('.sel'); if(s&&s.scrollIntoView) s.scrollIntoView({block:'nearest'});
 }
 function open(){pal.classList.add('open');inp.value='';sel=0;render();setTimeout(function(){inp.focus()},20);}
 function close(){pal.classList.remove('open');}
 function run(i){var c=vis[i]; if(!c) return; close(); setTimeout(c[3],60);}
 inp.addEventListener('input',function(){sel=0;render()});
 list.addEventListener('click',function(e){var it=e.target.closest('.fx-pal-it'); if(it) run(+it.getAttribute('data-i'));});
 list.addEventListener('pointermove',function(e){var it=e.target.closest('.fx-pal-it'); if(it&&+it.getAttribute('data-i')!==sel){sel=+it.getAttribute('data-i');[].forEach.call(list.querySelectorAll('.fx-pal-it'),function(n){n.classList.toggle('sel',n===it)});}});
 pal.addEventListener('mousedown',function(e){if(e.target===pal) close();});
 addEventListener('keydown',function(e){
  var typing=/^(INPUT|TEXTAREA|SELECT)$/.test((e.target.tagName||''))||e.target.isContentEditable;
  if(pal.classList.contains('open')){
   if(e.key==='Escape'){e.preventDefault();close();}
   else if(e.key==='ArrowDown'){e.preventDefault();sel=Math.min(vis.length-1,sel+1);render();}
   else if(e.key==='ArrowUp'){e.preventDefault();sel=Math.max(0,sel-1);render();}
   else if(e.key==='Enter'){e.preventDefault();run(sel);}
   return;
  }
  if((e.key==='k'||e.key==='K')&&(e.ctrlKey||e.metaKey)){e.preventDefault();open();}
  else if(e.key==='/'&&!typing&&!e.ctrlKey&&!e.metaKey){e.preventDefault();open();}
 });
 /* tombol pembuka di dock */
 if(dock){
  var sep=document.createElement('i'); sep.className='fx-dock-sep';
  var b=document.createElement('button'); b.type='button'; b.className='fx-dock-btn'; b.title='Command Palette (/ or Ctrl+K)'; b.setAttribute('aria-label','Open Command Palette'); b.innerHTML='<i class="fa-solid fa-terminal"></i>';
  b.addEventListener('click',open);
  var nav=dock.querySelector('.side-nav'); if(nav){ nav.insertAdjacentElement('afterend',sep); sep.insertAdjacentElement('afterend',b); }
 }
})();

</script>
<script id="hvac-log-js">
(function(){
  var TZ='Asia/Jakarta', HARI=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'], BLN=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  var $=function(i){return document.getElementById(i)}, units=[], logs={}, status='on', customTs=null, started=false, k1=true, k2=true, pendingUnit=null, editKey=null, round={}, roundList=null, roundOrder=null, roundSequence=null, roundStart=0, editFromRound=false, pickEdit=false, logsReady=false, selMode=false, sel={}, snoozeT=0, remOn=false,
      shCfg={pagi:'07:00',siang:'15:00',malam:'23:00'}, SH=[['pagi','MORNING'],['siang','AFTERNOON'],['malam','NIGHT']];
  function R(p){ try{ return db.ref(p); }catch(e){ return null; } }
  function esc(x){ return String(x==null?'':x).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]}); }
  function parts(ts){ var o={}; new Intl.DateTimeFormat('en-GB',{timeZone:TZ,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false,weekday:'short'}).formatToParts(new Date(ts)).forEach(function(p){o[p.type]=p.value}); if(o.hour==='24')o.hour='00'; return o; }
  function wd(ts){ var d=new Date(new Date(ts).toLocaleString('en-US',{timeZone:TZ})); return HARI[d.getDay()]; }
  function fmt(ts){ var p=parts(ts); return wd(ts)+', '+p.day+' '+BLN[+p.month-1]+' '+p.year+' · '+p.hour+':'+p.minute+' WIB'; }
  function toInput(ts){ var p=parts(ts); return p.year+'-'+p.month+'-'+p.day+'T'+p.hour+':'+p.minute; }
  function nowTs(){ return customTs!=null?customTs:Date.now(); }
  function nat(a,b){ return String(a).localeCompare(String(b),'en',{numeric:true,sensitivity:'base'}); }
  function mins(t){ var m=/^(\d{1,2}):(\d{2})$/.exec(t||''); return m?(+m[1])*60+(+m[2]):null; }
  function okCfg(c){ var a=mins(c&&c.pagi),b=mins(c&&c.siang),d=mins(c&&c.malam); return a!=null&&b!=null&&d!=null&&a<b&&b<d; }
  try{ var _c=JSON.parse(localStorage.getItem('dcsdi-hvac-shift-v1')||'null'); if(okCfg(_c)) shCfg=_c; remOn=localStorage.getItem('dcsdi-hvac-rem2')==='1'; }catch(e){}
  function shiftOf(ts){
    var p=parts(ts), m=(+p.hour)*60+(+p.minute), a=mins(shCfg.pagi), b=mins(shCfg.siang), c=mins(shCfg.malam), id, d=p.year+'-'+p.month+'-'+p.day;
    if(m>=c) id='malam'; else if(m>=b) id='siang'; else if(m>=a) id='pagi'; else { id='malam'; var q=parts(ts-86400000); d=q.year+'-'+q.month+'-'+q.day; }
    return {id:id,date:d};
  }
  function shName(id){ return SH.filter(function(x){return x[0]===id})[0][1]; }
  function shRange(id){ return id==='pagi'?shCfg.pagi+'–'+shCfg.siang:id==='siang'?shCfg.siang+'–'+shCfg.malam:shCfg.malam+'–'+shCfg.pagi; }
  function gOf(o){ return (o.shift&&o.sd)?{id:o.shift,date:o.sd}:shiftOf(o.ts||0); }
  function shDone(g){ var got={}; Object.keys(logs).forEach(function(k){ var o=logs[k], x=gOf(o); if(x.id===g.id&&x.date===g.date) got[o.unit]=1; }); return units.filter(function(u){return got[u]}); }
  function dateLbl(d){ var w=HARI[new Date(d+'T12:00:00Z').getUTCDay()]; return w.slice(0,3)+', '+d.slice(8,10)+' '+BLN[+d.slice(5,7)-1]+' '+d.slice(0,4); }
  function paintShift(){
    var el=$('hvShName'); if(!el) return; var g=shiftOf(nowTs()), got=shDone(g).length;
    el.textContent=shName(g.id)+' SHIFT'; $('hvShSub').textContent=shRange(g.id)+' · '+got+'/'+units.length+' HVAC logged';
  }
  window.hvShCfg=function(){ var b=$('hvShCfgBox'); b.hidden=!b.hidden; if(!b.hidden){ $('hvShA').value=shCfg.pagi; $('hvShB').value=shCfg.siang; $('hvShC').value=shCfg.malam; $('hvShRem').checked=remOn; } };
  window.hvRemSet=function(on){
    remOn=!!on; snoozeT=0; try{ localStorage.setItem('dcsdi-hvac-rem2',remOn?'1':'0'); }catch(e){}
    var r=R('settings/hvac_shift'); if(r) r.set({pagi:shCfg.pagi,siang:shCfg.siang,malam:shCfg.malam,rem:remOn}).catch(function(){ toast('Failed to sync the reminder setting'); });
    remind(); toast(remOn?'Shift reminder ON for all devices':'Shift reminder OFF for all devices');
  };
  window.hvShSave=function(){
    var c={pagi:$('hvShA').value,siang:$('hvShB').value,malam:$('hvShC').value};
    if(!okCfg(c)){ $('hvMsg').textContent='Shift start times must be in chronological order: morning < afternoon < night.'; return; }
    shCfg=c; remOn=$('hvShRem').checked; try{ localStorage.setItem('dcsdi-hvac-shift-v1',JSON.stringify(c)); localStorage.setItem('dcsdi-hvac-rem2',remOn?'1':'0'); }catch(e){}
    var r=R('settings/hvac_shift'); if(r) r.set({pagi:c.pagi,siang:c.siang,malam:c.malam,rem:remOn}).catch(function(){});
    $('hvShCfgBox').hidden=true; $('hvMsg').textContent=''; snoozeT=0; paintShift(); hvRender(); remind(); toast('Shift schedule saved');
  };
  function remind(){
    var el=$('hvRemind'); if(!el) return; var show=false;
    if(remOn&&logsReady&&units.length&&$('hvacModal').style.display!=='flex'&&Date.now()>snoozeT){
      var g=shiftOf(Date.now()), got=shDone(g).length;
      if(got<units.length){ show=true; $('hvRemTxt').innerHTML='<b>'+shName(g.id)+' SHIFT</b> · log HVAC temperature ('+got+'/'+units.length+')'; }
    }
    el.hidden=!show;
  }
  window.hvRemGo=function(){ openHvac(); };
  window.hvRemX=function(){ snoozeT=Date.now()+30*60000; $('hvRemind').hidden=true; };
  setInterval(function(){ remind(); },30000);
  function tick(){ if($('hvacModal').style.display==='flex'&&customTs==null){ $('hvWhen').textContent=fmt(Date.now()); paintShift(); } }
  setInterval(tick,15000);

  function start(){
    if(started) return; started=true;
    var u=R('hvac_units'); if(u) u.on('value',function(s){ var v=s.val(); units=v?Object.keys(v).map(function(k){return v[k]}).sort(nat):[]; fillUnits(); paintShift(); remind(); });
    var l=R('hvac_log'); if(l) l.limitToLast(300).on('value',function(s){ logs=s.val()||{}; logsReady=true; $('hvCount').textContent='('+Object.keys(logs).length+')'; hvRender(); paintShift(); remind(); });
    var sc=R('settings/hvac_shift'); if(sc) sc.on('value',function(x){ var c=x.val(); if(okCfg(c)){ shCfg={pagi:c.pagi,siang:c.siang,malam:c.malam}; remOn=c.rem===true; try{ localStorage.setItem('dcsdi-hvac-shift-v1',JSON.stringify(shCfg)); localStorage.setItem('dcsdi-hvac-rem2',remOn?'1':'0'); }catch(e){} var cb=$('hvShRem'); if(cb) cb.checked=remOn; paintShift(); hvRender(); remind(); } });
    var pc=R('settings/hvac_card_pos'); if(pc) pc.on('value',function(x){ if(hvDrag) return; cpos=x.val()||{}; try{ localStorage.setItem(POSK,JSON.stringify(cpos)); }catch(e){} lastSig=''; mapRender(); });
    if(!u&&!l) $('hvMsg').textContent='Database connection unavailable.';
  }
  function fillUnits(){
    var cur=$('hvUnit').value, f=$('hvFilter').value;
    $('hvUnit').innerHTML=units.length?units.map(function(n){return '<option>'+esc(n)+'</option>'}).join(''):'<option value="">— Add a unit using + —</option>';
    var selected=(cur&&units.indexOf(cur)>-1)?cur:(units[0]||'');
    if(selected) $('hvUnit').value=selected;
    $('hvFilter').innerHTML='<option value="">All HVAC Units</option>'+units.map(function(n){return '<option>'+esc(n)+'</option>'}).join('');
    if(f&&units.indexOf(f)>-1) $('hvFilter').value=f;
    applyPending();
    // The HVAC unit list can arrive asynchronously after the entry form opens.
    // Reinitialize compressor visibility/state when that happens, not only on unit changes.
    if(selected && $('hvacModal').style.display==='flex' && $('hvForm').style.display!=='none' && selected!==cur){
      prefillFor(selected);
    } else {
      paintK();
    }
    paintRound();
  }
  function need(){ return roundList?units.filter(function(u){return roundList.indexOf(norm(u))>-1}):units.slice(); }
  function doneCount(){ return need().filter(function(u){return round[u]}).length; }
  function buildRoundOrder(sequence){
    var base=need().slice(), order=base.slice(), nums;
    if(sequence==='1 - 5') nums=[1,2,3,4,5];
    else if(sequence==='1 - 5 - 2 - 4 - 3') nums=[1,5,2,4,3];
    else if(sequence==='Random'){
      for(var i=order.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=order[i];order[i]=order[j];order[j]=t;}
      return order;
    } else return order;
    var picked=[];
    nums.forEach(function(n){var found=base.find(function(u){return new RegExp('(?:^|\\D)'+n+'$').test(u);});if(found&&picked.indexOf(found)<0)picked.push(found);});
    base.forEach(function(u){if(picked.indexOf(u)<0)picked.push(u);});
    return picked;
  }
  function nextOpen(from){
    var n=roundOrder||need(), i=n.indexOf(from); if(i<0)i=-1;
    for(var k=1;k<=n.length;k++){var u=n[(i+k)%n.length];if(!round[u]&&need().indexOf(u)>-1)return u;}
    return null;
  }
  function paintRound(){
    var el=$('hvRound'); if(!el) return; var n=need(), show=n.length>1&&(!editKey||editFromRound)&&$('hvForm').style.display!=='none'; el.hidden=!show; if(!show) return;
    var d=doneCount(), cur=$('hvUnit').value;
    el.innerHTML='<div class="hr-t"><span>Entry Round</span><b>'+d+' / '+n.length+' completed</b></div><div class="hr-bar"><i style="width:'+(d/n.length*100)+'%"></i></div><div class="hr-c">'
      +n.map(function(u){ return '<button type="button" data-u="'+esc(u)+'" class="'+(round[u]?'on':'')+(u===cur?' cur':'')+'" onclick="hvPick(this.dataset.u)">'+(round[u]?'✓ ':'')+esc(u)+'</button>'; }).join('')
      +'</div>';
  }
  function roundKeyFor(u){ var best=null; Object.keys(logs).forEach(function(k){ var o=logs[k]; if(o.unit===u&&(o.created||0)>=roundStart-2000&&(!best||(o.created||0)>(logs[best].created||0))) best=k; }); return best; }
  function latestKeyFor(name){ var n=norm(name), best=null; Object.keys(logs).forEach(function(k){ var o=logs[k]; if(norm(o.unit)===n&&(!best||o.ts>logs[best].ts)) best=k; }); return best; }
  function seqLabel(v){ return (v==='Standard'||v==='1 - 5 - 2 - 4 - 3')?v:'Standard'; }
  function prefillFor(m){ var l=latestFor(m); $('hvSp').value=l&&l.sp!=null?l.sp:''; $('hvPressure').value=l&&l.pressure||'Normal'; prPaint(); $('hvSequence').value=seqLabel(l&&l.sequence); hvStatus('on'); k1=true; k2=true; paintK(); }
  window.hvPick=function(u){ if(round[u]){ var k=roundKeyFor(u); if(k){ pickEdit=true; hvEdit(k); return; } } if(editKey){ editKey=null; editFromRound=false; $('hvTemp').value=''; $('hvHum').value=''; $('hvNote').value=''; customTs=null; $('hvTime').style.display='none'; $('hvWhen').textContent=fmt(Date.now()); uiEdit(); } $('hvUnit').value=u; prefillFor(u); if(roundSequence) $('hvSequence').value=roundSequence; paintRound(); try{ $('hvTemp').focus(); }catch(e){} };
  window.hvTryClose=function(){ var n=need().length, d=doneCount(); if(!editKey&&!roundList&&d>0&&d<n&&!confirm('Only '+d+' of '+n+' HVAC units have been logged.\n\nClose without completing the remaining units?')) return; closeHvac(); };
  window.openHvac=function(){ start(); selMode=false; sel={}; $('hvTools2').hidden=false; $('hvSelBar').hidden=true; round={}; roundList=null; roundOrder=null; roundSequence=null; roundStart=Date.now(); editFromRound=false; pickEdit=false; editKey=null; uiEdit(); customTs=null; $('hvTime').style.display='none'; $('hvWhen').textContent=fmt(Date.now()); $('hvMsg').textContent=''; $('hvPressure').value='Normal'; $('hvSequence').value='Standard'; k1=true; k2=true; paintK(); $('hvRemind').hidden=true; $('hvShCfgBox').hidden=true; $('hvacModal').style.display='flex'; document.dispatchEvent(new CustomEvent('dcsdi-hvac',{detail:true})); hvTab('form'); paintShift(); if(units.length){ $('hvUnit').value=units[0]; prefillFor(units[0]); } paintRound(); };
  window.closeHvac=function(){ $('hvacModal').style.display='none'; document.dispatchEvent(new CustomEvent('dcsdi-hvac',{detail:false})); setTimeout(remind,300); editKey=null; editFromRound=false; uiEdit(); };
  window.hvTab=function(t){ var f=t==='form'; $('hvForm').style.display=f?'grid':'none'; $('hvListWrap').style.display=f?'none':'block'; $('hvTabForm').classList.toggle('on',f); $('hvTabList').classList.toggle('on',!f); if(!f) hvRender(); paintRound(); };
  window.hvStatus=function(v){ status=v; k1=(v==='on'); k2=(v==='on'); paintK(); [].forEach.call(document.querySelectorAll('.hv-seg button'),function(b){ b.classList.toggle('on',b.dataset.v===v); });  };
  function toast(t){
    var e=$('hvToast'); if(!e){ e=document.createElement('div'); e.id='hvToast'; e.setAttribute('role','status'); document.body.appendChild(e); }
    e.textContent=t; e.classList.add('show'); clearTimeout(e._t); e._t=setTimeout(function(){ e.classList.remove('show'); },3200);
  }
  function compressorCount(unit){ var m=String(unit||'').match(/(?:^|\D)([1-5])$/); return m&&(+m[1] <= 3)?2:1; }
  function paintK(){ var b1=$('hvK1'), b2=$('hvK2'), dual=compressorCount($('hvUnit').value)===2; if(b1){ b1.classList.toggle('on',k1); b1.textContent='COMP 1 · '+(k1?'ON':'OFF'); } if(b2){ b2.hidden=!dual; b2.classList.toggle('on',k2); b2.textContent='COMP 2 · '+(k2?'ON':'OFF'); } }
  window.hvK=function(n){ if(n===2){ k2=!k2; } else { k1=!k1; } paintK(); };
  $('hvUnit').addEventListener('change',function(){ if(!editKey){ k1=true; k2=true; paintK(); } });
  window.hvEditTime=function(){ var i=$('hvTime'); i.style.display=i.style.display==='none'?'block':'none'; if(i.style.display==='block'){ i.value=toInput(nowTs()); i.onchange=function(){ if(i.value){ customTs=new Date(i.value+':00+07:00').getTime(); $('hvWhen').textContent=fmt(customTs); paintShift(); } }; } else { customTs=null; $('hvWhen').textContent=fmt(Date.now()); paintShift(); } };
  window.hvAddUnit=function(){
    var n=(prompt('Enter the new HVAC unit name:')||'').trim().slice(0,30); if(!n) return;
    if(units.some(function(x){return x.toLowerCase()===n.toLowerCase()})){ $('hvUnit').value=units.filter(function(x){return x.toLowerCase()===n.toLowerCase()})[0]; return; }
    var r=R('hvac_units'); if(!r){ $('hvMsg').textContent='Database connection unavailable.'; return; }
    r.push(n).then(function(){ setTimeout(function(){ $('hvUnit').value=n; },300); }).catch(function(e){ $('hvMsg').textContent='Unable to add HVAC unit: '+(e&&e.message||e); });
  };
  function uiEdit(){
    var on=!!editKey, o=on?logs[editKey]:null;
    $('hvEditBar').hidden=!on; $('hvSave').textContent=on?'SAVE CHANGES':'SAVE ENTRY';
    if(on&&o) $('hvEditTxt').textContent='Editing: '+o.unit+' · '+fmt(o.ts);
    paintRound();
  }
  window.hvEdit=function(k){
    var o=logs[k]; if(!o) return; editKey=k; editFromRound=pickEdit; pickEdit=false;
    var sel=$('hvUnit'); if(![].some.call(sel.options,function(x){return x.value===o.unit})) sel.add(new Option(o.unit,o.unit));
    sel.value=o.unit; hvStatus(o.status||'on'); if(o.k1!=null) k1=!!o.k1; k2=o.k2!=null?!!o.k2:true; paintK(); $('hvPressure').value=o.pressure||'Normal'; prPaint(); $('hvSequence').value=seqLabel(o.sequence);
    $('hvTemp').value=o.temp!=null?o.temp:''; $('hvSp').value=o.sp!=null?o.sp:''; $('hvHum').value=o.hum!=null?o.hum:''; $('hvNote').value=o.note||'';
    customTs=o.ts; $('hvTime').style.display='none'; $('hvWhen').textContent=fmt(o.ts); $('hvMsg').textContent='';
    hvTab('form'); uiEdit();
  };
  window.hvEditCancel=function(){ editKey=null; editFromRound=false; $('hvTemp').value=''; $('hvHum').value=''; $('hvNote').value=''; customTs=null; $('hvTime').style.display='none'; $('hvWhen').textContent=fmt(Date.now()); $('hvMsg').textContent=''; uiEdit(); };
  window.hvSubmit=function(){
    var unit=$('hvUnit').value, raw=$('hvTemp').value.trim(), temp=raw===''?null:Number(raw), msg=$('hvMsg');
    if(!unit){ msg.textContent='Please select or add an HVAC unit.'; return; }
    if(temp==null||!isFinite(temp)){ msg.textContent='Enter the room temperature. This field is required even when the unit is OFF.'; return; }
    if(temp!=null&&(!isFinite(temp)||temp<-10||temp>80)){ msg.textContent='Please enter a valid temperature.'; return; }
    var sraw=$('hvSp').value.trim(), sp=sraw===''?null:Number(sraw);
    if(sp!=null&&(!isFinite(sp)||sp<-10||sp>80)){ msg.textContent='Please enter a valid setpoint.'; return; }
    var hraw=$('hvHum').value.trim(), hum=hraw===''?null:Number(hraw);
    if(hum!=null&&(!isFinite(hum)||hum<0||hum>100)){ msg.textContent='Humidity must be between 0 and 100%.'; return; }
    var wasEdit=editKey, wasFR=editFromRound, r=R(wasEdit?'hvac_log/'+wasEdit:'hvac_log'); if(!r){ msg.textContent='Database connection unavailable.'; return; }
    var b=$('hvSave'); b.disabled=true;
    var g0=(wasEdit&&logs[wasEdit]&&logs[wasEdit].ts===nowTs()&&logs[wasEdit].shift&&logs[wasEdit].sd)?{id:logs[wasEdit].shift,date:logs[wasEdit].sd}:shiftOf(nowTs());
    var rec={shift:g0.id,sd:g0.date,unit:unit,status:status,pressure:$('hvPressure').value,sequence:$('hvSequence').value,temp:temp,hum:hum,sp:sp,k1:k1,k2:compressorCount(unit)===2?k2:null,note:$('hvNote').value.trim().slice(0,200),ts:nowTs()};
    var job=wasEdit?r.update(Object.assign(rec,{edited:Date.now()})):r.push(Object.assign(rec,{created:Date.now()}));
    job.then(function(){
      var ok=(wasEdit?'Updated: ':'Saved: ')+unit+' · '+status.toUpperCase()+(temp!=null?' · '+temp.toFixed(1)+' °C':'')+(hum!=null?' · '+String(+hum.toFixed(1))+' %':'')+(sp!=null?' · SP '+sp+' °C':'')+' · Compressor 1 '+(k1?'ON':'OFF')+(compressorCount(unit)===2?' · Compressor 2 '+(k2?'ON':'OFF'):'')+' · '+$('hvPressure').value+' · '+$('hvSequence').value+' · '+fmt(nowTs());
      msg.textContent=''; editKey=null;
      $('hvTemp').value=''; $('hvHum').value=''; $('hvNote').value=''; customTs=null; $('hvTime').style.display='none'; $('hvWhen').textContent=fmt(Date.now());
      if(wasEdit){ editFromRound=false; if(wasFR){ var n2=nextOpen(unit); toast('Updated: '+unit+' · '+(temp!=null?temp.toFixed(1)+' °C':'')); uiEdit(); if(n2) hvPick(n2); else closeHvac(); return; } uiEdit(); closeHvac(); toast(ok); return; }
      round[unit]=true; if(!roundSequence){roundSequence=$('hvSequence').value||'Standard'; roundOrder=buildRoundOrder(roundSequence);} var nx=roundList?null:nextOpen(unit), n=need().length;
      if(!nx){ uiEdit(); closeHvac(); toast(ok+(n>1?'  ✓ All '+n+' HVAC units completed':'')); return; }
      toast('Saved '+unit+' ('+doneCount()+'/'+n+') — Next: '+nx); uiEdit(); hvPick(nx);
    }).catch(function(e){ msg.textContent='Failed to save: '+(e&&e.message||e); }).then(function(){ b.disabled=false; });
  };
  function rows(){ var f=$('hvFilter').value, sf=$('hvShFilter')?$('hvShFilter').value:''; return Object.keys(logs).map(function(k){var o=logs[k]; o._k=k; return o}).filter(function(o){return (!f||o.unit===f)&&(!sf||gOf(o).id===sf)}).sort(function(a,b){return (b.created||b.ts||0)-(a.created||a.ts||0)}); }
  function badge(){
    var td=toInput(Date.now()).slice(0,10), all=Object.keys(logs).map(function(k){return logs[k]}), n=0, last={};
    all.forEach(function(o){ if(toInput(o.ts).slice(0,10)===td) n++; if(!last[o.unit]||o.ts>last[o.unit].ts) last[o.unit]=o; });
    var on=Object.keys(last).some(function(u){return last[u].status==='on'}), b=$('hvBadge'), f=$('hvFan');
    if(b){ b.hidden=!n; b.textContent=n; } if(f) f.classList.toggle('hv-spin',on);
  }
  function prCls(v){ return /^(High|Low) Press/.test(String(v||'')); } function prHtml(v){ v=String(v==null?'':v); var e=v.replace(/&/g,'&amp;').replace(/</g,'&lt;'); return prCls(v)?'<b class="pr-red">'+e+'</b>':e; } function prPaint(){ var e=document.getElementById('hvPressure'); if(e) e.classList.toggle('pr-bad',prCls(e.value)); } window.prPaint=prPaint;
  function meta(o){
    var a=[]; if(o.sp!=null) a.push('SP '+o.sp+'°'); if(o.k1!=null) a.push('C1 '+(o.k1?'ON':'OFF')); if(o.k2!=null) a.push('C2 '+(o.k2?'ON':'OFF')); if(o.pressure) a.push(prHtml(o.pressure)); 
    return a.length?'<div class="n hv-meta">'+a.join(' · ')+'</div>':'';
  }
  function metaTxt(o){ var a=[]; if(o.sp!=null) a.push('SP '+o.sp+'°'); if(o.k1!=null) a.push('C1 '+(o.k1?'ON':'OFF')); if(o.k2!=null) a.push('C2 '+(o.k2?'ON':'OFF')); if(o.pressure) a.push('('+prHtml(o.pressure)+')');  return a.join('  '); }
  function ordered(a){
    var m={}, gs=[];
    a.forEach(function(o){ var g=gOf(o), k=g.date+'|'+g.id; if(!m[k]){ m[k]={items:[],max:0}; gs.push(m[k]); } m[k].items.push(o); var c=o.created||o.ts||0; if(c>m[k].max) m[k].max=c; });
    gs.forEach(function(g){ g.items.sort(function(x,y){ return nat(x.unit,y.unit)||((y.created||y.ts||0)-(x.created||x.ts||0)); }); });
    gs.sort(function(x,y){ return y.max-x.max; });
    return gs;
  }
  function metaTxt(o){ var a=[]; if(o.sp!=null) a.push('SP '+o.sp+'°'); if(o.k1!=null) a.push('C1 '+(o.k1?'ON':'OFF')); if(o.k2!=null) a.push('C2 '+(o.k2?'ON':'OFF')); if(o.pressure) a.push('('+prHtml(o.pressure)+')');  return a.join('  '); }
  function paintSel(){ var n=Object.keys(sel).length, b=$('hvSelDel'); if(b){ b.textContent='DELETE ('+n+')'; b.disabled=!n; } }
  /* ===== Riwayat per sesi: setiap waktu pencatatan (mis. 08:00 dan 11:00) menjadi satu baris; ketuk untuk melihat data yang diinput saat itu ===== */
  var detailKeys=null, SESS_GAP=30*60000;
  function sessions(a){
    var arr=a.slice().sort(function(x,y){ return (y.ts||0)-(x.ts||0); }), out=[], cur=null, last=0;
    arr.forEach(function(o){
      var d=toInput(o.ts).slice(0,10);
      if(!cur||cur.d!==d||(last-o.ts)>SESS_GAP){ cur={items:[],d:d,start:o.ts,end:o.ts}; out.push(cur); }
      cur.items.push(o); cur.start=Math.min(cur.start,o.ts); cur.end=Math.max(cur.end,o.ts); last=o.ts;
    });
    out.forEach(function(g){ g.items.sort(function(x,y){ return nat(x.unit,y.unit)||((x.ts||0)-(y.ts||0)); }); g.keys=g.items.map(function(o){ return o._k; }); });
    return out;
  }
  function detailHtml(g){
    var p=parts(g.start), shn=shName(gOf(g.items[0]).id);
    var h='<div class="hv-dh"><button type="button" class="hv-back" data-back="1"><i class="fa-solid fa-chevron-left"></i> HISTORY</button><div class="dt"><b>'+p.hour+':'+p.minute+'</b><small>'+dateLbl(g.d)+' · '+shn+' · '+g.items.length+' HVAC</small></div></div>';
    g.items.forEach(function(o){
      var on=o.status==='on', q=parts(o.ts), mt=metaTxt(o);
      h+='<div class="hv-it" data-k="'+o._k+'"><div class="u">'+esc(o.unit)+'<span class="hv-pill '+(on?'on':'off')+'">'+(on?'ON':'OFF')+'</span></div><div class="t">'+(o.temp!=null?Number(o.temp).toFixed(1)+' °C':'—')+'</div><div class="hu">'+(o.hum!=null?'· '+String(+Number(o.hum).toFixed(1))+'%':'')+'</div><div class="w">'+q.hour+':'+q.minute+(mt?' · '+mt:'')+(o.edited?' · edited':'')+'</div><div class="ac"><button type="button" class="d" title="Edit log" onclick="hvEdit(\''+o._k+'\')"><i class="fa-solid fa-pen"></i></button><button type="button" class="d" title="Delete log" onclick="hvDel(\''+o._k+'\')"><i class="fa-solid fa-trash"></i></button></div>'+(o.note?'<div class="n">'+esc(o.note)+'</div>':'')+'</div>';
    });
    return h;
  }
  window.hvRender=function(){
    badge(); try{ mapRender(); }catch(e){} try{ paintShift(); }catch(e){}
    var box=$('hvList'); if(!box) return; var wrap=$('hvListWrap'), a=rows(), ss=sessions(a), det=null;
    if(detailKeys){ det=ss.filter(function(g){ return g.keys.some(function(k){ return detailKeys.indexOf(k)>-1; }); })[0]||null; if(!det) detailKeys=null; else detailKeys=det.keys; }
    if(wrap) wrap.classList.toggle('hv-detail',!!det);
    if(!a.length){ box.innerHTML='<div class="hv-empty">No logs yet.</div>'; paintSel(); return; }
    if(det){ box.innerHTML=detailHtml(det); paintSel(); return; }
    var h='', lastD='', pk=selMode;
    ss.forEach(function(g){
      var p=parts(g.start);
      if(g.d!==lastD){ lastD=g.d; var n=ss.filter(function(x){ return x.d===g.d; }).length; h+='<div class="hv-gh"><span>'+dateLbl(g.d)+'</span><em>'+n+' log'+(n>1?'s':'')+'</em></div>'; }
      var on=g.items.filter(function(o){ return o.status==='on'; }).length, off=g.items.length-on;
      var tp=g.items.filter(function(o){ return o.temp!=null; }).map(function(o){ return +o.temp; }), avg=tp.length?tp.reduce(function(x,y){ return x+y; },0)/tp.length:null;
      var all=pk&&g.keys.every(function(k){ return sel[k]; });
      h+='<div class="hv-ss'+(pk?' pk':'')+(all?' sl':'')+'" data-ks="'+g.keys.join(',')+'" role="button" tabindex="0">'+(pk?'<input type="checkbox" class="ck" tabindex="-1"'+(all?' checked':'')+'>':'')
        +'<div class="tm">'+p.hour+':'+p.minute+'</div><div class="mid"><div class="l1"><b>'+g.items.length+' HVAC</b><span class="hv-sh">'+shName(gOf(g.items[0]).id)+'</span></div>'
        +'<div class="l2">ON '+on+(off?' · OFF '+off:'')+(avg!=null?' · avg '+avg.toFixed(1)+' °C':'')+'</div></div><i class="fa-solid fa-chevron-right ch"></i></div>';
    });
    box.innerHTML=h;
    paintSel();
  };
  function openSess(el){
    var ks=(el.getAttribute('data-ks')||'').split(',').filter(Boolean); if(!ks.length) return;
    if(selMode){ var all=ks.every(function(k){ return sel[k]; }); ks.forEach(function(k){ if(all) delete sel[k]; else sel[k]=1; }); hvRender(); return; }
    detailKeys=ks; hvRender(); $('hvList').scrollTop=0;
  }
  $('hvList').addEventListener('click',function(e){
    if(e.target.closest&&e.target.closest('[data-back]')){ detailKeys=null; hvRender(); return; }
    var ss=e.target.closest&&e.target.closest('.hv-ss'); if(ss) openSess(ss);
  });
  $('hvList').addEventListener('keydown',function(e){ if(e.key!=='Enter'&&e.key!==' ') return; var ss=e.target.closest&&e.target.closest('.hv-ss'); if(ss){ e.preventDefault(); openSess(ss); } });
  window.hvSelMode=function(on){ selMode=!!on; sel={}; $('hvTools2').hidden=selMode; $('hvSelBar').hidden=!selMode; hvRender(); };
  window.hvSelAll=function(){ var a=rows(), all=a.length&&a.every(function(o){return sel[o._k]}); sel={}; if(!all) a.forEach(function(o){ sel[o._k]=1; }); hvRender(); };
  window.hvDelSel=function(){
    var ks=Object.keys(sel); if(!ks.length) return;
    if(!confirm('Permanently delete '+ks.length+' selected log(s)?\n\nThis cannot be undone.')) return;
    var r=R('hvac_log'); if(!r){ alert('Database connection unavailable.'); return; } var u={}; ks.forEach(function(k){ u[k]=null; });
    r.update(u).then(function(){ toast(ks.length+' log(s) deleted'); hvSelMode(false); }).catch(function(e){ alert('Failed to delete: '+(e&&e.message||e)); });
  };
  window.hvDelAll=function(){
    var n=Object.keys(logs).length; if(!n){ alert('No logs yet.'); return; }
    if(!confirm('Permanently DELETE ALL HVAC log history ('+(n>=300?n+'+':n)+' logs)?\n\nThis cannot be undone. Tip: download the CSV first if you need an archive.')) return;
    var r=R('hvac_log'); if(!r){ alert('Database connection unavailable.'); return; }
    r.remove().then(function(){ toast('All HVAC history deleted'); hvSelMode(false); }).catch(function(e){ alert('Failed to delete: '+(e&&e.message||e)); });
  };
  window.hvDel=function(k){ if(!confirm('Delete this log?')) return; var r=R('hvac_log/'+k); if(r) r.remove().catch(function(e){ alert('Failed to delete: '+(e&&e.message||e)); }); };
  window.hvCsv=function(){
    var a=rows(); if(!a.length){ alert('No logs yet.'); return; }
    a=a.slice().reverse();
    var q=function(x){ return '"'+String(x==null?'':x).replace(/"/g,'""')+'"'; };
    var c=['Day,Date,Time (WIB),Shift,Unit,Status,Pressure Status,Sequence,Temperature (C),Setpoint (C),Humidity (%),Compressor 1,Compressor 2,Notes'].concat(a.map(function(o){ var p=parts(o.ts); return [wd(o.ts),p.day+'-'+p.month+'-'+p.year,p.hour+':'+p.minute,shName(gOf(o).id),q(o.unit),(o.status||'').toUpperCase(),q(o.pressure||'Normal'),q(seqLabel(o.sequence)),o.temp!=null?o.temp:'',o.sp!=null?o.sp:'',o.hum!=null?o.hum:'',o.k1==null?'':(o.k1?'ON':'OFF'),o.k2==null?'':(o.k2?'ON':'OFF'),q(o.note)].join(','); })).join('\n');
    var l=document.createElement('a'); l.href=URL.createObjectURL(new Blob(['﻿'+c],{type:'text/csv;charset=utf-8'})); l.download='hvac_log_'+toInput(Date.now()).slice(0,10)+'.csv'; l.click(); setTimeout(function(){URL.revokeObjectURL(l.href)},1000);
  };

  /* ===== Peta: kartu HVAC saat kotak ber-nama HVAC diklik + penanda ON/OFF ===== */
  var norm=function(x){ return String(x||'').toLowerCase().replace(/\s+/g,''); };
  window.hvSnap=function(){ return units.map(function(u){ var l=latestFor(u); return l?{n:u,on:l.status==='on',t:l.temp,ts:l.ts}:null; }).filter(Boolean); }; function latestFor(name){ var n=norm(name), best=null; Object.keys(logs).forEach(function(k){ var o=logs[k]; if(norm(o.unit)===n&&(!best||o.ts>best.ts)) best=o; }); return best; }
  function isHvacName(name){ name=String(name||'').trim(); return !!name&&(units.some(function(u){return norm(u)===norm(name)})||/^(hvac|crac|ac)(?![a-z])/i.test(name)); }
  function boxNameOf(key){ try{ return (JSON.parse(localStorage.getItem('dcsdi-box-names-v3')||'{}')||{})[key]||''; }catch(e){ return ''; } }
  function ago(ts){ var m=Math.round((Date.now()-ts)/60000); if(m<1) return 'just now'; if(m<60) return m+' min ago'; var h=Math.floor(m/60); if(h<24) return h+' h ago'; return Math.floor(h/24)+' d ago'; }
  var STALE=4*3600000;
  function applyPending(){
    if(!pendingUnit) return; var m=units.filter(function(u){return norm(u)===norm(pendingUnit)})[0]; if(!m) return;
    $('hvUnit').value=m; pendingUnit=null; paintRound(); var l=latestFor(m);
    if(l){ $('hvSp').value=l.sp!=null?l.sp:''; } hvStatus('on'); k1=true; k2=true; paintK();
  }
  window.hvacOpenFor=function(name){
    start(); openHvac(); pendingUnit=name;
    if(!units.some(function(u){return norm(u)===norm(name)})){ var r=R('hvac_units'); if(r) r.push(String(name).trim().slice(0,30)); } else applyPending();
  };
  window.hvacEditFor=function(name){ start(); var k=latestKeyFor(name); openHvac(); if(k) hvEdit(k); };
  window.hvacHistoryFor=function(name){
    start(); openHvac(); hvTab('list'); var m=units.filter(function(u){return norm(u)===norm(name)})[0]; if(m){ $('hvFilter').value=m; hvRender(); }
  };
  var card=document.createElement('div'); card.id='hvCard'; card.className='hv-card'; card.hidden=true; document.body.appendChild(card);
  var cardRect=null, bypass=false, openedAt=0;
  function zc(t){ try{ return ZONE_TXT[zoneOf(t)]; }catch(e){ return 'inherit'; } }
  function showCard(name,cx,cy,rect){
    cardRect=rect; var o=latestFor(name), h='<div class="hc-h"><b>'+esc(name)+'</b>';
    if(o){ h+='<span class="hv-pill '+(o.status==='on'?'on':'off')+'">'+(o.status==='on'?'ON':'OFF')+'</span>'; }
    h+='<button type="button" class="hc-x" onclick="hvCardClose()" aria-label="Close">✕</button></div>';
    { if(!o) o={_none:1,ts:0};
      var d=(o.temp!=null&&o.sp!=null)?(o.temp-o.sp):null, old=Date.now()-o.ts>STALE;
      h+='<div class="hc-g"><div><small>TEMP</small><b'+(o.temp!=null?' style="color:'+zc(o.temp)+'"':'')+'>'+(o.temp!=null?Number(o.temp).toFixed(1)+'°':'—')+'</b></div>'
        +'<div><small>HUMIDITY</small><b>'+(o.hum!=null?String(+Number(o.hum).toFixed(1))+'%':'—')+'</b></div>'
        +'<div><small>SET POINT</small><b>'+(o.sp!=null?Number(o.sp).toFixed(1)+'°':'—')+'</b>'+(d!=null?'<em>'+(d>0?'+':'')+d.toFixed(1)+'°</em>':'')+'</div></div>';
      h+='<div class="hc-k"><span>Compressor 1 <i class="hv-pill '+(o.k1==null?'off':o.k1?'on':'off')+'">'+(o.k1==null?'–':o.k1?'ON':'OFF')+'</i></span>'+(compressorCount(name)===2?'<span>Compressor 2 <i class="hv-pill '+(o.k2==null?'off':o.k2?'on':'off')+'">'+(o.k2==null?'–':o.k2?'ON':'OFF')+'</i></span>':'')+'</div><div class="hc-m hc-pr"><span class="nw">Pressure: '+(o._none?'—':prHtml(o.pressure||'Normal'))+'</span><span class="nw">Sequence: '+(o._none?'—':esc(seqLabel(o.sequence)||'Standard'))+'</span></div>';
      h+='<div class="hc-m">'+(o._none?'No records yet for this unit':fmt(o.ts)+' · '+ago(o.ts))+'</div>';
      if(o.note) h+='<div class="hc-n">'+esc(o.note)+'</div>';
    }
    h+='<div class="hc-b"><button type="button" class="hv-save" data-a="new">NEW ENTRY</button>'+(!o._none?'<button type="button" data-a="edit">EDIT ENTRY</button>':'')+'<button type="button" data-a="hist">VIEW HISTORY</button><button type="button" data-a="ren">RENAME UNIT</button></div>';
    card.innerHTML=h; card.dataset.name=name; card.hidden=false; openedAt=Date.now();
    if(window.innerWidth<=640){ card.style.left='12px'; card.style.right='12px'; card.style.top='auto'; card.style.bottom='84px'; card.style.width='auto'; }
    else{ card.style.right='auto'; card.style.bottom='auto'; card.style.width='290px';
      var w=290,hh=card.offsetHeight||230,x=Math.min(Math.max(8,cx+14),window.innerWidth-w-8),y=Math.min(Math.max(8,cy-20),window.innerHeight-hh-8); card.style.left=x+'px'; card.style.top=y+'px'; }
  }
  window.hvCardClose=function(){ card.hidden=true; };
  card.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('button[data-a]'); if(!b) return; var a=b.dataset.a, name=card.dataset.name; hvCardClose();
    if(a==='new') hvacOpenFor(name); else if(a==='edit') hvacEditFor(name); else if(a==='hist') hvacHistoryFor(name);
    else if(a==='ren'&&cardRect){ bypass=true; cardRect.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true})); bypass=false; }
  });
  document.addEventListener('click',function(e){ if(!card.hidden&&Date.now()-openedAt>150&&!card.contains(e.target)) hvCardClose(); },true);
  document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&!card.hidden) hvCardClose(); });
  var msvg=document.querySelector('#mapPanel .map-svg');
  if(msvg) msvg.addEventListener('click',function(e){
    if(bypass||document.getElementById('mapPanel').classList.contains('map-editing')||document.getElementById('mapPanel').classList.contains('floor-basement')) return;
    var r=e.target.closest&&e.target.closest('rect.nr, rect.cg, rect.d1, rect.d2, rect.d3'); if(!r) return;
    var nm=boxNameOf(r.getAttribute('data-key')); if(!isHvacName(nm)) return;
    e.stopImmediatePropagation(); e.preventDefault(); start(); showCard(nm,e.clientX,e.clientY,r);
  },true);
  /* kartu HVAC di dalam peta: bentuk sama dengan kartu rack (panah), warna biru */
  var NS='http://www.w3.org/2000/svg', mlayer=null, lastSig='';
  function mk(n,at,cl){ var e=document.createElementNS(NS,n); Object.keys(at).forEach(function(k){ e.setAttribute(k,at[k]); }); if(cl) e.setAttribute('class',cl); return e; }
  function hit(cx,cy,hw,hh,dx,dy){ var t=Math.min(dx?hw/Math.abs(dx):1e9,dy?hh/Math.abs(dy):1e9); return [cx+dx*t,cy+dy*t]; }
  function overlap(a,b,m){ return a.x<b.x+b.w+m&&a.x+a.w+m>b.x&&a.y<b.y+b.h+m&&a.y+a.h+m>b.y; }
  var POSK='dcsdi-hvac-cardpos-v1', cpos={}, curItems=[], hvDrag=null;
  try{ cpos=JSON.parse(localStorage.getItem(POSK)||'{}')||{}; }catch(e){}
  function pk(n){ return norm(n).replace(/[.$#\[\]\/]/g,'_'); }
  function savePos(){ try{ localStorage.setItem(POSK,JSON.stringify(cpos)); }catch(e){} var r=R('settings/hvac_card_pos'); if(r) r.set(Object.keys(cpos).length?cpos:null).catch(function(){}); }
  function isEdit(){ return !!(panelEl&&panelEl.classList.contains('map-editing')); }
  function svgPt(e){ var m=msvg.getScreenCTM(); if(!m) return {x:0,y:0}; var pt=msvg.createSVGPoint(); pt.x=e.clientX; pt.y=e.clientY; return pt.matrixTransform(m.inverse()); }
  var origVB=null, appliedVB=null, panelEl=document.getElementById('mapPanel');
  function setRatio(vb){ try{ document.documentElement.style.setProperty('--map-ratio',(vb[2]/vb[3]).toFixed(4)); }catch(e){} }
  function restoreVB(){ if(appliedVB&&origVB){ msvg.setAttribute('viewBox',origVB.join(' ')); setRatio(origVB); appliedVB=null; lastSig=''; } }
  function mapRender(){
    if(!msvg) return; if(!mlayer){ mlayer=mk('g',{id:'hvMapLayer'}); msvg.appendChild(mlayer); }
    if(panelEl&&panelEl.classList.contains('floor-basement')){ while(mlayer.firstChild) mlayer.removeChild(mlayer.firstChild); lastSig=''; return; }
    var cur=msvg.getAttribute('viewBox'); if(cur!==appliedVB) origVB=cur.trim().split(/\s+/).map(Number);
    if(hvDrag) return;
    var items=[]; [].forEach.call(msvg.querySelectorAll('rect.nr, rect.cg, rect.d1, rect.d2, rect.d3'),function(r){
      var nm=boxNameOf(r.getAttribute('data-key')); if(!isHvacName(nm)) return; var o=latestFor(nm); if(!o) return;
      items.push({name:nm,x:+r.getAttribute('x'),y:+r.getAttribute('y'),w:+r.getAttribute('width'),h:+r.getAttribute('height'),o:o,r:r});
    });
    var taken=[]; [].forEach.call(msvg.querySelectorAll('g.co:not(.hvco) rect.cob'),function(r){ taken.push({x:+r.getAttribute('x'),y:+r.getAttribute('y'),w:+r.getAttribute('width'),h:+r.getAttribute('height')}); });
    var fr=msvg.querySelector('rect.frame'), F=fr?{x:+fr.getAttribute('x'),y:+fr.getAttribute('y'),w:+fr.getAttribute('width'),h:+fr.getAttribute('height')}:{x:origVB[0]+28,y:0,w:origVB[2]-60,h:882};
    var vb={x:origVB[0],y:origVB[1],width:origVB[2],height:origVB[3]}, CW=262, CH=130, G=14;
    /* kartu yang sudah digeser manual dipakai apa adanya; sisanya diatur otomatis */
    items.forEach(function(i){ var pp=cpos[pk(i.name)]; if(pp&&isFinite(pp.x)&&isFinite(pp.y)){ i.card={x:+pp.x,y:+pp.y,w:CW,h:CH}; i.fixed=true; taken.push(i.card); } });
    items.sort(function(p,q){ return (p.y+p.h/2)-(q.y+q.h/2); });
    items.forEach(function(i){
      if(i.fixed) return;
      var bcx=i.x+i.w/2, bcy=i.y+i.h/2, cands=[];
      [[F.x-16-CW],[F.x+F.w+16]].forEach(function(sx){ var x=sx[0];
        for(var d=0; d<=600; d+=CH/2+G){ [d,-d].forEach(function(off){ cands.push({x:x,y:bcy-CH/2+off,w:CW,h:CH}); }); } });
      [-200,930].forEach(function(row){ for(var x=vb.x+16; x+CW<=vb.x+vb.width-8; x+=10) cands.push({x:x,y:row,w:CW,h:CH}); });
      var best=null; cands.forEach(function(c){ if(taken.some(function(t){return overlap(c,t,G)})) return;
        var sc=Math.hypot(c.x+CW/2-bcx,c.y+CH/2-bcy); if(!best||sc<best.sc) best={sc:sc,c:c}; });
      i.card=best?best.c:{x:vb.x+16,y:930,w:CW,h:CH}; taken.push(i.card);
    });
    var sig=cur+JSON.stringify(items.map(function(i){return [i.x,i.y,i.w,i.h,i.card.x,i.card.y,i.o.ts,i.o.status,i.o.temp,i.o.hum,i.o.k1,i.o.k2,Date.now()-i.o.ts>STALE]}));
    if(sig===lastSig) return; lastSig=sig; while(mlayer.firstChild) mlayer.removeChild(mlayer.firstChild);
    curItems=items;
    items.forEach(function(i){
      var o=i.o, on=o.status==='on', old=Date.now()-o.ts>STALE;
      var g=mk('g',{id:'hvco-'+norm(i.name)},'co hvco'+(on?'':' off')); g.dataset.name=i.name; var hz=(!old&&on&&o.temp!=null)?zoneOf(o.temp):''; if(hz==='warn'||hz==='crit') g.classList.add('pulse','hot-'+hz); if(!old) g.dataset.z=(hz==='warn'||hz==='crit')?hz:(on?'ok':'');
      var l1=mk('line',{},'arh'), l2=mk('line',{},'arl'), poly=mk('polygon',{},'arp'), cb=mk('g',{},'cb'), rc=mk('rect',{rx:18},'cob');
      g.appendChild(l1); g.appendChild(l2); g.appendChild(poly); cb.appendChild(rc);
      var t1=mk('text',{},'cot'); t1.textContent=i.name.toUpperCase(); cb.appendChild(t1);
      var t2=mk('text',{},'cov');
      if(o.temp!=null){ t2.textContent=Number(o.temp).toFixed(1)+'°'; if(o.hum!=null){ var ts=mk('tspan',{dx:14,style:'font-size:36px'}); ts.textContent=String(+Number(o.hum).toFixed(0))+'%'; t2.appendChild(ts); } }
      else t2.textContent=on?'ON':'OFF';
      cb.appendChild(t2);
      var t3=mk('text',{},'cos');
      t3.textContent=on?('ON'+(o.k1==null?'':' · COMP 1 '+(o.k1?'ON':'OFF'))):'OFF'; cb.appendChild(t3);
      g.appendChild(cb);
      i.place=function(c){
        var ccx=c.x+c.w/2, ccy=c.y+c.h/2, bcx=i.x+i.w/2, bcy=i.y+i.h/2;
        var dx=ccx-bcx, dy=ccy-bcy, L=Math.sqrt(dx*dx+dy*dy)||1, ux=dx/L, uy=dy/L;
        var tip=hit(bcx,bcy,i.w/2,i.h/2,dx,dy), base=[tip[0]+ux*26,tip[1]+uy*26], st=hit(ccx,ccy,c.w/2,c.h/2,-dx,-dy), px=-uy*15, py=ux*15;
        [l1,l2].forEach(function(l){ l.setAttribute('x1',st[0]); l.setAttribute('y1',st[1]); l.setAttribute('x2',base[0]); l.setAttribute('y2',base[1]); });
        poly.setAttribute('points',tip[0]+','+tip[1]+' '+(base[0]+px)+','+(base[1]+py)+' '+(base[0]-px)+','+(base[1]-py));
        rc.setAttribute('x',c.x); rc.setAttribute('y',c.y); rc.setAttribute('width',c.w); rc.setAttribute('height',c.h);
        t1.setAttribute('x',c.x+20); t1.setAttribute('y',c.y+34); t2.setAttribute('x',c.x+20); t2.setAttribute('y',c.y+84); t3.setAttribute('x',c.x+20); t3.setAttribute('y',c.y+116);
      };
      i.place(i.card);
      cb.addEventListener('click',function(e){ if(isEdit()) return; e.stopPropagation(); start(); var bb=cb.getBoundingClientRect(); showCard(i.name,e.clientX||bb.x,e.clientY||bb.y,i.r); });
      mlayer.appendChild(g);
    });
    /* lebarkan kanvas hanya sejauh yang dibutuhkan kartu di sisi kiri/kanan */
    var minX=origVB[0], maxX=origVB[0]+origVB[2]; items.forEach(function(i){ minX=Math.min(minX,i.card.x-14); maxX=Math.max(maxX,i.card.x+i.card.w+14); });
    if(minX<origVB[0]||maxX>origVB[0]+origVB[2]){ var nv=[minX,origVB[1],maxX-minX,origVB[3]]; appliedVB=nv.map(function(v){return Math.round(v*100)/100}).join(' '); msvg.setAttribute('viewBox',appliedVB); setRatio(nv); }
    else if(appliedVB){ restoreVB(); lastSig=sig; }
  }
  if(panelEl){ new MutationObserver(function(){ mapRender(); }).observe(panelEl,{attributes:true,attributeFilter:['class']});
  }
  document.addEventListener('mapBoxesChanged',function(){ lastSig=''; mapRender(); });
  /* seret kartu HVAC saat MODIFY MAP aktif (sama seperti kartu suhu rack) */
  if(msvg){
    msvg.addEventListener('pointerdown',function(e){
      if(!isEdit()||e.button!==0) return; var cbEl=e.target.closest&&e.target.closest('g.hvco .cb'); if(!cbEl) return;
      var nm=cbEl.parentNode.dataset.name, it=curItems.filter(function(x){return x.name===nm})[0]; if(!it) return;
      e.stopPropagation(); e.preventDefault(); var p=svgPt(e); hvDrag={it:it,ox:p.x-it.card.x,oy:p.y-it.card.y,moved:false,id:e.pointerId};
    },true);
    msvg.addEventListener('pointermove',function(e){
      if(!hvDrag) return; e.stopPropagation(); if(!hvDrag.moved){ hvDrag.moved=true; try{ msvg.setPointerCapture(e.pointerId); }catch(x){} }
      var p=svgPt(e); hvDrag.it.card.x=p.x-hvDrag.ox; hvDrag.it.card.y=p.y-hvDrag.oy; hvDrag.it.place(hvDrag.it.card);
    },true);
    var endDrag=function(){ if(!hvDrag) return; var d=hvDrag; hvDrag=null; if(!d.moved) return;
      cpos[pk(d.it.name)]={x:Math.round(d.it.card.x*10)/10,y:Math.round(d.it.card.y*10)/10}; savePos(); lastSig=''; mapRender(); };
    window.addEventListener('pointerup',endDrag); window.addEventListener('pointercancel',endDrag);
    msvg.addEventListener('dblclick',function(e){
      if(!isEdit()) return; var cbEl=e.target.closest&&e.target.closest('g.hvco .cb'); if(!cbEl) return;
      delete cpos[pk(cbEl.parentNode.dataset.name)]; savePos(); lastSig=''; mapRender();
    },true);
  }
  setInterval(mapRender,4000);
  document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&$('hvacModal').style.display==='flex') hvTryClose(); });
  $('hvUnit').addEventListener('change',paintRound);
  if(document.readyState!=='loading') setTimeout(start,800); else document.addEventListener('DOMContentLoaded',function(){ setTimeout(start,800); });
})();
</script>
<script id="del-history-js">
(function(){
  var $=function(i){return document.getElementById(i)}, cur=null, loaded=false, pad=function(n){return ('0'+n).slice(-2)};
  var DEF={retOn:false,retM:3,thinOn:false,thinD:7,thinM:5,approved:false}, cfg=Object.assign({},DEF);
  function parts(d){ var o={}; new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Jakarta',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(d||new Date()).forEach(function(p){o[p.type]=p.value}); return o; }
  function todayWIB(){ var o=parts(); return o.year+'-'+o.month+'-'+o.day; }
  function retEnd(m){ var o=parts(), t=(+o.year)*12+(+o.month-1)-m; return Math.floor(t/12)+'-'+pad(t%12+1); }
  function thinEnd(d){ var o=parts(new Date(Date.now()-d*86400000)); return o.year+'-'+o.month+'-'+o.day; }
  function racks(){ try{ return RACK_IDS.map(function(i){return 'rack_'+i}); }catch(e){ return ['rack_61','rack_77','rack_139']; } }
  window.dcToast=function(t){ return toast(t); }; function toast(t){ var e=$('hvToast'); if(!e){ e=document.createElement('div'); e.id='hvToast'; e.setAttribute('role','status'); document.body.appendChild(e); } e.textContent=t; e.classList.add('show'); clearTimeout(e._t); e._t=setTimeout(function(){ e.classList.remove('show'); },4500); }

  /* ---- pilih periode dari jendela CSV / History Chart ---- */
  function fillSel(id){
    var sel=$(id); if(!sel||!currentSelectedMonthNum) return;
    var dim=new Date(currentSelectedYear,parseInt(currentSelectedMonthNum,10),0).getDate(), h='<option value="">Seluruh bulan '+currentSelectedMonthNum+'-'+currentSelectedYear+'</option>';
    for(var i=1;i<=dim;i++){ var d=pad(i); h+='<option value="'+d+'">Tanggal '+d+'</option>'; }
    sel.innerHTML=h;
  }
  var _sm=window.selectMonth; window.selectMonth=function(){ _sm.apply(this,arguments); fillSel('delSelCsv'); };
  var _sg=window.selectGraphMonth; window.selectGraphMonth=function(){ _sg.apply(this,arguments); fillSel('delSelGraph'); };
  window.delFromSel=function(id){
    var d=$(id).value, rack=id==='delSelCsv'?targetRackExport:targetRackGraph, ym=currentSelectedYear+'-'+currentSelectedMonthNum;
    ask(rack,d?ym+'-'+d:ym,d?'tanggal '+d+'-'+currentSelectedMonthNum+'-'+currentSelectedYear:'seluruh bulan '+currentSelectedMonthNum+'-'+currentSelectedYear);
  };
  window.delViewed=function(){ var p=window.__gPrefix; if(!p) return; ask(targetRackGraph,p,p.length>7?'tanggal '+p.split('-').reverse().join('-'):'seluruh bulan '+p.split('-').reverse().join('-')); };
  function ask(rack,prefix,label){
    delAskJobs('<b>'+rack.toUpperCase().replace('_',' ')+'</b> · '+label,function(){
      return db.ref('history_suhu/'+rack).orderByKey().startAt(prefix).endAt(prefix+'').once('value').then(function(snap){ var k=[]; snap.forEach(function(c){ k.push(c.key); }); return [{rack:rack,keys:k}]; });
    });
  }

  /* ---- dialog konfirmasi umum (ketik HAPUS) ---- */
  function total(jobs){ return jobs.reduce(function(a,j){return a+j.keys.length},0); }
  function chk(){ $('delGo').disabled=!(cur&&cur.jobs&&cur.total>0&&$('delInput').value.trim().toUpperCase()==='HAPUS'); }
  window.delAskJobs=function(info,getJobs,onDone){
    var me=cur={jobs:null,total:0,onDone:onDone};
    $('delInput').value=''; $('delInput').disabled=false; $('delGo').disabled=true; $('delMsg').textContent='';
    $('delInfo').innerHTML=info+'<br><span id="delCount">Menghitung data…</span>';
    $('delModal').style.display='flex'; setTimeout(function(){$('delInput').focus()},50);
    var go; try{ go=getJobs(); }catch(e){ go=Promise.reject(e); }
    go.then(function(jobs){
      if(cur!==me) return; me.jobs=jobs; me.total=total(jobs);
      var detail=jobs.filter(function(j){return j.keys.length}).map(function(j){return j.rack.replace('_',' ').toUpperCase()+': '+j.keys.length.toLocaleString('id-ID')}).join(' · ');
      $('delCount').textContent=me.total?me.total.toLocaleString('id-ID')+' catatan akan dihapus'+(jobs.length>1&&detail?' ('+detail+')':'')+'.':'Tidak ada data pada periode ini.'; chk();
    }).catch(function(e){ if(cur===me) $('delCount').textContent='Gagal menghitung: '+(e&&e.message||e); });
  };
  $('delInput').addEventListener('input',chk);
  $('delInput').addEventListener('keydown',function(e){ if(e.key==='Enter'&&!$('delGo').disabled) delRun(); });
  window.delClose=function(){ $('delModal').style.display='none'; cur=null; };

  /* ---- mesin hapus: potongan 400 kunci per permintaan ---- */
  function delRack(rack,keys,cb){ var ref=db.ref('history_suhu/'+rack), ks=keys.slice(); return (function next(){ if(!ks.length) return Promise.resolve(); var c=ks.splice(0,400), o={}; c.forEach(function(k){o[k]=null}); return ref.update(o).then(function(){ cb(c.length); return next(); }); })(); }
  function deleteJobs(jobs,cb){ var done=0; return jobs.reduce(function(p,j){ return p.then(function(){ return delRack(j.rack,j.keys,function(n){ done+=n; if(cb) cb(done); }); }); },Promise.resolve()).then(function(){ return done; }); }
  window.delRun=function(){
    if(!cur||!cur.jobs||$('delGo').disabled) return; var me=cur, n=me.total;
    $('delGo').disabled=true; $('delInput').disabled=true;
    deleteJobs(me.jobs,function(d){ $('delMsg').textContent='Menghapus… '+d.toLocaleString('id-ID')+' / '+n.toLocaleString('id-ID'); }).then(function(){
      $('delInput').disabled=false; delClose();
      try{ if($('graphViewerArea').style.display!=='none') backToGraphSelection(); }catch(e){}
      if(me.onDone) me.onDone(n);
      alert(n.toLocaleString('id-ID')+' catatan berhasil dihapus.');
    }).catch(function(e){ $('delInput').disabled=false; $('delMsg').textContent='Gagal menghapus: '+(e&&e.message||e)+' (periksa aturan Firebase)'; chk(); });
  };
  document.addEventListener('keydown',function(e){ if(e.key!=='Escape') return; if($('delModal').style.display==='flex'){ e.stopPropagation(); delClose(); } else if($('stModal').style.display==='flex'){ e.stopPropagation(); stClose(); } },true);

  /* ---- cari catatan lama: baca bertahap 5000 kunci ---- */
  function pageKeys(rack,endKey,fn){
    return new Promise(function(res,rej){ var last=null;
      (function next(){
        var q=db.ref('history_suhu/'+rack).orderByKey(); if(last) q=q.startAt(last); q=q.endAt(endKey).limitToFirst(last?5001:5000);
        q.once('value').then(function(sn){ var n=0; sn.forEach(function(c){ if(last&&c.key===last) return; fn(c.key); n++; last=c.key; }); if(n<5000) res(); else next(); }).catch(rej);
      })();
    });
  }
  function buildJobs(c){
    var re=/^(\d{4}-\d{2}-\d{2})[_ ](\d{2})[-:](\d{2})/, rEnd=c.retOn?retEnd(c.retM):null, tEnd=c.thinOn?thinEnd(c.thinD):null, step=Math.max(1,+c.thinM||5);
    var endKey=[rEnd,tEnd].filter(Boolean).sort().pop(); if(!endKey) return Promise.resolve([]);
    return racks().reduce(function(p,rack){ return p.then(function(acc){ var del=[], lastB=null;
      return pageKeys(rack,endKey,function(k){ var m=re.exec(k); if(!m) return;
        var drop=false; if(rEnd&&k<rEnd) drop=true;
        if(!drop&&tEnd&&k<tEnd){ var b=m[1]+'T'+m[2]+':'+Math.floor(+m[3]/step); if(b===lastB) drop=true; else lastB=b; }
        if(drop) del.push(k);
      }).then(function(){ acc.push({rack:rack,keys:del}); return acc; }); }); },Promise.resolve([]));
  }

  /* ---- pengaturan (disimpan di Firebase: semua perangkat sama) ---- */
  function ref(){ return db.ref('settings/storage'); }
  function fillUi(){
    $('stRetOn').checked=!!cfg.retOn; $('stRetM').value=String(cfg.retM); $('stThinOn').checked=!!cfg.thinOn; $('stThinD').value=String(cfg.thinD); $('stThinM').value=String(cfg.thinM);
    $('stRetNote').textContent='Saat ini: riwayat sebelum '+retEnd(+cfg.retM)+' akan dihapus (data sejak '+retEnd(+cfg.retM)+' tetap disimpan).';
    var st=[]; if(cfg.lastAt) st.push('Terakhir dijalankan: '+new Date(cfg.lastAt).toLocaleString('id-ID',{timeZone:'Asia/Jakarta'})+' · '+(+cfg.lastN||0).toLocaleString('id-ID')+' catatan dihapus');
    if((cfg.retOn||cfg.thinOn)&&!cfg.approved) st.push('Belum aktif otomatis: klik JALANKAN SEKARANG untuk menyetujui pembersihan pertama.');
    else if(cfg.retOn||cfg.thinOn) st.push('Aktif: dicek otomatis sekali sehari saat dashboard dibuka.');
    else st.push('Mati: tidak ada data yang dihapus otomatis.');
    $('stStatus').innerHTML=st.join('<br>');
  }
  window.stOpen=function(){ fillUi(); $('stModal').style.display='flex'; };
  window.stClose=function(){ $('stModal').style.display='none'; };
  window.stSave=function(el){
    var v={retOn:$('stRetOn').checked,retM:+$('stRetM').value,thinOn:$('stThinOn').checked,thinD:+$('stThinD').value,thinM:+$('stThinM').value};
    var turnedOn=(el&&(el.id==='stRetOn'||el.id==='stThinOn')&&el.checked&&!cfg.approved); cfg=Object.assign(cfg,v); fillUi();
    try{ ref().update(v); }catch(e){}
    if(turnedOn) stRunNow();
  };
  function approve(n){ try{ ref().update({approved:true,lastDay:todayWIB(),lastAt:Date.now(),lastN:n||0}); }catch(e){} }
  window.stRunNow=function(){
    if(!cfg.retOn&&!cfg.thinOn){ $('stStatus').textContent='Nyalakan salah satu opsi dulu.'; return; }
    var c=Object.assign({},cfg), p=[]; if(c.retOn) p.push('hapus riwayat sebelum <b>'+retEnd(+c.retM)+'</b>'); if(c.thinOn) p.push('rapatkan data &gt; '+c.thinD+' hari menjadi 1 catatan per '+c.thinM+' menit');
    delAskJobs('<b>Semua rack</b> · '+p.join(' &amp; '),function(){ return buildJobs(c).then(function(jobs){ if(!total(jobs)) approve(0); return jobs; }); },approve);
  };

  /* ---- otomatis: sekali sehari, dikunci agar hanya satu perangkat yang menjalankan ---- */
  function autoRun(){
    if(!cfg.approved||!(cfg.retOn||cfg.thinOn)||cfg.lastDay===todayWIB()) return;
    var lk; try{ lk=db.ref('settings/storage/lock'); }catch(e){ return; }
    lk.transaction(function(c){ var n=Date.now(); return (!c||n-c>600000)?n:undefined; }).then(function(r){
      if(!r.committed) return;
      return buildJobs(Object.assign({},cfg)).then(function(jobs){ return deleteJobs(jobs); }).then(function(n){
        return ref().update({lastDay:todayWIB(),lastAt:Date.now(),lastN:n,lock:null}).then(function(){ if(n>0) toast('Pembersihan otomatis: '+n.toLocaleString('id-ID')+' catatan lama dihapus'); });
      });
    }).catch(function(){ try{ lk.set(null); }catch(e){} });
  }
  try{ ref().on('value',function(sn){ cfg=Object.assign({},DEF,sn.val()||{}); fillUi(); if(!loaded){ loaded=true; setTimeout(autoRun,20000); setInterval(autoRun,6*3600000); } }); }catch(e){}
})();
</script>
<script id="storage-info-js">
(function(){
  var $=function(i){return document.getElementById(i)}, enc=function(t){ return new TextEncoder().encode(t).length; };
  var SMALL=[['live_data','Data live sensor','ditimpa terus, tidak menumpuk'],['records_harian','Rekor MIN/MAX harian','1 rekor per rack per hari'],['notifications','Notifikasi alarm','dibersihkan otomatis oleh dashboard'],['riwayat_kartu','Cache grafik kartu harian','hari lama dihapus otomatis'],['sensor_tambahan','Sensor tambahan','data live'],['denah3','Layout peta & nama kotak','posisi kotak, kartu, nama'],['hvac_log','Catatan manual HVAC','bertambah sesuai catatan'],['hvac_units','Daftar unit HVAC','kecil'],['settings','Pengaturan pembersihan','kecil']];
  var KNOWN=SMALL.map(function(x){return x[0]}).concat(['history_suhu']), busy=false, last=null, dl=0, limitMb=1024, cfg={};
  function fmt(b){ if(b<1024) return Math.round(b)+' B'; if(b<1048576) return (b/1024).toLocaleString('id-ID',{maximumFractionDigits:1})+' KB'; if(b<1073741824) return (b/1048576).toLocaleString('id-ID',{maximumFractionDigits:1})+' MB'; return (b/1073741824).toLocaleString('id-ID',{maximumFractionDigits:2})+' GB'; }
  function ms(k){ var m=/^(\d{4})-(\d{2})-(\d{2})[_ ](\d{2})[-:](\d{2})(?:[-:](\d{2}))?/.exec(k); return m?Date.UTC(+m[1],+m[2]-1,+m[3],+m[4],+m[5],+(m[6]||0)):null; }
  function recB(k,v){ return enc(JSON.stringify(v))+k.length+6; }
  function racks(){ try{ return RACK_IDS.map(function(i){return 'rack_'+i}); }catch(e){ return ['rack_61','rack_77','rack_139']; } }
  function esc(x){ return String(x).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]}); }

  /* ---- query riwayat kecil: [ [key,val], ... ] ---- */
  function q(rack,lo,hi,fl,ll){
    var r=db.ref('history_suhu/'+rack).orderByKey(); if(lo!=null) r=r.startAt(lo); if(hi!=null) r=r.endAt(hi); if(fl) r=r.limitToFirst(fl); if(ll) r=r.limitToLast(ll);
    return r.once('value').then(function(sn){ var a=[]; sn.forEach(function(c){ var v=c.val(); a.push([c.key,v]); dl+=recB(c.key,v); }); return a; });
  }
  function rate(a){ if(!a||a.length<2) return null; var sp=(ms(a[a.length-1][0])-ms(a[0][0]))/1000; return sp>0?(a.length-1)/sp:null; }
  function bpr(a){ return a.length?a.reduce(function(t,x){return t+recB(x[0],x[1])},0)/a.length:0; }
  function monthEst(rack,mon){
    var hi=mon+'';
    return q(rack,mon,hi,40,0).then(function(s){
      if(!s.length) return {m:mon,recs:0,bytes:0};
      if(s.length<40) return {m:mon,recs:s.length,bytes:s.reduce(function(t,x){return t+recB(x[0],x[1])},0)};
      return Promise.all([q(rack,mon+'-16',hi,40,0),q(rack,mon,hi,0,40)]).then(function(r){
        var mid=r[0], end=r[1], rs=rate(s), rm=rate(mid), re=rate(end), t0=ms(s[0][0]), tl=ms(end[end.length-1][0]);
        var rt=(rm!=null&&rs!=null&&re!=null)?(rs+4*rm+re)/6:((rs!=null&&re!=null)?(rs+re)/2:(rs||re||0));
        var b=(bpr(s)+bpr(end)+(mid.length?bpr(mid):bpr(s)))/3;
        return {m:mon,recs:Math.round((tl-t0)/1000*rt)+1,bytes:Math.round(((tl-t0)/1000*rt+1)*b),rEnd:re,b:b};
      });
    });
  }
  function rackEst(rack){
    return Promise.all([q(rack,null,null,1,0),q(rack,null,null,0,1)]).then(function(r){
      if(!r[0].length) return {rack:rack,recs:0,bytes:0,months:[]};
      var f=r[0][0][0].slice(0,7), l=r[1][0][0].slice(0,7), ms_=[], y=+f.slice(0,4), m=+f.slice(5,7);
      while((y+'-'+('0'+m).slice(-2))<=l&&ms_.length<48){ ms_.push(y+'-'+('0'+m).slice(-2)); m++; if(m>12){m=1;y++;} }
      return ms_.reduce(function(p,mon){ return p.then(function(acc){ return monthEst(rack,mon).then(function(x){ acc.push(x); return acc; }); }); },Promise.resolve([])).then(function(months){
        var last_=months.filter(function(x){return x.rEnd}).pop(), tot=months.reduce(function(t,x){return {recs:t.recs+x.recs,bytes:t.bytes+x.bytes}},{recs:0,bytes:0});
        return {rack:rack,recs:tot.recs,bytes:tot.bytes,months:months,rEnd:last_?last_.rEnd:(months.length&&months[months.length-1].recs>1?null:null),b:last_?last_.b:null};
      });
    });
  }
  /* ---- node kecil: baca (maks 2000 anak) lalu ukur JSON-nya ---- */
  function nodeSize(name){
    return db.ref(name).limitToFirst(2000).once('value').then(function(sn){
      var v=sn.val(), n=0; sn.forEach(function(){ n++; });
      var b=v==null?0:enc(JSON.stringify(v))+name.length; dl+=b; return {bytes:b,trunc:n>=2000,val:v};
    });
  }
  function rootKeys(){
    try{ var base=db.ref().toString().replace(/\/$/,''); return fetch(base+'/.json?shallow=true').then(function(r){ if(!r.ok) throw 0; return r.json(); }).then(function(o){ return Object.keys(o||{}); }).catch(function(){ return null; }); }
    catch(e){ return Promise.resolve(null); }
  }

  function run(force){
    if(busy) return; if(!force&&last&&Date.now()-last.at<300000){ render(last); return; }
    busy=true; dl=0; $('siRows').innerHTML='<div class="si-load">Menghitung… (hanya membaca sampel kecil data)</div>'; $('siRecalc').disabled=true;
    var out={rows:[],hist:[],at:0}, unknown=[];
    rootKeys().then(function(keys){
      unknown=(keys||[]).filter(function(k){ return KNOWN.indexOf(k)<0; });
      var jobs=SMALL.map(function(x){ return nodeSize(x[0]).then(function(r){ if(r.bytes>0||x[0]==='settings') out.rows.push({name:x[1],desc:x[2],bytes:r.bytes,approx:r.trunc}); if(x[0]==='settings') cfg=(r.val&&r.val.storage)||{}; }).catch(function(){}); })
        .concat(unknown.map(function(k){ return nodeSize(k).then(function(r){ out.rows.push({name:'Node lain: '+k,desc:'tidak dikenal dashboard',bytes:r.bytes,approx:r.trunc}); }).catch(function(){}); }));
      return Promise.all(jobs);
    }).then(function(){
      return racks().reduce(function(p,rk){ return p.then(function(){ return rackEst(rk).then(function(x){ out.hist.push(x); }); }); },Promise.resolve());
    }).then(function(){
      out.hist.forEach(function(h){ out.rows.push({name:'Riwayat suhu · '+h.rack.replace('_',' ').toUpperCase(),desc:h.recs.toLocaleString('id-ID')+' catatan'+(h.rEnd?' · kini ≈ 1 per '+Math.round(1/h.rEnd)+' dtk':''),bytes:h.bytes,approx:true,months:h.months}); });
      out.at=Date.now(); out.dl=dl; out.noRoot=false; last=out; render(out);
    }).catch(function(e){ $('siRows').innerHTML='<div class="si-load">Gagal menghitung: '+esc(e&&e.message||e)+'</div>'; }).then(function(){ busy=false; $('siRecalc').disabled=false; });
  }
  function render(o){
    var total=o.rows.reduce(function(t,r){return t+r.bytes},0), lim=limitMb*1048576, pct=total/lim*100;
    $('siTotal').textContent='≈ '+fmt(total)+' / '+(limitMb>=1024?(limitMb/1024)+' GB':limitMb+' MB');
    var bar=$('siBar').parentNode; bar.className='si-bar'+(pct>=90?' x':pct>=70?' w':''); $('siBar').style.width=Math.min(100,Math.max(0.6,pct))+'%';
    $('siSub').textContent=pct.toLocaleString('id-ID',{maximumFractionDigits:1})+'% terpakai · sisa ≈ '+fmt(Math.max(0,lim-total))+(pct>=90?' — HAMPIR PENUH, aktifkan pembersihan otomatis':pct>=70?' — mulai penuh, pertimbangkan pembersihan':'');
    var rows=o.rows.slice().sort(function(a,b){return b.bytes-a.bytes}), mx=rows.length?rows[0].bytes||1:1;
    $('siRows').innerHTML=rows.map(function(r){
      var head='<div class="si-n">'+esc(r.name)+'</div><div class="si-v">'+(r.approx?'≈ ':'')+fmt(r.bytes)+'</div><div class="si-d">'+esc(r.desc)+' · '+(total?(r.bytes/total*100).toLocaleString('id-ID',{maximumFractionDigits:1}):0)+'% dari total</div><div class="si-m"><i style="width:'+Math.max(1,r.bytes/mx*100)+'%"></i></div>';
      if(r.months&&r.months.length){ var mm=Math.max.apply(null,r.months.map(function(x){return x.bytes}))||1;
        return '<details class="si-r"><summary>'+head+'</summary>'+r.months.map(function(x){ return '<div class="si-mm"><span>'+x.m+'</span><span><i style="width:'+Math.max(1,x.bytes/mm*100)+'%"></i></span><span>'+fmt(x.bytes)+'</span></div>'; }).join('')+'</details>'; }
      return '<div class="si-r"><div class="si-h">'+head+'</div></div>';
    }).join('')||'<div class="si-load">Tidak ada data.</div>';
    var inf=[], g=0, iv=[];
    o.hist.forEach(function(h){ if(h.rEnd&&h.b){ g+=h.b*86400*h.rEnd; iv.push(1/h.rEnd); } });
    if(g>0){ var avgIv=iv.reduce(function(a,b){return a+b},0)/iv.length;
      inf.push('Laju tulis riwayat sekarang ≈ <b>'+fmt(g)+'/hari</b> (≈ '+fmt(g*30)+'/bulan), jarak catatan ≈ '+Math.round(avgIv)+' dtk.');
      var rem=Math.max(0,lim-total); inf.push('Tanpa pembersihan, sisa kuota habis dalam ≈ <b>'+(rem/g<60?Math.floor(rem/g)+' hari':(rem/g/30).toLocaleString('id-ID',{maximumFractionDigits:1})+' bulan')+'</b>.');
      if(avgIv<55) inf.push('Kalau ESP menyimpan riwayat tiap 60 dtk, laju turun jadi ≈ <b>'+fmt(g*avgIv/60)+'/hari</b> (hemat '+Math.round((1-avgIv/60)*100)+'%).');
      if(cfg.retOn) inf.push('Pembersihan otomatis aktif ('+cfg.retM+' bulan): ukuran riwayat akan stabil di ≈ <b>'+fmt(g*30*(+cfg.retM+1))+'</b> bila laju tetap.'); else inf.push('Pembersihan otomatis <b>belum aktif</b>.'); }
    inf.push('Perhitungan ini mengunduh ≈ '+fmt(o.dl)+' (dihitung ulang paling cepat tiap 5 menit kecuali ditekan HITUNG ULANG).');
    $('siInfo').innerHTML=inf.map(function(x){return '<div>'+x+'</div>';}).join('');
  }
  window.stInfoOpen=function(){
    $('siModal').style.display='flex';
    try{ var u=db.ref().toString(); var id=(/https:\/\/([^.]+?)(?:-default-rtdb)?\./.exec(u)||[])[1]; if(id) $('siConsole').href='https://console.firebase.google.com/project/'+id+'/database'; }catch(e){}
    try{ db.ref('settings/storage/limitMb').once('value').then(function(sn){ var v=sn.val(); if(v){ limitMb=+v; $('siLimit').value=String(limitMb); if(last) render(last); } }); }catch(e){}
    $('siLimit').value=String(limitMb); run(false);
  };
  window.stInfoClose=function(){ $('siModal').style.display='none'; };
  window.siRun=run;
  window.siLimitChange=function(){ limitMb=+$('siLimit').value; try{ db.ref('settings/storage').update({limitMb:limitMb}); }catch(e){} if(last) render(last); };
  document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&$('siModal').style.display==='flex'&&$('delModal').style.display!=='flex'&&$('stModal').style.display!=='flex') stInfoClose(); });
})();
</script>
<div id="bedOverlay" class="bed-overlay" hidden role="dialog" aria-label="Edit garis">
 <div class="bed-bar"><b>EDIT GARIS</b><span>Perubahan tersimpan otomatis</span><button type="button" class="btn-mini bed-close" id="bedClose"><i class="fa-solid fa-xmark"></i> TUTUP</button></div>
 <iframe id="bedFrame" class="bed-frame" title="Editor garis"></iframe>
</div>
<script id="basement-floor-js">
(function(){
  var BED_SRC = "<!doctype html>\n<html lang=\"id\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<title>Editor Denah Rack<\/title>\n<style>\n:root{--bg:#f4f7fb;--panel:#fff;--ink:#0b1b2b;--mut:#51607a;--line:#c9d6e6;--accent:#2563eb}\n@media (prefers-color-scheme: dark){ :root:not([data-theme=\"light\"]){ --bg:#0b1420; --panel:#111c2b; --ink:#e6eef8; --mut:#9fb2c9; --line:#2a3b52 } }\n[hidden]{display:none!important}\n*{box-sizing:border-box}\nbody{margin:0;font:14px/1.4 Inter,Arial,sans-serif;background:var(--bg);color:var(--ink)}\nheader{padding:12px 16px;display:flex;flex-wrap:wrap;gap:8px;align-items:center;border-bottom:1px solid var(--line);background:var(--panel)}\nheader h1{font-size:16px;margin:0 10px 0 0}\nbutton{font:inherit;padding:6px 10px;border:1px solid var(--line);background:var(--panel);color:var(--ink);border-radius:8px;cursor:pointer}\nbutton.primary{background:var(--accent);border-color:var(--accent);color:#fff}\nbutton:disabled{opacity:.4;cursor:default}\nsvg .fbar{pointer-events:all}\nsvg .fbar:hover{stroke:rgba(37,99,235,.18)}\nmain{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:12px;padding:12px}\n@media (max-width:860px){ main{grid-template-columns:minmax(0,1fr)} }\n.canvas{background:#fff;border:1px solid var(--line);border-radius:12px;padding:6px;min-width:0;overflow:hidden;align-self:start}\nsvg{width:100%;height:auto;display:block;touch-action:none;user-select:none}\n.side{background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:10px;min-width:0}\n.side h2{font-size:12px;margin:4px 0 0;color:var(--mut);text-transform:uppercase;letter-spacing:.5px}\nlabel{display:grid;grid-template-columns:86px minmax(0,1fr);gap:8px;align-items:center}\ninput,select,textarea{font:inherit;padding:6px 8px;border:1px solid var(--line);border-radius:8px;background:var(--bg);color:var(--ink);min-width:0;width:100%}\ntextarea{min-height:150px;font:12px ui-monospace,Menlo,monospace}\n.row{display:flex;gap:6px;flex-wrap:wrap;align-items:center}\n.muted{color:var(--mut);font-size:12px}\n#stat{color:var(--mut);font-size:13px}\n#msg{min-height:18px}\n<\/style>\n<style>body.outline-only #addRack,body.outline-only #addNr,body.outline-only #addCg,body.outline-only #addDoor,body.outline-only #row_n,body.outline-only #copy,body.outline-only #dl,body.outline-only #load,body.outline-only #file{display:none!important}<\/style>\n<\/head>\n<body>\n<header>\n  <h1>Editor Denah Rack<\/h1>\n  <button id=\"addRack\" class=\"primary\">+ Kotak rack<\/button>\n  <button id=\"addNr\">+ Non-rack<\/button>\n  <button id=\"addCg\">+ Kandang<\/button>\n  <button id=\"addDoor\">+ Pintu<\/button>\n  <button id=\"undo\" title=\"Batal (Ctrl+Z)\" disabled>&#8630; Batal<\/button>\n  <button id=\"redo\" title=\"Ulang (Ctrl+Y)\" disabled>&#8631; Ulang<\/button>\n  <button id=\"addBend\" title=\"Buat belokan di sisi yang dipilih\" disabled>+ Belokan<\/button>\n  <button id=\"delPt\" title=\"Hapus titik sudut yang dipilih\" disabled>Hapus titik<\/button>\n  <button id=\"drawBtn\" title=\"Gambar ulang garis ruangan dengan tangan\">&#9998; Gambar garis<\/button>\n  <label title=\"Rapikan garis gambar jadi datar dan tegak\" style=\"display:inline-flex;grid-template-columns:none;gap:4px;align-items:center;width:auto\"><input type=\"checkbox\" id=\"straight\" checked style=\"width:auto\">Lurus-kan<\/label>\n  <span id=\"stat\"><\/span>\n  <span style=\"flex:1\"><\/span>\n  <button id=\"reset\">Kembali ke denah awal<\/button>\n<\/header>\n<main>\n  <div class=\"canvas\"><svg id=\"map\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-1176 -90 3094 990\" role=\"img\" aria-label=\"Editor denah rack\"><\/svg><\/div>\n  <aside class=\"side\">\n    <h2>Ukuran ruangan<\/h2>\n    <label>X <input id=\"f_fx\" type=\"number\" step=\"1\"><\/label>\n    <label>Y <input id=\"f_fy\" type=\"number\" step=\"1\"><\/label>\n    <label>Lebar <input id=\"f_fw\" type=\"number\" min=\"200\" step=\"1\"><\/label>\n    <label>Tinggi <input id=\"f_fh\" type=\"number\" min=\"200\" step=\"1\"><\/label>\n    <div class=\"muted\">Tarik garis hitam untuk menggeser satu sisi. Tarik kotak oranye di tengah sisi (atau lingkaran di sudut) untuk mengubah bentuknya. Klik sebuah sisi lalu tekan + Belokan, atau ketuk-dua-kali sisinya, untuk membuat belokan. Garis tengah belokan bisa ditarik untuk kedalaman, dan sisi sampingnya untuk lebar. Atau klik Gambar garis lalu tarik mengikuti dinding ruangan: garisnya dirapikan otomatis.<\/div>\n\n    <h2>Kotak terpilih<\/h2>\n    <div id=\"noSel\" class=\"muted\">Klik kotak di denah untuk memilih. Geser untuk memindah. Tarik kotak biru di sudut kanan bawah untuk mengubah ukuran. Tombol Delete menghapus, tombol panah menggeser.<\/div>\n    <div id=\"form\" hidden>\n      <label>Jenis\n        <select id=\"f_type\"><option value=\"rack\">Rack<\/option><option value=\"nr\">Non-rack (HVAC/lain)<\/option><option value=\"cg\">Kandang<\/option><option value=\"door\">Pintu<\/option><\/select>\n      <\/label>\n      <label id=\"row_n\">Jumlah rack <input id=\"f_n\" type=\"number\" min=\"1\" max=\"60\" step=\"1\"><\/label>\n      <label>Nama <input id=\"f_name\" type=\"text\" maxlength=\"24\" placeholder=\"mis. Baris A\"><\/label>\n      <label>Sensor <select id=\"f_sensor\"><option value=\"\">Tanpa sensor<\/option><option value=\"61\">Sensor 61<\/option><option value=\"77\">Sensor 77<\/option><option value=\"139\">Sensor 139<\/option><option value=\"4\">Sensor 4<\/option><\/select><\/label>\n      <label>X <input id=\"f_x\" type=\"number\" step=\"1\"><\/label>\n      <label>Y <input id=\"f_y\" type=\"number\" step=\"1\"><\/label>\n      <label>Lebar <input id=\"f_w\" type=\"number\" min=\"20\" step=\"1\"><\/label>\n      <label>Tinggi <input id=\"f_h\" type=\"number\" min=\"20\" step=\"1\"><\/label>\n      <div class=\"row\"><button id=\"dup\">Duplikat<\/button><button id=\"del\">Hapus<\/button><\/div>\n      <div class=\"muted\">Lebar kotak rack otomatis mengikuti jumlah rack, supaya jarak antar rack tetap rapi.<\/div>\n    <\/div>\n\n    <h2>Ekspor / impor<\/h2>\n    <div class=\"row\"><button id=\"copy\" class=\"primary\">Salin JSON<\/button><button id=\"dl\">Unduh .json<\/button><\/div>\n    <textarea id=\"json\" spellcheck=\"false\" aria-label=\"Data denah JSON\"><\/textarea>\n    <div class=\"row\"><button id=\"load\">Muat dari teks<\/button><input type=\"file\" id=\"file\" accept=\"application/json,.json\"><\/div>\n    <div id=\"msg\" class=\"muted\"><\/div>\n  <\/aside>\n<\/main>\n<script>\n(function(){\n  var NS='http://www.w3.org/2000/svg';\n  var P=58.7, PAD=12, RW=36, RH=85, RBOX=100, SNAP=6, KEY='denah-editor-v2', MIN_FRAME=200, PADV=90;\n  var FRAME_DEFAULT={x:-1086.1,y:0,w:2914.1,h:810};\n  var DEFAULT=[{\"id\": \"o0\", \"type\": \"nr\", \"x\": -1071.1, \"y\": 132.5, \"w\": 90.0, \"h\": 185.0}, {\"id\": \"o1\", \"type\": \"nr\", \"x\": -1071.1, \"y\": 470.0, \"w\": 90.0, \"h\": 185.0}, {\"id\": \"o2\", \"type\": \"nr\", \"x\": 1727.5, \"y\": 157.5, \"w\": 88.0, \"h\": 187.5}, {\"id\": \"o3\", \"type\": \"nr\", \"x\": 1727.5, \"y\": 482.5, \"w\": 88.0, \"h\": 185.0}, {\"id\": \"o4\", \"type\": \"nr\", \"x\": -48.1, \"y\": 30.0, \"w\": 185.0, \"h\": 80.0}, {\"id\": \"rk5\", \"type\": \"rack\", \"n\": 11, \"x\": -753.8, \"y\": 20.0, \"w\": 669.7, \"h\": 100}, {\"id\": \"rk6\", \"type\": \"rack\", \"n\": 8, \"x\": 172.9, \"y\": 20.0, \"w\": 493.6, \"h\": 100}, {\"id\": \"rk7\", \"type\": \"rack\", \"n\": 16, \"x\": 702.5, \"y\": 20.0, \"w\": 963.2, \"h\": 100}, {\"id\": \"rk8\", \"type\": \"rack\", \"n\": 5, \"x\": -753.8, \"y\": 140.0, \"w\": 317.5, \"h\": 100}, {\"id\": \"rk9\", \"type\": \"rack\", \"n\": 5, \"x\": -400.3, \"y\": 140.0, \"w\": 317.5, \"h\": 100}, {\"id\": \"rk10\", \"type\": \"rack\", \"n\": 3, \"x\": -46.8, \"y\": 140.0, \"w\": 200.10000000000002, \"h\": 100}, {\"id\": \"rk11\", \"type\": \"rack\", \"n\": 3, \"x\": 238.0, \"y\": 140.0, \"w\": 200.10000000000002, \"h\": 100}, {\"id\": \"rk12\", \"type\": \"rack\", \"n\": 7, \"x\": 764.6, \"y\": 140.0, \"w\": 434.90000000000003, \"h\": 100}, {\"id\": \"rk13\", \"type\": \"rack\", \"n\": 6, \"x\": -585.1, \"y\": 260.0, \"w\": 376.20000000000005, \"h\": 100}, {\"id\": \"rk14\", \"type\": \"rack\", \"n\": 9, \"x\": -172.9, \"y\": 260.0, \"w\": 552.3000000000001, \"h\": 100}, {\"id\": \"rk15\", \"type\": \"rack\", \"n\": 5, \"x\": 415.4, \"y\": 260.0, \"w\": 317.5, \"h\": 100}, {\"id\": \"rk16\", \"type\": \"rack\", \"n\": 7, \"x\": 768.9, \"y\": 260.0, \"w\": 434.90000000000003, \"h\": 100}, {\"id\": \"rk17\", \"type\": \"rack\", \"n\": 3, \"x\": 1327.0, \"y\": 260.0, \"w\": 200.10000000000002, \"h\": 100}, {\"id\": \"rk18\", \"type\": \"rack\", \"n\": 4, \"x\": -830.5, \"y\": 380.0, \"w\": 258.8, \"h\": 100}, {\"id\": \"rk19\", \"type\": \"rack\", \"n\": 6, \"x\": -585.1, \"y\": 500.0, \"w\": 376.20000000000005, \"h\": 100}, {\"id\": \"rk20\", \"type\": \"rack\", \"n\": 7, \"x\": -172.9, \"y\": 500.0, \"w\": 434.90000000000003, \"h\": 100}, {\"id\": \"rk21\", \"type\": \"rack\", \"n\": 5, \"x\": 298.0, \"y\": 500.0, \"w\": 317.5, \"h\": 100}, {\"id\": \"rk22\", \"type\": \"rack\", \"n\": 3, \"x\": 651.5, \"y\": 500.0, \"w\": 200.10000000000002, \"h\": 100}, {\"id\": \"rk23\", \"type\": \"rack\", \"n\": 7, \"x\": 887.6, \"y\": 500.0, \"w\": 434.90000000000003, \"h\": 100}, {\"id\": \"rk24\", \"type\": \"rack\", \"n\": 3, \"x\": 1358.5, \"y\": 500.0, \"w\": 200.10000000000002, \"h\": 100}, {\"id\": \"o25\", \"type\": \"cg\", \"x\": 15.0, \"y\": 662.5, \"w\": 135.0, \"h\": 132.5}, {\"id\": \"o26\", \"type\": \"cg\", \"x\": 163.0, \"y\": 662.5, \"w\": 135.0, \"h\": 132.5}, {\"id\": \"o27\", \"type\": \"cg\", \"x\": 311.0, \"y\": 662.5, \"w\": 135.0, \"h\": 132.5}, {\"id\": \"o28\", \"type\": \"cg\", \"x\": 564.0, \"y\": 662.5, \"w\": 135.0, \"h\": 132.5}, {\"id\": \"o29\", \"type\": \"cg\", \"x\": 712.0, \"y\": 662.5, \"w\": 135.0, \"h\": 132.5}, {\"id\": \"o30\", \"type\": \"cg\", \"x\": 860.0, \"y\": 662.5, \"w\": 135.0, \"h\": 132.5}, {\"id\": \"o31\", \"type\": \"door\", \"x\": 1012.5, \"y\": 662.5, \"w\": 130.0, \"h\": 140.0, \"fill\": \"#FF9A92\"}, {\"id\": \"o32\", \"type\": \"door\", \"x\": 1460.0, \"y\": 687.5, \"w\": 120.0, \"h\": 115.0, \"fill\": \"#C7DCF8\"}, {\"id\": \"o33\", \"type\": \"door\", \"x\": 1690.5, \"y\": 682.5, \"w\": 117.5, \"h\": 120.0, \"fill\": \"#FBDF94\"}, {\"id\": \"o34\", \"type\": \"door\", \"x\": 1258.0, \"y\": 700.0, \"w\": 100.0, \"h\": 100.0, \"fill\": \"#CBD5E1\"}];\n  var STYLE={\n    rack:{fill:'#C7DCF8',stroke:'#222',sw:3.5,rx:17},\n    nr:{fill:'#0369A1',stroke:'#222',sw:3,rx:7},\n    cg:{fill:'#C7DCF8',stroke:'#1D3B6B',sw:3,rx:12},\n    door:{fill:'#FF9A92',stroke:'#8B1A1A',sw:3,rx:8}\n  };\n  var TYPES={rack:1,nr:1,cg:1,door:1};\n  var SIZE={nr:[185,80],cg:[135,132.5],door:[120,110]};\n  var svg=document.getElementById('map');\n  var items=[], sel=null, drag=null, uidn=1;\n  /* garis ruangan = daftar titik sudut (poligon). Sisi-sisinya bisa digeser sendiri, dan titik bisa ditarik */\n  var outline=[], selE=null, selV=null;\n  function $(id){ return document.getElementById(id); }\n\n  function nid(){ return 'b'+(uidn++)+'x'+Math.random().toString(36).slice(2,6); }\n  function num(v,d){ var n=parseFloat(v); return isFinite(n)?n:d; }\n  function round1(v){ return Math.round(v*10)/10; }\n  function rackW(n){ return n*P+2*PAD; }\n  function snap(v){ return Math.round(v/SNAP)*SNAP; }\n  function find(id){ for(var i=0;i<items.length;i++){ if(items[i].id===id) return items[i]; } return null; }\n  function msg(t){ $('msg').textContent=t; }\n  function mk(tag,a){ var e=document.createElementNS(NS,tag); for(var k in a){ if(a[k]!==undefined) e.setAttribute(k,a[k]); } return e; }\n  function vb(){ var a=svg.getAttribute('viewBox').split(/\\s+/).map(Number); return {x:a[0],y:a[1],w:a[2],h:a[3]}; }\n  /* skala: satuan denah per piksel layar; garis dan kotak sentuh tetap bisa dipegang di HP */\n  function scale(){ var w=svg.getBoundingClientRect().width; return w?vb().w/w:1; }\n  function attr(t,n){ return (t && t.getAttribute) ? t.getAttribute(n) : null; }\n\n  function normFrame(f){\n    return { x:num(f.x,FRAME_DEFAULT.x), y:num(f.y,FRAME_DEFAULT.y), w:Math.max(MIN_FRAME,num(f.w,FRAME_DEFAULT.w)), h:Math.max(MIN_FRAME,num(f.h,FRAME_DEFAULT.h)) };\n  }\n  function rectPts(f){ return [{x:f.x,y:f.y},{x:f.x+f.w,y:f.y},{x:f.x+f.w,y:f.y+f.h},{x:f.x,y:f.y+f.h}]; }\n  function outlineFrom(o,f){\n    if(Array.isArray(o) && o.length>=3) return o.map(function(p){ return {x:num(p.x,0), y:num(p.y,0)}; });\n    return rectPts(normFrame(f||FRAME_DEFAULT));\n  }\n  function bbox(){\n    var minx=Infinity,miny=Infinity,maxx=-Infinity,maxy=-Infinity;\n    outline.forEach(function(p){ minx=Math.min(minx,p.x); miny=Math.min(miny,p.y); maxx=Math.max(maxx,p.x); maxy=Math.max(maxy,p.y); });\n    return {x:minx,y:miny,w:maxx-minx,h:maxy-miny};\n  }\n  /* mengubah kotak pembungkus (X, Y, lebar, tinggi) dan ikut meregangkan semua titik */\n  function setBox(nx,ny,nw,nh){\n    var b=bbox(), sx=b.w>0?nw/b.w:1, sy=b.h>0?nh/b.h:1;\n    outline=outline.map(function(p){ return {x:nx+(p.x-b.x)*sx, y:ny+(p.y-b.y)*sy}; });\n  }\n  function unitNormal(a,b){ var dx=b.x-a.x, dy=b.y-a.y, len=Math.hypot(dx,dy); return len?{x:-dy/len,y:dx/len}:{x:0,y:0}; }\n  function inside(px,py){\n    var c=false, n=outline.length;\n    for(var i=0,j=n-1;i<n;j=i++){\n      var xi=outline[i].x, yi=outline[i].y, xj=outline[j].x, yj=outline[j].y;\n      if(((yi>py)!==(yj>py)) && (px < (xj-xi)*(py-yi)/(yj-yi)+xi)) c=!c;\n    }\n    return c;\n  }\n  /* arah ke dalam ruangan untuk sisi ke-j */\n  function inwardNormal(j){\n    var n=outline.length, a=outline[j], b=outline[(j+1)%n], nr=unitNormal(a,b);\n    var mx=(a.x+b.x)/2+nr.x*8, my=(a.y+b.y)/2+nr.y*8;\n    return inside(mx,my) ? nr : {x:-nr.x,y:-nr.y};\n  }\n  function cursorFor(a,b){\n    var dx=Math.abs(b.x-a.x), dy=Math.abs(b.y-a.y);\n    if(dy<=dx*0.2) return 'ns-resize';\n    if(dx<=dy*0.2) return 'ew-resize';\n    return 'move';\n  }\n\n  function norm(it){\n    var o={ id: it.id||nid(), type: TYPES[it.type]?it.type:'nr', name: (it.name==null?'':String(it.name)).slice(0,24), x: num(it.x,0), y: num(it.y,0) };\n    if(o.type==='rack'){ o.n=Math.max(1,Math.round(num(it.n,10))); o.w=rackW(o.n); o.h=RBOX; }\n    else { o.w=Math.max(20,num(it.w,100)); o.h=Math.max(20,num(it.h,100)); }\n    if(it.fill) o.fill=String(it.fill);\n    if(it.sensor) o.sensor=String(it.sensor);\n    return o;\n  }\n  function save(){\n    if(EMBED){ window.parent.postMessage({type:'denah-save', data: exportObj()}, '*'); return; }\n    try{ var b=bbox(); localStorage.setItem(KEY, JSON.stringify({frame:{x:b.x,y:b.y,w:b.w,h:b.h}, outline:outline, items:items})); }catch(e){}\n  }\n  function load(){\n    try{\n      var raw=localStorage.getItem(KEY);\n      if(raw){ var d=JSON.parse(raw); if(d&&Array.isArray(d.items)&&d.items.length){ outline=outlineFrom(d.outline,d.frame); items=d.items.map(norm); return; } }\n      /* edit dari versi editor sebelumnya (kunci denah-editor-v1, berisi daftar kotak saja) */\n      var old=localStorage.getItem('denah-editor-v1');\n      if(old){ var arr=JSON.parse(old); if(Array.isArray(arr)&&arr.length){ outline=rectPts(normFrame(FRAME_DEFAULT)); items=arr.map(norm); save(); return; } }\n    }catch(e){}\n    outline=rectPts(normFrame(FRAME_DEFAULT)); items=DEFAULT.map(norm);\n  }\n\n  /* kanvas menyesuaikan ukuran ruangan dan kotak yang ada */\n  function fitView(){\n    var b=bbox(), minX=b.x, minY=b.y, maxX=b.x+b.w, maxY=b.y+b.h;\n    items.forEach(function(i){ minX=Math.min(minX,i.x); minY=Math.min(minY,i.y); maxX=Math.max(maxX,i.x+i.w); maxY=Math.max(maxY,i.y+i.h); });\n    svg.setAttribute('viewBox',[minX-PADV,minY-PADV,maxX-minX+2*PADV,maxY-minY+2*PADV].map(round1).join(' '));\n  }\n\n  function drawItem(it){\n    var st=STYLE[it.type], g=mk('g',{'data-id':it.id});\n    g.appendChild(mk('rect',{x:it.x,y:it.y,width:it.w,height:it.h,rx:st.rx,fill:it.fill||st.fill,stroke:st.stroke,'stroke-width':st.sw}));\n    if(it.type==='rack'){\n      var p=(it.w-2*PAD)/it.n;\n      for(var k=0;k<it.n;k++){\n        var cx=it.x+PAD+p*(k+0.5);\n        g.appendChild(mk('rect',{x:(cx-RW/2).toFixed(2),y:(it.y+7.5).toFixed(2),width:RW,height:RH,rx:3,fill:'#C4DCF8',stroke:'#2B5A8F','stroke-width':3,'pointer-events':'none'}));\n      }\n    }\n    if(it.name){\n      var t=mk('text',{x:(it.x+it.w/2).toFixed(1),y:(it.y+it.h/2).toFixed(1),'text-anchor':'middle','dominant-baseline':'central','font-family':'Inter,Arial,sans-serif','font-size':40,'font-weight':800,fill:'#51607A','pointer-events':'none'});\n      t.textContent=it.name; g.appendChild(t);\n    }\n    return g;\n  }\n  function drawSel(it){\n    var g=mk('g',{'pointer-events':'none'});\n    g.appendChild(mk('rect',{x:it.x-7,y:it.y-7,width:it.w+14,height:it.h+14,rx:12,fill:'none',stroke:'#2563eb','stroke-width':5,'stroke-dasharray':'18 10','pointer-events':'none'}));\n    g.appendChild(mk('rect',{x:it.x+it.w-14,y:it.y+it.h-14,width:28,height:28,rx:6,fill:'#2563eb',stroke:'#fff','stroke-width':4,'data-handle':'1','pointer-events':'all',style:'cursor:nwse-resize'}));\n    return g;\n  }\n  /* garis hitam ruangan (poligon) */\n  function drawOutline(){\n    return mk('polygon',{points:outline.map(function(p){ return p.x+','+p.y; }).join(' '),fill:'#fff',stroke:'#0B1B2B','stroke-width':9,'stroke-linejoin':'round','pointer-events':'none'});\n  }\n  /* area sentuh tiap sisi: tebal, digambar sebelum kotak supaya kotak tetap bisa diklik */\n  function drawEdges(sc){\n    var g=mk('g',{}), n=outline.length, T=Math.max(16,Math.round(22*sc));\n    for(var i=0;i<n;i++){\n      var a=outline[i], b=outline[(i+1)%n];\n      g.appendChild(mk('line',{x1:a.x,y1:a.y,x2:b.x,y2:b.y,'data-edge':i,'class':'fbar',stroke:'transparent','stroke-width':T,style:'cursor:'+cursorFor(a,b)}));\n      if(selE===i) g.appendChild(mk('line',{x1:a.x,y1:a.y,x2:b.x,y2:b.y,stroke:'#2563eb','stroke-width':Math.max(4,Math.round(6*sc)),'stroke-linecap':'round','pointer-events':'none'}));\n    }\n    return g;\n  }\n  /* kotak oranye di tengah tiap sisi (geser sisi) dan lingkaran oranye di tiap titik sudut (geser titik) */\n  function drawHandles(sc){\n    var g=mk('g',{}), S=Math.max(20,Math.round(26*sc)), sw=Math.max(2,Math.round(3*sc)), n=outline.length;\n    for(var i=0;i<n;i++){\n      var a=outline[i], b=outline[(i+1)%n];\n      g.appendChild(mk('rect',{x:(a.x+b.x)/2-S/2,y:(a.y+b.y)/2-S/2,width:S,height:S,rx:Math.round(S/4),fill:'#f59e0b',stroke:'#fff','stroke-width':sw,'data-emid':i,'pointer-events':'all',style:'cursor:'+cursorFor(a,b)}));\n    }\n    for(var k=0;k<n;k++){\n      var p=outline[k], isSel=(selV===k);\n      g.appendChild(mk('circle',{cx:p.x,cy:p.y,r:Math.round(S*0.42),fill:'#f59e0b',stroke:isSel?'#2563eb':'#fff','stroke-width':isSel?sw*2:sw,'data-vtx':k,'pointer-events':'all',style:'cursor:move'}));\n    }\n    return g;\n  }\n  function exportObj(){\n    var b=bbox();\n    return { format:'denah-editor-v2',\n      frame:{x:round1(b.x),y:round1(b.y),w:round1(b.w),h:round1(b.h)},\n      outline: outline.map(function(p){ return {x:round1(p.x),y:round1(p.y)}; }),\n      items: items.map(function(i){\n        var o={id:i.id,type:i.type,x:round1(i.x),y:round1(i.y),w:round1(i.w),h:round1(i.h)};\n        if(i.type==='rack') o.n=i.n;\n        if(i.name) o.name=i.name;\n        if(i.fill) o.fill=i.fill;\n        if(i.sensor) o.sensor=i.sensor;\n        return o;\n      })};\n  }\n  function stats(){\n    var racks=items.filter(function(i){ return i.type==='rack'; });\n    var total=racks.reduce(function(a,i){ return a+i.n; },0), b=bbox();\n    $('stat').textContent='Ruangan '+round1(b.w)+' x '+round1(b.h)+' | Titik sudut: '+outline.length+' | Kotak rack: '+racks.length+' | Total rack: '+total+' | Semua kotak: '+items.length;\n  }\n  function exportBox(){ if(document.activeElement===$('json')) return; $('json').value=JSON.stringify(exportObj(),null,1); }\n  function syncFrameForm(){\n    var b=bbox();\n    $('f_fx').value=round1(b.x); $('f_fy').value=round1(b.y);\n    $('f_fw').value=round1(b.w); $('f_fh').value=round1(b.h);\n  }\n  function syncForm(){\n    var it=find(sel);\n    $('noSel').hidden=!!it; $('form').hidden=!it;\n    if(!it) return;\n    $('f_type').value=it.type; $('f_name').value=it.name||''; $('f_sensor').value=it.sensor||'';\n    $('row_n').hidden=it.type!=='rack';\n    $('f_n').value=it.type==='rack'?it.n:'';\n    $('f_x').value=round1(it.x); $('f_y').value=round1(it.y);\n    $('f_w').value=round1(it.w); $('f_h').value=round1(it.h);\n    $('f_h').disabled=it.type==='rack';\n  }\n  function syncTools(){\n    $('addBend').disabled=(selE===null);\n    $('delPt').disabled=(selV===null || outline.length<=3);\n  }\n  /* render(false) = tanpa mengubah kanvas (dipakai saat menyeret, supaya tidak melompat) */\n  function render(fit){\n    if(fit!==false) fitView();\n    var sc=scale();\n    while(svg.firstChild) svg.removeChild(svg.firstChild);\n    svg.appendChild(drawOutline());\n    REF.forEach(function(r){ svg.appendChild(mk('rect',{x:r.x,y:r.y,width:r.w,height:r.h,rx:4,fill:'#E2E8F0',stroke:'#94A3B8','stroke-width':2,'pointer-events':'none'})); });\n    svg.appendChild(drawEdges(sc));\n    items.forEach(function(it){ if(it.type!=='rack') svg.appendChild(drawItem(it)); });\n    items.forEach(function(it){ if(it.type==='rack') svg.appendChild(drawItem(it)); });\n    var s=find(sel); if(s) svg.appendChild(drawSel(s));\n    svg.appendChild(drawHandles(sc));\n    stats(); exportBox(); syncFrameForm(); syncTools();\n  }\n\n  /* ----- batal / ulang: tiap perubahan yang selesai (termasuk akhir seretan) jadi satu langkah ----- */\n  var UNDO=[], REDO=[], lastSnap='', HMAX=100;\n  function snapshot(){ return JSON.stringify({outline:outline, items:items}); }\n  function hist(){ $('undo').disabled=!UNDO.length; $('redo').disabled=!REDO.length; }\n  function applySnap(s){\n    var d=JSON.parse(s);\n    outline=outlineFrom(d.outline,null); items=d.items.map(norm);\n    if(sel && !find(sel)) sel=null;\n    if(selE!==null && selE>=outline.length) selE=null;\n    if(selV!==null && selV>=outline.length) selV=null;\n    lastSnap=snapshot(); save(); render(true); syncForm(); hist();\n  }\n  function undo(){ if(!UNDO.length) return; REDO.push(lastSnap); applySnap(UNDO.pop()); msg('Batal.'); }\n  function redo(){ if(!REDO.length) return; UNDO.push(lastSnap); applySnap(REDO.pop()); msg('Ulang.'); }\n  function commit(){\n    var cur=snapshot();\n    if(cur!==lastSnap){\n      if(lastSnap){ UNDO.push(lastSnap); if(UNDO.length>HMAX) UNDO.shift(); }\n      REDO=[]; lastSnap=cur;\n    }\n    save(); render(true); syncForm(); hist();\n  }\n\n  /* ----- belokan: sisipkan dua tekukan (empat titik) di sebuah sisi ----- */\n  function bump(j,t){\n    var n=outline.length, a=outline[j], b=outline[(j+1)%n];\n    var dx=b.x-a.x, dy=b.y-a.y, len=Math.hypot(dx,dy);\n    if(len<80){ msg('Sisi ini terlalu pendek untuk dibuat belokan.'); return; }\n    var ux=dx/len, uy=dy/len, nr=inwardNormal(j);\n    var W=Math.min(240,len*0.4), D=Math.min(120,len*0.3);\n    var cx=a.x+dx*t, cy=a.y+dy*t;\n    var pts=[\n      {x:cx-ux*W/2, y:cy-uy*W/2},\n      {x:cx-ux*W/2+nr.x*D, y:cy-uy*W/2+nr.y*D},\n      {x:cx+ux*W/2+nr.x*D, y:cy+uy*W/2+nr.y*D},\n      {x:cx+ux*W/2, y:cy+uy*W/2}\n    ];\n    Array.prototype.splice.apply(outline, [j+1,0].concat(pts));\n    selE=j+2; selV=null; sel=null;\n    commit();\n    msg('Belokan dibuat. Tarik garis tengah belokan untuk mengatur kedalamannya, dan sisi sampingnya untuk lebarnya.');\n  }\n  function delVtx(){\n    if(selV===null || outline.length<=3) return;\n    outline.splice(selV,1); selV=null; selE=null; commit();\n  }\n\n  /* ----- pointer: pilih, pindah, ubah ukuran, geser sisi, geser titik ----- */\n  function svgPoint(e){ var pt=svg.createSVGPoint(); pt.x=e.clientX; pt.y=e.clientY; return pt.matrixTransform(svg.getScreenCTM().inverse()); }\n  svg.addEventListener('pointerdown', function(e){\n    if(drawMode){ drawing=[svgPoint(e)]; svg.setPointerCapture(e.pointerId); e.preventDefault(); return; }\n    var t=e.target, base={lx:e.clientX, ly:e.clientY};\n    var vi=attr(t,'data-vtx'), ei=attr(t,'data-edge'), mi=attr(t,'data-emid');\n    if(ei!==null || mi!==null){\n      var jt=+(ei!==null?ei:mi), nowT=Date.now();\n      if(lastTap && lastTap.j===jt && nowT-lastTap.t<400 && Math.hypot(e.clientX-lastTap.x,e.clientY-lastTap.y)<24){\n        lastTap=null; drag=null; bumpAt(jt, svgPoint(e)); return;\n      }\n      lastTap={j:jt, t:nowT, x:e.clientX, y:e.clientY};\n    } else lastTap=null;\n    if(vi!==null){\n      selV=+vi; selE=null; sel=null;\n      drag=Object.assign({mode:'vtx', i:selV, ox:outline[selV].x, oy:outline[selV].y, ax:0, ay:0, moved:false},base);\n    } else if(ei!==null || mi!==null){\n      var j=+(ei!==null?ei:mi), n=outline.length;\n      selE=j; selV=null; sel=null;\n      var a=outline[j], b=outline[(j+1)%n], nr=unitNormal(a,b);\n      drag=Object.assign({mode:'edge', ia:j, ib:(j+1)%n, a0:{x:a.x,y:a.y}, b0:{x:b.x,y:b.y}, nx:nr.x, ny:nr.y, ax:0, ay:0, moved:false},base);\n    } else if(attr(t,'data-handle')){\n      var s=find(sel); if(!s) return;\n      drag=Object.assign({mode:'resize',id:s.id,aw:s.w,ah:s.h},base);\n    } else {\n      var g=t.closest?t.closest('g[data-id]'):null;\n      if(!g){ sel=null; selE=null; selV=null; render(false); syncForm(); return; }\n      sel=g.getAttribute('data-id'); selE=null; selV=null;\n      var it=find(sel);\n      drag=Object.assign({mode:'move',id:sel,ax:it.x,ay:it.y},base);\n    }\n    svg.setPointerCapture(e.pointerId);\n    e.preventDefault();\n    render(false); syncForm();\n  });\n  svg.addEventListener('pointermove', function(e){\n    if(drawing){ var pp=svgPoint(e), lp=drawing[drawing.length-1]; if(Math.hypot(pp.x-lp.x,pp.y-lp.y)>scale()*1.5) drawing.push(pp); previewDraw(); return; }\n    if(!drag) return;\n    var sc=scale();\n    var dx=(e.clientX-drag.lx)*sc, dy=(e.clientY-drag.ly)*sc;\n    drag.lx=e.clientX; drag.ly=e.clientY;\n    if(drag.mode==='vtx'){\n      drag.ax+=dx; drag.ay+=dy; drag.moved=true;\n      outline[drag.i]={x:snap(drag.ox+drag.ax), y:snap(drag.oy+drag.ay)};\n      render(true); return;\n    }\n    if(drag.mode==='edge'){\n      drag.ax+=dx; drag.ay+=dy; drag.moved=true;\n      var off=Math.round((drag.ax*drag.nx+drag.ay*drag.ny)/SNAP)*SNAP;\n      outline[drag.ia]={x:drag.a0.x+drag.nx*off, y:drag.a0.y+drag.ny*off};\n      outline[drag.ib]={x:drag.b0.x+drag.nx*off, y:drag.b0.y+drag.ny*off};\n      render(true); return;\n    }\n    var it=find(drag.id); if(!it) return;\n    if(drag.mode==='move'){ drag.ax+=dx; drag.ay+=dy; it.x=snap(drag.ax); it.y=snap(drag.ay); }\n    else if(it.type==='rack'){ drag.aw+=dx; it.n=Math.max(1,Math.round((drag.aw-2*PAD)/P)); it.w=rackW(it.n); }\n    else { drag.aw+=dx; drag.ah+=dy; it.w=Math.max(20,snap(drag.aw)); it.h=Math.max(20,snap(drag.ah)); }\n    render(false); syncForm();\n  });\n  function endDrag(){\n    if(drawing){ var raw=drawing; drawing=null; setDraw(false); finishDraw(raw); return; }\n    if(!drag) return; drag=null; commit();\n  }\n  svg.addEventListener('pointerup', endDrag);\n  svg.addEventListener('pointercancel', endDrag);\n  /* ketuk-dua-kali pada sisi: sisipkan belokan di titik yang diketuk (mouse dan sentuh) */\n  function bumpAt(j,p){\n    var n=outline.length, a=outline[j], b=outline[(j+1)%n], dx=b.x-a.x, dy=b.y-a.y, L2=dx*dx+dy*dy;\n    if(!L2) return;\n    var t=((p.x-a.x)*dx+(p.y-a.y)*dy)/L2;\n    bump(j, Math.min(0.85,Math.max(0.15,t)));\n  }\n  var lastTap=null;\n\n  /* ----- gambar garis sendiri: tarik mengikuti dinding, lalu dirapikan otomatis ----- */\n  var drawMode=false, drawing=null;\n  function distToSeg(p,a,b){ var dx=b.x-a.x, dy=b.y-a.y, L2=dx*dx+dy*dy; var t=L2?((p.x-a.x)*dx+(p.y-a.y)*dy)/L2:0; t=Math.max(0,Math.min(1,t)); return Math.hypot(a.x+dx*t-p.x, a.y+dy*t-p.y); }\n  /* penyederhanaan garis (Ramer-Douglas-Peucker): buang titik yang hampir lurus */\n  function rdp(pts,eps){\n    if(pts.length<3) return pts.slice();\n    var a=pts[0], b=pts[pts.length-1], maxD=0, idx=0;\n    for(var i=1;i<pts.length-1;i++){ var d=distToSeg(pts[i],a,b); if(d>maxD){ maxD=d; idx=i; } }\n    if(maxD>eps){ var L=rdp(pts.slice(0,idx+1),eps), R=rdp(pts.slice(idx),eps); return L.slice(0,-1).concat(R); }\n    return [a,b];\n  }\n  /* dua titik dianggap sama bila berdekatan (kurang dari dua langkah grid) */\n  function sameDot(a,b){ return Math.hypot(a.x-b.x,a.y-b.y) < 2*SNAP; }\n  function toRoom(raw,eps,straight){\n    var p=rdp(raw,eps).map(function(q){ return {x:snap(q.x), y:snap(q.y)}; });\n    var q=[];\n    p.forEach(function(pt){ if(!q.length || !sameDot(q[q.length-1],pt)) q.push(pt); });\n    while(q.length>1 && sameDot(q[0],q[q.length-1])) q.pop();\n    if(straight && q.length>=3){\n      var n=q.length;\n      for(var k=0;k<n;k++){\n        var a=q[k], b=q[(k+1)%n];\n        if(Math.abs(b.x-a.x)>=Math.abs(b.y-a.y)){ var ym=snap((a.y+b.y)/2); a.y=ym; b.y=ym; }\n        else { var xm=snap((a.x+b.x)/2); a.x=xm; b.x=xm; }\n      }\n      var r=[];\n      q.forEach(function(pt){ if(!r.length || !sameDot(r[r.length-1],pt)) r.push(pt); });\n      while(r.length>1 && sameDot(r[0],r[r.length-1])) r.pop();\n      q=r;\n    }\n    return q;\n  }\n  function previewDraw(){\n    var pv=document.getElementById('drawPrev'); if(pv) pv.parentNode.removeChild(pv);\n    if(!drawing || drawing.length<2) return;\n    svg.appendChild(mk('polyline',{id:'drawPrev', points:drawing.map(function(p){ return p.x+','+p.y; }).join(' '), fill:'none', stroke:'#2563eb', 'stroke-width':Math.max(4,Math.round(6*scale())), 'stroke-dasharray':'18 10', 'stroke-linejoin':'round', 'pointer-events':'none'}));\n  }\n  function finishDraw(raw){\n    var pv=document.getElementById('drawPrev'); if(pv) pv.parentNode.removeChild(pv);\n    var q=toRoom(raw, 14*scale(), $('straight').checked);\n    if(q.length<3){ msg('Garis terlalu pendek. Coba tarik lagi mengikuti dinding ruangan.'); render(false); return; }\n    outline=q; selE=null; selV=null; commit();\n    msg('Garis ruangan digambar ulang ('+q.length+' titik sudut). Ctrl+Z untuk batal.');\n  }\n  function syncDraw(){ var b=$('drawBtn'); b.className=drawMode?'primary':''; b.textContent=drawMode?'Selesai (Esc)':'✎ Gambar garis'; }\n  function setDraw(on){ drawMode=on; drawing=null; syncDraw(); }\n\n  /* ----- keyboard ----- */\n  function delSel(){ items=items.filter(function(i){ return i.id!==sel; }); sel=null; commit(); }\n  document.addEventListener('keydown', function(e){\n    var tag=(document.activeElement||{}).tagName;\n    if(tag==='INPUT'||tag==='TEXTAREA'||tag==='SELECT') return;\n    if(e.key==='Escape' && drawMode){ setDraw(false); msg('Gambar dibatalkan.'); return; }\n    if((e.ctrlKey||e.metaKey) && !e.altKey){\n      var kk=e.key.toLowerCase();\n      if(kk==='z' && !e.shiftKey){ e.preventDefault(); undo(); return; }\n      if(kk==='y' || (kk==='z' && e.shiftKey)){ e.preventDefault(); redo(); return; }\n    }\n    var st=e.shiftKey?1:SNAP;\n    var d={ArrowLeft:[-st,0],ArrowRight:[st,0],ArrowUp:[0,-st],ArrowDown:[0,st]}[e.key];\n    if(selV!==null && outline[selV]){\n      if(e.key==='Delete'||e.key==='Backspace'){ e.preventDefault(); delVtx(); return; }\n      if(d){ e.preventDefault(); var pv=outline[selV]; outline[selV]={x:pv.x+d[0], y:pv.y+d[1]}; commit(); }\n      return;\n    }\n    var it=find(sel); if(!it) return;\n    if(e.key==='Delete'||e.key==='Backspace'){ e.preventDefault(); delSel(); return; }\n    if(d){ e.preventDefault(); it.x+=d[0]; it.y+=d[1]; commit(); }\n  });\n\n  /* ----- form kotak ----- */\n  function edit(fn){ var it=find(sel); if(!it) return; fn(it); commit(); }\n  $('f_type').addEventListener('change', function(){\n    var v=this.value;\n    edit(function(it){\n      if(v===it.type) return;\n      if(v==='rack'){ it.type='rack'; it.n=Math.max(1,Math.round((it.w-2*PAD)/P)); it.w=rackW(it.n); it.h=RBOX; }\n      else { it.type=v; if(it.h===RBOX) it.h=100; }\n      delete it.fill;\n    });\n  });\n  $('f_n').addEventListener('change', function(){ var v=this.value; edit(function(it){ if(it.type==='rack'){ it.n=Math.max(1,Math.round(num(v,it.n))); it.w=rackW(it.n); } }); });\n  $('f_name').addEventListener('change', function(){ var v=this.value; edit(function(it){ it.name=v.slice(0,24); }); });\n  $('f_sensor').addEventListener('change', function(){ var v=this.value; edit(function(it){ if(v) it.sensor=v; else delete it.sensor; }); });\n  $('f_x').addEventListener('change', function(){ var v=this.value; edit(function(it){ it.x=num(v,it.x); }); });\n  $('f_y').addEventListener('change', function(){ var v=this.value; edit(function(it){ it.y=num(v,it.y); }); });\n  $('f_w').addEventListener('change', function(){ var v=this.value; edit(function(it){\n    if(it.type==='rack'){ it.n=Math.max(1,Math.round((num(v,it.w)-2*PAD)/P)); it.w=rackW(it.n); }\n    else it.w=Math.max(20,num(v,it.w));\n  }); });\n  $('f_h').addEventListener('change', function(){ var v=this.value; edit(function(it){ if(it.type!=='rack') it.h=Math.max(20,num(v,it.h)); }); });\n\n  /* ----- form ukuran ruangan (kotak pembungkus) ----- */\n  function boxEdit(fn){ var b=bbox(), nb=fn({x:b.x,y:b.y,w:b.w,h:b.h}); setBox(nb.x,nb.y,Math.max(MIN_FRAME,nb.w),Math.max(MIN_FRAME,nb.h)); commit(); }\n  $('f_fx').addEventListener('change', function(){ var v=this.value; boxEdit(function(b){ b.x=num(v,b.x); return b; }); });\n  $('f_fy').addEventListener('change', function(){ var v=this.value; boxEdit(function(b){ b.y=num(v,b.y); return b; }); });\n  $('f_fw').addEventListener('change', function(){ var v=this.value; boxEdit(function(b){ b.w=num(v,b.w); return b; }); });\n  $('f_fh').addEventListener('change', function(){ var v=this.value; boxEdit(function(b){ b.h=num(v,b.h); return b; }); });\n\n  /* ----- tombol ----- */\n  function addItem(type){\n    var v=vb(), cx=v.x+v.w/2, cy=v.y+v.h/2, it;\n    if(type==='rack'){ it=norm({type:'rack',n:10,x:snap(cx-rackW(10)/2),y:snap(cy-50)}); }\n    else { it=norm({type:type,w:SIZE[type][0],h:SIZE[type][1],x:snap(cx-60),y:snap(cy-50)}); }\n    items.push(it); sel=it.id; selE=null; selV=null; commit();\n  }\n  $('addRack').addEventListener('click', function(){ addItem('rack'); });\n  $('addNr').addEventListener('click', function(){ addItem('nr'); });\n  $('addCg').addEventListener('click', function(){ addItem('cg'); });\n  $('addDoor').addEventListener('click', function(){ addItem('door'); });\n  $('del').addEventListener('click', delSel);\n  $('dup').addEventListener('click', function(){\n    var it=find(sel); if(!it) return;\n    var c=JSON.parse(JSON.stringify(it)); c.id=nid(); c.x+=30; c.y+=30;\n    var n=norm(c); items.push(n); sel=n.id; commit();\n  });\n  $('addBend').addEventListener('click', function(){ if(selE!==null) bump(selE,0.5); });\n  $('drawBtn').addEventListener('click', function(){ setDraw(!drawMode); msg(drawMode?'Tarik mouse atau jari di kanvas mengikuti dinding ruangan. Lepas untuk selesai.':'Gambar dibatalkan.'); });\n  $('delPt').addEventListener('click', delVtx);\n  $('undo').addEventListener('click', undo);\n  $('redo').addEventListener('click', redo);\n  $('reset').addEventListener('click', function(){\n    if(!confirm('Kembali ke denah awal? Perubahan yang belum disimpan akan hilang.')) return;\n    if(RESET_DEF){ outline=outlineFrom(RESET_DEF.outline,null); items=RESET_DEF.items.map(norm); } else { outline=rectPts(normFrame(FRAME_DEFAULT)); items=DEFAULT.map(norm); }\n    sel=null; selE=null; selV=null; commit(); msg('Denah dikembalikan ke kondisi awal.');\n  });\n\n  /* ----- ekspor / impor ----- */\n  function importText(t){\n    var d=JSON.parse(t); var arr=Array.isArray(d)?d:(d&&d.items);\n    if(!Array.isArray(arr)) throw new Error('format tidak dikenali (butuh daftar \"items\")');\n    if(d && !Array.isArray(d) && (d.outline || d.frame)) outline=outlineFrom(d.outline, d.frame);\n    items=arr.map(norm); sel=null; selE=null; selV=null; commit();\n  }\n  $('copy').addEventListener('click', function(){\n    var t=JSON.stringify(exportObj(),null,1); $('json').value=t;\n    var ok=navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(t):Promise.reject(new Error('no clipboard'));\n    ok.then(function(){ msg('JSON disalin. Kirim teks ini ke saya.'); }, function(){ $('json').focus(); $('json').select(); msg('Salin manual dari kotak teks.'); });\n  });\n  $('dl').addEventListener('click', function(){\n    var blob=new Blob([JSON.stringify(exportObj(),null,1)],{type:'application/json'});\n    var a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='denah-rack.json';\n    document.body.appendChild(a); a.click();\n    setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); },0);\n    msg('File denah-rack.json diunduh.');\n  });\n  $('load').addEventListener('click', function(){\n    try{ importText($('json').value); msg('Denah dimuat dari teks.'); }\n    catch(e){ msg('Gagal memuat: '+e.message); }\n  });\n  $('file').addEventListener('change', function(){\n    var f=this.files[0]; if(!f) return;\n    var r=new FileReader();\n    r.onload=function(){\n      $('json').value=r.result;\n      try{ importText(r.result); msg('Denah dimuat dari file '+f.name+'.'); }\n      catch(e){ msg('Gagal memuat file: '+e.message); }\n    };\n    r.readAsText(f);\n  });\n\n  /* tertanam di dashboard: data dikirim induk lewat postMessage; mode 'outline' = hanya garis luar */\n  var EMBED=(window.parent!==window), RESET_DEF=null, REF=[], MODE='items';\n  function onParentMsg(e){\n    var m=e.data||{}; if(m.type!=='denah-load') return;\n    RESET_DEF=m.def||null; MODE=m.mode||'items'; REF=m.ref||[];\n    document.body.classList.toggle('outline-only', MODE==='outline');\n    var d=m.data||{};\n    outline=outlineFrom(d.outline,null); items=(d.items||[]).map(norm);\n    sel=null; selE=null; selV=null; UNDO=[]; REDO=[];\n    lastSnap=snapshot(); render(true); syncForm(); hist();\n  }\n  if(EMBED){\n    window.addEventListener('message', onParentMsg);\n    syncForm(); hist(); syncDraw();\n    window.parent.postMessage({type:'denah-ready'}, '*');\n    msg('Tarik garis hitam untuk ubah ruangan.');\n  } else {\n    load(); lastSnap=snapshot(); render(true); syncForm(); hist(); syncDraw();\n    msg('Ready.');\n  }\n})();\n<\/script>\n<\/body>\n<\/html>\n";
  var panel=document.getElementById('mapPanel'), floorBtn=document.getElementById('mapFloorBtn');
  var subEl=panel.querySelector('.panel-head .sub'), subOrig=subEl?subEl.innerHTML:'';
  var bedOverlay=document.getElementById('bedOverlay'), bedFrame=document.getElementById('bedFrame');
  var bedTitle=bedOverlay.querySelector('.bed-bar b'), bedHint=bedOverlay.querySelector('.bed-bar span');
  function exitEdit(){ var done=panel.querySelector('#mapEditBar [data-act="done"]'); if(panel.classList.contains('map-editing') && done) done.click(); }
  function applyFloorUi(base){
    floorBtn.setAttribute('aria-pressed', base?'true':'false');
    floorBtn.innerHTML = base ? '<i class="fa-solid fa-server"></i> DATA CENTER' : '<i class="fa-solid fa-layer-group"></i> BASEMENT';
    var h2=document.getElementById('mapTitle'); if(h2) h2.textContent = base ? 'Basement map' : 'Rack location map';
    if(subEl) subEl.innerHTML = base ? 'Basement floor plan · MODIFY MAP to edit boxes and outline' : subOrig;
    var fst=panel.querySelector('.map-fs-title');
    if(fst) fst.innerHTML = base ? '<i class="fa-solid fa-layer-group"></i> BASEMENT MAP' : '<i class="fa-solid fa-map-location-dot"></i> RACK LOCATION MAP · LIVE';
    window.dispatchEvent(new Event('resize'));
  }
  var lastBase=null;
  function syncFloorUi(){ var base=panel.classList.contains('floor-basement'); if(base===lastBase) return; lastBase=base; applyFloorUi(base); }
  new MutationObserver(syncFloorUi).observe(panel,{attributes:true,attributeFilter:['class']});
  floorBtn.addEventListener('click', function(){
    exitEdit();
    window.__dcFloor.set(window.__dcFloor.get()==='basement' ? 'dc' : 'basement');
    applyFloorUi(window.__dcFloor.get()==='basement');
  });
  function sendLoad(){
    if(!bedFrame.contentWindow) return;
    var c=window.__dcOutline.get();
    bedFrame.contentWindow.postMessage({ type:'denah-load', mode:'outline', data:{ outline: c.outline || c.defOutline, items: [] }, def:{ outline: c.defOutline, items: [] }, ref: c.refs }, '*');
  }
  function openOutline(){
    if(!window.__dcOutline) return;
    var base=window.__dcFloor.get()==='basement';
    bedTitle.textContent = base ? 'EDIT GARIS BASEMENT' : 'EDIT GARIS DATA CENTER';
    bedHint.textContent = 'Tarik garis hitam atau pilih sisi lalu + Belokan. Kotak abu-abu hanya penanda.';
    bedOverlay.hidden=false;
    if(!bedFrame.getAttribute('srcdoc')) bedFrame.srcdoc=BED_SRC; else sendLoad();
  }
  window.addEventListener('message', function(e){
    if(!bedFrame || e.source!==bedFrame.contentWindow) return;
    var m=e.data||{};
    if(m.type==='denah-ready') sendLoad();
    else if(m.type==='denah-save' && m.data) window.__dcOutline.set(m.data.outline);
  });
  document.getElementById('bedClose').addEventListener('click', function(){ bedOverlay.hidden=true; });
  document.getElementById('mapOutlineBtn').addEventListener('click', openOutline);
})();
</script>
<div id="lsOverlay" class="ls-overlay" hidden role="dialog" aria-label="Layout studio">
 <div class="ls-top">
  <b class="ls-title"><i class="fa-solid fa-ruler-combined"></i> LAYOUT STUDIO</b>
  <span class="ls-badge">SIMULATION · the real dashboard is never changed</span>
  <div class="ls-grp" id="lsDevices">
   <button type="button" class="ls-b" data-w="390" title="Phone">PHONE</button>
   <button type="button" class="ls-b" data-w="820" title="Tablet">TABLET</button>
   <button type="button" class="ls-b" data-w="1280" title="Laptop">LAPTOP</button>
   <button type="button" class="ls-b" data-w="1680" title="Wide screen">WIDE</button>
   <input class="ls-num" id="lsW" type="number" min="280" max="3000" step="10" title="Width in px" aria-label="Width in px">
   <select class="ls-sel" id="lsZoom" title="Zoom" aria-label="Zoom"><option value="fit">Fit</option><option value="1">100%</option><option value="0.75">75%</option><option value="0.5">50%</option><option value="0.33">33%</option></select>
   <select class="ls-sel" id="lsSnap" title="Snap to grid" aria-label="Snap"><option value="0">Snap off</option><option value="2">Snap 2px</option><option value="5">Snap 5px</option><option value="10">Snap 10px</option><option value="20">Snap 20px</option></select>
   <select class="ls-sel" id="lsLink" title="When you resize or scale an element, make similar elements the same size (like the 3 rack cards)" aria-label="Same size"><option value="sib">Same size: siblings</option><option value="all">Same size: all similar</option><option value="off">Same size: off</option></select>
   <button type="button" class="ls-b on" id="lsGuides" title="Dashed alignment guides: snap to other elements' edges, centers, equal sizes and equal gaps">GUIDES</button>
   <button type="button" class="ls-b" id="lsBoxes" title="Outline every element so small items are easy to find">SHOW BOXES</button>
  </div>
  <span class="ls-sp"></span>
  <div class="ls-grp">
   <button type="button" class="ls-b" id="lsUndo" title="Undo (Ctrl+Z)"><i class="fa-solid fa-rotate-left"></i></button>
   <button type="button" class="ls-b" id="lsRedo" title="Redo (Ctrl+Y)"><i class="fa-solid fa-rotate-right"></i></button>
   <button type="button" class="ls-b dg" id="lsResetAll" title="Discard every change and reload the snapshot">RESET ALL</button>
   <button type="button" class="ls-b" id="lsSave" title="Save this layout in this browser; it is restored the next time you open Layout Studio"><i class="fa-solid fa-floppy-disk"></i> SAVE</button>
   <button type="button" class="ls-b" id="lsExpJson" title="Download the list of changes">JSON</button>
   <button type="button" class="ls-b" id="lsExpHtml" title="Download the simulated page">HTML</button>
   <button type="button" class="ls-b" id="lsPanelBtn" title="Show or hide the inspector">PANEL</button>
   <button type="button" class="ls-b" id="lsClose"><i class="fa-solid fa-xmark"></i> CLOSE</button>
  </div>
 </div>
 <div class="ls-body">
  <div class="ls-stage" id="lsStage"><div class="ls-wrap" id="lsWrap"><iframe id="lsFrame" title="Dashboard simulation"></iframe></div></div>
  <aside class="ls-panel" id="lsPanel" aria-label="Inspector"></aside>
 </div>
</div>
<script id="layout-studio-js">
/* ===== LAYOUT STUDIO: salinan dashboard di dalam popup; semua perubahan hanya di salinan, dashboard asli tidak tersentuh ===== */
(function(){
  var ov=document.getElementById('lsOverlay'); if(!ov) return;
  var $=function(id){ return document.getElementById(id); };
  var frame=$('lsFrame'), stage=$('lsStage'), wrap=$('lsWrap'), panel=$('lsPanel');
  var S={win:null,doc:null,sel:null,W:1280,zoom:'fit',snap:0,link:'sib',guides:true,boxes:false,undo:[],redo:[],orig:new Map(),drag:null,timer:0,fields:[]};
  var ATTRS=['style','width','height','x','y','transform'];
  function capture(el){ var o={}; ATTRS.forEach(function(a){ o[a]=el.getAttribute(a); }); return o; }
  function restore(el,o){ ATTRS.forEach(function(a){ if(o[a]==null) el.removeAttribute(a); else el.setAttribute(a,o[a]); }); }
  function same(a,b){ return JSON.stringify(a)===JSON.stringify(b); }
  function touch(el){ if(!S.orig.has(el)) S.orig.set(el,capture(el)); }
  function r1(v){ return Math.round(v*10)/10; }
  function paintBtns(){ $('lsUndo').disabled=!S.undo.length; $('lsRedo').disabled=!S.redo.length; }
  function push(en){ S.dirty=true; S.undo.push(en); if(S.undo.length>300) S.undo.shift(); S.redo=[]; paintBtns(); }
  function edit(el,fn){ touch(el); var b=capture(el); fn(); var a=capture(el); if(!same(a,b)) push({el:el,undo:function(){ restore(el,b); },redo:function(){ restore(el,a); }}); place(); refresh(); }
  function undo(){ var e=S.undo.pop(); if(!e) return; e.undo(); S.redo.push(e); after(e); }
  function redo(){ var e=S.redo.pop(); if(!e) return; e.redo(); S.undo.push(e); after(e); }
  function after(e){ paintBtns(); if(e.el && e.el.isConnected) select(e.el); else if(S.sel && !S.sel.isConnected) select(null); }

  /* ---------- helpers ---------- */
  function isSvgIn(el){ return !!(el && el.ownerSVGElement); }
  function svgK(el){ try{ var m=el.getScreenCTM(); return 1/(Math.abs(m.a)||1); }catch(e){ return 1; } }
  function getT(el){ var m=(el.style.translate||'').match(/-?[\d.]+/g)||[]; return {x:+m[0]||0, y:+m[1]||0}; }
  function setT(el,x,y){ el.style.translate=(r1(x)||0)+'px '+(r1(y)||0)+'px'; }
  function snapv(v){ return S.snap?Math.round(v/S.snap)*S.snap:v; }
  function getScale(el){ var m=(el.style.scale||'').match(/-?[\d.]+/g)||[]; var x=m[0]!=null?+m[0]:1, y=m[1]!=null?+m[1]:x; return {x:x,y:y}; }
  function setScale(el,x,y){
    if(Math.abs(x-1)<1e-4 && Math.abs(y-1)<1e-4) el.style.removeProperty('scale'); else el.style.scale=r1(x*1000)/1000+' '+r1(y*1000)/1000;
    if(isSvgIn(el)){ el.style.transformBox='fill-box'; el.style.transformOrigin='0 0'; }
  }
  function isRectLike(el){ return /^(rect|image|foreignobject)$/i.test(el.tagName) && isSvgIn(el); }
  function label(el){
    var t=el.tagName.toLowerCase(), s=t; if(el.id) s+='#'+el.id;
    var c=(typeof el.className==='string'?el.className:(el.className&&el.className.baseVal)||'').trim().split(/\s+/).filter(function(x){ return x && x.indexOf('ls-')!==0; })[0]; if(c) s+='.'+c;
    if(!el.children.length){ var tx=(el.textContent||'').trim().replace(/\s+/g,' ').slice(0,18); if(tx) s+=' "'+tx+'"'; }
    return s;
  }
  function selectorOf(el){
    var parts=[]; var d=S.doc;
    while(el && el.nodeType===1 && el!==d.documentElement){
      var p=el.parentElement, s=el.tagName.toLowerCase();
      if(el.id){ parts.unshift(s+'#'+el.id); break; }
      if(p){ var same=[].filter.call(p.children,function(x){ return x.tagName===el.tagName; }); if(same.length>1) s+=':nth-of-type('+(same.indexOf(el)+1)+')'; }
      parts.unshift(s); el=p;
    }
    return parts.join(' > ');
  }

  /* ---------- snapshot + iframe ---------- */
  function snapshot(){
    var clone=document.documentElement.cloneNode(true);
    var oc=document.querySelectorAll('canvas'), cc=clone.querySelectorAll('canvas');
    for(var i=0;i<oc.length&&i<cc.length;i++){
      try{
        var w=oc[i].clientWidth, h=oc[i].clientHeight; if(!w||!h) continue;
        var img=document.createElement('img'); img.src=oc[i].toDataURL(); img.className=oc[i].className; img.id=oc[i].id;
        img.setAttribute('style',(oc[i].getAttribute('style')||'')+';width:'+w+'px;height:'+h+'px');
        cc[i].parentNode.replaceChild(img,cc[i]);
      }catch(e){}
    }
    [].forEach.call(clone.querySelectorAll('script,iframe,#lsOverlay,#bedOverlay,#hvToast,#hvCard,.hv-card,#skDrawer'),function(n){ n.parentNode&&n.parentNode.removeChild(n); });
    var cb=clone.querySelector('body'); if(cb&&cb.style) cb.style.overflow='';   /* body asli dikunci saat Layout Studio dibuka; simulasi harus tetap bisa di-scroll */
    return '<!doctype html>'+clone.outerHTML;
  }
  var EDIT_CSS='#ls-guides i{position:absolute;display:block;pointer-events:none;box-sizing:border-box}#ls-guides b{position:absolute;background:#FF2E93;color:#fff;font:700 10px/14px ui-monospace,Menlo,monospace;padding:0 5px;border-radius:3px;white-space:nowrap;transform:translate(-50%,-50%);pointer-events:none}'
   +'html{overflow-y:auto!important}body{overflow:visible!important}html,body{cursor:default!important}*{-webkit-user-select:none!important;user-select:none!important}'
   +'#ls-root{position:absolute;left:0;top:0;width:0;height:0;z-index:2147483646}'
   +'#ls-hov,#ls-selbox{position:absolute;pointer-events:none;box-sizing:border-box;display:none}'
   +'#ls-hov{border:1px solid rgba(56,189,248,.95);background:rgba(56,189,248,.1)}'
   +'#ls-selbox{border:2px solid #F59E0B;box-shadow:0 0 0 1px rgba(0,0,0,.35)}'
   +'#ls-selbox .tag{position:absolute;left:-2px;top:-21px;background:#F59E0B;color:#111;font:700 11px/17px ui-monospace,Menlo,monospace;padding:0 6px;border-radius:4px;white-space:nowrap;max-width:360px;overflow:hidden;text-overflow:ellipsis}'
   +'#ls-selbox .h{position:absolute;width:13px;height:13px;margin:-7px 0 0 -7px;background:#F59E0B;border:2px solid #fff;border-radius:3px;pointer-events:auto;touch-action:none;box-sizing:border-box}'
   +'.h[data-h="n"]{left:50%;top:0;cursor:ns-resize}.h[data-h="s"]{left:50%;top:100%;cursor:ns-resize}.h[data-h="w"]{left:0;top:50%;cursor:ew-resize}.h[data-h="e"]{left:100%;top:50%;cursor:ew-resize}'
   +'.h[data-h="nw"]{left:0;top:0;cursor:nwse-resize}.h[data-h="se"]{left:100%;top:100%;cursor:nwse-resize}.h[data-h="ne"]{left:100%;top:0;cursor:nesw-resize}.h[data-h="sw"]{left:0;top:100%;cursor:nesw-resize}'
   +'[data-ls-sel]{touch-action:none!important}.ls-boxes *{outline:1px dashed rgba(56,189,248,.45)!important;outline-offset:-1px}';

  function open(){
    ov.hidden=false; document.body.style.overflow='hidden';
    S.undo=[]; S.redo=[]; S.orig=new Map(); S.sel=null; S.dirty=false; paintBtns();
    if(!S.opened){ S.opened=true; S.W=Math.max(320,Math.min(1920,window.innerWidth)); $('lsW').value=S.W; }
    S.useSaved=true; var sv=readSave(); if(sv&&sv.W){ S.W=sv.W; $('lsW').value=S.W; }
    load();
  }
  function load(){
    S.sel=null; S.doc=null; S.dirty=false; var sv=S.useSaved?readSave():null; S.usingSaved=!!(sv&&sv.html); paintSaved();
    frame.onload=init; frame.srcdoc=(S.usingSaved?sv.html:snapshot()).replace('<!doctype html>','<!doctype html><!-- '+Date.now()+' -->'); sizeFrame();
  }
  function close(){ ov.hidden=true; document.body.style.overflow=''; frame.onload=null; frame.srcdoc=''; S.doc=null; S.win=null; S.sel=null; clearInterval(S.timer); }
  function init(){
    try{ S.win=frame.contentWindow; S.doc=frame.contentDocument; S.doc.documentElement; }catch(e){ panel.innerHTML='<p class="ls-hint">The browser blocked access to the simulation frame. Open the dashboard from a web address (http/https) and try again.</p>'; return; }
    var d=S.doc, st=d.createElement('style'); st.id='ls-css'; st.textContent=EDIT_CSS; d.head.appendChild(st);
    var root=d.createElement('div'); root.id='ls-root';
    root.innerHTML='<div id="ls-guides"></div><div id="ls-hov"></div><div id="ls-selbox"><span class="tag"></span>'+['n','s','e','w','nw','ne','sw','se'].map(function(h){ return '<i class="h" data-h="'+h+'"></i>'; }).join('')+'</div>';
    d.documentElement.appendChild(root);
    ['click','dblclick','contextmenu','dragstart','submit','auxclick'].forEach(function(t){ d.addEventListener(t,function(e){ if(e.target.closest&&e.target.closest('#ls-root')) { e.preventDefault(); return; } e.preventDefault(); e.stopPropagation(); },true); });
    d.addEventListener('pointerdown',onDown,true);
    d.addEventListener('pointermove',onMove,true);
    d.addEventListener('pointerup',onUp,true); d.addEventListener('pointercancel',onUp,true);
    d.addEventListener('keydown',onKey,true);
    S.win.addEventListener('scroll',place); S.win.addEventListener('resize',place);
    d.documentElement.classList.toggle('ls-boxes',S.boxes);
    clearInterval(S.timer); S.timer=setInterval(function(){ if(!S.drag) place(); },250);
    buildPanel(); select(null); sizeFrame();
  }

  /* ---------- device size / zoom ---------- */
  function sizeFrame(){
    var availW=Math.max(200,stage.clientWidth-24), availH=Math.max(200,stage.clientHeight-24);
    var z=S.zoom==='fit'?Math.min(1,availW/S.W):parseFloat(S.zoom)||1;
    frame.style.width=S.W+'px'; frame.style.height=Math.round(availH/z)+'px';
    frame.style.transform='scale('+z+')';
    wrap.style.width=Math.round(S.W*z)+'px'; wrap.style.height=availH+'px';
    $('lsW').value=S.W;
    [].forEach.call($('lsDevices').querySelectorAll('[data-w]'),function(b){ b.classList.toggle('on',+b.getAttribute('data-w')===S.W); });
    setTimeout(place,50);
  }

  /* ---------- selection overlay ---------- */
  function place(){
    var d=S.doc; if(!d) return; var sb=d.getElementById('ls-selbox'); if(!sb) return;
    if(!S.sel||!S.sel.isConnected){ sb.style.display='none'; return; }
    var r=S.sel.getBoundingClientRect();
    sb.style.display='block'; sb.style.left=(r.left+S.win.scrollX)+'px'; sb.style.top=(r.top+S.win.scrollY)+'px';
    sb.style.width=Math.max(2,r.width)+'px'; sb.style.height=Math.max(2,r.height)+'px';
    sb.querySelector('.tag').textContent=label(S.sel)+'  '+Math.round(r.width)+'×'+Math.round(r.height);
  }
  function select(el){
    if(S.sel && S.sel.removeAttribute) S.sel.removeAttribute('data-ls-sel');
    S.sel=el||null; if(el) el.setAttribute('data-ls-sel','1');
    place(); refresh();
  }
  function pick(t){
    if(!t||t.nodeType!==1) return null;
    if(t.closest('#ls-root')) return null;
    if(t===S.doc.documentElement||t===S.doc.body) return null;
    return t;
  }

  /* ---------- pointer interactions ---------- */
  function capturePtr(e){ try{ S.doc.documentElement.setPointerCapture(e.pointerId); }catch(x){} }
  function onDown(e){
    if(e.pointerType==='mouse' && e.button!==0) return;
    var h=e.target.closest&&e.target.closest('#ls-selbox .h');
    if(h && S.sel){ e.preventDefault(); e.stopPropagation(); startResize(e,h.getAttribute('data-h')); return; }
    var t=pick(e.target);
    if(!t){ if(!(e.target.closest&&e.target.closest('#ls-root'))) select(null); return; }
    e.preventDefault(); e.stopPropagation();
    if(S.sel!==t) select(t);
    S.win.focus(); startMove(e);
  }

  /* ---------- smart guides: garis putus-putus penyelaras ---------- */
  var GCOL='#FF2E93';
  function zoomK(){ var r=frame.getBoundingClientRect(); return (r.width/(frame.offsetWidth||1))||1; }
  function thr(){ return 6/zoomK(); }
  function dr(el){ var r=el.getBoundingClientRect(), sx=S.win.scrollX, sy=S.win.scrollY; return {el:el,l:r.left+sx,t:r.top+sy,w:r.width,h:r.height,r:r.right+sx,b:r.bottom+sy,cx:r.left+sx+r.width/2,cy:r.top+sy+r.height/2}; }
  function collect(el,skip){
    var out=[], all=S.doc.body.getElementsByTagName('*');
    for(var i=0;i<all.length&&out.length<2500;i++){
      var x=all[i]; if(x===el||el.contains(x)||x.contains(el)) continue;
      if(skip&&skip.indexOf(x)>-1) continue; if(x.closest('#ls-root')) continue;
      if(/^(SCRIPT|STYLE|LINK|META|BR|TITLE|HEAD|TSPAN|TITLE|DEFS|STOP)$/i.test(x.tagName)) continue;
      var c=dr(x); if(c.w<8||c.h<8) continue; out.push(c);
    }
    return out;
  }
  function guideSetup(d,el,peers){
    var skip=(peers||[]).map(function(p){ return p.el||p; });
    d.cands=S.guides?collect(el,skip):[]; d.sibs=d.cands.filter(function(c){ return c.el.parentElement===el.parentElement; });
    d.sizeC=d.cands.filter(function(c){ return c.el.tagName===el.tagName; });
  }
  function bestSnap(vals,cands,keys){
    var best=null, t=thr();
    vals.forEach(function(v){ cands.forEach(function(c){ keys.forEach(function(k){ var dd=c[k]-v; if(Math.abs(dd)<=t&&(!best||Math.abs(dd)<Math.abs(best.d)-0.01)) best={d:dd,pos:c[k]}; }); }); });
    return best;
  }
  function bestSize(v,cands,key){
    var best=null, t=thr();
    cands.forEach(function(c){ var dd=c[key]-v; if(Math.abs(dd)<=t&&(!best||Math.abs(dd)<Math.abs(best.d)-0.01)) best={d:dd,v:c[key]}; });
    return best;
  }
  /* garis sejajar pada posisi pos untuk elemen r dan semua kandidat yang tepi/pusatnya jatuh di pos */
  function alignLines(G,axis,pos,r,cands){
    var keys=axis==='x'?['l','cx','r']:['t','cy','b'], lo=axis==='x'?r.t:r.l, hi=axis==='x'?r.b:r.r, n=0;
    cands.forEach(function(c){ if(n>8) return; if(!keys.some(function(k){ return Math.abs(c[k]-pos)<0.75; })) return; n++;
      if(axis==='x'){ lo=Math.min(lo,c.t); hi=Math.max(hi,c.b); } else { lo=Math.min(lo,c.l); hi=Math.max(hi,c.r); } });
    if(axis==='x') G.push({k:'v',x:pos,y1:lo-6,y2:hi+6}); else G.push({k:'h',y:pos,x1:lo-6,x2:hi+6});
  }
  function gapOpts(r,axis,d){
    var sibs=d.sibs||[], lo=axis==='x'?'l':'t', hi=axis==='x'?'r':'b', olo=axis==='x'?'t':'l', ohi=axis==='x'?'b':'r', t=thr();
    function ov(a,b){ return a[olo]<b[ohi]-1&&a[ohi]>b[olo]+1; }
    var rel=sibs.filter(function(c){ return ov(c,r); }); if(!rel.length) return [];
    var srt=sibs.slice().sort(function(a,b){ return a[lo]-b[lo]; }), gaps=[];
    for(var i=0;i<srt.length;i++) for(var j=i+1;j<srt.length;j++){ var a=srt[i],b=srt[j]; if(b[lo]>=a[hi]-0.5&&ov(a,b)){ gaps.push({v:b[lo]-a[hi],a:a,b:b}); break; } }
    var L=null,R=null; rel.forEach(function(c){ if(c[hi]<=r[lo]+0.5&&(!L||c[hi]>L[hi])) L=c; if(c[lo]>=r[hi]-0.5&&(!R||c[lo]<R[lo])) R=c; });
    var opts=[];
    function seg(a,b,from,to){ var m=axis==='x'?Math.max(a.t,b.t,r.t)+(Math.min(a.b,b.b,r.b)-Math.max(a.t,b.t,r.t))/2:Math.max(a.l,b.l,r.l)+(Math.min(a.r,b.r,r.r)-Math.max(a.l,b.l,r.l))/2; return {axis:axis,from:from,to:to,m:m}; }
    if(L){ var gL=r[lo]-L[hi]; gaps.forEach(function(g){ if(Math.abs(gL-g.v)<=t) opts.push({d:g.v-gL,segs:[{axis:axis,from:L[hi],to:L[hi]+g.v,m:null,ref:null},{ref:g,gap:g.v}],L:L,gv:g.v}); }); }
    if(R){ var gR=R[lo]-r[hi]; gaps.forEach(function(g){ if(Math.abs(gR-g.v)<=t) opts.push({d:gR-g.v,segs:[{ref:g,gap:g.v}],R:R,gv:g.v}); }); }
    if(L&&R){ var gl=r[lo]-L[hi], gr=R[lo]-r[hi]; if(Math.abs(gl-gr)/2<=t) opts.push({d:(gr-gl)/2,L:L,R:R,gv:(gl+gr)/2,center:true}); }
    return opts;
  }
  function pickMin(list){ var b=null; list.forEach(function(o){ if(o&&(!b||Math.abs(o.d)<Math.abs(b.d)-0.01)) b=o; }); return b; }
  function gapGuides(G,o,r,axis){
    var lo=axis==='x'?'l':'t', hi=axis==='x'?'r':'b', gv=Math.round(o.gv);
    function draw(a,b,from,to){ /* garis ukur antara dua tepi */
      var m=axis==='x'?(Math.max(a.t,b.t)+Math.min(a.b,b.b))/2:(Math.max(a.l,b.l)+Math.min(a.r,b.r))/2;
      if(axis==='x'){ G.push({k:'h',y:m,x1:from,x2:to}); G.push({k:'tag',x:(from+to)/2,y:m,text:gv}); } else { G.push({k:'v',x:m,y1:from,y2:to}); G.push({k:'tag',x:m,y:(from+to)/2,text:gv}); }
    }
    if(o.L) draw(o.L,r,o.L[hi],r[lo]);
    if(o.R) draw(r,o.R,r[hi],o.R[lo]);
    (o.segs||[]).forEach(function(sg){ if(sg.ref) draw(sg.ref.a,sg.ref.b,sg.ref.a[hi],sg.ref.b[lo]); });
  }
  function drawGuides(G){
    var root=S.doc&&S.doc.getElementById('ls-guides'); if(!root) return;
    var bw=Math.max(1,1.5/zoomK());
    root.innerHTML=(G||[]).map(function(g){
      if(g.k==='v') return '<i style="left:'+g.x+'px;top:'+g.y1+'px;height:'+(g.y2-g.y1)+'px;border-left:'+bw+'px dashed '+GCOL+'"></i>';
      if(g.k==='h') return '<i style="top:'+g.y+'px;left:'+g.x1+'px;width:'+(g.x2-g.x1)+'px;border-top:'+bw+'px dashed '+GCOL+'"></i>';
      if(g.k==='box') return '<i style="left:'+g.l+'px;top:'+g.t+'px;width:'+g.w+'px;height:'+g.h+'px;border:'+bw+'px dashed '+GCOL+';background:rgba(255,46,147,.09)"></i>';
      return '<b style="left:'+g.x+'px;top:'+g.y+'px">'+g.text+'</b>';
    }).join('');
  }
  function guidesMove(el,d){
    if(!S.guides||!d.cands||S.snap){ drawGuides([]); return; }
    var r=dr(el), G=[];
    var bx=bestSnap([r.l,r.cx,r.r],d.cands,['l','cx','r']), by=bestSnap([r.t,r.cy,r.b],d.cands,['t','cy','b']);
    var gx=pickMin(gapOpts(r,'x',d)), gy=pickMin(gapOpts(r,'y',d));
    var ox=pickMin([bx&&{d:bx.d,edge:bx},gx&&gx]), oy=pickMin([by&&{d:by.d,edge:by},gy&&gy]);
    if(ox||oy){ var t=getT(el); setT(el,t.x+(ox?ox.d:0)*d.k,t.y+(oy?oy.d:0)*d.k); r=dr(el); }
    if(ox){ if(ox.edge) alignLines(G,'x',ox.edge.pos,r,d.cands); else gapGuides(G,ox,r,'x'); }
    if(oy){ if(oy.edge) alignLines(G,'y',oy.edge.pos,r,d.cands); else gapGuides(G,oy,r,'y'); }
    drawGuides(G);
  }
  function startMove(e){
    var el=S.sel; if(!el) return; touch(el); var t=getT(el);
    S.drag={kind:'move',x0:e.clientX,y0:e.clientY,tx:t.x,ty:t.y,k:isSvgIn(el)?svgK(el):1,before:capture(el),moved:false};
    guideSetup(S.drag,el,[]);
    capturePtr(e);
  }
  /* ---------- same-size link: elemen sejenis (tag + class sama) ikut berukuran sama ---------- */
  function clsList(x){ return (x.getAttribute('class')||'').split(/\s+/).filter(function(c){ return c&&c.indexOf('ls-')!==0; }); }
  function similar(el,x,r,tol){
    if(x===el||x.tagName!==el.tagName||(x.closest&&x.closest('#ls-root'))||x.style.display==='none') return false;
    var a=clsList(el), b=clsList(x);
    if(a.length!==b.length) return false;
    if(a.length&&!a.some(function(c){ return b.indexOf(c)>-1; })) return false;   /* mis. .card r61-group dan .card r77-group: sama-sama .card */
    var q=x.getBoundingClientRect(), mw=Math.max(r.width,q.width,1), mh=Math.max(r.height,q.height,1);
    tol=tol||.15; return Math.abs(r.width-q.width)/mw<tol && Math.abs(r.height-q.height)/mh<tol;   /* ukuran harus mirip agar KPI/elemen lain tidak ikut */
  }
  function peersOf(el,tol){
    if(S.link==='off'||!el||!el.parentElement||!S.doc) return [];
    var a=clsList(el), pool, r=el.getBoundingClientRect();
    pool=(S.link==='all'&&a.length)?[].slice.call(S.doc.getElementsByClassName(a[0])):[].slice.call(el.parentElement.children);
    return pool.filter(function(x){ return similar(el,x,r,tol); });
  }
  function startResize(e,hd){
    var el=S.sel; touch(el); var r=el.getBoundingClientRect(), t=getT(el), sc=getScale(el);
    S.drag={kind:'resize',h:hd,x0:e.clientX,y0:e.clientY,w:r.width,hh:r.height,tx:t.x,ty:t.y,sc:sc,k:isSvgIn(el)?svgK(el):1,before:capture(el),moved:false,
      aw:parseFloat(el.getAttribute('width'))||r.width*(isSvgIn(el)?svgK(el):1), ah:parseFloat(el.getAttribute('height'))||r.height*(isSvgIn(el)?svgK(el):1)};
    S.drag.peers=peersOf(el).map(function(p){ touch(p); var pr=p.getBoundingClientRect(), kk=isSvgIn(p)?svgK(p):1; return {el:p,before:capture(p),r0:{w:pr.width||1,h:pr.height||1,sc:getScale(p),aw:parseFloat(p.getAttribute('width'))||pr.width*kk,ah:parseFloat(p.getAttribute('height'))||pr.height*kk}}; });
    var r2=dr(el); S.drag.L0=r2.l; S.drag.T0=r2.t; guideSetup(S.drag,el,S.drag.peers);
    capturePtr(e);
  }
  function applySize(el,nw,nh,r0){
    /* nw/nh: ukuran baru dalam px layar (null = tidak diubah); r0: ukuran awal {w,h} */
    var k=isSvgIn(el)?svgK(el):1;
    if(isRectLike(el)){
      var aw=r0.aw!=null?r0.aw:(parseFloat(el.getAttribute('width'))||r0.w*k), ah=r0.ah!=null?r0.ah:(parseFloat(el.getAttribute('height'))||r0.h*k);
      if(nw!=null) el.setAttribute('width',r1(aw*nw/r0.w)); if(nh!=null) el.setAttribute('height',r1(ah*nh/r0.h));
    } else if(isSvgIn(el)){
      var sc=r0.sc||getScale(el); setScale(el, nw!=null?sc.x*nw/r0.w:sc.x, nh!=null?sc.y*nh/r0.h:sc.y);
    } else {
      el.style.boxSizing='border-box';
      var pd=el.parentElement&&S.win.getComputedStyle(el.parentElement).display, fl=/flex/.test(pd||'');
      if(nw!=null){ el.style.width=Math.round(nw)+'px'; el.style.minWidth='0'; el.style.maxWidth='none'; if(fl) el.style.flex='0 0 auto'; }
      if(nh!=null){ el.style.height=Math.round(nh)+'px'; el.style.minHeight='0'; el.style.maxHeight='none'; if(fl) el.style.flexShrink='0'; }
    }
  }
  function onMove(e){
    var d=S.drag, el=S.sel;
    if(!d){
      var hv=S.doc.getElementById('ls-hov'); var t=pick(e.target);
      if(!t||t===S.sel){ hv.style.display='none'; return; }
      var r=t.getBoundingClientRect(); hv.style.display='block'; hv.style.left=(r.left+S.win.scrollX)+'px'; hv.style.top=(r.top+S.win.scrollY)+'px'; hv.style.width=r.width+'px'; hv.style.height=r.height+'px'; return;
    }
    if(!el) return;
    var dx=e.clientX-d.x0, dy=e.clientY-d.y0;
    if(!d.moved){ if(Math.hypot(dx,dy)<3) return; d.moved=true; S.doc.getElementById('ls-hov').style.display='none'; }
    if(d.kind==='move'){ setT(el,snapv(d.tx+dx*d.k),snapv(d.ty+dy*d.k)); guidesMove(el,d); }
    else{
      var h=d.h, w=d.w, hh=d.hh, nw=w, nh=hh, ox=0, oy=0;
      if(h.indexOf('e')>=0) nw=w+dx; if(h.indexOf('w')>=0){ nw=w-dx; ox=dx; }
      if(h.indexOf('s')>=0) nh=hh+dy; if(h.indexOf('n')>=0){ nh=hh-dy; oy=dy; }
      if(nw<10){ if(h.indexOf('w')>=0) ox=w-10; nw=10; } if(nh<10){ if(h.indexOf('n')>=0) oy=hh-10; nh=10; }
      if(S.snap){ nw=Math.max(10,snapv(nw)); nh=Math.max(10,snapv(nh)); }
      var G=[];
      if(S.guides&&!S.snap&&d.cands){
        var L0=d.L0,T0=d.T0, xs=null, ys=null;
        if(/[ew]/.test(h)){
          var mv=h.indexOf('e')>=0?L0+nw:L0+ox, be=bestSnap([mv],d.cands,['l','cx','r']), bs=bestSize(nw,d.sizeC,'w');
          var pk=pickMin([be&&{d:be.d,edge:be,t:'e'},bs&&{d:bs.d,size:bs,t:'s'}]);
          if(pk){ if(pk.t==='e'){ if(h.indexOf('e')>=0) nw+=pk.d; else{ ox+=pk.d; nw-=pk.d; } xs={pos:be.pos}; } else { var nn=pk.size.v; if(h.indexOf('w')>=0) ox=w-nn; nw=nn; xs={size:nn}; } }
        }
        if(/[ns]/.test(h)){
          var mv2=h.indexOf('s')>=0?T0+nh:T0+oy, be2=bestSnap([mv2],d.cands,['t','cy','b']), bs2=bestSize(nh,d.sizeC,'h');
          var pk2=pickMin([be2&&{d:be2.d,edge:be2,t:'e'},bs2&&{d:bs2.d,size:bs2,t:'s'}]);
          if(pk2){ if(pk2.t==='e'){ if(h.indexOf('s')>=0) nh+=pk2.d; else{ oy+=pk2.d; nh-=pk2.d; } ys={pos:be2.pos}; } else { var mm=pk2.size.v; if(h.indexOf('n')>=0) oy=hh-mm; nh=mm; ys={size:mm}; } }
        }
        nw=Math.max(10,nw); nh=Math.max(10,nh);
        d.gx=xs; d.gy=ys; d.gr={l:L0+ox,t:T0+oy,w:nw,h:nh};
      } else { d.gx=d.gy=null; d.gr=null; }
      if(/[ew]/.test(h) || /[ns]/.test(h)) applySize(el,/[ew]/.test(h)?nw:null,/[ns]/.test(h)?nh:null,{w:w,h:hh,sc:d.sc,aw:d.aw,ah:d.ah});
      (d.peers||[]).forEach(function(p){ var sv=isSvgIn(p.el); applySize(p.el,/[ew]/.test(h)?(sv?p.r0.w*nw/w:nw):null,/[ns]/.test(h)?(sv?p.r0.h*nh/hh:nh):null,p.r0); });
      /* sisi kiri/atas: geser posisi agar sisi seberang tetap diam */
      if(h.indexOf('w')>=0||h.indexOf('n')>=0) setT(el,d.tx+ox*d.k,d.ty+oy*d.k);
      if(d.gr){
        var q=d.gr, G2=[], rr={l:q.l,t:q.t,w:q.w,h:q.h,r:q.l+q.w,b:q.t+q.h,cx:q.l+q.w/2,cy:q.t+q.h/2};
        if(d.gx&&d.gx.pos!=null) alignLines(G2,'x',d.gx.pos,rr,d.cands);
        if(d.gy&&d.gy.pos!=null) alignLines(G2,'y',d.gy.pos,rr,d.cands);
        if(d.gx&&d.gx.size!=null){ d.sizeC.filter(function(c){ return Math.abs(c.w-d.gx.size)<0.75; }).slice(0,5).forEach(function(c){ G2.push({k:'box',l:c.l,t:c.t,w:c.w,h:c.h}); }); G2.push({k:'tag',x:rr.cx,y:rr.b+12,text:'W = '+Math.round(d.gx.size)}); }
        if(d.gy&&d.gy.size!=null){ d.sizeC.filter(function(c){ return Math.abs(c.h-d.gy.size)<0.75; }).slice(0,5).forEach(function(c){ G2.push({k:'box',l:c.l,t:c.t,w:c.w,h:c.h}); }); G2.push({k:'tag',x:rr.r+30,y:rr.cy,text:'H = '+Math.round(d.gy.size)}); }
        drawGuides(G2);
      } else drawGuides([]);
    }
    place(); refreshLive();
  }
  /* applySize memakai ukuran awal drag; untuk scale SVG pakai nilai awal agar tidak menumpuk */
  function onUp(e){
    var d=S.drag; if(!d) return; S.drag=null;
    try{ S.doc.documentElement.releasePointerCapture(e.pointerId); }catch(x){}
    var el=S.sel; drawGuides([]); if(!el||!d.moved) return;
    drawGuides([]);
    var items=[{el:el,b:d.before,a:capture(el)}]; (d.peers||[]).forEach(function(p){ items.push({el:p.el,b:p.before,a:capture(p.el)}); });
    if(items.some(function(i){ return !same(i.a,i.b); })) push({el:el,undo:function(){ items.forEach(function(i){ restore(i.el,i.b); }); },redo:function(){ items.forEach(function(i){ restore(i.el,i.a); }); }});
    place(); refresh();
  }
  function onKey(e){
    var t=e.target; if(t&&/INPUT|TEXTAREA|SELECT/.test(t.tagName)) return;
    var k=e.key, ctrl=e.ctrlKey||e.metaKey;
    if(ctrl&&(k==='z'||k==='Z')){ e.preventDefault(); e.shiftKey?redo():undo(); return; }
    if(ctrl&&(k==='y'||k==='Y')){ e.preventDefault(); redo(); return; }
    var el=S.sel; if(!el) return;
    var step=e.shiftKey?10:1, dx=0, dy=0;
    if(k==='ArrowLeft') dx=-step; else if(k==='ArrowRight') dx=step; else if(k==='ArrowUp') dy=-step; else if(k==='ArrowDown') dy=step;
    else if(k==='PageUp'){ e.preventDefault(); nav('parent'); return; }
    else if(k==='PageDown'){ e.preventDefault(); nav('child'); return; }
    else if(k==='Escape'){ select(null); return; }
    else if(k==='Delete'||k==='Backspace'){ e.preventDefault(); act('remove'); return; }
    else return;
    e.preventDefault();
    edit(el,function(){ var t0=getT(el), kk=isSvgIn(el)?svgK(el):1; setT(el,t0.x+dx*kk,t0.y+dy*kk); });
  }
  document.addEventListener('keydown',function(e){
    if(ov.hidden) return; var t=e.target; if(t&&/INPUT|TEXTAREA|SELECT/.test(t.tagName)) return;
    var ctrl=e.ctrlKey||e.metaKey, k=(e.key||'').toLowerCase();
    if(ctrl&&k==='z'){ e.preventDefault(); e.shiftKey?redo():undo(); }
    else if(ctrl&&k==='y'){ e.preventDefault(); redo(); }
    else if(k==='escape'){ if(S.sel) select(null); else close(); }
  });

  /* ---------- structure actions ---------- */
  function nav(w){
    var el=S.sel; if(!el) return; var n=null;
    if(w==='parent') n=el.parentElement; else if(w==='child') n=el.firstElementChild; else if(w==='prev') n=el.previousElementSibling; else if(w==='next') n=el.nextElementSibling;
    if(n && n!==S.doc.documentElement && !n.closest('#ls-root')) select(n);
  }
  function domOp(el,fnDo,fnUndo){ fnDo(); push({el:el,undo:fnUndo,redo:fnDo}); place(); refresh(); }
  function act(a){
    var el=S.sel; if(!el) return; var p=el.parentNode, nx=el.nextSibling;
    if(a==='matchsize'||a==='matchpos'){
      var old=S.link; S.link='all'; var ps=peersOf(el,.6); S.link=old;
      if(a==='matchpos') ps=ps.filter(function(x){ return x.parentElement!==el.parentElement; });
      if(!ps.length){ var pe=$('lsPeers'); if(pe) pe.innerHTML='<b>No similar elements found.</b> They need the same tag, class and a similar size'+(a==='matchpos'?', inside a different container':'')+'.'; return; }
      var items=[], r=el.getBoundingClientRect(), pr0=el.parentElement.getBoundingClientRect();
      ps.forEach(function(x){ touch(x); var b=capture(x), q=x.getBoundingClientRect();
        if(a==='matchsize') applySize(x,r.width,r.height,{w:q.width||1,h:q.height||1});
        else{ var pp=x.parentElement.getBoundingClientRect(), t=getT(x), k=isSvgIn(x)?svgK(x):1; setT(x,t.x+((r.left-pr0.left)-(q.left-pp.left))*k,t.y+((r.top-pr0.top)-(q.top-pp.top))*k); }
        items.push({el:x,b:b,a:capture(x)}); });
      push({el:el,undo:function(){ items.forEach(function(i){ restore(i.el,i.b); }); },redo:function(){ items.forEach(function(i){ restore(i.el,i.a); }); }});
      place(); refresh(); var pe2=$('lsPeers'); if(pe2) pe2.innerHTML='<b>Done:</b> '+(a==='matchsize'?'matched size of ':'aligned ')+ps.length+' similar element'+(ps.length>1?'s':'')+'.'; return;
    }
    if(a==='reset'){ var o=S.orig.get(el); if(o){ var b=capture(el); restore(el,o); var af=capture(el); push({el:el,undo:function(){ restore(el,b); },redo:function(){ restore(el,af); }}); place(); refresh(); } }
    else if(a==='earlier'){ var pv=el.previousElementSibling; if(pv) domOp(el,function(){ p.insertBefore(el,pv); },function(){ p.insertBefore(el,nx); }); }
    else if(a==='later'){ var n1=el.nextElementSibling; if(n1) domOp(el,function(){ p.insertBefore(el,n1.nextSibling); },function(){ p.insertBefore(el,nx); }); }
    else if(a==='dup'){ var c=el.cloneNode(true); c.removeAttribute('data-ls-sel'); domOp(c,function(){ p.insertBefore(c,el.nextSibling); select(c); },function(){ if(c.parentNode) c.parentNode.removeChild(c); select(el); }); }
    else if(a==='remove'){ if(el.tagName==='BODY') return; domOp(el,function(){ p.removeChild(el); select(p.nodeType===1?p:null); },function(){ p.insertBefore(el,nx); select(el); }); }
  }
  /* ---------- inspector ---------- */
  function cssf(prop,unit,step){ return {get:function(el,cs){ var raw=cs.getPropertyValue(prop); if(raw==='none'||raw==='auto'||raw==='normal') return ''; return r1(parseFloat(raw)||0); },
    set:function(el,v){ if(v==null) el.style.removeProperty(prop); else el.style.setProperty(prop,v+(unit||'px')); },step:step||1}; }
  function sec(title,fields){ return {title:title,fields:fields}; }
  function F(label,def){ def.label=label; return def; }
  var SIDES=['top','right','bottom','left'];
  function sideFields(pre){ return SIDES.map(function(s){ return F(s[0].toUpperCase(),cssf(pre+'-'+s)); }); }
  var SECTIONS=[
    sec('Position',[
      F('X',{get:function(el){ return r1(getT(el).x); },set:function(el,v){ var t=getT(el); setT(el,v||0,t.y); }}),
      F('Y',{get:function(el){ return r1(getT(el).y); },set:function(el,v){ var t=getT(el); setT(el,t.x,v||0); }}),
      F('Rotate °',{get:function(el){ return r1(parseFloat(el.style.rotate)||0); },set:function(el,v){ if(!v) el.style.removeProperty('rotate'); else el.style.rotate=v+'deg'; }}),
      F('Scale %',{get:function(el){ return Math.round(getScale(el).x*100); },set:function(el,v){ var s=(v==null?100:v)/100; setScale(el,s,s); }}),
      F('Z-index',{get:function(el,cs){ return cs.zIndex==='auto'?'':+cs.zIndex; },set:function(el,v){ if(v==null){ el.style.removeProperty('z-index'); return; } if(!isSvgIn(el)&&S.win.getComputedStyle(el).position==='static') el.style.position='relative'; el.style.zIndex=v; }}),
      F('Order',{get:function(el,cs){ return cs.order==='0'?'':+cs.order; },set:function(el,v){ if(v==null) el.style.removeProperty('order'); else el.style.order=v; }})
    ]),
    sec('Size',[
      F('Width',{get:function(el){ return Math.round(el.getBoundingClientRect().width); },set:function(el,v){ if(v==null) return; var r=el.getBoundingClientRect(); applySize(el,Math.max(1,v),null,{w:r.width||1,h:r.height||1}); }}),
      F('Height',{get:function(el){ return Math.round(el.getBoundingClientRect().height); },set:function(el,v){ if(v==null) return; var r=el.getBoundingClientRect(); applySize(el,null,Math.max(1,v),{w:r.width||1,h:r.height||1}); }}),
      F('Min W',cssf('min-width')),F('Min H',cssf('min-height')),F('Max W',cssf('max-width')),F('Max H',cssf('max-height'))
    ]),
    sec('Padding  T · R · B · L',sideFields('padding')),
    sec('Margin  T · R · B · L',sideFields('margin')),
    sec('Layout',[
      F('Gap',cssf('gap')),F('Row gap',cssf('row-gap')),F('Col gap',cssf('column-gap')),
      F('Flex grow',{get:function(el,cs){ return +cs.flexGrow||0; },set:function(el,v){ if(v==null) el.style.removeProperty('flex-grow'); else el.style.flexGrow=v; },step:1})
    ]),
    sec('Text',[
      F('Font size',cssf('font-size')),F('Line height',{get:function(el,cs){ return r1(parseFloat(cs.lineHeight)||0); },set:function(el,v){ if(v==null) el.style.removeProperty('line-height'); else el.style.lineHeight=v+'px'; }}),
      F('Letter sp.',cssf('letter-spacing','px',0.1)),F('Word sp.',cssf('word-spacing'))
    ]),
    sec('Look',[
      F('Radius',cssf('border-radius')),F('Border',{get:function(el,cs){ return r1(parseFloat(cs.borderTopWidth)||0); },set:function(el,v){ if(v==null) el.style.removeProperty('border-width'); else{ el.style.borderWidth=v+'px'; if(S.win.getComputedStyle(el).borderStyle==='none') el.style.borderStyle='solid'; } }}),
      F('Opacity %',{get:function(el,cs){ return Math.round((+cs.opacity)*100); },set:function(el,v){ if(v==null) el.style.removeProperty('opacity'); else el.style.opacity=Math.max(0,Math.min(100,v))/100; }})
    ])
  ];
  function buildPanel(){
    var h='<div id="lsNone" class="ls-hint"><b>Click anything</b> in the preview to select it, then drag to move or use the orange handles to resize. Every change is only a simulation.<br><br>Tips: arrow keys nudge (Shift = 10px) · PageUp = parent · PageDown = first child · Ctrl+Z undo · <b>SHOW BOXES</b> outlines every element.</div>';
    h+='<div id="lsSelWrap" hidden><h4>Selected</h4><div class="ls-sel-name" id="lsName"></div><div class="ls-hint" id="lsPeers"></div><div class="ls-row"><button class="ls-b" data-a="matchsize" title="Give every similar element (same tag and class, similar size) exactly this width and height">MATCH SIZE</button><button class="ls-b" data-a="matchpos" title="Put similar elements in other containers at the same offset inside their own container">ALIGN IN CONTAINER</button></div><div class="ls-chips" id="lsCrumbs" style="margin-top:6px"></div>';
    h+='<h4>Navigate · order</h4><div class="ls-row"><button class="ls-b" data-a="parent" title="PageUp">↑ PARENT</button><button class="ls-b" data-a="child" title="PageDown">↓ CHILD</button><button class="ls-b" data-a="prev">← PREV</button><button class="ls-b" data-a="next">NEXT →</button></div>';
    h+='<div class="ls-row"><button class="ls-b" data-a="earlier">MOVE EARLIER</button><button class="ls-b" data-a="later">MOVE LATER</button><button class="ls-b" data-a="dup">DUPLICATE</button><button class="ls-b dg" data-a="remove">REMOVE</button><button class="ls-b" data-a="reset">RESET ELEMENT</button></div>';
    S.fields=[];
    SECTIONS.forEach(function(s,si){
      h+='<h4>'+s.title+'</h4><div class="'+(s.fields.length===4?'ls-g4':'ls-g2')+'">';
      s.fields.forEach(function(f,fi){ h+='<label class="ls-f"><span>'+f.label+'</span><input type="number" step="'+(f.step||1)+'" data-s="'+si+'" data-f="'+fi+'"></label>'; });
      h+='</div>';
    });
    h+='<label class="ls-chk"><input type="checkbox" id="lsHide"> Hide this element</label>';
    h+='<h4>Children</h4><div class="ls-kids" id="lsKids"></div></div>';
    panel.innerHTML=h;
    S.inputs=[].slice.call(panel.querySelectorAll('input[data-s]'));
    S.inputs.forEach(function(inp){
      var f=SECTIONS[+inp.getAttribute('data-s')].fields[+inp.getAttribute('data-f')], pend=null;
      var lk=/^(Width|Height|Scale %)$/.test(f.label), pp=[];
      inp.addEventListener('focus',function(){ var el=S.sel; if(el){ touch(el); pend=capture(el); pp=lk?peersOf(el).map(function(p){ touch(p); return {el:p,b:capture(p)}; }):[]; } });
      inp.addEventListener('input',function(){ var el=S.sel; if(!el) return; var v=inp.value===''?null:+inp.value; if(v!=null&&!isFinite(v)) return; f.set(el,v); pp.forEach(function(p){ f.set(p.el,v); }); place(); });
      inp.addEventListener('change',function(){ var el=S.sel; if(!el||!pend) return; var items=[{el:el,b:pend,a:capture(el)}]; pp.forEach(function(p){ items.push({el:p.el,b:p.b,a:capture(p.el)}); }); pend=null; pp=[]; if(items.some(function(i){ return !same(i.a,i.b); })) push({el:el,undo:function(){ items.forEach(function(i){ restore(i.el,i.b); }); },redo:function(){ items.forEach(function(i){ restore(i.el,i.a); }); }}); place(); refresh(true); });
    });
    $('lsHide').addEventListener('change',function(){ var el=S.sel; if(!el) return; var on=this.checked; edit(el,function(){ if(on) el.style.setProperty('display','none','important'); else el.style.removeProperty('display'); }); });
    panel.addEventListener('click',function(e){
      var b=e.target.closest&&e.target.closest('[data-a]'); if(b){ var a=b.getAttribute('data-a'); if(/^(parent|child|prev|next)$/.test(a)) nav(a); else act(a); return; }
      var c=e.target.closest&&e.target.closest('[data-pick]'); if(c){ var n=c._el; if(n&&n.isConnected) select(n); }
    });
  }
  function chip(el,cur){ var b=document.createElement('button'); b.type='button'; b.className='ls-chip'+(cur?' cur':''); b.textContent=label(el); b.setAttribute('data-pick','1'); b._el=el; return b; }
  function refresh(keepFocus){
    var none=$('lsNone'), wrapEl=$('lsSelWrap'); if(!none||!wrapEl) return;
    var el=S.sel&&S.sel.isConnected?S.sel:null;
    none.hidden=!!el; wrapEl.hidden=!el; if(!el) return;
    $('lsName').textContent=selectorOf(el);
    var pc=peersOf(el).length; $('lsPeers').innerHTML=pc?('<b>Same-size link:</b> resizing or scaling this also resizes '+pc+' similar element'+(pc>1?'s':'')+'. Change it in the toolbar (Same size).'):'';
    var cr=$('lsCrumbs'); cr.innerHTML=''; var anc=[], p=el; while(p&&p!==S.doc.documentElement){ anc.unshift(p); p=p.parentElement; }
    anc.slice(-7).forEach(function(n){ cr.appendChild(chip(n,n===el)); });
    var kids=$('lsKids'); kids.innerHTML=''; [].slice.call(el.children).filter(function(k){ return !k.closest('#ls-root'); }).slice(0,60).forEach(function(k){ kids.appendChild(chip(k)); });
    if(!el.children.length) kids.innerHTML='<span class="ls-hint">No child elements.</span>';
    refreshLive(keepFocus);
  }
  function refreshLive(keepFocus){
    var el=S.sel; if(!el||!el.isConnected||!S.inputs) return; var cs=S.win.getComputedStyle(el);
    S.inputs.forEach(function(inp){
      if(document.activeElement===inp) return;
      var f=SECTIONS[+inp.getAttribute('data-s')].fields[+inp.getAttribute('data-f')], v; try{ v=f.get(el,cs); }catch(e){ v=''; }
      inp.value=(v===''||v==null||isNaN(v))?'':v;
    });
    $('lsHide').checked=el.style.display==='none';
  }

  /* ---------- export ---------- */
  function download(name,text,type){ var b=new Blob([text],{type:type}), a=document.createElement('a'); a.href=URL.createObjectURL(b); a.download=name; document.body.appendChild(a); a.click(); setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); },500); }
  function stamp(){ var d=new Date(); function z(n){ return (n<10?'0':'')+n; } return d.getFullYear()+z(d.getMonth()+1)+z(d.getDate())+'-'+z(d.getHours())+z(d.getMinutes()); }
  function expJson(){
    if(!S.doc) return; var ch=[];
    S.orig.forEach(function(o,el){ if(!el.isConnected) return; var now=capture(el); if(same(now,o)) return; ch.push({selector:selectorOf(el),element:label(el),before:o,after:now}); });
    download('layout-simulation-'+stamp()+'.json',JSON.stringify({note:'Simulation only. The real dashboard was not changed.',viewportWidth:S.W,changedElements:ch.length,changes:ch},null,1),'application/json');
  }
  function cleanHtml(){
    var c=S.doc.documentElement.cloneNode(true);
    [].forEach.call(c.querySelectorAll('#ls-root,#ls-css'),function(n){ n.remove(); });
    [].forEach.call(c.querySelectorAll('[data-ls-sel]'),function(n){ n.removeAttribute('data-ls-sel'); }); c.classList.remove('ls-boxes');
    return '<!doctype html>\n'+c.outerHTML;
  }
  function expHtml(){ if(!S.doc) return; download('dashboard-simulation-'+stamp()+'.html',cleanHtml(),'text/html'); }
  /* ---------- save / restore (disimpan di browser ini) ---------- */
  var SAVE_KEY='dcsdi-layout-studio-v1';
  function readSave(){ try{ return JSON.parse(localStorage.getItem(SAVE_KEY)||'null'); }catch(e){ return null; } }
  function paintSaved(){ var b=$('lsSave'); if(!b) return; var sv=readSave(); b.classList.toggle('on',!!(sv&&sv.html)); b.title=sv&&sv.ts?('Saved '+new Date(sv.ts).toLocaleString()+' - click to save again'):'Save this layout in this browser; it is restored the next time you open Layout Studio'; }
  function doSave(){
    if(!S.doc) return; var b=$('lsSave');
    try{ localStorage.setItem(SAVE_KEY,JSON.stringify({html:cleanHtml(),W:S.W,ts:Date.now()})); S.dirty=false; S.usingSaved=true; paintSaved(); b.innerHTML='<i class="fa-solid fa-check"></i> SAVED'; setTimeout(function(){ b.innerHTML='<i class="fa-solid fa-floppy-disk"></i> SAVE'; },1600); }
    catch(e){ window.alert('Could not save: browser storage is full or blocked. Use the HTML button to download the layout instead.'); }
  }

  /* ---------- toolbar ---------- */
  window.openLayoutStudio=open; window.closeLayoutStudio=close;
  $('lsClose').addEventListener('click',function(){ if(S.dirty&&!window.confirm('There are unsaved layout changes. Close without saving?')) return; close(); });
  $('lsSave').addEventListener('click',doSave);
  $('lsUndo').addEventListener('click',undo); $('lsRedo').addEventListener('click',redo);
  $('lsExpJson').addEventListener('click',expJson); $('lsExpHtml').addEventListener('click',expHtml);
  $('lsResetAll').addEventListener('click',function(){ if(!S.undo.length && !S.orig.size && !readSave()) return; if(window.confirm('Discard every change, including the saved layout, and start again from a fresh snapshot of the dashboard?')){ try{ localStorage.removeItem(SAVE_KEY); }catch(e){} S.useSaved=false; S.undo=[]; S.redo=[]; S.orig=new Map(); paintBtns(); load(); } });
  $('lsPanelBtn').addEventListener('click',function(){ ov.classList.toggle('ls-nopanel'); setTimeout(sizeFrame,30); });
  $('lsDevices').addEventListener('click',function(e){ var b=e.target.closest&&e.target.closest('[data-w]'); if(!b) return; S.W=+b.getAttribute('data-w'); sizeFrame(); });
  $('lsW').addEventListener('change',function(){ var v=+this.value; if(v>=280&&v<=3000){ S.W=v; sizeFrame(); } });
  $('lsZoom').addEventListener('change',function(){ S.zoom=this.value; sizeFrame(); });
  $('lsSnap').addEventListener('change',function(){ S.snap=+this.value; });
  $('lsLink').addEventListener('change',function(){ S.link=this.value; refresh(); });
  $('lsGuides').addEventListener('click',function(){ S.guides=!S.guides; this.classList.toggle('on',S.guides); });
  $('lsBoxes').addEventListener('click',function(){ S.boxes=!S.boxes; this.classList.toggle('on',S.boxes); if(S.doc) S.doc.documentElement.classList.toggle('ls-boxes',S.boxes); });
  window.addEventListener('resize',function(){ if(!ov.hidden) sizeFrame(); });
  paintBtns();
})();
</script>
<style id="skin-css">
/* =====================  SKIN STUDIO  ===================== */
html[data-skin]{background-image:var(--sk-bgimg,none);background-attachment:fixed;background-size:var(--sk-bgsz,auto)}
html[data-skin] body{font-family:var(--sk-b)}
html[data-skin-fx="0"] .fx-bg{display:none}
html[data-skin-fx="2"] .fx-bg::after,html[data-skin-fx="2"] .fx-scan{display:none}
html[data-sk-anim="0"] .fx-bg *,html[data-sk-anim="0"] .fx-bg::after{animation:none!important}
html[data-sk-anim="0"] .fx-scan,html[data-sk-anim="0"] .fx-bg::after{display:none}
html[data-skin] .card,html[data-skin] .panel,html[data-skin] .kpi-panel,html[data-skin] .modal-content,html[data-skin] .sidebar,html[data-skin] .fx-pal-box,html[data-skin] .hv-card{border-radius:var(--sk-r)!important}
html[data-skin] .card,html[data-skin] .panel,html[data-skin] .kpi-panel,html[data-skin] .modal-content{border-width:var(--sk-bw,1px)}
html[data-skin] .map-scroll,html[data-skin] .hv-it,html[data-skin] .hv-ss,html[data-skin] .side-status,html[data-skin] .toast-card,html[data-skin] .side-nav a,html[data-skin] .fx-dock-btn,html[data-skin] .theme-switch,html[data-skin] .map-edit-bar,html[data-skin] .hv-back{border-radius:calc(var(--sk-r)*.55)!important}
html[data-sk-sq="1"] button,html[data-sk-sq="1"] select,html[data-sk-sq="1"] input:not([type=checkbox]):not([type=radio]):not([type=range]),html[data-sk-sq="1"] textarea,html[data-sk-sq="1"] .hv-pill,html[data-sk-sq="1"] .hv-sh,html[data-sk-sq="1"] .ts-knob{border-radius:calc(var(--sk-r)*.5)!important}
html[data-skin="amber"] body,html[data-skin="matrix"] body{text-shadow:0 0 7px color-mix(in srgb,var(--fx-accent) 38%,transparent)}
html[data-skin="hazard"] .card,html[data-skin="hazard"] .panel,html[data-skin="hazard"] .kpi-panel{border-left:6px solid var(--fx-accent)}
html[data-skin="brutal"] .side-nav a.active::after{display:none}
html[data-skin="blueprint"] .card,html[data-skin="blueprint"] .panel{border-style:dashed}
html[data-skin="newsprint"] h1,html[data-skin="newsprint"] h2{letter-spacing:0}
html.sk-trans,html.sk-trans *,html.sk-trans *::before,html.sk-trans *::after{transition:background-color .55s,border-color .55s,color .55s,fill .55s,stroke .55s,box-shadow .55s!important}


/* drawer */
.sk-drawer{position:fixed;z-index:1090;right:14px;top:14px;bottom:98px;width:min(372px,calc(100vw - 28px));display:flex;flex-direction:column;border-radius:24px;background:var(--fx-solid);color:var(--text-main);border:1px solid var(--fx-border-hi);box-shadow:0 40px 90px -24px rgba(0,0,0,.65);overflow:hidden;transform:translateX(calc(100% + 30px));opacity:0;pointer-events:none;transition:transform .42s cubic-bezier(.2,.85,.2,1),opacity .25s}
.sk-drawer.open{transform:none;opacity:1;pointer-events:auto}
.sk-hd{display:flex;align-items:center;gap:10px;padding:14px 16px 10px}
.sk-hd .ti{flex:1;min-width:0}
.sk-hd b{display:block;font:800 15px var(--fx-display);letter-spacing:.04em}
.sk-hd small{display:block;margin-top:2px;font:500 10.5px var(--fx-mono);color:var(--text-dim);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.sk-x{width:34px;height:34px;border-radius:11px;border:1px solid var(--fx-border);background:var(--fx-sunken);color:var(--text-main);cursor:pointer;font-size:14px}
.sk-act{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:0 16px 10px}
.sk-act button{min-height:38px;border-radius:12px;border:1px solid var(--fx-border);background:var(--fx-sunken);color:var(--text-main);font:700 10.5px var(--fx-mono);letter-spacing:.06em;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px}
.sk-act button:hover{border-color:var(--fx-border-hi);background:var(--fx-sunken-2)}
.sk-act button.pri{background:var(--fx-grad);color:#fff;border-color:transparent;text-shadow:0 1px 2px rgba(0,0,0,.35)}
.sk-body{flex:1;overflow:auto;padding:0 16px 16px;display:flex;flex-direction:column;gap:14px}
.sk-sec{font:700 10px var(--fx-mono);letter-spacing:.14em;color:var(--text-faint);text-transform:uppercase;margin-bottom:-6px}
.sk-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.sk-tile{position:relative;padding:0;border:2px solid transparent;border-radius:16px;background:none;cursor:pointer;text-align:left;color:inherit;font:inherit;outline-offset:2px}
.sk-tile .pv{display:block;height:78px;border-radius:14px;overflow:hidden;position:relative;border:1px solid rgba(128,128,128,.28)}
.sk-tile .pv i{position:absolute;display:block}
.sk-tile .nm{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:6px 4px 2px;font:700 11.5px var(--fx-display)}
.sk-tile .nm em{font:600 8.5px var(--fx-mono);font-style:normal;letter-spacing:.08em;color:var(--text-faint)}
.sk-tile .ds{display:block;padding:0 4px 4px;font:500 10px var(--fx-mono);color:var(--text-dim);line-height:1.35}
.sk-tile:hover{border-color:var(--fx-border-hi)}
.sk-tile.on{border-color:var(--fx-accent);box-shadow:0 0 22px -6px color-mix(in srgb,var(--fx-accent) 65%,transparent)}
.sk-tile.on::after{content:'\2713';position:absolute;right:8px;top:8px;width:20px;height:20px;border-radius:50%;background:var(--fx-accent);color:#fff;font:800 12px/20px var(--fx-mono);text-align:center}
.sk-row{display:grid;grid-template-columns:96px 1fr 38px;align-items:center;gap:10px;font:600 11px var(--fx-mono);color:var(--text-dim)}
.sk-row output{text-align:right;color:var(--text-main)}
.sk-row input[type=range]{width:100%;accent-color:var(--fx-accent)}
.sk-sel{display:grid;grid-template-columns:96px 1fr;gap:10px;align-items:center;font:600 11px var(--fx-mono);color:var(--text-dim)}
.sk-sel select{min-height:36px;border-radius:10px;border:1px solid var(--fx-border);background:var(--fx-sunken);color:var(--text-main);font:600 11px var(--fx-mono);padding:0 8px}
.sk-sw{display:flex;align-items:center;gap:10px;font:600 11px var(--fx-mono);color:var(--text-dim);cursor:pointer}
.sk-sw input{accent-color:var(--fx-accent);width:17px;height:17px}
.sk-note{font:500 10px var(--fx-mono);color:var(--text-faint);line-height:1.5}
@media (max-width:640px){.sk-drawer{left:8px;right:8px;top:auto;bottom:84px;width:auto;height:min(58vh,520px)}.sk-drawer{transform:translateY(calc(100% + 120px))}.sk-drawer.open{transform:none}}
</style>
<script id="skin-js">
(function(){
 'use strict';
 var KEY='dcsdi-skin-v1', PRE='dcsdi-skin-pre', root=document.documentElement;
 var SYS="Inter,'Segoe UI',system-ui,sans-serif", MONO="'JetBrains Mono',ui-monospace,SFMono-Regular,Menlo,Consolas,monospace", DISP="'Space Grotesk',Inter,system-ui,sans-serif";
 /* paket font: [display, body, mono, google-fonts query] */
 var FP={
  def:[DISP,SYS,MONO,''],
  mono:["'IBM Plex Mono',"+MONO,"'IBM Plex Mono',"+MONO,"'IBM Plex Mono',"+MONO,'IBM+Plex+Mono:wght@400;500;600;700'],
  tech:["Orbitron,"+DISP,SYS,MONO,'Orbitron:wght@600;800'],
  serif:["'Playfair Display',Georgia,serif","Lora,Georgia,serif",MONO,'Playfair+Display:wght@600;800&family=Lora:wght@400;600;700'],
  round:["Fredoka,"+DISP,"Quicksand,"+SYS,"'JetBrains Mono',"+MONO,'Fredoka:wght@500;600;700&family=Quicksand:wght@500;600;700'],
  crt:["'Share Tech Mono',"+MONO,"'Share Tech Mono',"+MONO,"'Share Tech Mono',"+MONO,'Share+Tech+Mono'],
  sport:["Rajdhani,"+DISP,SYS,MONO,'Rajdhani:wght@600;700'],
  fraun:["Fraunces,Georgia,serif",SYS,MONO,'Fraunces:wght@600;800'],
  regal:["'DM Serif Display',Georgia,serif","'DM Sans',"+SYS,MONO,'DM+Serif+Display&family=DM+Sans:wght@400;500;700'],
  chakra:["'Chakra Petch',"+DISP,SYS,MONO,'Chakra+Petch:wght@500;600;700'],
  space:["'Space Mono',"+MONO,SYS,"'Space Mono',"+MONO,'Space+Mono:wght@400;700'],
  grot:["'Space Grotesk',"+SYS,"'Space Grotesk',"+SYS,MONO,'']
 };
 var SH={glow:'0 0 0 1px color-mix(in srgb,var(--fx-accent) 38%,transparent),0 0 30px -8px color-mix(in srgb,var(--fx-accent) 55%,transparent)',none:'none'};
 /* m=mode  bg=latar  cd=kartu  fg=teks  a=[aksen1,aksen2,aksen3]  r=radius  f=font  op=opasitas kartu(%)  sh=bayangan  bi=gambar latar  fx=efek latar(0/1/2) */
 var SK=[
  {id:'aurora',n:'Aurora Glass',d:'Default gelap, kaca & neon',m:'dark',reset:1,bg:'#04060B',cd:'#0B111B',fg:'#E9F1FF',a:['#4CC9F0','#A78BFA','#C084FC'],r:26,f:'def'},
  {id:'ceramic',n:'Ceramic',d:'Default terang, bersih',m:'light',reset:1,bg:'#F3F5FB',cd:'#FFFFFF',fg:'#0A1224',a:['#0B63F6','#7C3AED','#B15CF0'],r:26,f:'def'},
  {id:'matrix',n:'Matrix',d:'Terminal hijau fosfor',m:'dark',bg:'#020A04',cd:'#04140A',fg:'#B6FFCB',a:['#22FF66','#00C853','#B6FF00'],r:2,f:'mono',op:80,sh:'glow',bi:'repeating-linear-gradient(0deg,rgba(34,255,102,.05) 0 1px,transparent 1px 3px)',fx:2},
  {id:'synthwave',n:'Synthwave',d:'Senja neon magenta & cyan',m:'dark',bg:'#0F0524',cd:'#1B0A38',fg:'#F6E9FF',a:['#FF2E97','#7C4DFF','#00E5FF'],r:18,f:'tech',op:66,sh:'glow',bi:'linear-gradient(180deg,#0F0524 0%,#240A4A 55%,#4B1058 85%,#8E2A6B 100%)',fx:1},
  {id:'blueprint',n:'Blueprint',d:'Cetak biru teknik',m:'dark',bg:'#0B3A6B',cd:'#0D4580',fg:'#EAF5FF',a:['#8FD8FF','#FFFFFF','#B7E8FF'],r:0,f:'mono',op:55,sh:'none',bd:'rgba(255,255,255,.5)',bi:'linear-gradient(rgba(255,255,255,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.08) 1px,transparent 1px)',bz:'26px 26px',fx:0},
  {id:'newsprint',n:'Newsprint',d:'Koran lama, tinta & serif',m:'light',bg:'#F1E9DA',cd:'#FBF7EE',fg:'#1B1A17',a:['#B3261E','#1B1A17','#8A6D3B'],r:3,f:'serif',op:100,sh:'4px 4px 0 rgba(27,26,23,.2)',bd:'rgba(27,26,23,.55)',bi:'radial-gradient(rgba(0,0,0,.07) 1px,transparent 1px)',bz:'5px 5px',fx:0},
  {id:'brutal',n:'Neo Brutal',d:'Garis tebal, bayangan keras',m:'light',bg:'#FFE97A',cd:'#FFFFFF',fg:'#0A0A0A',a:['#2D5BFF','#FF3EA5','#00C48C'],r:0,f:'grot',op:100,sh:'6px 6px 0 #0A0A0A',bd:'#0A0A0A',bw:'3px',bi:'radial-gradient(rgba(0,0,0,.2) 1.4px,transparent 1.4px)',bz:'18px 18px',fx:0},
  {id:'ember',n:'Ember',d:'Bara oranye & merah',m:'dark',bg:'#120604',cd:'#22100A',fg:'#FFEBDD',a:['#FF7A1A','#FF3D5A','#FFC53D'],r:20,f:'def',op:64,bi:'radial-gradient(60% 50% at 18% 0%,rgba(255,90,20,.28),transparent 70%),radial-gradient(50% 50% at 92% 100%,rgba(255,40,80,.22),transparent 70%)',fx:2},
  {id:'ocean',n:'Ocean Deep',d:'Laut dalam, lembut & bulat',m:'dark',bg:'#031A22',cd:'#073340',fg:'#E2FBFF',a:['#2DD4BF','#38BDF8','#A7F3D0'],r:32,f:'round',op:60,bi:'linear-gradient(180deg,#04222C 0%,#031A22 60%,#02141A 100%)',fx:2},
  {id:'forest',n:'Forest',d:'Hutan malam, tenang',m:'dark',bg:'#07120B',cd:'#10291A',fg:'#E8F5E9',a:['#7FD66B','#D4A373','#B7E4A0'],r:14,f:'fraun',op:70,bi:'radial-gradient(70% 55% at 80% 0%,rgba(127,214,107,.14),transparent 70%)',fx:0},
  {id:'sakura',n:'Sakura',d:'Pastel merah muda',m:'light',bg:'#FFF0F5',cd:'#FFFFFF',fg:'#3D1B2C',a:['#E8508C','#B084F5','#FF8FB8'],r:34,f:'round',op:82,bi:'linear-gradient(160deg,#FFF0F5 0%,#FFE3EE 55%,#F3E8FF 100%)',fx:0},
  {id:'mono',n:'Mono Ink',d:'Hitam putih minimalis',m:'dark',bg:'#0A0A0A',cd:'#151515',fg:'#F2F2F2',a:['#FFFFFF','#BDBDBD','#8C8C8C'],r:6,f:'grot',op:96,sh:'none',fx:0},
  {id:'amber',n:'Amber CRT',d:'Monitor CRT oranye',m:'dark',bg:'#0A0600',cd:'#1A1000',fg:'#FFD27A',a:['#FFB000','#FF8A00','#FFE066'],r:0,f:'crt',op:80,sh:'glow',bi:'repeating-linear-gradient(0deg,rgba(255,176,0,.055) 0 1px,transparent 1px 3px)',fx:2},
  {id:'hazard',n:'Hazard',d:'Hitam & kuning industri',m:'dark',bg:'#0D0D0D',cd:'#181818',fg:'#F5F5F5',a:['#FFD400','#FF9F00','#FFFFFF'],r:0,f:'sport',op:94,sh:'none',bi:'repeating-linear-gradient(45deg,rgba(255,212,0,.06) 0 10px,transparent 10px 22px)',fx:0},
  {id:'glacier',n:'Glacier',d:'Es biru, kaca bening',m:'light',bg:'#EAF4FB',cd:'#FFFFFF',fg:'#0B2540',a:['#1C8CD9','#5AC8FA','#6FD6E6'],r:24,f:'def',op:55,bi:'linear-gradient(160deg,#EAF4FB 0%,#D6EAF8 55%,#E6F7FF 100%)',fx:2},
  {id:'royal',n:'Royal Gold',d:'Ungu tua & emas',m:'dark',bg:'#0B0614',cd:'#1A1030',fg:'#F6EEDB',a:['#E5B94E','#9B6BFF','#F7E3A1'],r:14,f:'regal',op:72,bi:'radial-gradient(60% 50% at 50% 0%,rgba(155,107,255,.2),transparent 70%)',fx:2},
  {id:'oled',n:'Midnight OLED',d:'Hitam pekat, hemat daya',m:'dark',bg:'#000000',cd:'#0A0A0C',fg:'#EDEDED',a:['#00E5A8','#3B82F6','#A78BFA'],r:22,f:'def',op:92,sh:'none',fx:0},
  {id:'candy',n:'Candy Pop',d:'Ceria, warna-warni',m:'light',bg:'#FFFBEB',cd:'#FFFFFF',fg:'#2B1B4D',a:['#FF5DA2','#4D96FF','#FFC93C'],r:28,f:'round',op:92,sh:'0 10px 0 -2px rgba(255,93,162,.22),0 18px 30px -18px rgba(77,150,255,.35)',bi:'radial-gradient(rgba(255,93,162,.16) 2px,transparent 2px),radial-gradient(rgba(77,150,255,.14) 2px,transparent 2px)',bz:'34px 34px',fx:0},
  {id:'lavender',n:'Lavender Dusk',d:'Senja ungu lembut',m:'dark',bg:'#14102B',cd:'#221A44',fg:'#F0EBFF',a:['#B79CFF','#FF9ECD','#8EE8FF'],r:24,f:'def',op:62,bi:'linear-gradient(180deg,#1A1438 0%,#14102B 55%,#0F0C22 100%)',fx:1},
  {id:'tokyo',n:'Neon Tokyo',d:'Malam kota, pink & cyan',m:'dark',bg:'#07071A',cd:'#12123A',fg:'#F2F0FF',a:['#FF3C78','#00F0FF','#FFE600'],r:12,f:'chakra',op:66,sh:'glow',fx:1},
  {id:'vapor',n:'Vaporwave',d:'Retro 80-an pastel neon',m:'dark',bg:'#1A0B2E',cd:'#2A1450',fg:'#FFE9FB',a:['#FF71CE','#01CDFE','#B967FF'],r:16,f:'space',op:64,bi:'linear-gradient(180deg,#1A0B2E 0%,#35145F 60%,#5A1A6E 100%)',fx:1},
  {id:'tron',n:'Tron Grid',d:'Garis cyan di ruang hitam',m:'dark',bg:'#000A12',cd:'#001A28',fg:'#DFF8FF',a:['#00D9FF','#FFFFFF','#00A3C4'],r:2,f:'tech',op:70,sh:'glow',fx:1},
  {id:'dracula',n:'Dracula',d:'Ungu & pink, gaya editor kode',m:'dark',bg:'#282A36',cd:'#343746',fg:'#F8F8F2',a:['#BD93F9','#FF79C6','#50FA7B'],r:10,f:'mono',op:92,sh:'none',fx:0},
  {id:'nord',n:'Nord',d:'Biru es Skandinavia',m:'dark',bg:'#2E3440',cd:'#3B4252',fg:'#ECEFF4',a:['#88C0D0','#81A1C1','#A3BE8C'],r:8,f:'def',op:94,sh:'none',fx:0},
  {id:'solard',n:'Solarized Dark',d:'Teal gelap klasik',m:'dark',bg:'#002B36',cd:'#073642',fg:'#93A1A1',a:['#268BD2','#2AA198','#B58900'],r:6,f:'mono',op:96,sh:'none',fx:0},
  {id:'gruvbox',n:'Gruvbox',d:'Cokelat hangat retro',m:'dark',bg:'#1D2021',cd:'#282828',fg:'#EBDBB2',a:['#FABD2F','#FE8019','#B8BB26'],r:4,f:'mono',op:96,sh:'none',fx:0},
  {id:'monokai',n:'Monokai',d:'Hijau lime & magenta',m:'dark',bg:'#1E1F1C',cd:'#272822',fg:'#F8F8F2',a:['#A6E22E','#F92672','#66D9EF'],r:6,f:'mono',op:96,sh:'none',fx:0},
  {id:'tokyonight',n:'Tokyo Night',d:'Biru malam lembut',m:'dark',bg:'#1A1B26',cd:'#24283B',fg:'#C0CAF5',a:['#7AA2F7','#BB9AF7','#7DCFFF'],r:14,f:'def',op:88,fx:2},
  {id:'mocha',n:'Catppuccin Mocha',d:'Pastel hangat di gelap',m:'dark',bg:'#1E1E2E',cd:'#313244',fg:'#CDD6F4',a:['#CBA6F7','#F5C2E7','#89DCEB'],r:20,f:'round',op:90,sh:'none',fx:0},
  {id:'space',n:'Deep Space',d:'Langit berbintang',m:'dark',bg:'#02030A',cd:'#0B1024',fg:'#E8EEFF',a:['#8AB4FF','#C792EA','#FFFFFF'],r:18,f:'def',op:60,bi:'radial-gradient(1px 1px at 20px 30px,rgba(255,255,255,.55),transparent),radial-gradient(1px 1px at 90px 120px,rgba(255,255,255,.4),transparent),radial-gradient(1.5px 1.5px at 160px 60px,rgba(255,255,255,.65),transparent)',bz:'200px 160px',fx:2},
  {id:'volcano',n:'Volcano',d:'Lava merah & oranye',m:'dark',bg:'#0E0402',cd:'#210B05',fg:'#FFE9DC',a:['#FF4500','#FFB300','#FF1744'],r:8,f:'sport',op:80,sh:'glow',bi:'linear-gradient(0deg,rgba(255,69,0,.28),transparent 45%)',fx:0},
  {id:'navy',n:'Midnight Navy',d:'Biru tua formal',m:'dark',bg:'#050B1E',cd:'#0C1A3D',fg:'#E6EDFF',a:['#5B8CFF','#00C2FF','#9AA7FF'],r:16,f:'def',op:78,fx:2},
  {id:'toxic',n:'Toxic',d:'Hijau radioaktif',m:'dark',bg:'#060A02',cd:'#0F1A05',fg:'#E6FFB0',a:['#B6FF00','#00FF9C','#F0FF00'],r:0,f:'crt',op:82,sh:'glow',bi:'repeating-linear-gradient(135deg,rgba(182,255,0,.05) 0 8px,transparent 8px 16px)',fx:0},
  {id:'rosenoir',n:'Rose Noir',d:'Hitam dengan mawar',m:'dark',bg:'#0F0709',cd:'#1E0F14',fg:'#FFE8EE',a:['#FF5C8A','#FFB3C7','#C9184A'],r:18,f:'fraun',op:74,fx:2},
  {id:'copper',n:'Copper',d:'Tembaga & kuningan',m:'dark',bg:'#120A06',cd:'#231610',fg:'#F6E3D3',a:['#D98B5B','#E9B872','#B06A3B'],r:10,f:'serif',op:84,fx:0},
  {id:'ghost',n:'Ghost Graphite',d:'Abu grafit netral',m:'dark',bg:'#101214',cd:'#1A1D20',fg:'#DDE3E8',a:['#9FB3C8','#7C8DA6','#C7D2DE'],r:12,f:'def',op:94,sh:'none',fx:0},
  {id:'mint',n:'Mint Fresh',d:'Hijau mint segar',m:'light',bg:'#ECFBF3',cd:'#FFFFFF',fg:'#0B3B2A',a:['#10B981','#06B6D4','#84CC16'],r:26,f:'round',op:86,bi:'linear-gradient(160deg,#ECFBF3,#D9F6E8)',fx:0},
  {id:'lemon',n:'Lemonade',d:'Kuning cerah',m:'light',bg:'#FFFBE0',cd:'#FFFFFF',fg:'#3B2A05',a:['#F59E0B','#EF4444','#84CC16'],r:22,f:'round',op:94,fx:0},
  {id:'mist',n:'Lavender Mist',d:'Ungu muda berkabut',m:'light',bg:'#F4EFFF',cd:'#FFFFFF',fg:'#2E1A5E',a:['#7C5CFF','#FF7AC6','#5CC8FF'],r:28,f:'def',op:80,bi:'radial-gradient(60% 50% at 20% 0%,rgba(124,92,255,.14),transparent 70%)',fx:0},
  {id:'peach',n:'Peach',d:'Persik hangat',m:'light',bg:'#FFF1E8',cd:'#FFFFFF',fg:'#4A2113',a:['#FF7A59','#FFB36B','#E85D75'],r:30,f:'round',op:88,fx:0},
  {id:'skyday',n:'Sky Day',d:'Siang cerah, kaca',m:'light',bg:'#E8F4FF',cd:'#FFFFFF',fg:'#08305A',a:['#0A84FF','#5E5CE6','#32ADE6'],r:20,f:'def',op:62,bi:'linear-gradient(180deg,#CFE9FF 0%,#E8F4FF 50%,#F5FAFF 100%)',fx:2},
  {id:'sand',n:'Sandstone',d:'Gurun & tanah liat',m:'light',bg:'#F3E7D3',cd:'#FBF3E4',fg:'#3A2A14',a:['#C2410C','#A16207','#65A30D'],r:8,f:'fraun',op:94,sh:'3px 3px 0 rgba(58,42,20,.16)',fx:0},
  {id:'solarl',n:'Solarized Light',d:'Krem klasik, mudah dibaca',m:'light',bg:'#FDF6E3',cd:'#EEE8D5',fg:'#586E75',a:['#268BD2','#2AA198','#B58900'],r:6,f:'mono',op:96,sh:'none',fx:0},
  {id:'paper',n:'Clean Paper',d:'Putih bersih ala GitHub',m:'light',bg:'#FFFFFF',cd:'#F6F8FA',fg:'#1F2328',a:['#0969DA','#8250DF','#1A7F37'],r:6,f:'def',op:100,sh:'none',bd:'rgba(31,35,40,.18)',fx:0},
  {id:'win95',n:'Retro 95',d:'Jendela abu-abu klasik',m:'light',bg:'#7FC4C4',cd:'#C0C0C0',fg:'#000000',a:['#000080','#800000','#008080'],r:0,f:'mono',op:100,sh:'2px 2px 0 #000',bd:'#000000',bw:'2px',fx:0},
  {id:'comic',n:'Comic Pop',d:'Halftone & garis tebal',m:'light',bg:'#FFFFFF',cd:'#FFFDF2',fg:'#111111',a:['#E63946','#1D70F5','#FFC300'],r:12,f:'round',op:100,sh:'5px 5px 0 #111',bd:'#111111',bw:'3px',bi:'radial-gradient(rgba(230,57,70,.28) 1.6px,transparent 1.8px)',bz:'12px 12px',fx:0},
  {id:'chalk',n:'Chalk',d:'Putih-abu minimal',m:'light',bg:'#F5F5F5',cd:'#FFFFFF',fg:'#111111',a:['#111111','#555555','#888888'],r:0,f:'grot',op:100,sh:'none',bd:'rgba(17,17,17,.3)',fx:0},
  {id:'coral',n:'Coral Reef',d:'Karang & laut dangkal',m:'light',bg:'#E6FAFA',cd:'#FFFFFF',fg:'#063B45',a:['#FF6B6B','#00B8A9','#FFD166'],r:26,f:'round',op:84,bi:'linear-gradient(180deg,#E6FAFA,#D2F4F2)',fx:0},
  {id:'autumn',n:'Autumn',d:'Daun musim gugur',m:'light',bg:'#FBEEDC',cd:'#FFF8EC',fg:'#3E1F0D',a:['#D2691E','#B22222','#DAA520'],r:14,f:'fraun',op:92,fx:0},
  {id:'bubble',n:'Bubblegum',d:'Permen karet pink',m:'light',bg:'#FFE4F3',cd:'#FFFFFF',fg:'#4A0E3A',a:['#FF4FB1','#7B61FF','#00D4FF'],r:34,f:'round',op:90,bi:'radial-gradient(rgba(255,79,177,.2) 3px,transparent 3px)',bz:'30px 30px',fx:0}
 ];
 var ST={id:'aurora',hue:0,r:null,anim:true,rot:'off',rnd:null,last:0};
 try{ var sv=JSON.parse(localStorage.getItem(KEY)||'null'); if(sv) for(var k in sv) ST[k]=sv[k]; }catch(e){}
 var applying=false, rotTimer=null, vars={};
 function $(i){return document.getElementById(i)}
 function save(){ try{ localStorage.setItem(KEY,JSON.stringify(ST)); }catch(e){} }
 function get(id){ if(id==='rnd'&&ST.rnd) return ST.rnd; for(var i=0;i<SK.length;i++) if(SK[i].id===id) return SK[i]; return SK[0]; }

 /* ----- util warna ----- */
 function h2r(h){ h=h.replace('#',''); if(h.length===3) h=h.replace(/(.)/g,'$1$1'); return [parseInt(h.substr(0,2),16),parseInt(h.substr(2,2),16),parseInt(h.substr(4,2),16)]; }
 function r2h(r){ return '#'+r.map(function(v){ v=Math.max(0,Math.min(255,Math.round(v))); return (v<16?'0':'')+v.toString(16); }).join(''); }
 function rgb2hsl(r){ var R=r[0]/255,G=r[1]/255,B=r[2]/255,mx=Math.max(R,G,B),mn=Math.min(R,G,B),l=(mx+mn)/2,h=0,s=0,d=mx-mn; if(d){ s=l>.5?d/(2-mx-mn):d/(mx+mn); h=mx===R?(G-B)/d+(G<B?6:0):mx===G?(B-R)/d+2:(R-G)/d+4; h*=60; } return [h,s,l]; }
 function hsl2rgb(h,s,l){ h=((h%360)+360)%360; var c=(1-Math.abs(2*l-1))*s,x=c*(1-Math.abs((h/60)%2-1)),m=l-c/2,r=0,g=0,b=0; if(h<60){r=c;g=x}else if(h<120){r=x;g=c}else if(h<180){g=c;b=x}else if(h<240){g=x;b=c}else if(h<300){r=x;b=c}else{r=c;b=x} return [(r+m)*255,(g+m)*255,(b+m)*255]; }
 function hs(hex,deg){ if(!deg) return hex; var c=rgb2hsl(h2r(hex)); return r2h(hsl2rgb(c[0]+deg,c[1],c[2])); }
 function hx(h,s,l){ return r2h(hsl2rgb(h,s/100,l/100)); }
 function mixHex(a,b,p){ var A=h2r(a),B=h2r(b); return r2h([A[0]*p+B[0]*(1-p),A[1]*p+B[1]*(1-p),A[2]*p+B[2]*(1-p)]); }

 /* ----- skin -> token CSS ----- */
 function build(s){
  var a=s.a.map(function(c){ return hs(c,ST.hue); }), fg=s.fg, bg=s.bg, dark=s.m==='dark', op=s.op==null?72:s.op, f=FP[s.f]||FP.def, v={};
  var sur='color-mix(in srgb,'+s.cd+' '+op+'%,transparent)';
  v['--bg-color']=bg; v['--fx-solid']=s.cd; v['--fx-surface']=sur; v['--card-color']=sur;
  v['--text-main']=fg; v['--text-dim']='color-mix(in srgb,'+fg+' 64%,'+bg+')'; v['--text-faint']='color-mix(in srgb,'+fg+' 42%,'+bg+')';
  v['--accent-blue']=a[0]; v['--accent-teal']=a[2];
  v['--line']='color-mix(in srgb,'+fg+' 13%,transparent)'; v['--navy']='color-mix(in srgb,'+bg+' 90%,#000)';
  v['--fx-accent']=a[0]; v['--fx-accent-2']=a[1]; v['--fx-grad']='linear-gradient(120deg,'+a[0]+' 0%,'+a[1]+' 55%,'+a[2]+' 100%)';
  v['--fx-sunken']='color-mix(in srgb,'+fg+' 5%,transparent)'; v['--fx-sunken-2']='color-mix(in srgb,'+fg+' 10%,transparent)';
  v['--fx-border']=s.bd||'color-mix(in srgb,'+fg+' 14%,transparent)';
  v['--fx-border-hi']=s.bw?a[0]:'color-mix(in srgb,'+a[0]+' 55%,transparent)';
  v['--fx-hl']=dark?'rgba(255,255,255,.07)':'rgba(255,255,255,.9)';
  var sh=s.sh; v['--fx-shadow']= !sh?(dark?'0 1px 0 var(--fx-hl) inset,0 26px 60px -26px rgba(0,0,0,.9)':'0 1px 0 var(--fx-hl) inset,0 1px 2px rgba(16,34,72,.05),0 22px 44px -22px rgba(16,34,72,.22)'):(SH[sh]||sh);
  v['--fx-grid']='color-mix(in srgb,'+fg+' 6%,transparent)'; v['--fx-grid2']='color-mix(in srgb,'+a[0]+' 20%,transparent)';
  v['--fx-a1']='color-mix(in srgb,'+a[0]+' 16%,transparent)'; v['--fx-a2']='color-mix(in srgb,'+a[1]+' 16%,transparent)'; v['--fx-a3']='color-mix(in srgb,'+a[2]+' 12%,transparent)'; v['--fx-scan']='color-mix(in srgb,'+a[0]+' 7%,transparent)';
  v['--map-bg']=bg; v['--map-dot']='color-mix(in srgb,'+fg+' 12%,transparent)';
  v['--m-frame-fill']=bg; v['--m-frame']=dark?a[0]:fg;
  v['--m-rk']='color-mix(in srgb,'+a[0]+' 10%,'+bg+')'; v['--m-rk-s']='color-mix(in srgb,'+a[0]+' 72%,'+fg+')';
  v['--m-sl']='color-mix(in srgb,'+a[0]+' 26%,'+bg+')'; v['--m-sl-s']=a[0];
  v['--m-cg']='color-mix(in srgb,'+a[1]+' 14%,'+bg+')'; v['--m-cg-s']='color-mix(in srgb,'+a[1]+' 72%,'+fg+')';
  v['--m-nr']='color-mix(in srgb,'+a[0]+' 38%,'+bg+')'; v['--m-nr-s']=dark?a[0]:fg;
  v['--m-line']=fg; v['--m-txt']=fg; v['--m-halo']=bg; v['--m-txt-dim']='color-mix(in srgb,'+fg+' 64%,'+bg+')';
  v['--lg1']=a[0]; v['--lg2']=a[1]; v['--lg3']=a[2]; v['--lg-body']=s.cd; v['--lg-ink']=bg;
  v['--lg-slot']='color-mix(in srgb,'+a[0]+' 15%,'+s.cd+')'; v['--lg-slot-s']='color-mix(in srgb,'+a[0]+' 45%,'+s.cd+')';
  v['--fx-display']=f[0]; v['--fx-mono']=f[2]; v['--sk-b']=f[1];
  v['--sk-r']=(ST.r!=null?ST.r:s.r)+'px'; v['--sk-bw']=s.bw||'1px';
  v['--sk-bgimg']=s.bi||'none'; v['--sk-bgsz']=s.bz||'auto';
  v['color-scheme']=dark?'dark':'light';
  return v;
 }
 function clearVars(){ for(var k in vars) root.style.removeProperty(k); vars={}; root.removeAttribute('data-skin'); root.removeAttribute('data-skin-fx'); root.removeAttribute('data-sk-sq'); }
 function loadFont(s){
  var g=(FP[s.f]||[])[3]; if(!g) return; var id='skf-'+s.f; if($(id)) return;
  var l=document.createElement('link'); l.id=id; l.rel='stylesheet'; l.href='https://fonts.googleapis.com/css2?family='+g+'&display=swap'; document.head.appendChild(l);
 }
 function chartSync(s){
  try{
    if(!window.Chart) return; var tick=mixHex(s.fg,s.bg,.62), grid='rgba('+h2r(s.fg).join(',')+',.10)';
    Chart.defaults.color=tick; Chart.defaults.borderColor=grid;
    if(Chart.instances) Object.keys(Chart.instances).forEach(function(k){ var c=Chart.instances[k], sc=c.options&&c.options.scales; if(!sc) return; Object.keys(sc).forEach(function(x){ var ax=sc[x]; if(ax.ticks) ax.ticks.color=tick; if(ax.grid) ax.grid.color=grid; }); c.update('none'); });
  }catch(e){}
 }
 function setAnim(){ root.setAttribute('data-sk-anim',ST.anim?'1':'0'); }

 function apply(id,quiet){
  var s=get(id), rs=!!s.reset&&!ST.hue&&ST.r==null; root.classList.add('sk-trans'); clearTimeout(apply._t); apply._t=setTimeout(function(){ root.classList.remove('sk-trans'); },750);
  clearVars(); applying=true;
  try{ if(window.applyTheme&&(rs||root.getAttribute('data-theme')!==s.m)) applyTheme(s.m); else root.setAttribute('data-theme',s.m); }catch(e){} applying=false;
  ST.id=s.id; setAnim();
  if(rs){ try{ localStorage.removeItem(PRE); }catch(e){} }
  else{
   vars=build(s); var css='';
   for(var k in vars){ root.style.setProperty(k,vars[k]); css+=k+':'+vars[k]+';'; }
   var sq=(ST.r!=null?ST.r:s.r)<=6?'1':'0', fx=String(s.fx==null?1:s.fx);
   root.setAttribute('data-skin',s.id); root.setAttribute('data-skin-fx',fx); root.setAttribute('data-sk-sq',sq);
   loadFont(s);
   try{ localStorage.setItem(PRE,JSON.stringify({id:s.id,m:s.m,c:css,fx:fx,sq:sq,a:ST.anim?'1':'0'})); }catch(e){}
  }
  if(!rs) chartSync(s);
  save(); if(!quiet) paint(); try{ document.dispatchEvent(new CustomEvent('skinchange',{detail:{id:s.id}})); }catch(e){}
 }
 /* tema terang/gelap manual dari tombol matahari/bulan = kembali ke skin bawaan */
 document.addEventListener('themechange',function(){
  if(applying||!root.hasAttribute('data-skin')) return;
  clearVars(); try{ localStorage.removeItem(PRE); }catch(e){} ST.id=root.getAttribute('data-theme')==='light'?'ceramic':'aurora'; save(); paint();
 });

 /* ----- acak ----- */
 function pick(a){ return a[Math.random()*a.length|0]; }
 function gen(){
  var h=Math.random()*360|0, dark=Math.random()<.68, ha=(h+pick([30,60,150,180,210,300]))%360, f=pick(['def','mono','tech','serif','round','sport','fraun','grot','regal']);
  var s={id:'rnd',n:'Random '+hx(h,60,50).slice(1,5).toUpperCase(),d:'Dibuat acak, unik',m:dark?'dark':'light',r:pick([0,4,10,16,22,30,36]),f:f,op:pick([60,72,86,100]),fx:pick([0,1,2]),
   bg:dark?hx(h,pick([30,45,60]),pick([4,6,8])):hx(h,pick([35,55,75]),pick([94,96])),
   cd:dark?hx(h,pick([30,45]),pick([10,13])):hx(h,pick([30,50]),99),
   fg:dark?hx(h,35,94):hx(h,45,11),
   a:[hx(ha,88,dark?62:44),hx(ha+55,80,dark?68:48),hx(ha-55,86,dark?66:46)]};
  var k=Math.random(); s.sh=k<.3?'glow':k<.45?'none':(dark?null:(k<.7?'5px 5px 0 '+hx(h,45,11):null)); if(!s.sh) delete s.sh;
  var b=Math.random(); if(b<.35) s.bi='linear-gradient(160deg,'+s.bg+','+hx(h+pick([20,40,-30]),pick([40,60]),dark?12:90)+')'; else if(b<.55){ s.bi='radial-gradient('+s.a[0]+'33 1.5px,transparent 1.5px)'; s.bz='22px 22px'; }
  return s;
 }
 function randomSkin(){ ST.rnd=gen(); apply('rnd'); }
 function shuffle(){ var pool=SK.filter(function(s){ return s.id!==ST.id; }); apply(pick(pool).id); }

 /* ----- auto-ganti ----- */
 var MIN={'1m':1,'5m':5,'15m':15,'60m':60};
 function rotSetup(){
  clearInterval(rotTimer); rotTimer=null;
  if(MIN[ST.rot]) rotTimer=setInterval(function(){ if(Math.random()<.35) randomSkin(); else shuffle(); },MIN[ST.rot]*60000);
 }

 /* ----- UI ----- */
 var drawer, grid;
 function tile(s){
  var a=s.a.map(function(c){ return hs(c,s.id===ST.id?ST.hue:0); }), bg=s.bg, bi=s.bi?('background-image:'+s.bi+';'+(s.bz?'background-size:'+s.bz+';':'')):'';
  var rad=Math.min(s.r,14), bd=s.bd||('color-mix(in srgb,'+s.fg+' 18%,transparent)'), f=FP[s.f]||FP.def;
  return '<button type="button" class="sk-tile'+(s.id===ST.id?' on':'')+'" data-sk="'+s.id+'" aria-label="'+s.n+'" aria-pressed="'+(s.id===ST.id)+'">'
   +'<span class="pv" style="background:'+bg+';'+bi+'">'
   +'<i style="left:8px;top:8px;right:8px;height:34px;background:'+s.cd+';border:'+(s.bw?'2px solid '+(s.bd||s.fg):'1px solid '+bd)+';border-radius:'+rad+'px"></i>'
   +'<i style="left:14px;top:15px;width:34px;height:6px;border-radius:3px;background:'+s.fg+';opacity:.85"></i>'
   +'<i style="left:14px;top:26px;width:54px;height:5px;border-radius:3px;background:'+s.fg+';opacity:.35"></i>'
   +'<i style="right:14px;top:14px;width:16px;height:16px;border-radius:'+Math.min(rad,8)+'px;background:'+a[0]+'"></i>'
   +'<i style="left:8px;bottom:8px;width:30%;height:20px;border-radius:'+rad+'px;background:'+a[0]+'"></i>'
   +'<i style="left:calc(30% + 14px);bottom:8px;width:24%;height:20px;border-radius:'+rad+'px;background:'+a[1]+'"></i>'
   +'<i style="right:8px;bottom:8px;width:18%;height:20px;border-radius:'+rad+'px;background:'+a[2]+'"></i>'
   +'</span><span class="nm"><span style="font-family:'+f[0].replace(/"/g,"'")+'">'+s.n+'</span><em>'+(s.m==='dark'?'DARK':'LIGHT')+'</em></span><span class="ds">'+s.d+'</span></button>';
 }
 function paint(){
  if(!drawer) return;
  var list=SK.slice(); if(ST.rnd) list.splice(2,0,ST.rnd);
  grid.innerHTML=list.map(tile).join('');
  var s=get(ST.id); $('skCur').textContent=s.n+' · '+(s.m==='dark'?'Dark':'Light');
  $('skHue').value=ST.hue; $('skHueV').textContent=(ST.hue>0?'+':'')+ST.hue+'°';
  var rr=ST.r!=null?ST.r:s.r; $('skRad').value=rr; $('skRadV').textContent=ST.r!=null?rr+'':'auto';
  $('skAnim').checked=!!ST.anim; $('skRot').value=ST.rot;
 }
 function build_ui(){
  drawer=document.createElement('div'); drawer.id='skDrawer'; drawer.className='sk-drawer'; drawer.setAttribute('role','dialog'); drawer.setAttribute('aria-label','Skin studio');
  drawer.innerHTML='<div class="sk-hd"><div class="ti"><b>SKIN STUDIO</b><small id="skCur"></small></div><button type="button" class="sk-x" id="skClose" aria-label="Tutup"><i class="fa-solid fa-xmark"></i></button></div>'
   +'<div class="sk-act"><button type="button" class="pri" id="skShuf"><i class="fa-solid fa-shuffle"></i>SHUFFLE</button><button type="button" id="skNew"><i class="fa-solid fa-wand-magic-sparkles"></i>RANDOM</button><button type="button" id="skRes"><i class="fa-solid fa-rotate-left"></i>RESET</button></div>'
   +'<div class="sk-body"><div class="sk-sec">Galeri skin</div><div class="sk-grid" id="skGrid"></div>'
   +'<div class="sk-sec">Sesuaikan</div>'
   +'<label class="sk-row">Hue<input type="range" id="skHue" min="-180" max="180" step="5"><output id="skHueV"></output></label>'
   +'<label class="sk-row">Sudut<input type="range" id="skRad" min="0" max="40" step="1"><output id="skRadV"></output></label>'
   +'<label class="sk-sw"><input type="checkbox" id="skAnim">Latar beranimasi (grid, glow, scan)</label>'
   +'<label class="sk-sel">Auto-ganti<select id="skRot"><option value="off">Mati</option><option value="load">Tiap buka dashboard</option><option value="1m">Tiap 1 menit</option><option value="5m">Tiap 5 menit</option><option value="15m">Tiap 15 menit</option><option value="60m">Tiap 1 jam</option></select></label>'
   +'<div class="sk-note">Skin hanya mengubah tampilan (warna, font, sudut, latar). Data, posisi kartu, dan peta tidak berubah. Tombol matahari/bulan di dock mengembalikan skin bawaan.</div></div>';
  document.body.appendChild(drawer); grid=$('skGrid');
  grid.addEventListener('click',function(e){ var t=e.target.closest&&e.target.closest('.sk-tile'); if(t) apply(t.getAttribute('data-sk')); });
  $('skClose').onclick=close; $('skShuf').onclick=shuffle; $('skNew').onclick=randomSkin; $('skRes').onclick=function(){ ST.hue=0; ST.r=null; ST.anim=true; ST.rot='off'; rotSetup(); apply('aurora'); };
  $('skHue').oninput=function(){ ST.hue=+this.value; apply(ST.id,true); $('skHueV').textContent=(ST.hue>0?'+':'')+ST.hue+'°'; };
  $('skHue').onchange=function(){ paint(); };
  $('skRad').oninput=function(){ ST.r=+this.value; $('skRadV').textContent=ST.r; apply(ST.id,true); };
  $('skRad').ondblclick=function(){ ST.r=null; apply(ST.id); };
  $('skAnim').onchange=function(){ ST.anim=this.checked; setAnim(); save(); var s=get(ST.id); if(!s.reset) try{ var p=JSON.parse(localStorage.getItem(PRE)); p.a=ST.anim?'1':'0'; localStorage.setItem(PRE,JSON.stringify(p)); }catch(e){} };
  $('skRot').onchange=function(){ ST.rot=this.value; save(); rotSetup(); };
  document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&drawer.classList.contains('open')) close(); });
  paint();
 }
 function open(){ if(!drawer) return; drawer.classList.add('open'); paint(); }
 function close(){ if(!drawer) return; drawer.classList.remove('open'); paint(); }
 function toggle(){ if(drawer.classList.contains('open')) close(); else open(); }
 window.openSkins=open; window.closeSkins=close; window.skinRandom=randomSkin; window.skinShuffle=shuffle; window.skinApply=function(id){ apply(id); };

 function init(){
  build_ui();
  if(ST.rot==='load'){ if(Math.random()<.3){ ST.rnd=gen(); ST.id='rnd'; } else ST.id=pick(SK.filter(function(x){ return x.id!==ST.id; })).id; }
  var s=get(ST.id), rs=!!s.reset&&!ST.hue&&ST.r==null;
  if(rs){ ST.id=root.getAttribute('data-theme')==='light'?'ceramic':'aurora'; setAnim(); }
  else if(ST.rot==='load'||root.getAttribute('data-skin')!==s.id){ apply(ST.id,true); }
  else { vars=build(s); setAnim(); loadFont(s); }
  rotSetup(); paint();
 }
 if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
})();
</script>
<style id="press-css">
#hvPressure option:not([value="Normal"]){color:#E5322D;font-weight:700}
#hvPressure.pr-bad{color:#E5322D;font-weight:700;border-color:#E5322D}
.pr-red{color:#E5322D;font-weight:700}
.hc-pr{display:flex;flex-direction:column;gap:2px}
div.hv-it{grid-template-columns:minmax(0,1fr) auto auto;column-gap:8px}
div.hv-it>.u{grid-column:1;grid-row:1}
div.hv-it>.w{grid-column:1/3;grid-row:2;min-width:0;padding-right:54px;white-space:normal;overflow-wrap:anywhere}
div.hv-it>.t{grid-column:2;grid-row:1;text-align:right;white-space:nowrap}
div.hv-it>.hu{grid-column:2;grid-row:2;text-align:right;white-space:nowrap;font:600 11px var(--fx-mono);color:var(--text-dim)}
div.hv-it>.ac{grid-column:3;grid-row:1/3;display:flex;flex-direction:column-reverse;justify-content:space-between;align-items:center}
div.hv-it>.ac .d{padding:0}
div.hv-it>.n{grid-row:3}
@media(max-width:340px){div.hv-it>.w{font-size:8.5px;letter-spacing:-.4px;padding-right:50px}}
.hc-pr .nw{white-space:nowrap}
@media(max-width:700px){#tnToggle{flex:1 1 100%}}
.map-svg .hvco.off,.map-svg .hvco.off.hot-warn,.map-svg .hvco.off.hot-crit{--zc:#64748B}
.map-svg .hvco.off .cov,.map-svg .hvco.off .cov tspan{fill:#64748B}
</style>
<style id="lite-css">
/* ===== PERFORMANCE MODE: animasi & efek kaca dimatikan; tanda alarm tetap berkedip pelan ===== */
html.lite *,html.lite *::before,html.lite *::after{animation:none!important;transition:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
html.lite .fx-glow,html.lite .fx-scan,html.lite .lg-scan{display:none!important}
html.lite .sidebar,html.lite .fx-pal-box,html.lite .sk-drawer{background:var(--fx-solid,var(--bg-color))!important}
html.lite.lite-blink .dot-icon.offline-circle,html.lite.lite-blink .dot-icon.offline-exclaim{box-shadow:0 0 0 4px color-mix(in srgb,var(--z-crit,#ef4444) 45%,transparent)!important}
html.lite.lite-blink .notification-type.emergency{opacity:.55}
html.lite #alertPopUpBox[style*="alertPulse"]{outline:6px solid transparent;outline-offset:3px}
html.lite.lite-blink #alertPopUpBox[style*="alertPulse"]{outline-color:var(--accent-red,#ef4444)}
html.lite.lite-blink #alertPopUpBox[style*="alertPulse"][style*="accent-orange"]{outline-color:var(--accent-orange,#f59e0b)}
html.lite .head-logo::after{border-color:var(--lg1) var(--lg3) var(--lg3) var(--lg1)}
/* kartu suhu HVAC di peta: warna zona saat suhu di atas 25 derajat */
.map-svg .hvco.hot-warn{--zc:var(--z-warn,#EAB308)}
.map-svg .hvco.hot-crit{--zc:var(--z-crit,#ef4444)}
/* kedip kartu peta: hanya angka & huruf; biru/hijau lembut, kuning sedang, merah tegas */
.map-svg .co[data-z] .cob{animation:none}
.map-svg .co[data-z="ok"] .cb text{animation:tempSoft 3.2s ease-in-out infinite}
.map-svg .co[data-z="cool"] .cb text{animation:tempSoft 3.2s ease-in-out infinite}
.map-svg .co[data-z="warn"] .cb text{animation:tempMid 1.8s ease-in-out infinite}
.map-svg .co[data-z="crit"] .cb text{animation:tempHard 0.9s ease-in-out infinite}
@keyframes tempSoft{0%,100%{opacity:1}50%{opacity:0.65}}
@keyframes tempMid{0%,100%{opacity:1}50%{opacity:0.4}}
@keyframes tempHard{0%,100%{opacity:1}50%{opacity:0.15}}
@media (prefers-reduced-motion:reduce){
 html:not(.lite) .map-svg .co[data-z="ok"] .cb text{animation-duration:3.2s!important;animation-iteration-count:infinite!important}
 html:not(.lite) .map-svg .co[data-z="cool"] .cb text{animation-duration:3.2s!important;animation-iteration-count:infinite!important}
 html:not(.lite) .map-svg .co[data-z="warn"] .cb text{animation-duration:1.8s!important;animation-iteration-count:infinite!important}
 html:not(.lite) .map-svg .co[data-z="crit"] .cb text{animation-duration:0.9s!important;animation-iteration-count:infinite!important}
}
/* ikon >_ disamakan warnanya dengan kipas */
.sidebar .fx-dock-btn .fa-terminal{color:var(--lg3,#B15CF0)}
/* basement: kotak tidak transparan */
html .map-panel.floor-basement .map-svg rect.cg{fill-opacity:1!important;stroke-opacity:1!important;opacity:1!important}
.map-svg .pm-door{pointer-events:none}
</style>
<script id="lite-js">
(function(){
 var root=document.documentElement, timer=null, btn=null;
 var ALARM='.dot-icon.offline-circle,.dot-icon.offline-exclaim,.notification-type.emergency,#alertPopUp[style*="flex"]';
 function blink(){
  if(document.hidden) return;
  if(root.classList.contains('lite-blink')) root.classList.remove('lite-blink');
  else if(document.querySelector(ALARM)) root.classList.add('lite-blink');
 }
 function set(on){
  root.classList.toggle('lite',on); root.classList.remove('lite-blink');
  clearInterval(timer); timer=on?setInterval(blink,800):null;
  if(btn){ btn.setAttribute('aria-pressed',on?'true':'false'); btn.title=on?'Performance Mode: ON (click to disable)':'Performance Mode: OFF (click to enable)'; }
 }
 var auto=false; // true = Performance Mode dinyalakan oleh Telemetry Overlay
 function toggle(){ auto=false; set(!root.classList.contains('lite')); }
 // Performance Mode otomatis selama Telemetry Overlay atau form HVAC Log terbuka;
 // dimatikan lagi hanya kalau dinyalakan otomatis dan tidak ada yang masih terbuka
 var why={};
 function need(k,on){
  why[k]=!!on;
  if(why.overlay||why.hvac||why.tn){ if(!root.classList.contains('lite')){ set(true); auto=true; } }
  else if(auto){ auto=false; set(false); }
 }
 document.addEventListener('dcsdi-overlay',function(e){ need('overlay',e.detail); });
 document.addEventListener('dcsdi-hvac',function(e){ need('hvac',e.detail); });
 document.addEventListener('dcsdi-tn',function(e){ need('tn',e.detail); });
 // tombol-tombolnya sudah ada di HTML; di sini hanya diberi fungsi
 btn=document.getElementById('liteToggle');
 if(btn){
  btn.addEventListener('click',toggle);
  btn.addEventListener('keydown',function(e){ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); toggle(); } });
 }
 if(window.__fxCmds) window.__fxCmds.push(['Aksi','Performance Mode (on / off)','fa-feather',toggle]);
 set(false);
 var dock=document.querySelector('.sidebar'), more=document.getElementById('dockMore');
 if(dock&&more){
  var openMore=function(on){ dock.classList.toggle('dock-open',on); more.setAttribute('aria-expanded',on?'true':'false'); };
  more.addEventListener('click',function(){ openMore(!dock.classList.contains('dock-open')); });
  document.addEventListener('click',function(e){ if(!more.contains(e.target)) openMore(false); });
 }
})();
</script>
<script id="tn-js">
/* Telemetry Notification: satu notifikasi senyap yang diperbarui di tempat. Default MATI; hanya aktif kalau tombolnya ditekan. */
(function(){
 var KEY='dcsdi-tnotif', TAG='dcsdi-telemetry', INTERVAL=20000;
 /* Tampilan notifikasi: ikon kanan = favicon situs, judul = judul tab web (status + DC-SDI, tanpa angka), isi = suhu tiap rack. NOTIF_BANNER=true menambah gambar lebar (memunculkan panah bawah). NOTIF_TEXT=false mengosongkan judul & isi. */
 var NOTIF_BANNER=false, NOTIF_TEXT=true;
 var btn=document.getElementById('tnToggle'), st=document.getElementById('tnStatusText');
 var on=false, timer=null, reg=null, posted=false, lastSig='', failed=false; var quietStart=false;
 function T(m){ try{ if(window.dcToast) window.dcToast(m); }catch(e){} }
 function hhmm(){ var d=new Date(), p=function(n){return (n<10?'0':'')+n}; return p(d.getHours())+':'+p(d.getMinutes()); }
 function hms(){ var d=new Date(), p=function(n){return (n<10?'0':'')+n}; return p(d.getHours())+':'+p(d.getMinutes())+':'+p(d.getSeconds()); }
 function num(id){ var e=document.getElementById(id), v=e?parseFloat(e.textContent):NaN; return isNaN(v)?null:v; }
 function paint(){
  if(btn) btn.setAttribute('aria-pressed',on?'true':'false');
  if(st){ st.textContent=on?'ON':'OFF'; st.style.color=on?'var(--accent-green)':'var(--text-dim)'; }
  var ic=document.getElementById('tnIcon'); if(ic) ic.style.color=on?'var(--accent-green)':'var(--accent-blue)';
 }
 function racks(){
  var now=Date.now(), lim=(typeof OFFLINE_TIMEOUT==='number')?OFFLINE_TIMEOUT:300000;
  var u61=(typeof lastUpdateR61==='number')?lastUpdateR61:0, u77=(typeof lastUpdateR77==='number')?lastUpdateR77:0, u139=(typeof lastUpdateR139==='number')?lastUpdateR139:0;
  return [['R61','val1',u61],['R77','val77',u77],['R139','val2',u139]].map(function(r){
   var v=num(r[1]); if(v==null||!r[2]||now-r[2]>lim) return {n:r[0],off:true};
   return {n:r[0],t:v};
  });
 }
 function zoneCol(v){ return v>26?'#F87171':(v>25?'#FBBF24':(v<17?'#60A5FA':'#34D399')); }
 function compose(){
  var rs=racks(), crit=rs.some(function(r){ return r.t!=null&&r.t>26; });
  /* Media notification: judul = label rack (baris 1), artis = nilai suhu (baris 2) supaya semua data tampil utuh */
  var parts=rs.map(function(r){ return 'RACK '+r.n.slice(1); });
  var labels=parts.join(' · ');
  var vals=rs.map(function(r,i){ var v=r.off?'OFF':r.t.toFixed(1)+'°C', w=parts[i].length, p=Math.max(0,w-v.length), l=Math.floor(p/2); return ' '.repeat(l)+v+' '.repeat(p-l); }).join('   ').replace(/\s+$/,'');
  var title=(crit?'⚠ ':'')+labels;
  var short=rs.map(function(r){ return r.off?'OFF':r.t.toFixed(1); }).join('  ');
  var body=rs.map(function(r){ return 'Rack '+r.n.slice(1)+': '+(r.off?'OFF':r.t.toFixed(1)+'°'); }).join('\n')+(crit?'\n⚠ Above 26°':'');
  var ntitle=document.title||'DC-SDI', nbody=rs.map(function(r){ return r.n+' '+(r.off?'OFF':r.t.toFixed(1)+'\u00B0'); }).join(' \u00B7 ');
  return {title:title,short:short,body:body,vals:vals,ntitle:ntitle,nbody:nbody,rs:rs,crit:crit,sig:title+'|'+vals};
 }
 /* ikon kanan notifikasi = favicon situs (diubah jadi PNG lewat canvas supaya bisa dipakai Android) */
 var SITE_ICON='';
 function loadSiteIcon(){
  try{
   var lk=document.querySelector('link[rel~="icon"]'); if(!lk) return;
   var src=lk.href, im=new Image();
   im.onload=function(){ try{ var c=document.createElement('canvas'); c.width=c.height=256; c.getContext('2d').drawImage(im,0,0,256,256); SITE_ICON=c.toDataURL('image/png'); }catch(e){ SITE_ICON=src; } };
   im.src=src;
  }catch(e){}
 }
 loadSiteIcon();

 /* Gambar banner: meniru widget PiP (mode gelap). Dipasang sebagai gambar besar notifikasi, muncul saat notifikasi diperluas. */
 function pipCol(t){ return t<17?'#7DD3FC':(t<25?'#34D399':(t<=26?'#FBBF24':'#F87171')); }
 function banner(rs){
  try{
   var W=880,H=220, c=document.createElement('canvas'); c.width=W; c.height=H; var g=c.getContext('2d');
   var lvl=0; rs.forEach(function(r){ if(!r.off){ if(r.t>26) lvl=2; else if(r.t>=25&&lvl<1) lvl=1; } });
   function txt(t,x,y,align,maxW,size,color,glow){
    var s=size; g.font='bold '+s+'px sans-serif';
    while(maxW&&g.measureText(t).width>maxW&&s>16){ s-=2; g.font='bold '+s+'px sans-serif'; }
    g.textAlign=align; g.fillStyle=color; g.shadowColor=glow||'rgba(0,0,0,0)'; g.shadowBlur=glow?14:0;
    g.fillText(t,x,y); g.shadowBlur=0;
   }
   g.fillStyle='#050A10'; g.fillRect(0,0,W,H);
   g.textBaseline='middle';
   var t1='DC-SDI · LIVE THERMAL TELEMETRY', t2=hms();
   g.font='bold 30px sans-serif'; var w1=g.measureText(t1).width, w2=g.measureText(t2).width, x0=(W-w1-18-w2)/2;
   txt(t1,x0,36,'left',0,30,'#FFFFFF','rgba(255,255,255,0.5)');
   txt(t2,x0+w1+18,36,'left',0,30,'#FFFFFF','rgba(255,255,255,0.7)');
   var colW=W/3;
   rs.forEach(function(r,i){
    var cx=colW*(i+0.5);
    txt('RACK '+r.n.slice(1),cx,100,'center',colW-30,38,'#F1F5F9');
    if(r.off) txt('OFF',cx,166,'center',colW-30,56,'#E2E8F0');
    else txt(r.t.toFixed(1)+'°',cx,166,'center',colW-30,92,pipCol(r.t),pipCol(r.t));
   });
   if(lvl===2){ g.strokeStyle='#EF4444'; g.lineWidth=8; g.strokeRect(4,4,W-8,H-8); }
   else if(lvl===1){ g.strokeStyle='rgba(245,158,11,0.95)'; g.lineWidth=5; g.strokeRect(3,3,W-6,H-6); }
   return c.toDataURL('image/png');
  }catch(e){ return ''; }
 }
 function show(force){
  var c=compose(), key=c.sig+'|'+hms(); if(!force&&posted&&key===lastSig) return;
  var loud=!posted&&!quietStart;
  var opt={tag:TAG,renotify:false,silent:!loud,requireInteraction:true,data:{tn:1},timestamp:Date.now()};
  var bd=artwork(); if(SITE_ICON) opt.icon=SITE_ICON; if(bd) opt.badge=bd;
  if(NOTIF_BANNER){ var bn=banner(c.rs); if(bn) opt.image=bn; }
  var ttl=' '; if(NOTIF_TEXT){ ttl=c.ntitle; opt.body=c.nbody; }
  if(loud) opt.vibrate=[200,100,200];
  lastSig=key;
  if(reg){ reg.showNotification(ttl,opt).then(function(){ posted=true; }).catch(function(){}); return; }
  try{ new Notification(ttl,opt); posted=true; }
  catch(e){ if(!failed){ failed=true; T('Notification failed. On phones, upload sw.js next to the HTML file.'); } stop(); }
 }
 function check(){
  if(!on) return;
  if(reg&&posted){
   reg.getNotifications({tag:TAG}).then(function(l){
    if(l.length){ show(false); return; }
    setTimeout(function(){ reg.getNotifications({tag:TAG}).then(function(l2){
     if(!l2.length&&on) stop('Telemetry notification dismissed - turned OFF'); else show(false);
    }); },3000);
   }).catch(function(){});
  } else show(false);
 }
 function stop(msg){
  on=false; posted=false; lastSig=''; if(timer){ clearInterval(timer); timer=null; }
  try{ localStorage.removeItem(KEY); }catch(e){}
  try{ if(reg) reg.getNotifications({tag:TAG}).then(function(l){ l.forEach(function(n){ n.close(); }); }); }catch(e){}
  paint(); document.dispatchEvent(new CustomEvent('dcsdi-tn',{detail:false})); if(msg) T(msg);
 }
 function getReg(){
  if(reg) return Promise.resolve(reg);
  if(!('serviceWorker' in navigator)) return Promise.resolve(null);
  return navigator.serviceWorker.register('sw.js').then(function(){ return navigator.serviceWorker.ready; })
   .then(function(r){ reg=r; return r; }).catch(function(){ return null; });
 }
 function go(quiet){
  quietStart=!!quiet;
  getReg().then(function(){
   on=true; failed=false; try{ localStorage.setItem(KEY,'1'); }catch(e){}
   paint(); show(true); timer=setInterval(check,INTERVAL); if(!quiet){ T('Telemetry notification ON'); document.dispatchEvent(new CustomEvent('dcsdi-tn',{detail:true})); }
  });
 }
 function start(){
  if(mOn) mStop();
  if(!('Notification' in window)){ T('This browser does not support notifications'); return; }
  if(Notification.permission==='granted') go();
  else if(Notification.permission==='denied') T('Notifications are blocked for this site. Allow them in the browser site settings.');
  else Notification.requestPermission().then(function(p){ if(p==='granted') go(); else T('Notification permission not granted'); });
 }
 function toggle(){ if(on) stop('Telemetry notification OFF'); else start(); }
 window.dcsdiTelemetryToggle=toggle;
 if(btn) btn.addEventListener('click',toggle);
 document.addEventListener('visibilitychange',function(){ if(!document.hidden) check(); });

 /* ===== Media Notification (gaya YouTube): notifikasi media yang menetap di area notifikasi HP, judulnya = suhu rack ===== */
 var mOn=false, au=null, mTimer=null, mSig='', mUri=null, art=null;
 function wavUri(){
  var n=8000*30, b=new Uint8Array(44+n), dv=new DataView(b.buffer), i;   /* 30 detik: audio yang terlalu pendek tidak dibuatkan kotak media */
  function s(o,x){ for(var k=0;k<x.length;k++) b[o+k]=x.charCodeAt(k); }
  s(0,'RIFF'); dv.setUint32(4,36+n,true); s(8,'WAVE'); s(12,'fmt '); dv.setUint32(16,16,true); dv.setUint16(20,1,true); dv.setUint16(22,1,true);
  dv.setUint32(24,8000,true); dv.setUint32(28,8000,true); dv.setUint16(32,1,true); dv.setUint16(34,8,true); s(36,'data'); dv.setUint32(40,n,true);
  for(i=44;i<44+n;i++) b[i]=(Math.floor((i-44)/50)%2)?129:127;   /* sangat pelan (-42 dBFS, 80 Hz): tidak terdengar, tapi bukan 'diam total' */
  return URL.createObjectURL(new Blob([b],{type:'audio/wav'}));
 }
 function artwork(){
  if(art!==null) return art;
  try{
   var c=document.createElement('canvas'); c.width=c.height=192; var g=c.getContext('2d');
   g.fillStyle='#0B1220'; g.fillRect(0,0,192,192); g.strokeStyle='#38BDF8'; g.lineWidth=10; g.strokeRect(14,14,164,164);
   g.fillStyle='#38BDF8'; g.font='bold 84px sans-serif'; g.textAlign='center'; g.textBaseline='middle'; g.fillText('°C',96,100);
   art=c.toDataURL('image/png');
  }catch(e){ art=''; }
  return art;
 }

 /* panel diagnosis kecil (muncul 30 detik setelah Media Notification dinyalakan atau gagal), supaya penyebab "tidak muncul" bisa dilihat */
 function showDiag(extra){
  var d=document.getElementById('tnDiag');
  if(!d){ d=document.createElement('div'); d.id='tnDiag';
   d.style.cssText='position:fixed;left:10px;right:10px;bottom:10px;z-index:99999;background:#0B1220;color:#E2E8F0;border:1px solid #38BDF8;border-radius:10px;padding:10px 12px;font:11px/1.5 ui-monospace,Menlo,monospace;white-space:pre-wrap;word-break:break-word';
   d.addEventListener('click',function(){ d.remove(); }); document.body.appendChild(d); }
  var ms=('mediaSession' in navigator)?navigator.mediaSession:null, md=ms&&ms.metadata;
  d.textContent='MEDIA NOTIFICATION STATUS (tap to close)\n'
   +'page: '+location.protocol+'//'+location.host+'  secure='+window.isSecureContext+'\n'
   +'mediaSession='+!!ms+'  MediaMetadata='+(typeof MediaMetadata!=='undefined')+'\n'
   +'on='+mOn+'  playbackState='+(ms?ms.playbackState:'-')+'\n'
   +'title='+(md?md.title:'(none)')+'\n'
   +(au?'audio: paused='+au.paused+' t='+au.currentTime.toFixed(1)+'s dur='+(isFinite(au.duration)?au.duration.toFixed(0):au.duration)+'s ready='+au.readyState+' err='+(au.error?au.error.code:'none')+'\n':'audio: (not created)\n')
   +(extra?extra+'\n':'');
  clearTimeout(showDiag.t); showDiag.t=setTimeout(function(){ if(d.parentNode) d.remove(); },30000);
 }
 function mPush(force){
  var c=compose(); if(!force&&c.sig===mSig) return; mSig=c.sig;
  try{
   var md={title:c.title,artist:c.vals,album:'DC-SDI Telemetry'}, a=artwork();
   if(a) md.artwork=[{src:a,sizes:'192x192',type:'image/png'}];
   navigator.mediaSession.metadata=new MediaMetadata(md);
  }catch(e){}
 }
 function mStop(msg){
  if(!mOn) return;
  mOn=false; mSig=''; if(mTimer){ clearInterval(mTimer); mTimer=null; }
  try{ if(au){ au.pause(); au.removeAttribute('src'); au.load(); } }catch(e){}
  try{ navigator.mediaSession.playbackState='none'; navigator.mediaSession.metadata=null;
   ['pause','stop','play'].forEach(function(a){ try{ navigator.mediaSession.setActionHandler(a,null); }catch(e){} }); }catch(e){}
  document.dispatchEvent(new CustomEvent('dcsdi-tn',{detail:false}));
  if(msg) T(msg);
 }
 function mStart(){
  if(!('mediaSession' in navigator)||typeof MediaMetadata==='undefined'){ T('This browser does not support media notifications'); return; }
  if(on) stop();
  try{
   if(!au){ au=new Audio(); au.loop=true; au.addEventListener('pause',function(){ if(mOn) mStop('Telemetry media notification stopped'); }); }
   if(!mUri) mUri=wavUri(); au.src=mUri;
  }catch(e){ T('Could not start the media notification'); return; }
  var ok=function(){
   mOn=true; navigator.mediaSession.playbackState='playing';
   try{
    navigator.mediaSession.setActionHandler('pause',function(){ mStop('Telemetry media notification OFF'); });
    navigator.mediaSession.setActionHandler('stop',function(){ mStop('Telemetry media notification OFF'); });
   }catch(e){}
   mPush(true); mTimer=setInterval(function(){ mPush(false); },INTERVAL);
   T('Telemetry media notification ON'); document.dispatchEvent(new CustomEvent('dcsdi-tn',{detail:true}));
  };
  au.volume=1; var pr=au.play();
  setTimeout(function(){ if(mOn&&au&&au.currentTime===0){ T('Audio did not start. Allow sound for this site in the browser settings.'); showDiag('Audio did not start'); } },2500);
  if(pr&&pr.then) pr.then(ok).catch(function(e){ T('Could not start. Run the command again.'); showDiag('play() failed: '+(e&&e.name)+' - '+(e&&e.message)); }); else ok();

 }
 window.dcsdiMediaToggle=function(){ if(mOn) mStop('Telemetry media notification OFF'); else mStart(); };
 window.dcsdiMediaTick=function(){ if(mOn) mPush(false); };
 window.dcsdiTelemetryTick=check;
 paint();
 // dilanjutkan otomatis hanya kalau sebelumnya dinyalakan di perangkat ini dan izinnya masih ada
 try{ if(localStorage.getItem(KEY)==='1'&&'Notification' in window&&Notification.permission==='granted') setTimeout(function(){ go(true); },3000); }catch(e){}
})();

</script>
</body>
</html>
