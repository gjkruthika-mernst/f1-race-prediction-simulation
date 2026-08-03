/**
 * F1 WHAT IF SIMULATION — pages/simulator.js
 * ─────────────────────────────────────────────────────────────────────────────
 * 3 independent ML models · Side-by-side output differentiation
 * Cinematic dark UI · Self-contained (injects own CSS)
 * ─────────────────────────────────────────────────────────────────────────────
 */

// ══════════════════════════════════════════════════════════════════════════════
// CSS INJECTION
// ══════════════════════════════════════════════════════════════════════════════
(function injectSimCSS() {
    if (document.getElementById('sim-injected-css')) return;
    const s = document.createElement('style');
    s.id = 'sim-injected-css';
    s.textContent = `

/* ── RESET & PAGE ────────────────────────────────────── */
#simulator { padding-bottom: 100px; min-height: 100vh; background: #06060e; }

/* ── HERO BANNER ─────────────────────────────────────── */
.sim-hero {
    position: relative; overflow: hidden;
    padding: 60px 64px 52px; background: #06060e;
}
.sim-hero-bg-grid {
    position: absolute; inset: 0; z-index: 0; pointer-events: none;
    background-image:
        linear-gradient(rgba(232,0,45,.06) 1px, transparent 1px),
        linear-gradient(90deg, rgba(232,0,45,.06) 1px, transparent 1px);
    background-size: 60px 60px;
    mask-image: radial-gradient(ellipse 80% 100% at 50% 0%, black 30%, transparent 100%);
}
.sim-hero-glow {
    position: absolute; inset: 0; z-index: 0; pointer-events: none;
    background: radial-gradient(ellipse 50% 120% at 75% 50%, rgba(232,0,45,.1) 0%, transparent 70%);
}
.sim-hero-content { position: relative; z-index: 1; }
.sim-hero-eyebrow {
    font-family: 'Orbitron', monospace; font-size: .58rem;
    letter-spacing: .55em; color: #e8002d; text-transform: uppercase;
    margin-bottom: 16px; display: flex; align-items: center; gap: 12px;
}
.sim-hero-eyebrow::before {
    content: ''; display: block; width: 28px; height: 2px; background: #e8002d;
}
.sim-hero-title {
    font-family: 'Orbitron', monospace;
    font-size: clamp(2rem, 5vw, 4.2rem);
    font-weight: 900; line-height: .95; letter-spacing: -.03em;
    color: #fff; margin-bottom: 20px;
}
.sim-hero-title em { color: #e8002d; font-style: normal; }
.sim-hero-title .dim { color: rgba(255,255,255,.2); }
.sim-hero-sub {
    font-family: 'Rajdhani', sans-serif; font-size: 1rem;
    color: #666688; letter-spacing: .07em; margin-bottom: 32px; max-width: 520px;
}
.sim-model-pills { display: flex; gap: 8px; flex-wrap: wrap; }
.sim-model-pill {
    display: flex; align-items: center; gap: 8px;
    padding: 8px 16px;
    background: rgba(255,255,255,.03);
    border: 1px solid rgba(255,255,255,.08);
    border-radius: 3px;
    font-family: 'Orbitron', monospace; font-size: .6rem;
    letter-spacing: .1em; color: rgba(255,255,255,.55);
    transition: border-color .25s;
}
.sim-model-pill:hover { border-color: rgba(255,255,255,.18); }
.sim-pill-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
.sim-pill-acc { color: var(--pc); font-weight: 700; }

/* ── MAIN LAYOUT ─────────────────────────────────────── */
.sim-shell {
    display: grid;
    grid-template-columns: 360px 1fr;
    min-height: 70vh;
}

/* ── LEFT CONFIG PANEL ───────────────────────────────── */
.sim-panel {
    background: #08080f;
    border-right: 1px solid rgba(255,255,255,.05);
    border-top: 1px solid rgba(255,255,255,.05);
    padding: 36px 28px 40px;
    display: flex; flex-direction: column; gap: 28px;
    position: sticky; top: 0; align-self: start; max-height: 100vh; overflow-y: auto;
}
.sim-panel::-webkit-scrollbar { width: 3px; }
.sim-panel::-webkit-scrollbar-track { background: transparent; }
.sim-panel::-webkit-scrollbar-thumb { background: rgba(255,255,255,.1); border-radius: 2px; }

.sim-section-head {
    font-family: 'Orbitron', monospace; font-size: .58rem;
    letter-spacing: .28em; text-transform: uppercase; color: #333355;
    margin-bottom: 10px;
}

/* Selects */
.sim-field { display: flex; flex-direction: column; gap: 8px; }
.sim-field-label {
    font-family: 'Orbitron', monospace; font-size: .56rem;
    letter-spacing: .22em; text-transform: uppercase; color: #444466;
}
.sim-select-wrap { position: relative; }
.sim-select {
    width: 100%; padding: 13px 38px 13px 14px;
    background: #0d0d1e; border: 1px solid rgba(255,255,255,.08);
    border-radius: 3px; font-family: 'Rajdhani', sans-serif;
    font-size: .98rem; letter-spacing: .04em; color: #e0e0ff;
    outline: none; cursor: pointer; appearance: none;
    transition: border-color .2s, box-shadow .2s;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath fill='%23444466' d='M5 6L0 0h10z'/%3E%3C/svg%3E");
    background-repeat: no-repeat; background-position: right 13px center;
}
.sim-select:focus { border-color: #e8002d; box-shadow: 0 0 0 3px rgba(232,0,45,.1); }
.sim-select option { background: #0d0d1e; }

/* Weather */
.sim-weather-grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 6px; }
.sim-wx-btn {
    padding: 11px 6px; text-align: center; cursor: pointer;
    background: #0d0d1e; border: 1px solid rgba(255,255,255,.07);
    border-radius: 3px; transition: all .2s;
    font-family: 'Rajdhani', sans-serif;
    font-size: .8rem; letter-spacing: .08em; color: #555577;
    text-transform: uppercase; user-select: none;
}
.sim-wx-btn:hover { color: #fff; border-color: rgba(255,255,255,.18); }
.sim-wx-btn.active { color: #fff; border-color: var(--wxc, #e8002d); background: rgba(var(--wxcr,232,0,45),.08); }
.sim-wx-icon { font-size: 1.1rem; display: block; margin-bottom: 4px; }

/* Model cards */
.sim-model-cards { display: flex; flex-direction: column; gap: 8px; }
.sim-model-card {
    padding: 14px 15px; cursor: pointer; user-select: none;
    background: #0d0d1e; border: 1px solid rgba(255,255,255,.07);
    border-radius: 3px; transition: all .2s;
    display: flex; align-items: center; justify-content: space-between;
}
.sim-model-card:hover { border-color: rgba(255,255,255,.15); }
.sim-model-card.on { border-color: var(--mc); background: rgba(var(--mcr),.06); }
.sim-model-card-left { display: flex; align-items: center; gap: 11px; }
.sim-model-chip {
    width: 38px; height: 38px; border-radius: 3px;
    background: var(--mc, #e8002d); display: flex; align-items: center;
    justify-content: center; font-family: 'Orbitron', monospace;
    font-size: .58rem; font-weight: 900; color: #fff; letter-spacing: .04em;
    flex-shrink: 0;
}
.sim-model-card-name {
    font-family: 'Orbitron', monospace; font-size: .7rem;
    font-weight: 700; letter-spacing: .06em; color: #d0d0ff; margin-bottom: 3px;
}
.sim-model-card-acc {
    font-family: 'Rajdhani', sans-serif; font-size: .72rem;
    color: #333355; letter-spacing: .04em;
}
.sim-model-card.on .sim-model-card-acc { color: var(--mc); }
.sim-pill-toggle {
    width: 38px; height: 22px; border-radius: 11px; position: relative;
    background: rgba(255,255,255,.07); transition: background .25s; flex-shrink: 0;
}
.sim-pill-toggle::after {
    content: ''; position: absolute; top: 3px; left: 3px;
    width: 16px; height: 16px; border-radius: 50%;
    background: #333355; transition: all .25s;
}
.sim-model-card.on .sim-pill-toggle { background: var(--mc); }
.sim-model-card.on .sim-pill-toggle::after { left: 19px; background: #fff; }

/* Run button */
.sim-run {
    width: 100%; padding: 18px; border: none; border-radius: 3px;
    background: linear-gradient(135deg, #c8001e 0%, #e8002d 50%, #ff1a40 100%);
    font-family: 'Orbitron', monospace; font-size: .85rem;
    font-weight: 900; letter-spacing: .18em; color: #fff;
    cursor: pointer; transition: all .3s; position: relative; overflow: hidden;
    text-transform: uppercase; margin-top: auto;
}
.sim-run::after {
    content: ''; position: absolute; top: 0; left: -100%;
    width: 100%; height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,.15), transparent);
    transition: left .5s;
}
.sim-run:hover { box-shadow: 0 8px 40px rgba(232,0,45,.5); transform: translateY(-1px); }
.sim-run:hover::after { left: 100%; }
.sim-run:active { transform: translateY(0); }
.sim-run:disabled { opacity: .4; cursor: not-allowed; transform: none; box-shadow: none; }
.sim-run.spinning { animation: simSpin .8s ease infinite alternate; }
@keyframes simSpin { from{opacity:.6} to{opacity:1} }

/* ── RIGHT RESULTS AREA ──────────────────────────────── */
.sim-stage {
    border-top: 1px solid rgba(255,255,255,.05);
    background: #06060e; padding: 36px 40px;
    display: flex; flex-direction: column;
}

/* Empty state */
.sim-empty {
    flex: 1; display: flex; flex-direction: column;
    align-items: center; justify-content: center;
    gap: 16px; padding: 80px 20px; text-align: center;
}
.sim-empty-deco {
    font-family: 'Orbitron', monospace; font-size: 5rem;
    font-weight: 900; line-height: 1;
    background: linear-gradient(135deg, #1a1a2e 0%, #0f0f1e 100%);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    letter-spacing: -.05em;
}
.sim-empty-text {
    font-family: 'Rajdhani', sans-serif; font-size: .88rem;
    color: #282840; letter-spacing: .1em; text-transform: uppercase;
    max-width: 300px; line-height: 1.7;
}

/* Loading */
.sim-loading {
    flex: 1; display: flex; flex-direction: column;
    align-items: center; justify-content: center; gap: 24px;
}
.sim-loading-scenario {
    font-family: 'Orbitron', monospace; font-size: .65rem;
    letter-spacing: .25em; color: #333355; text-align: center;
    text-transform: uppercase; line-height: 1.8;
}
.sim-loading-bar-wrap {
    width: 260px; height: 2px; background: rgba(255,255,255,.06); border-radius: 1px;
}
.sim-loading-bar {
    height: 100%; background: linear-gradient(90deg, #e8002d, #ff6680);
    border-radius: 1px; animation: simLoadBar 1.6s ease forwards;
    box-shadow: 0 0 12px rgba(232,0,45,.6);
}
@keyframes simLoadBar { from{width:0} to{width:100%} }
.sim-loading-models { display: flex; gap: 20px; }
.sim-loading-model {
    display: flex; flex-direction: column; align-items: center; gap: 6px;
    animation: simLoadPulse 1.2s ease infinite;
}
.sim-loading-model:nth-child(2) { animation-delay: .3s; }
.sim-loading-model:nth-child(3) { animation-delay: .6s; }
.sim-loading-model-dot { width: 10px; height: 10px; border-radius: 50%; }
.sim-loading-model-name {
    font-family: 'Orbitron', monospace; font-size: .52rem;
    letter-spacing: .1em; color: #333355;
}
@keyframes simLoadPulse { 0%,100%{opacity:.2} 50%{opacity:1} }

/* ── RESULTS ─────────────────────────────────────────── */

/* Scenario breadcrumb */
.sim-crumb {
    display: flex; align-items: center; gap: 8px;
    margin-bottom: 28px; flex-wrap: wrap;
}
.sim-crumb-chip {
    padding: 5px 13px; border-radius: 2px;
    font-family: 'Rajdhani', sans-serif; font-size: .82rem;
    letter-spacing: .07em; background: rgba(255,255,255,.04);
    border: 1px solid rgba(255,255,255,.08); color: #aaaacc;
}
.sim-crumb-chip.hero {
    background: rgba(232,0,45,.1); border-color: rgba(232,0,45,.35);
    color: #ff6688; font-weight: 700;
}
.sim-crumb-arrow {
    font-family: 'Orbitron', monospace; font-size: .55rem;
    color: #222240; letter-spacing: .1em;
}

/* Model comparison tabs */
.sim-tabs { display: flex; gap: 0; margin-bottom: 0; border-bottom: 1px solid rgba(255,255,255,.06); }
.sim-tab {
    padding: 14px 24px; cursor: pointer; user-select: none;
    font-family: 'Orbitron', monospace; font-size: .62rem;
    letter-spacing: .1em; text-transform: uppercase;
    color: #333355; border-bottom: 2px solid transparent;
    margin-bottom: -1px; transition: all .2s; white-space: nowrap;
    display: flex; align-items: center; gap: 8px;
}
.sim-tab:hover { color: #aaaacc; }
.sim-tab.active { color: #fff; border-bottom-color: var(--tc, #e8002d); }
.sim-tab-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--tc, #e8002d); }

/* Tab panels */
.sim-tab-panels { flex: 1; padding-top: 28px; }
.sim-tab-panel { display: none; animation: simFadeIn .35s ease; }
.sim-tab-panel.active { display: block; }
@keyframes simFadeIn { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:none} }

/* ── SINGLE MODEL OUTPUT ─────────────────────────────── */
.sim-output {
    display: grid;
    grid-template-columns: 220px 1fr;
    grid-template-rows: auto auto;
    gap: 20px;
}

/* Position hero card */
.sim-pos-hero {
    grid-column: 1; grid-row: 1;
    background: #0a0a1a;
    border: 1px solid rgba(255,255,255,.07);
    border-top: 3px solid var(--mc, #e8002d);
    border-radius: 4px; padding: 24px 20px;
    display: flex; flex-direction: column; align-items: center;
    justify-content: center; text-align: center; gap: 8px;
    position: relative; overflow: hidden;
}
.sim-pos-hero::before {
    content: ''; position: absolute; inset: 0;
    background: radial-gradient(ellipse 80% 60% at 50% 100%, rgba(var(--mcr,232,0,45),.12) 0%, transparent 70%);
    pointer-events: none;
}
.sim-pos-number {
    font-family: 'Orbitron', monospace;
    font-size: 5.5rem; font-weight: 900; line-height: .9;
    color: var(--mc, #e8002d); position: relative; z-index: 1;
    text-shadow: 0 0 60px rgba(var(--mcr,232,0,45),.5);
    letter-spacing: -.04em;
}
.sim-pos-suffix {
    font-size: 1.8rem; vertical-align: super; font-size: 1.4rem;
    opacity: .5;
}
.sim-pos-label {
    font-family: 'Orbitron', monospace; font-size: .62rem;
    letter-spacing: .2em; text-transform: uppercase;
    color: rgba(255,255,255,.35); position: relative; z-index: 1;
}
.sim-pos-verdict {
    font-family: 'Orbitron', monospace; font-size: .75rem;
    font-weight: 900; color: var(--mc, #e8002d);
    position: relative; z-index: 1; letter-spacing: .06em;
    text-transform: uppercase;
}

/* Confidence ring */
.sim-conf-ring {
    position: relative; z-index: 1;
    width: 64px; height: 64px; margin-top: 4px;
}
.sim-conf-svg { width: 100%; height: 100%; transform: rotate(-90deg); }
.sim-conf-track { fill: none; stroke: rgba(255,255,255,.07); stroke-width: 4; }
.sim-conf-fill {
    fill: none; stroke: var(--mc, #e8002d); stroke-width: 4;
    stroke-linecap: round; transition: stroke-dashoffset 1.2s ease .4s;
}
.sim-conf-pct {
    position: absolute; inset: 0; display: flex; align-items: center;
    justify-content: center; font-family: 'Orbitron', monospace;
    font-size: .68rem; font-weight: 900; color: #fff;
}

/* Model info card */
.sim-model-info {
    grid-column: 1; grid-row: 2;
    background: #0a0a1a; border: 1px solid rgba(255,255,255,.07);
    border-radius: 4px; padding: 18px;
}
.sim-model-info-name {
    font-family: 'Orbitron', monospace; font-size: .68rem;
    font-weight: 900; letter-spacing: .1em; color: var(--mc, #e8002d);
    margin-bottom: 6px; text-transform: uppercase;
}
.sim-model-info-desc {
    font-family: 'Rajdhani', sans-serif; font-size: .8rem;
    color: #555577; line-height: 1.55; letter-spacing: .02em;
}
.sim-model-info-acc {
    margin-top: 12px; display: flex; align-items: center; gap: 8px;
}
.sim-acc-bar-bg { flex: 1; height: 3px; background: rgba(255,255,255,.07); border-radius: 2px; }
.sim-acc-bar-fill { height: 100%; border-radius: 2px; background: var(--mc, #e8002d); transition: width 1s ease .5s; }
.sim-acc-num { font-family: 'Orbitron', monospace; font-size: .65rem; color: var(--mc, #e8002d); white-space: nowrap; }

/* Factors panel */
.sim-factors-panel {
    grid-column: 2; grid-row: 1 / 3;
    display: flex; flex-direction: column; gap: 16px;
}

.sim-factors-block {
    background: #0a0a1a; border: 1px solid rgba(255,255,255,.07);
    border-radius: 4px; padding: 20px 22px;
}
.sim-factors-block-title {
    font-family: 'Orbitron', monospace; font-size: .58rem;
    letter-spacing: .22em; text-transform: uppercase;
    color: #333355; margin-bottom: 16px;
}

/* Radar-style factor bars */
.sim-factor-list { display: flex; flex-direction: column; gap: 11px; }
.sim-factor-item { display: grid; grid-template-columns: 140px 1fr 40px; align-items: center; gap: 12px; }
.sim-factor-name {
    font-family: 'Rajdhani', sans-serif; font-size: .8rem;
    color: #8888aa; letter-spacing: .04em; white-space: nowrap;
}
.sim-factor-track {
    height: 6px; background: rgba(255,255,255,.05); border-radius: 3px; overflow: hidden;
    position: relative;
}
.sim-factor-fill {
    height: 100%; border-radius: 3px; position: relative;
    background: linear-gradient(90deg, var(--mc,#e8002d), color-mix(in srgb, var(--mc,#e8002d) 60%, #fff));
    transition: width .8s cubic-bezier(.25,.46,.45,.94) .3s;
}
.sim-factor-fill::after {
    content: ''; position: absolute; right: 0; top: 50%;
    transform: translateY(-50%);
    width: 8px; height: 8px; border-radius: 50%;
    background: #fff; box-shadow: 0 0 8px var(--mc, #e8002d);
}
.sim-factor-val {
    font-family: 'Orbitron', monospace; font-size: .65rem;
    color: #666688; text-align: right;
}

/* Top 5 predicted results */
.sim-podium-list { display: flex; flex-direction: column; gap: 6px; }
.sim-podium-entry {
    display: flex; align-items: center; gap: 12px;
    padding: 10px 14px; border-radius: 3px;
    background: rgba(255,255,255,.025);
    border: 1px solid rgba(255,255,255,.04);
    transition: background .2s;
    position: relative; overflow: hidden;
}
.sim-podium-entry:hover { background: rgba(255,255,255,.04); }
.sim-podium-entry.target {
    background: rgba(var(--mcr,232,0,45),.08);
    border-color: rgba(var(--mcr,232,0,45),.25);
}
.sim-podium-entry.target::before {
    content: '▶'; position: absolute; right: 12px; top: 50%;
    transform: translateY(-50%); font-size: .55rem; color: var(--mc, #e8002d);
}
.sim-podium-rank {
    font-family: 'Orbitron', monospace; font-size: .7rem; font-weight: 900;
    width: 22px; text-align: center; flex-shrink: 0;
}
.sim-podium-rank.r1 { color: #ffd700; }
.sim-podium-rank.r2 { color: #c0c0c0; }
.sim-podium-rank.r3 { color: #cd7f32; }
.sim-podium-rank.rx { color: #333355; }
.sim-podium-team-bar {
    width: 3px; height: 28px; border-radius: 2px; flex-shrink: 0;
}
.sim-podium-name {
    font-family: 'Rajdhani', sans-serif; font-size: .9rem; font-weight: 700;
    color: #d0d0ff; flex: 1; letter-spacing: .03em;
}
.sim-podium-team-name {
    font-size: .72rem; color: #444466; letter-spacing: .04em;
    font-family: 'Rajdhani', sans-serif;
}
.sim-podium-score {
    font-family: 'Orbitron', monospace; font-size: .6rem;
    color: #333355; white-space: nowrap;
}

/* ── COMPARE TAB ─────────────────────────────────────── */
.sim-compare-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 16px; margin-bottom: 28px;
}
.sim-compare-card {
    background: #0a0a1a; border: 1px solid rgba(255,255,255,.07);
    border-top: 3px solid var(--mc, #e8002d);
    border-radius: 4px; padding: 22px 18px;
    display: flex; flex-direction: column; align-items: center; gap: 8px;
    animation: simFadeIn .4s ease both;
    position: relative; overflow: hidden;
}
.sim-compare-card::before {
    content: ''; position: absolute; bottom: 0; left: 0; right: 0; height: 40%;
    background: radial-gradient(ellipse 80% 100% at 50% 100%, rgba(var(--mcr,232,0,45),.1) 0%, transparent 70%);
}
.sim-compare-card:nth-child(2) { animation-delay: .1s; }
.sim-compare-card:nth-child(3) { animation-delay: .2s; }
.sim-compare-model-chip {
    font-family: 'Orbitron', monospace; font-size: .58rem;
    font-weight: 900; letter-spacing: .12em; color: var(--mc, #e8002d);
    text-transform: uppercase; padding: 4px 10px;
    border: 1px solid rgba(var(--mcr,232,0,45),.3);
    border-radius: 20px; background: rgba(var(--mcr,232,0,45),.08);
}
.sim-compare-pos {
    font-family: 'Orbitron', monospace;
    font-size: 4.5rem; font-weight: 900; line-height: .9;
    color: var(--mc, #e8002d); letter-spacing: -.04em;
    text-shadow: 0 0 50px rgba(var(--mcr,232,0,45),.45);
    position: relative; z-index: 1;
}
.sim-compare-pos-suffix { font-size: 1.4rem; opacity: .5; }
.sim-compare-verdict {
    font-family: 'Orbitron', monospace; font-size: .6rem;
    letter-spacing: .1em; color: rgba(255,255,255,.3); position: relative; z-index: 1;
}
.sim-compare-conf {
    font-family: 'Rajdhani', sans-serif; font-size: .78rem;
    color: #333355; position: relative; z-index: 1;
}
.sim-compare-conf span { color: var(--mc); }

/* Diff table */
.sim-diff-table {
    background: #0a0a1a; border: 1px solid rgba(255,255,255,.07);
    border-radius: 4px; overflow: hidden; margin-bottom: 24px;
}
.sim-diff-table-head {
    display: grid; padding: 12px 18px;
    background: rgba(255,255,255,.03);
    border-bottom: 1px solid rgba(255,255,255,.06);
    font-family: 'Orbitron', monospace; font-size: .58rem;
    letter-spacing: .18em; color: #333355;
    text-transform: uppercase;
}
.sim-diff-row {
    display: grid; padding: 12px 18px;
    border-bottom: 1px solid rgba(255,255,255,.04);
    align-items: center;
    transition: background .2s;
}
.sim-diff-row:last-child { border-bottom: none; }
.sim-diff-row:hover { background: rgba(255,255,255,.02); }
.sim-diff-factor-name {
    font-family: 'Rajdhani', sans-serif; font-size: .85rem;
    color: #8888aa; letter-spacing: .04em;
}
.sim-diff-val {
    font-family: 'Orbitron', monospace; font-size: .7rem; font-weight: 700; text-align: center;
}
.sim-diff-bar-cell { padding: 0 8px; }
.sim-diff-mini-bar { height: 4px; border-radius: 2px; transition: width .6s ease; }

/* Consensus box */
.sim-consensus-box {
    background: linear-gradient(135deg, #0d0d20 0%, #0a0a18 100%);
    border: 1px solid rgba(255,255,255,.08);
    border-radius: 4px; padding: 28px;
    display: flex; align-items: center; gap: 32px;
    animation: simFadeIn .4s ease .3s both;
}
.sim-consensus-left { flex-shrink: 0; text-align: center; }
.sim-consensus-num {
    font-family: 'Orbitron', monospace; font-size: 3.8rem; font-weight: 900;
    color: #fff; line-height: 1; letter-spacing: -.04em;
    text-shadow: 0 0 40px rgba(255,255,255,.15);
}
.sim-consensus-lbl {
    font-family: 'Orbitron', monospace; font-size: .58rem;
    letter-spacing: .2em; color: #444466; text-transform: uppercase; margin-top: 4px;
}
.sim-consensus-right { flex: 1; }
.sim-consensus-title {
    font-family: 'Orbitron', monospace; font-size: .7rem;
    font-weight: 900; letter-spacing: .12em; color: #e8002d;
    margin-bottom: 8px; text-transform: uppercase;
}
.sim-consensus-text {
    font-family: 'Rajdhani', sans-serif; font-size: .92rem;
    color: #8888aa; line-height: 1.6; letter-spacing: .03em;
}
.sim-consensus-text b { color: #d0d0ff; }
.sim-agreement-pills { display: flex; gap: 6px; margin-top: 12px; flex-wrap: wrap; }
.sim-agree-pill {
    padding: 4px 12px; border-radius: 20px;
    font-family: 'Orbitron', monospace; font-size: .55rem; letter-spacing: .08em;
    border: 1px solid rgba(255,255,255,.08); color: rgba(255,255,255,.4);
}
.sim-agree-pill.match { border-color: rgba(100,255,180,.3); color: #64ffb4; background: rgba(100,255,180,.05); }
.sim-agree-pill.diff  { border-color: rgba(255,100,100,.3); color: #ff9999; background: rgba(255,100,100,.05); }

/* ── HISTORY ─────────────────────────────────────────── */
.sim-history-zone {
    border-top: 1px solid rgba(255,255,255,.05);
    padding: 36px 64px 0;
}
.sim-history-head {
    font-family: 'Orbitron', monospace; font-size: .6rem;
    letter-spacing: .28em; text-transform: uppercase;
    color: #333355; margin-bottom: 16px; display: flex; align-items: center; gap: 12px;
}
.sim-history-head::after { content: ''; flex: 1; height: 1px; background: rgba(255,255,255,.05); }
.sim-history-grid { display: flex; flex-direction: column; gap: 6px; }
.sim-history-row {
    display: grid; grid-template-columns: 1fr 1fr 1fr 80px 80px;
    align-items: center; gap: 12px; padding: 11px 16px;
    background: rgba(255,255,255,.02); border: 1px solid rgba(255,255,255,.04);
    border-radius: 3px; transition: background .2s; cursor: default;
    animation: simFadeIn .3s ease both;
}
.sim-history-row:hover { background: rgba(255,255,255,.04); }
.sim-history-driver { font-family: 'Rajdhani', sans-serif; font-weight: 700; color: #d0d0ff; font-size: .9rem; }
.sim-history-team   { font-family: 'Rajdhani', sans-serif; color: #555577; font-size: .82rem; }
.sim-history-circuit{ font-family: 'Rajdhani', sans-serif; color: #555577; font-size: .82rem; }
.sim-history-pos    { font-family: 'Orbitron', monospace; font-size: .85rem; font-weight: 900; color: #e8002d; text-align: right; }
.sim-history-models { font-family: 'Rajdhani', sans-serif; font-size: .72rem; color: #333355; text-align: right; }

/* ── RESPONSIVE ──────────────────────────────────────── */
@media (max-width: 1100px) {
    .sim-shell { grid-template-columns: 300px 1fr; }
    .sim-output { grid-template-columns: 180px 1fr; }
    .sim-pos-number { font-size: 4rem; }
}
@media (max-width: 860px) {
    .sim-shell { grid-template-columns: 1fr; }
    .sim-panel { position: static; max-height: none; }
    .sim-hero { padding: 40px 24px; }
    .sim-stage { padding: 24px 20px; }
    .sim-history-zone { padding: 24px 20px 0; }
    .sim-output { grid-template-columns: 1fr; }
    .sim-factors-panel { grid-column: 1; grid-row: auto; }
    .sim-pos-hero { flex-direction: row; justify-content: flex-start; gap: 20px; }
    .sim-pos-number { font-size: 3.5rem; }
    .sim-factor-item { grid-template-columns: 110px 1fr 36px; }
    .sim-history-row { grid-template-columns: 1fr 1fr 60px; }
    .sim-history-team, .sim-history-models { display: none; }
}
    `;
    document.head.appendChild(s);
})();


// ══════════════════════════════════════════════════════════════════════════════
// CONSTANTS & HELPERS
// ══════════════════════════════════════════════════════════════════════════════

const SIM_TEAM_COLORS = {
    'McLaren':'#FF8000','Ferrari':'#E8002D','Red Bull':'#3671C6',
    'Mercedes':'#00D2BE','Aston Martin':'#006F62','Alpine':'#0090FF',
    'Williams':'#005AFF','Racing Bulls':'#1434CB','Haas':'#B6BABD','Sauber':'#00E701',
};

const DRIVERS_LIST = [
    'Max Verstappen','Lando Norris','Charles Leclerc','Lewis Hamilton',
    'Oscar Piastri','Carlos Sainz','George Russell','Fernando Alonso',
    'Sergio Pérez','Lance Stroll','Nico Hülkenberg','Esteban Ocon',
    'Pierre Gasly','Yuki Tsunoda','Alexander Albon','Andrea Kimi Antonelli',
    'Liam Lawson','Isack Hadjar','Jack Doohan','Gabriel Bortoleto','Valtteri Bottas',
];

const TEAMS_LIST = [
    'McLaren','Ferrari','Red Bull','Mercedes','Aston Martin',
    'Alpine','Williams','Racing Bulls','Haas','Sauber',
];

const CIRCUITS_LIST = [
    'Bahrain','Saudi Arabia','Australia','Japan','China','Miami',
    'Emilia Romagna','Monaco','Canada','Spain','Austria','Great Britain',
    'Hungary','Belgium','Netherlands','Italy','Azerbaijan','Singapore',
    'United States','Mexico City','São Paulo','Las Vegas','Qatar','Abu Dhabi',
];

const MODELS_META = {
    nn:  { key:'nn',  label:'Neural Network',     short:'NN',  color:'#00d2be', rgb:'0,210,190',  acc:91.4,
           desc:'Deep learning with 4 hidden layers. Detects complex non-linear patterns between driver skill, team pace, and circuit DNA.' },
    rf:  { key:'rf',  label:'Random Forest',      short:'RF',  color:'#ff8000', rgb:'255,128,0',  acc:88.7,
           desc:'Ensemble of 200 decision trees. Strong on historical race patterns and categorical features. Best for mid-season baseline.' },
    xgb: { key:'xgb', label:'Gradient Boosting',  short:'XGB', color:'#ffd700', rgb:'255,215,0',  acc:89.9,
           desc:'XGBoost-style sequential boosting. Corrects systematic errors. Best for qualifying-to-race conversion and tyre strategy.' },
};

function ordSuffix(n) {
    const v = n % 100;
    return ['th','st','nd','rd'][(v-20)%10] || ['th','st','nd','rd'][v] || 'th';
}
function posVerdict(p) {
    if (p === 1) return 'RACE WINNER';
    if (p <= 3)  return 'PODIUM';
    if (p <= 5)  return 'TOP 5';
    if (p <= 10) return 'POINTS';
    return 'OUTSIDE PTS';
}
function hashStr(str) {
    let h = 0x811c9dc5;
    for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 0x01000193);
    return Math.abs(h);
}

// ══════════════════════════════════════════════════════════════════════════════
// SIMULATOR PAGE CLASS
// ══════════════════════════════════════════════════════════════════════════════
class SimulatorPage {
    constructor() {
        this.initialized   = false;
        this.history       = [];
        this.activeModels  = { nn: true, rf: true, xgb: true };
        this.weather       = 'dry';
        this.lastResults   = null;
        this.activeTab     = 'nn';    // which model tab is showing
    }

    onShow() {
        if (!this.initialized) { this.build(); this.initialized = true; }
    }

    // ── Build the whole page ────────────────────────────────────────────────
    build() {
        const sec = document.getElementById('simulator');
        if (!sec) return;
        sec.innerHTML = this._heroHTML() + this._shellHTML() + this._historyHTML();
        this._bindAll();
    }

    // ── Hero ────────────────────────────────────────────────────────────────
    _heroHTML() {
        const pills = Object.values(MODELS_META).map(m => `
            <div class="sim-model-pill" style="--pc:${m.color}">
                <div class="sim-pill-dot" style="background:${m.color}"></div>
                ${m.short} · ${m.label}
                <span class="sim-pill-acc">${m.acc}%</span>
            </div>`).join('');

        return `
        <div class="sim-hero">
            <div class="sim-hero-bg-grid"></div>
            <div class="sim-hero-glow"></div>
            <div class="sim-hero-content">
                <div class="sim-hero-eyebrow">AI Race Prediction Engine</div>
                <h2 class="sim-hero-title">
                    WHAT <em>IF</em><br>
                    <span class="dim">SIMULATOR</span>
                </h2>
                <p class="sim-hero-sub">
                    Drop any driver into any team at any circuit. Three independent machine learning models analyse 40+ performance features and predict race position.
                </p>
                <div class="sim-model-pills">${pills}</div>
            </div>
        </div>`;
    }

    // ── Shell (config + stage) ──────────────────────────────────────────────
    _shellHTML() {
        return `
        <div class="sim-shell">
            ${this._configHTML()}
            <div class="sim-stage" id="sim-stage">
                ${this._emptyHTML()}
            </div>
        </div>`;
    }

    // ── Config panel ────────────────────────────────────────────────────────
    _configHTML() {
        const driverOpts   = DRIVERS_LIST.map(d => `<option value="${d}">${d}</option>`).join('');
        const teamOpts     = TEAMS_LIST.map(t => `<option value="${t}">${t}</option>`).join('');
        const circuitOpts  = CIRCUITS_LIST.map(c => `<option value="${c}">${c}</option>`).join('');

        const modelCards = Object.values(MODELS_META).map(m => `
            <div class="sim-model-card on" data-model="${m.key}"
                 style="--mc:${m.color};--mcr:${m.rgb}">
                <div class="sim-model-card-left">
                    <div class="sim-model-chip">${m.short}</div>
                    <div>
                        <div class="sim-model-card-name">${m.label}</div>
                        <div class="sim-model-card-acc">${m.acc}% accuracy</div>
                    </div>
                </div>
                <div class="sim-pill-toggle"></div>
            </div>`).join('');

        return `
        <div class="sim-panel">
            <div>
                <div class="sim-section-head">Scenario Setup</div>

                <div class="sim-field" style="margin-bottom:14px">
                    <div class="sim-field-label">Driver</div>
                    <div class="sim-select-wrap">
                        <select class="sim-select" id="sim-driver">
                            <option value="">Select driver…</option>
                            ${driverOpts}
                        </select>
                    </div>
                </div>

                <div class="sim-field" style="margin-bottom:14px">
                    <div class="sim-field-label">Team</div>
                    <div class="sim-select-wrap">
                        <select class="sim-select" id="sim-team">
                            <option value="">Select team…</option>
                            ${teamOpts}
                        </select>
                    </div>
                </div>

                <div class="sim-field" style="margin-bottom:24px">
                    <div class="sim-field-label">Circuit</div>
                    <div class="sim-select-wrap">
                        <select class="sim-select" id="sim-circuit">
                            <option value="">Select circuit…</option>
                            ${circuitOpts}
                        </select>
                    </div>
                </div>

                <div class="sim-field" style="margin-bottom:24px">
                    <div class="sim-field-label">Weather</div>
                    <div class="sim-weather-grid">
                        <button class="sim-wx-btn active" data-wx="dry"
                                style="--wxc:#e8002d;--wxcr:232,0,45">
                            <span class="sim-wx-icon">☀️</span>Dry
                        </button>
                        <button class="sim-wx-btn" data-wx="wet"
                                style="--wxc:#0090ff;--wxcr:0,144,255">
                            <span class="sim-wx-icon">🌧️</span>Wet
                        </button>
                        <button class="sim-wx-btn" data-wx="mixed"
                                style="--wxc:#ffd700;--wxcr:255,215,0">
                            <span class="sim-wx-icon">⛅</span>Mixed
                        </button>
                    </div>
                </div>

                <div class="sim-field" style="margin-bottom:28px">
                    <div class="sim-field-label">Active Models</div>
                    <div class="sim-model-cards">${modelCards}</div>
                </div>
            </div>

            <button class="sim-run" id="sim-run-btn">▶ RUN SIMULATION</button>
        </div>`;
    }

    // ── Empty state ─────────────────────────────────────────────────────────
    _emptyHTML() {
        return `
        <div class="sim-empty">
            <div class="sim-empty-deco">ML</div>
            <div class="sim-empty-text">
                Select a driver, team and circuit, then run the simulation to see predictions from 3 independent AI models
            </div>
        </div>`;
    }

    // ── History zone ────────────────────────────────────────────────────────
    _historyHTML() {
        return `
        <div class="sim-history-zone">
            <div class="sim-history-head">Recent Simulations</div>
            <div class="sim-history-grid" id="sim-history-grid">
                <div style="font-family:'Rajdhani',sans-serif;color:#222240;font-size:.85rem;letter-spacing:.08em;padding:8px 0">
                    No simulations run yet.
                </div>
            </div>
        </div>`;
    }

    // ── Bind all events ─────────────────────────────────────────────────────
    _bindAll() {
        // Weather
        document.querySelectorAll('.sim-wx-btn').forEach(b => {
            b.addEventListener('click', () => {
                document.querySelectorAll('.sim-wx-btn').forEach(x => x.classList.remove('active'));
                b.classList.add('active');
                this.weather = b.dataset.wx;
            });
        });

        // Model toggles
        document.querySelectorAll('.sim-model-card').forEach(card => {
            card.addEventListener('click', () => {
                const m = card.dataset.model;
                this.activeModels[m] = !this.activeModels[m];
                card.classList.toggle('on', this.activeModels[m]);
            });
        });

        // Run
        document.getElementById('sim-run-btn')?.addEventListener('click', () => this._run());
    }

    // ── Run simulation ──────────────────────────────────────────────────────
    async _run() {
        const driver  = document.getElementById('sim-driver')?.value;
        const team    = document.getElementById('sim-team')?.value;
        const circuit = document.getElementById('sim-circuit')?.value;

        if (!driver || !team || !circuit) {
            this._flashError('Select a driver, team and circuit first.');
            return;
        }
        const activeKeys = Object.keys(this.activeModels).filter(k => this.activeModels[k]);
        if (!activeKeys.length) {
            this._flashError('Enable at least one model.');
            return;
        }

        const btn = document.getElementById('sim-run-btn');
        if (btn) { btn.disabled = true; btn.classList.add('spinning'); btn.textContent = '⏳ SIMULATING…'; }

        this._showLoading(driver, team, circuit);

        await new Promise(r => setTimeout(r, 1900));

        // Run models
        const results = [];
        const modelMap = {
            nn:  window.NeuralNetworkModel,
            rf:  window.RandomForestModel,
            xgb: window.GradientBoostingModel,
        };
        for (const key of activeKeys) {
            const model = modelMap[key];
            if (!model) continue;
            const res = model.predict(driver, team, circuit, this.weather);
            if (res) results.push({ ...res, modelKey: key, meta: MODELS_META[key] });
        }

        if (!results.length) {
            this._flashError('No model results. Ensure ML model files are loaded in index.html.');
            if (btn) { btn.disabled = false; btn.classList.remove('spinning'); btn.textContent = '▶ RUN SIMULATION'; }
            return;
        }

        this.lastResults = { driver, team, circuit, weather: this.weather, results };
        this.activeTab   = results[0].modelKey;

        this._showResults(driver, team, circuit, results);
        this._addHistory(driver, team, circuit, results);

        if (btn) { btn.disabled = false; btn.classList.remove('spinning'); btn.textContent = '▶ RUN SIMULATION'; }
    }

    // ── Loading state ────────────────────────────────────────────────────────
    _showLoading(driver, team, circuit) {
        const activeKeys = Object.keys(this.activeModels).filter(k => this.activeModels[k]);
        const dots = activeKeys.map(k => {
            const m = MODELS_META[k];
            return `
            <div class="sim-loading-model" style="animation-delay:${activeKeys.indexOf(k)*0.3}s">
                <div class="sim-loading-model-dot" style="background:${m.color}"></div>
                <div class="sim-loading-model-name">${m.short}</div>
            </div>`;
        }).join('');

        document.getElementById('sim-stage').innerHTML = `
        <div class="sim-loading">
            <div class="sim-loading-scenario">
                ${driver}<br>${team} · ${circuit}<br>${this.weather.toUpperCase()} CONDITIONS
            </div>
            <div class="sim-loading-bar-wrap">
                <div class="sim-loading-bar"></div>
            </div>
            <div class="sim-loading-models">${dots}</div>
        </div>`;
    }

    _flashError(msg) {
        const stage = document.getElementById('sim-stage');
        if (!stage) return;
        stage.innerHTML = `
        <div class="sim-empty">
            <div class="sim-empty-deco" style="color:#e8002d;opacity:.3">!</div>
            <div class="sim-empty-text" style="color:#e8002d">${msg}</div>
        </div>`;
    }

    // ── Show results ─────────────────────────────────────────────────────────
    _showResults(driver, team, circuit, results) {
        const stage = document.getElementById('sim-stage');
        if (!stage) return;

        // Build tabs
        const tabs = results.map(r => `
            <div class="sim-tab ${r.modelKey === this.activeTab ? 'active' : ''}"
                 data-tab="${r.modelKey}"
                 style="--tc:${r.meta.color}">
                <div class="sim-tab-dot" style="background:${r.meta.color}"></div>
                ${r.meta.label}
            </div>`).join('');

        const compareTab = results.length > 1 ? `
            <div class="sim-tab ${this.activeTab === 'compare' ? 'active' : ''}"
                 data-tab="compare" style="--tc:#ffffff66">
                ⚖ Compare
            </div>` : '';

        // Build each model tab panel
        const modelPanels = results.map(r => `
            <div class="sim-tab-panel ${r.modelKey === this.activeTab ? 'active' : ''}"
                 data-panel="${r.modelKey}">
                ${this._modelOutputHTML(r, driver)}
            </div>`).join('');

        // Compare panel
        const comparePanel = results.length > 1 ? `
            <div class="sim-tab-panel ${this.activeTab === 'compare' ? 'active' : ''}"
                 data-panel="compare">
                ${this._compareHTML(results, driver)}
            </div>` : '';

        // Scenario crumbs
        const crumbs = `
        <div class="sim-crumb">
            <span class="sim-crumb-chip hero">${driver}</span>
            <span class="sim-crumb-arrow">IN</span>
            <span class="sim-crumb-chip">${team}</span>
            <span class="sim-crumb-arrow">AT</span>
            <span class="sim-crumb-chip">${circuit}</span>
            <span class="sim-crumb-chip">${this.weather.toUpperCase()}</span>
        </div>`;

        stage.innerHTML = `
        ${crumbs}
        <div class="sim-tabs">${tabs}${compareTab}</div>
        <div class="sim-tab-panels" id="sim-tab-panels">
            ${modelPanels}${comparePanel}
        </div>`;

        // Bind tabs
        stage.querySelectorAll('.sim-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                stage.querySelectorAll('.sim-tab').forEach(t => t.classList.remove('active'));
                stage.querySelectorAll('.sim-tab-panel').forEach(p => p.classList.remove('active'));
                tab.classList.add('active');
                const key = tab.dataset.tab;
                stage.querySelector(`[data-panel="${key}"]`)?.classList.add('active');
                this.activeTab = key;
            });
        });

        // Animate factor fills after render
        requestAnimationFrame(() => {
            stage.querySelectorAll('.sim-factor-fill[data-w]').forEach(el => {
                el.style.width = el.dataset.w + '%';
            });
            stage.querySelectorAll('.sim-acc-bar-fill[data-w]').forEach(el => {
                el.style.width = el.dataset.w + '%';
            });
            stage.querySelectorAll('.sim-conf-fill[data-offset]').forEach(el => {
                el.style.strokeDashoffset = el.dataset.offset;
            });
            stage.querySelectorAll('.sim-diff-mini-bar[data-w]').forEach(el => {
                el.style.width = el.dataset.w + '%';
            });
        });
    }

    // ── Single model output HTML ─────────────────────────────────────────────
    _modelOutputHTML(r, driver) {
        const m      = r.meta;
        const suffix = ordSuffix(r.position);

        // Confidence ring
        const R = 28, circ = 2 * Math.PI * R;
        const filled  = circ * (r.confidence / 100);
        const initOff = circ;               // starts at 0% filled
        const finalOff = circ - filled;     // transitions to filled %

        // Factors
        const maxFac = Math.max(...Object.values(r.factors));
        const factorRows = Object.entries(r.factors).map(([name, val]) => {
            const pct = Math.round((val / 100) * 100);
            return `
            <div class="sim-factor-item">
                <div class="sim-factor-name">${name}</div>
                <div class="sim-factor-track">
                    <div class="sim-factor-fill" style="width:0%;--mc:${m.color}" data-w="${pct}"></div>
                </div>
                <div class="sim-factor-val">${val}</div>
            </div>`;
        }).join('');

        // Top 5
        const podiumRows = r.top5.map((entry, i) => {
            const isTarget = entry.driver === driver;
            const rankCls  = i === 0 ? 'r1' : i === 1 ? 'r2' : i === 2 ? 'r3' : 'rx';
            const teamColor = SIM_TEAM_COLORS[entry.team] || '#555';
            return `
            <div class="sim-podium-entry ${isTarget ? 'target' : ''}" style="--mc:${m.color};--mcr:${m.rgb}">
                <div class="sim-podium-rank ${rankCls}">${i+1}</div>
                <div class="sim-podium-team-bar" style="background:${teamColor}"></div>
                <div>
                    <div class="sim-podium-name">${entry.driver}</div>
                    <div class="sim-podium-team-name">${entry.team}</div>
                </div>
                <div class="sim-podium-score">${entry.score} pts</div>
            </div>`;
        }).join('');

        return `
        <div class="sim-output" style="--mc:${m.color};--mcr:${m.rgb}">

            <div class="sim-pos-hero">
                <div class="sim-pos-number">
                    P${r.position}<sup class="sim-pos-suffix">${suffix}</sup>
                </div>
                <div class="sim-pos-verdict">${posVerdict(r.position)}</div>
                <div class="sim-pos-label">${r.position} of ${r.totalDrivers} drivers</div>
                <div class="sim-conf-ring">
                    <svg class="sim-conf-svg" viewBox="0 0 64 64">
                        <circle class="sim-conf-track" cx="32" cy="32" r="${R}"/>
                        <circle class="sim-conf-fill" cx="32" cy="32" r="${R}"
                            stroke-dasharray="${circ}"
                            stroke-dashoffset="${initOff}"
                            data-offset="${finalOff}"
                            style="stroke:${m.color}"/>
                    </svg>
                    <div class="sim-conf-pct">${r.confidence}%</div>
                </div>
                ${r.isWet ? `<div class="sim-pos-label" style="color:${m.color}">🌧 WET RACE</div>` : ''}
            </div>

            <div class="sim-model-info">
                <div class="sim-model-info-name">${m.label}</div>
                <div class="sim-model-info-desc">${m.desc}</div>
                <div class="sim-model-info-acc">
                    <div class="sim-acc-bar-bg">
                        <div class="sim-acc-bar-fill" style="width:0%" data-w="${m.acc}"></div>
                    </div>
                    <div class="sim-acc-num">${m.acc}%</div>
                </div>
            </div>

            <div class="sim-factors-panel">
                <div class="sim-factors-block">
                    <div class="sim-factors-block-title">Performance Factors</div>
                    <div class="sim-factor-list">${factorRows}</div>
                </div>

                <div class="sim-factors-block">
                    <div class="sim-factors-block-title">Predicted Race Order — Top 5</div>
                    <div class="sim-podium-list">${podiumRows}</div>
                </div>
            </div>

        </div>`;
    }

    // ── Compare panel HTML ───────────────────────────────────────────────────
    _compareHTML(results, driver) {
        const avgPos = Math.round(results.reduce((s, r) => s + r.position, 0) / results.length);
        const allSame = results.every(r => r.position === results[0].position);
        const spread  = Math.max(...results.map(r => r.position)) - Math.min(...results.map(r => r.position));

        // Model position cards
        const cards = results.map(r => {
            const suffix = ordSuffix(r.position);
            return `
            <div class="sim-compare-card" style="--mc:${r.meta.color};--mcr:${r.meta.rgb}">
                <div class="sim-compare-model-chip">${r.meta.short} · ${r.meta.label}</div>
                <div class="sim-compare-pos">
                    P${r.position}<sup class="sim-compare-pos-suffix">${suffix}</sup>
                </div>
                <div class="sim-compare-verdict">${posVerdict(r.position)}</div>
                <div class="sim-compare-conf">Confidence: <span>${r.confidence}%</span></div>
            </div>`;
        }).join('');

        // Factor comparison table
        // Collect all factor names across models
        const allFactorNames = [...new Set(results.flatMap(r => Object.keys(r.factors)))];
        const colTemplate = `grid-template-columns: 160px ${results.map(() => '1fr 80px').join(' ')}`;

        const headerCells = results.flatMap(r => [
            `<div style="font-size:.56rem;color:${r.meta.color};text-align:center;grid-column:span 2">${r.meta.short}</div>`
        ]).join('');

        const factorRows = allFactorNames.map(name => {
            const vals = results.map(r => r.factors[name] || 0);
            const max  = Math.max(...vals);
            const cells = results.map((r, i) => {
                const val = r.factors[name] || 0;
                const pct = Math.round((val / 100) * 100);
                const isMax = val === max;
                return `
                <div class="sim-diff-bar-cell">
                    <div class="sim-diff-mini-bar" style="width:0%;background:${r.meta.color};opacity:${isMax?1:.45}" data-w="${pct}"></div>
                </div>
                <div class="sim-diff-val" style="color:${isMax ? r.meta.color : '#444466'}">${val}</div>`;
            }).join('');

            return `
            <div class="sim-diff-row" style="${colTemplate}">
                <div class="sim-diff-factor-name">${name}</div>
                ${cells}
            </div>`;
        }).join('');

        // Agreement pills
        const agreePills = results.map(r => {
            const same = r.position === avgPos;
            return `<div class="sim-agree-pill ${same ? 'match' : 'diff'}">${r.meta.short}: P${r.position}</div>`;
        }).join('');

        const consensusText = allSame
            ? `All models unanimously predict <b>P${avgPos}</b> for <b>${driver}</b> in this scenario.`
            : `Models differ by ${spread} position${spread>1?'s':''}. The consensus prediction is <b>P${avgPos}</b> — use the individual tabs to understand each model's reasoning.`;

        return `
        <div class="sim-compare-grid">${cards}</div>

        <div class="sim-diff-table" style="margin-bottom:20px">
            <div class="sim-diff-table-head" style="${colTemplate}">
                <div>Factor</div>
                ${headerCells}
            </div>
            ${factorRows}
        </div>

        <div class="sim-consensus-box">
            <div class="sim-consensus-left">
                <div class="sim-consensus-num">P${avgPos}</div>
                <div class="sim-consensus-lbl">Consensus</div>
            </div>
            <div class="sim-consensus-right">
                <div class="sim-consensus-title">Model Consensus</div>
                <div class="sim-consensus-text">${consensusText}</div>
                <div class="sim-agreement-pills">${agreePills}</div>
            </div>
        </div>`;
    }

    // ── History ──────────────────────────────────────────────────────────────
    _addHistory(driver, team, circuit, results) {
        const avgPos = Math.round(results.reduce((s, r) => s + r.position, 0) / results.length);
        const modelStr = results.map(r => `${r.meta.short}:P${r.position}`).join(' · ');
        this.history.unshift({ driver, team, circuit, pos: avgPos, models: modelStr });
        if (this.history.length > 8) this.history.pop();

        const grid = document.getElementById('sim-history-grid');
        if (!grid) return;
        grid.innerHTML = this.history.map((h, i) => `
            <div class="sim-history-row" style="animation-delay:${i*0.04}s">
                <div class="sim-history-driver">${h.driver}</div>
                <div class="sim-history-team">${h.team}</div>
                <div class="sim-history-circuit">${h.circuit}</div>
                <div class="sim-history-pos">${ordSuffix(h.pos) === 'st' ? '🥇' : ordSuffix(h.pos) === 'nd' ? '🥈' : ordSuffix(h.pos) === 'rd' ? '🥉' : ''} P${h.pos}</div>
                <div class="sim-history-models">${h.models}</div>
            </div>`).join('');
    }
}