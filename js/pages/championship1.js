/**
 * F1 Championship Page — pages/championship.js
 * Self-contained: injects its own CSS.
 * Reads from window.f1Championships
 */

// ── Inject CSS ────────────────────────────────────────────────────────────────
(function injectChampCSS() {
    if (document.getElementById('champ-injected-css')) return;
    const s = document.createElement('style');
    s.id = 'champ-injected-css';
    s.textContent = `

    /* ══ PAGE WRAPPER ══════════════════════════════════ */
    #championship { padding-bottom: 80px; }

    /* ══ VIDEO HEADER ══════════════════════════════════ */
    .champ-video-header {
        position: relative;
        width: 100%;
        height: 260px;
        overflow: hidden;
        margin-top: -70px;
        padding-top: 70px;
        flex-shrink: 0;
    }
    .champ-video-header .champ-vid {
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center 35%;
        display: block;
    }
    .champ-video-header .champ-vid-overlay {
        position: absolute;
        inset: 0;
        background: linear-gradient(
            180deg,
            rgba(10,10,18,0.2) 0%,
            rgba(10,10,18,0.65) 55%,
            rgba(10,10,18,1)    100%
        );
    }
    /* Floating season label on the video */
    .champ-video-label {
        position: absolute;
        bottom: 28px;
        left: 60px;
        z-index: 2;
        pointer-events: none;
    }
    .champ-video-label-season {
        font-family: 'Orbitron', monospace;
        font-size: 0.6rem;
        letter-spacing: 0.5em;
        color: #e8002d;
        text-transform: uppercase;
        display: block;
        margin-bottom: 6px;
    }
    .champ-video-label-title {
        font-family: 'Orbitron', monospace;
        font-size: clamp(1.8rem, 4vw, 3rem);
        font-weight: 900;
        color: #fff;
        line-height: 1;
        text-shadow: 0 2px 20px rgba(0,0,0,0.8);
        letter-spacing: -0.01em;
    }
    .champ-video-label-title span { color: #e8002d; }
    .champ-video-label-sub {
        font-family: 'Rajdhani', sans-serif;
        font-size: 0.95rem;
        color: rgba(255,255,255,0.5);
        letter-spacing: 0.1em;
        text-transform: uppercase;
        margin-top: 6px;
    }
    @media (max-width: 900px) {
        .champ-video-header { height: 260px; }
        .champ-video-label  { left: 24px; bottom: 20px; }
        .champ-video-label-title { font-size: 1.6rem; }
    }
    @media (max-width: 600px) {
        .champ-video-header { height: 200px; }
    }

    /* ══ HERO CHAMPION BANNER ══════════════════════════ */
    .champ-hero {
        position: relative; overflow: hidden;
        background: #0a0a12;
        border-bottom: 1px solid rgba(255,255,255,.06);
        padding: 56px 60px 48px;
        display: flex; align-items: center; gap: 40px;
    }
    .champ-hero::before {
        content: '';
        position: absolute; inset: 0;
        background: radial-gradient(ellipse 70% 100% at 80% 50%,
            rgba(232,0,45,.08) 0%, transparent 70%);
        pointer-events: none;
    }
    .champ-hero-left { flex: 1; z-index: 1; }
    .champ-hero-season-label {
        font-family: 'Orbitron', monospace;
        font-size: .6rem; letter-spacing: .5em; color: #e8002d;
        text-transform: uppercase; margin-bottom: 14px; display: block;
    }
    .champ-hero-title {
        font-family: 'Orbitron', monospace;
        font-size: clamp(1.6rem, 4vw, 3.2rem);
        font-weight: 900; color: #fff; line-height: 1.1;
        margin-bottom: 8px; letter-spacing: -.01em;
    }
    .champ-hero-title span { color: #e8002d; }
    .champ-hero-subtitle {
        font-family: 'Rajdhani', sans-serif;
        font-size: 1rem; color: #8888aa;
        letter-spacing: .08em; text-transform: uppercase;
    }
    .champ-hero-badges {
        display: flex; gap: 12px; margin-top: 28px; flex-wrap: wrap;
    }
    .champ-badge {
        display: flex; align-items: center; gap: 8px;
        padding: 10px 18px;
        background: rgba(255,255,255,.04);
        border: 1px solid rgba(255,255,255,.1);
        border-radius: 4px;
        font-family: 'Rajdhani', sans-serif;
    }
    .champ-badge-label {
        font-size: .6rem; letter-spacing: .18em;
        text-transform: uppercase; color: #555570;
    }
    .champ-badge-value {
        font-size: .95rem; font-weight: 700;
        color: #f0f0ff; letter-spacing: .04em;
    }
    .champ-badge-icon { font-size: 1rem; color: #e8002d; }
    .champ-hero-right {
        position: relative; z-index: 1;
        display: flex; flex-direction: column;
        align-items: flex-end; gap: 6px; flex-shrink: 0;
    }
    .champ-hero-num {
        font-family: 'Orbitron', monospace;
        font-size: clamp(5rem, 12vw, 9rem);
        font-weight: 900; line-height: 1;
        color: rgba(232,0,45,.12);
        letter-spacing: -.04em; user-select: none;
    }

    /* ══ CONTROLS ════════════════════════════════════════ */
    .championship-controls {
        display: flex; align-items: center;
        justify-content: space-between;
        padding: 32px 60px; flex-wrap: wrap; gap: 16px;
    }
    .season-selector { display: flex; gap: 4px; flex-wrap: wrap; }
    .season-btn {
        padding: 10px 22px;
        background: rgba(255,255,255,.04);
        border: 1px solid rgba(255,255,255,.08);
        border-radius: 4px; cursor: pointer;
        font-family: 'Orbitron', monospace;
        font-size: .8rem; font-weight: 700;
        color: #8888aa; transition: all .25s;
        letter-spacing: .04em;
    }
    .season-btn:hover { color: #fff; border-color: rgba(255,255,255,.2); }
    .season-btn.active {
        background: #e8002d; border-color: #e8002d;
        color: #fff; box-shadow: 0 0 20px rgba(232,0,45,.35);
    }
    .view-toggle { display: flex; gap: 4px; }
    .view-btn {
        display: flex; align-items: center; gap: 8px;
        padding: 10px 20px;
        background: rgba(255,255,255,.04);
        border: 1px solid rgba(255,255,255,.08);
        border-radius: 4px; cursor: pointer;
        font-family: 'Rajdhani', sans-serif;
        font-size: .9rem; font-weight: 600;
        color: #8888aa; letter-spacing: .06em;
        text-transform: uppercase; transition: all .25s;
    }
    .view-btn:hover { color: #fff; border-color: rgba(255,255,255,.2); }
    .view-btn.active {
        background: rgba(232,0,45,.12);
        border-color: #e8002d; color: #fff;
    }

    /* ══ STANDINGS TABLE ═════════════════════════════════ */
    .championship-table-container {
        margin: 0 60px 40px;
        border: 1px solid rgba(255,255,255,.07);
        border-radius: 6px; overflow: hidden;
    }
    .championship-table {
        width: 100%; border-collapse: collapse;
        font-family: 'Rajdhani', sans-serif;
    }
    .championship-table thead tr {
        background: rgba(255,255,255,.04);
        border-bottom: 1px solid rgba(255,255,255,.08);
    }
    .championship-table th {
        padding: 14px 20px; text-align: left;
        font-size: .65rem; letter-spacing: .2em;
        text-transform: uppercase; color: #555570;
        font-weight: 600; white-space: nowrap;
    }
    .championship-table th:first-child { width: 60px; text-align: center; }
    .championship-table th:last-child  { text-align: right; }
    .championship-table tbody tr {
        border-bottom: 1px solid rgba(255,255,255,.04);
        transition: background .2s;
    }
    .championship-table tbody tr:hover { background: rgba(255,255,255,.03); }
    .championship-table tbody tr:last-child { border-bottom: none; }
    .championship-table tbody tr.pos-1 {
        background: rgba(232,0,45,.05);
        border-left: 3px solid #e8002d;
    }
    .championship-table tbody tr.pos-2 { border-left: 3px solid #C0C0C0; }
    .championship-table tbody tr.pos-3 { border-left: 3px solid #CD7F32; }
    .championship-table tbody tr:not(.pos-1):not(.pos-2):not(.pos-3) {
        border-left: 3px solid transparent;
    }
    .championship-table td { padding: 16px 20px; vertical-align: middle; }
    .ct-pos {
        text-align: center; font-family: 'Orbitron', monospace;
        font-size: .85rem; font-weight: 900;
    }
    .ct-pos.gold   { color: #ffd700; }
    .ct-pos.silver { color: #C0C0C0; }
    .ct-pos.bronze { color: #CD7F32; }
    .ct-pos.normal { color: #555570; }
    .ct-driver-cell { display: flex; align-items: center; gap: 14px; }
    .ct-flag { font-size: .9rem; width: 28px; text-align: center; flex-shrink: 0; }
    .ct-driver-name {
        font-size: 1rem; font-weight: 700; color: #f0f0ff;
        letter-spacing: .04em; line-height: 1;
    }
    .ct-team-name {
        font-size: .72rem; color: #8888aa;
        letter-spacing: .06em; text-transform: uppercase; margin-top: 2px;
    }
    .ct-team-dot {
        display: inline-block; width: 8px; height: 8px;
        border-radius: 50%; margin-right: 5px; vertical-align: middle;
    }
    .ct-wins { font-family: 'Orbitron', monospace; font-size: .85rem; font-weight: 700; color: #f0f0ff; }
    .ct-podiums { color: #8888aa; font-size: .9rem; }
    .ct-points-cell { text-align: right; }
    .ct-points { font-family: 'Orbitron', monospace; font-size: 1rem; font-weight: 900; color: #f0f0ff; }
    .ct-gap { font-size: .75rem; color: #555570; margin-top: 2px; letter-spacing: .04em; font-family: 'Orbitron', monospace; }
    .ct-points-bar-wrap { display: flex; align-items: center; gap: 10px; min-width: 120px; }
    .ct-points-bar-bg { flex: 1; height: 4px; background: rgba(255,255,255,.07); border-radius: 2px; overflow: hidden; }
    .ct-points-bar-fill { height: 100%; border-radius: 2px; transition: width .6s ease; }

    /* ══ SEASON VISUALIZATION ════════════════════════════ */
    .championship-visualization { margin: 0 60px 40px; }
    .champ-viz-header {
        display: flex; align-items: center; justify-content: space-between;
        margin-bottom: 24px; padding: 0 4px;
    }
    .champ-viz-title {
        font-family: 'Orbitron', monospace;
        font-size: .75rem; font-weight: 700;
        letter-spacing: .18em; text-transform: uppercase; color: #555570;
    }
    .champ-viz-season-tag {
        font-family: 'Orbitron', monospace;
        font-size: .7rem; color: #e8002d; letter-spacing: .12em;
    }
    .champ-podium {
        display: grid; grid-template-columns: 1fr 1.15fr 1fr;
        gap: 12px; margin-bottom: 28px; align-items: flex-end;
    }
    .champ-podium-card {
        position: relative; border-radius: 8px; overflow: hidden;
        animation: ctRowIn .5s ease both;
    }
    .champ-podium-card.p1 { animation-delay: .1s; }
    .champ-podium-card.p2 { animation-delay: .05s; }
    .champ-podium-card.p3 { animation-delay: .15s; }
    .champ-podium-img-wrap {
        position: relative; width: 100%;
        background: var(--pc-color, #111); overflow: hidden;
    }
    .champ-podium-card.p1 .champ-podium-img-wrap { height: 220px; }
    .champ-podium-card.p2 .champ-podium-img-wrap { height: 180px; }
    .champ-podium-card.p3 .champ-podium-img-wrap { height: 160px; }
    .champ-podium-img-wrap::before {
        content:''; position:absolute; inset:0; z-index:1;
        background-image: radial-gradient(circle, rgba(0,0,0,.2) 1px, transparent 1px);
        background-size: 10px 10px;
    }
    .champ-podium-driver-img {
        position: absolute; bottom: 0; right: -10px;
        height: 95%; width: auto; object-fit: contain;
        z-index: 2; filter: drop-shadow(0 4px 16px rgba(0,0,0,.5));
        transition: transform .4s ease;
    }
    .champ-podium-card:hover .champ-podium-driver-img { transform: scale(1.04) translateY(-4px); }
    .champ-podium-info {
        position: relative; z-index: 3;
        padding: 14px 16px 16px;
        background: #0f0f1e;
        border: 1px solid rgba(255,255,255,.07);
        border-top: 3px solid var(--pc-color, #e8002d);
        border-radius: 0 0 8px 8px;
    }
    .champ-podium-pos-badge {
        position: absolute; top: -18px; left: 16px;
        width: 34px; height: 34px; border-radius: 50%;
        background: var(--pc-medal, #e8002d);
        display: flex; align-items: center; justify-content: center;
        font-family: 'Orbitron', monospace;
        font-size: .8rem; font-weight: 900; color: #fff;
        box-shadow: 0 4px 12px rgba(0,0,0,.4);
    }
    .champ-podium-name {
        font-family: 'Orbitron', monospace;
        font-size: .85rem; font-weight: 900; color: #fff;
        letter-spacing: .02em; margin-bottom: 3px; margin-top: 10px;
        white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }
    .champ-podium-team {
        font-family: 'Rajdhani', sans-serif;
        font-size: .72rem; color: #8888aa;
        text-transform: uppercase; letter-spacing: .08em; margin-bottom: 12px;
    }
    .champ-podium-pts-row { display: flex; align-items: flex-end; justify-content: space-between; }
    .champ-podium-pts {
        font-family: 'Orbitron', monospace;
        font-size: 1.4rem; font-weight: 900;
        color: var(--pc-color, #e8002d); line-height: 1;
    }
    .champ-podium-pts-lbl {
        font-size: .6rem; color: #555570; letter-spacing: .12em;
        text-transform: uppercase; font-family: 'Rajdhani', sans-serif;
    }
    .champ-podium-wins { font-family: 'Orbitron', monospace; font-size: .75rem; color: #8888aa; }
    .champ-podium-wins b { color: #f0f0ff; }
    .champ-rest-grid { display: flex; flex-direction: column; gap: 8px; }
    .champ-rest-row {
        display: grid; grid-template-columns: 36px 180px 1fr 60px;
        align-items: center; gap: 14px;
        padding: 10px 14px;
        background: rgba(255,255,255,.025);
        border: 1px solid rgba(255,255,255,.05);
        border-radius: 6px; transition: background .2s;
        animation: ctRowIn .4s ease both;
    }
    .champ-rest-row:hover { background: rgba(255,255,255,.05); }
    .champ-rest-pos {
        font-family: 'Orbitron', monospace;
        font-size: .8rem; font-weight: 900; color: #555570; text-align: center;
    }
    .champ-rest-info { display: flex; align-items: center; gap: 10px; }
    .champ-rest-thumb {
        width: 36px; height: 36px; border-radius: 50%;
        object-fit: cover; object-position: top;
        border: 2px solid var(--rc-color, #555);
        flex-shrink: 0; background: #0d0d1a;
    }
    .champ-rest-thumb-fallback {
        width: 36px; height: 36px; border-radius: 50%;
        background: var(--rc-color, #333);
        display: flex; align-items: center; justify-content: center;
        font-family: 'Orbitron', monospace; font-size: .55rem;
        font-weight: 900; color: #fff; flex-shrink: 0;
        border: 2px solid rgba(255,255,255,.1);
    }
    .champ-rest-name {
        font-family: 'Rajdhani', sans-serif;
        font-size: .92rem; font-weight: 700; color: #f0f0ff;
        white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
        letter-spacing: .03em;
    }
    .champ-rest-team { font-size: .68rem; color: #555570; text-transform: uppercase; letter-spacing: .06em; margin-top: 1px; }
    .champ-rest-bar-wrap { position: relative; height: 6px; background: rgba(255,255,255,.06); border-radius: 3px; overflow: hidden; }
    .champ-rest-bar { height: 100%; border-radius: 3px; transition: width .7s cubic-bezier(.25,.46,.45,.94); }
    .champ-rest-pts { font-family: 'Orbitron', monospace; font-size: .75rem; font-weight: 700; color: #f0f0ff; text-align: right; white-space: nowrap; }

    /* ══ RESPONSIVE ══════════════════════════════════════ */
    @media (max-width: 900px) {
        .champ-hero { padding: 40px 24px; flex-direction: column; gap: 20px; }
        .champ-hero-right { display: none; }
        .championship-controls { padding: 24px 20px; }
        .championship-table-container { margin: 0 20px 32px; }
        .championship-visualization { margin: 0 20px 32px; }
        .ct-podiums { display: none; }
        .champ-podium { grid-template-columns: 1fr 1fr 1fr; }
        .champ-podium-card.p1 .champ-podium-img-wrap { height: 150px; }
        .champ-podium-card.p2 .champ-podium-img-wrap { height: 120px; }
        .champ-podium-card.p3 .champ-podium-img-wrap { height: 100px; }
        .champ-rest-row { grid-template-columns: 28px 1fr 60px; }
        .champ-rest-bar-wrap { display: none; }
    }
    @media (max-width: 600px) {
        .championship-table th:nth-child(4),
        .championship-table td:nth-child(4) { display: none; }
        .season-btn { padding: 8px 14px; font-size: .72rem; }
        .champ-podium { grid-template-columns: 1fr; }
        .champ-podium-card.p1 .champ-podium-img-wrap,
        .champ-podium-card.p2 .champ-podium-img-wrap,
        .champ-podium-card.p3 .champ-podium-img-wrap { height: 150px; }
    }
    `;
    document.head.appendChild(s);
})();


// ── Team colour map ───────────────────────────────────────────────────────────
const TEAM_COLORS = {
    'Red Bull':      '#1E0C3A',
    'Ferrari':       '#E8002D',
    'McLaren':       '#FF8000',
    'Mercedes':      '#00D2BE',
    'Aston Martin':  '#006F62',
    'Alpine':        '#0090FF',
    'Williams':      '#005AFF',
    'Racing Bulls':  '#1434CB',
    'AlphaTauri':    '#1434CB',
    'Haas':          '#B6BABD',
    'Sauber':        '#00E701',
    'Alfa Romeo':    '#900000',
    'Racing Point':  '#F596C8',
    'Renault':       '#FFF500',
    'default':       '#e8002d',
};

const FLAGS = {
    NED:'🇳🇱', GBR:'🇬🇧', MON:'🇲🇨', ESP:'🇪🇸', AUS:'🇦🇺',
    GER:'🇩🇪', MEX:'🇲🇽', CAN:'🇨🇦', FRA:'🇫🇷', FIN:'🇫🇮',
    JPN:'🇯🇵', THA:'🇹🇭', NZL:'🇳🇿', ITA:'🇮🇹', BRA:'🇧🇷',
    DEN:'🇩🇰', CHN:'🇨🇳',
};

const DRIVER_IMAGES = {
    'Max Verstappen':         'https://media.formula1.com/content/dam/fom-website/drivers/M/MAXVER01_Max_Verstappen/maxver01.png',
    'Lando Norris':           'https://media.formula1.com/content/dam/fom-website/drivers/L/LANNOR01_Lando_Norris/lannor01.png',
    'Charles Leclerc':        'https://media.formula1.com/content/dam/fom-website/drivers/C/CHALEC01_Charles_Leclerc/chalec01.png',
    'Lewis Hamilton':         'https://media.formula1.com/content/dam/fom-website/drivers/L/LEWHAM01_Lewis_Hamilton/lewham01.png',
    'Oscar Piastri':          'https://media.formula1.com/content/dam/fom-website/drivers/O/OSCPIA01_Oscar_Piastri/oscpia01.png',
    'Carlos Sainz':           'https://media.formula1.com/content/dam/fom-website/drivers/C/CARSAI01_Carlos_Sainz/carsai01.png',
    'George Russell':         'https://media.formula1.com/content/dam/fom-website/drivers/G/GEORUS01_George_Russell/georus01.png',
    'Fernando Alonso':        'https://media.formula1.com/content/dam/fom-website/drivers/F/FERALO01_Fernando_Alonso/feralo01.png',
    'Sergio Pérez':           'https://media.formula1.com/content/dam/fom-website/drivers/S/SERPER01_Sergio_Perez/serper01.png',
    'Valtteri Bottas':        'https://media.formula1.com/content/dam/fom-website/drivers/V/VALBOT01_Valtteri_Bottas/valbot01.png',
    'Lance Stroll':           'https://media.formula1.com/content/dam/fom-website/drivers/L/LANSTR01_Lance_Stroll/lanstr01.png',
    'Nico Hülkenberg':        'https://media.formula1.com/content/dam/fom-website/drivers/N/NICHUL01_Nico_Hulkenberg/nichul01.png',
    'Yuki Tsunoda':           'https://media.formula1.com/content/dam/fom-website/drivers/Y/YUKTSU01_Yuki_Tsunoda/yuktsu01.png',
    'Alexander Albon':        'https://media.formula1.com/content/dam/fom-website/drivers/A/ALEXALB01_Alexander_Albon/alexalb01.png',
    'Pierre Gasly':           'https://media.formula1.com/content/dam/fom-website/drivers/P/PIEGAS01_Pierre_Gasly/piegas01.png',
    'Esteban Ocon':           'https://media.formula1.com/content/dam/fom-website/drivers/E/ESTOCO01_Esteban_Ocon/estoco01.png',
    'Andrea Kimi Antonelli':  'https://media.formula1.com/content/dam/fom-website/drivers/A/ANDANT01_Andrea_Kimi_Antonelli/andant01.png',
    'Liam Lawson':            'https://media.formula1.com/content/dam/fom-website/drivers/L/LIALAW01_Liam_Lawson/lialaw01.png',
    'Isack Hadjar':           'https://media.formula1.com/content/dam/fom-website/drivers/I/ISAHAD01_Isack_Hadjar/isahad01.png',
    'Gabriel Bortoleto':      'https://media.formula1.com/content/dam/fom-website/drivers/G/GABBOR01_Gabriel_Bortoleto/gabbor01.png',
    'Jack Doohan':            'https://media.formula1.com/content/dam/fom-website/drivers/J/JACDOO01_Jack_Doohan/jacdoo01.png',
    'Kevin Magnussen':        'https://media.formula1.com/content/dam/fom-website/drivers/K/KEVMAG01_Kevin_Magnussen/kevmag01.png',
    'Daniel Ricciardo':       'https://media.formula1.com/content/dam/fom-website/drivers/D/DANRIC01_Daniel_Ricciardo/danric01.png',
    'Oliver Bearman':         'https://media.formula1.com/content/dam/fom-website/drivers/O/OLIBEA01_Oliver_Bearman/olibea01.png',
    'Zhou Guanyu':            'https://media.formula1.com/content/dam/fom-website/drivers/G/GUAZHO01_Guanyu_Zhou/guazho01.png',
    'Sebastian Vettel':       'https://media.formula1.com/content/dam/fom-website/drivers/S/SEBVET01_Sebastian_Vettel/sebvet01.png',
};

const CAR_IMAGES_CHAMP = {
    'McLaren':      './assets1/mclaren.png',
    'Ferrari':      'https://media.formula1.com/content/dam/fom-website/teams/2025/ferrari.png',
    'Red Bull':     'https://media.formula1.com/content/dam/fom-website/teams/2025/red-bull-racing.png',
    'Mercedes':     'https://media.formula1.com/content/dam/fom-website/teams/2025/mercedes.png',
    'Aston Martin': 'https://media.formula1.com/content/dam/fom-website/teams/2025/aston-martin.png',
    'Alpine':       'https://media.formula1.com/content/dam/fom-website/teams/2025/alpine.png',
    'Williams':     'https://media.formula1.com/content/dam/fom-website/teams/2025/williams.png',
    'Racing Bulls': 'https://media.formula1.com/content/dam/fom-website/teams/2025/racing-bulls.png',
    'Haas':         'https://media.formula1.com/content/dam/fom-website/teams/2025/haas.png',
    'Sauber':       'https://media.formula1.com/content/dam/fom-website/teams/2025/kick-sauber.png',
};

// ── Championship Page ─────────────────────────────────────────────────────────
class ChampionshipPage {
    constructor() {
        this.data        = null;
        this.season      = 2025;
        this.view        = 'drivers';
        this.initialized = false;
    }

    onShow() {
        if (!this.initialized) {
            this._injectVideoHeader();
            this.bindStaticControls();
            this.initialized = true;
        }
        this.loadSeason(this.season);
    }

    // ── Inject video header at the top of #championship ────────────────────
    _injectVideoHeader() {
        const section = document.getElementById('championship');
        if (!section || document.getElementById('champ-video-header')) return;

        // Hide the old static page-header
        const oldHeader = section.querySelector('.page-header');
        if (oldHeader) oldHeader.style.display = 'none';

        const wrap = document.createElement('div');
        wrap.id = 'champ-video-header';
        wrap.className = 'champ-video-header';
        wrap.innerHTML = `
            <video autoplay muted loop playsinline class="champ-vid">
                <source src="./assets1/drivercardvid7.mp4" type="video/mp4">
                <source src="./assets1/redbullcarliv.mp4"  type="video/mp4">
            </video>
            <div class="champ-vid-overlay"></div>`;

        // Insert as very first child of the section
        section.insertBefore(wrap, section.firstChild);
    }

    // ── No-op: video label removed, hero banner handles all text ───────────
    _updateVideoLabel(season, driverChampion) {}

    // ── Bind season + view toggle buttons ──────────────────────────────────
    bindStaticControls() {
        document.querySelectorAll('.season-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.season-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.season = parseInt(btn.dataset.season);
                this.loadSeason(this.season);
            });
        });

        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.view = btn.dataset.view;
                this.renderTable();
                this.renderChart();
            });
        });
    }

    // ── Load a full season ──────────────────────────────────────────────────
    loadSeason(year) {
        const allData = window.f1Championships || {};
        this.data = allData[year] || null;

        if (!this.data) {
            document.getElementById('championship-tbody').innerHTML = `
                <tr><td colspan="6" style="text-align:center;padding:40px;color:#555570;
                    font-family:'Orbitron',monospace;font-size:.8rem;letter-spacing:.1em">
                    NO DATA FOR ${year}</td></tr>`;
            return;
        }

        this._updateVideoLabel(year, this.data.driverChampion);
        this.renderHero();
        this.renderTable();
        this.renderChart();
    }

    // ── Champion hero banner ────────────────────────────────────────────────
    renderHero() {
        const d = this.data;

        let hero = document.getElementById('champ-hero-banner');
        if (!hero) {
            hero = document.createElement('div');
            hero.id = 'champ-hero-banner';
            const section = document.getElementById('championship');
            const controls = section.querySelector('.championship-controls');
            section.insertBefore(hero, controls);
        }

        hero.className = 'champ-hero';
        hero.innerHTML = `
            <div class="champ-hero-left">
                <span class="champ-hero-season-label">${d.season} Formula 1 Season</span>
                <h2 class="champ-hero-title">
                    <span>${d.driverChampion.split(' ').pop().toUpperCase()}</span><br>
                    ${d.driverChampion.split(' ').slice(0, -1).join(' ')}
                </h2>
                <p class="champ-hero-subtitle">World Drivers Champion</p>
                <div class="champ-hero-badges">
                    <div class="champ-badge">
                        <i class="fas fa-trophy champ-badge-icon"></i>
                        <div>
                            <div class="champ-badge-label">Driver Champion</div>
                            <div class="champ-badge-value">${d.driverChampion}</div>
                        </div>
                    </div>
                    <div class="champ-badge">
                        <i class="fas fa-car champ-badge-icon"></i>
                        <div>
                            <div class="champ-badge-label">Constructor Champion</div>
                            <div class="champ-badge-value">${d.constructorChampion}</div>
                        </div>
                    </div>
                    <div class="champ-badge">
                        <i class="fas fa-flag-checkered champ-badge-icon"></i>
                        <div>
                            <div class="champ-badge-label">Champion Points</div>
                            <div class="champ-badge-value">${d.drivers[0].points} pts</div>
                        </div>
                    </div>
                    <div class="champ-badge">
                        <i class="fas fa-flag champ-badge-icon"></i>
                        <div>
                            <div class="champ-badge-label">Race Wins</div>
                            <div class="champ-badge-value">${d.drivers[0].wins} wins</div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="champ-hero-right">
                <div class="champ-hero-num">${d.season}</div>
            </div>`;
    }

    // ── Standings table ─────────────────────────────────────────────────────
    renderTable() {
        const tbody = document.getElementById('championship-tbody');
        if (!tbody || !this.data) return;

        const rows   = this.view === 'drivers' ? this.data.drivers : this.data.constructors;
        const maxPts = rows[0]?.points || 1;

        const thead = document.querySelector('#championship-table thead tr');
        if (thead) {
            thead.innerHTML = this.view === 'drivers'
                ? `<th>Pos</th><th>Driver</th><th>Wins</th><th>Podiums</th><th>Points</th><th>Gap</th>`
                : `<th>Pos</th><th>Constructor</th><th>Wins</th><th>Podiums</th><th>Points</th><th>Gap</th>`;
        }

        tbody.innerHTML = rows.map(r => {
            const posClass  = r.pos === 1 ? 'gold' : r.pos === 2 ? 'silver' : r.pos === 3 ? 'bronze' : 'normal';
            const rowClass  = r.pos <= 3 ? `pos-${r.pos}` : '';
            const teamColor = TEAM_COLORS[r.team] || TEAM_COLORS.default;
            const pct       = Math.max(4, Math.round((r.points / maxPts) * 100));

            if (this.view === 'drivers') {
                const flag = FLAGS[r.nationality] || '';
                return `
                <tr class="${rowClass}" style="animation:ctRowIn .4s ease ${(r.pos-1)*0.04}s both">
                    <td><div class="ct-pos ${posClass}">${r.pos}</div></td>
                    <td>
                        <div class="ct-driver-cell">
                            <span class="ct-flag">${flag}</span>
                            <div>
                                <div class="ct-driver-name">${r.driver}</div>
                                <div class="ct-team-name">
                                    <span class="ct-team-dot" style="background:${teamColor}"></span>${r.team}
                                </div>
                            </div>
                        </div>
                    </td>
                    <td><span class="ct-wins">${r.wins}</span></td>
                    <td><span class="ct-podiums">${r.podiums}</span></td>
                    <td>
                        <div class="ct-points-bar-wrap">
                            <div class="ct-points-bar-bg">
                                <div class="ct-points-bar-fill" style="width:${pct}%;background:${teamColor}"></div>
                            </div>
                            <div class="ct-points-cell"><div class="ct-points">${r.points}</div></div>
                        </div>
                    </td>
                    <td><div class="ct-gap">${r.gap}</div></td>
                </tr>`;
            } else {
                return `
                <tr class="${rowClass}" style="animation:ctRowIn .4s ease ${(r.pos-1)*0.04}s both">
                    <td><div class="ct-pos ${posClass}">${r.pos}</div></td>
                    <td>
                        <div class="ct-driver-cell">
                            <span class="ct-team-dot" style="background:${teamColor};width:12px;height:12px;border-radius:2px"></span>
                            <div class="ct-driver-name">${r.team}</div>
                        </div>
                    </td>
                    <td><span class="ct-wins">${r.wins}</span></td>
                    <td><span class="ct-podiums">${r.podiums}</span></td>
                    <td>
                        <div class="ct-points-bar-wrap">
                            <div class="ct-points-bar-bg">
                                <div class="ct-points-bar-fill" style="width:${pct}%;background:${teamColor}"></div>
                            </div>
                            <div class="ct-points-cell"><div class="ct-points">${r.points}</div></div>
                        </div>
                    </td>
                    <td><div class="ct-gap">${r.gap}</div></td>
                </tr>`;
            }
        }).join('');

        if (!document.getElementById('ct-row-anim')) {
            const a = document.createElement('style');
            a.id = 'ct-row-anim';
            a.textContent = `@keyframes ctRowIn{from{opacity:0;transform:translateX(-12px)}to{opacity:1;transform:translateX(0)}}`;
            document.head.appendChild(a);
        }
    }

    // ── Visual standings chart ──────────────────────────────────────────────
    renderChart() {
        const container = document.querySelector('.championship-visualization');
        if (!container || !this.data) return;

        const rows      = (this.view === 'drivers' ? this.data.drivers : this.data.constructors).slice(0, 10);
        const maxPts    = rows[0]?.points || 1;
        const isDrivers = this.view === 'drivers';
        const label     = isDrivers ? 'Points Standings' : 'Constructor Standings';

        const podiumOrder = [rows[1], rows[0], rows[2]].filter(Boolean);
        const podiumClass = ['p2','p1','p3'];
        const medals      = { p1:'#FFD700', p2:'#C0C0C0', p3:'#CD7F32' };
        const podiumPos   = { p2:2, p1:1, p3:3 };

        const podiumHTML = podiumOrder.map((r, i) => {
            const cls   = podiumClass[i];
            const color = TEAM_COLORS[r.team] || TEAM_COLORS.default;
            const img   = isDrivers ? DRIVER_IMAGES[r.driver] || '' : CAR_IMAGES_CHAMP[r.team] || '';
            const imgEl = img ? `<img class="champ-podium-driver-img" src="${img}" alt="${isDrivers ? r.driver : r.team}" loading="lazy" onerror="this.style.display='none'">` : '';
            const name  = isDrivers ? r.driver : r.team;
            return `
            <div class="champ-podium-card ${cls}" style="--pc-color:${color};--pc-medal:${medals[cls]}">
                <div class="champ-podium-img-wrap" style="background:${color}">${imgEl}</div>
                <div class="champ-podium-info">
                    <div class="champ-podium-pos-badge">${podiumPos[cls]}</div>
                    <div class="champ-podium-name">${name}</div>
                    <div class="champ-podium-team">${isDrivers ? r.team : r.wins + ' wins'}</div>
                    <div class="champ-podium-pts-row">
                        <div>
                            <div class="champ-podium-pts">${r.points}</div>
                            <div class="champ-podium-pts-lbl">points</div>
                        </div>
                        <div class="champ-podium-wins"><b>${r.wins}</b> wins</div>
                    </div>
                </div>
            </div>`;
        }).join('');

        const restHTML = rows.slice(3).map((r, i) => {
            const color = TEAM_COLORS[r.team] || TEAM_COLORS.default;
            const pct   = Math.max(2, Math.round((r.points / maxPts) * 100));
            const name  = isDrivers ? r.driver : r.team;
            const sub   = isDrivers ? r.team : `${r.wins} wins`;
            const img   = isDrivers ? DRIVER_IMAGES[r.driver] || '' : CAR_IMAGES_CHAMP[r.team] || '';
            const thumbEl = img
                ? `<img class="champ-rest-thumb" src="${img}" alt="${name}" loading="lazy" style="--rc-color:${color}" onerror="this.outerHTML='<div class=champ-rest-thumb-fallback style=--rc-color:${color}>${(name.split(' ').pop()||'').substring(0,3).toUpperCase()}</div>'">`
                : `<div class="champ-rest-thumb-fallback" style="--rc-color:${color}">${(name.split(' ').pop()||'').substring(0,3).toUpperCase()}</div>`;
            return `
            <div class="champ-rest-row" style="--rc-color:${color};animation-delay:${(i+3)*0.05}s">
                <div class="champ-rest-pos">${r.pos}</div>
                <div class="champ-rest-info">${thumbEl}<div><div class="champ-rest-name">${name}</div><div class="champ-rest-team">${sub}</div></div></div>
                <div class="champ-rest-bar-wrap"><div class="champ-rest-bar" style="width:${pct}%;background:${color}"></div></div>
                <div class="champ-rest-pts">${r.points}</div>
            </div>`;
        }).join('');

        container.innerHTML = `
            <div class="champ-viz-header">
                <div class="champ-viz-title">${label}</div>
                <div class="champ-viz-season-tag">${this.data.season} Season</div>
            </div>
            <div class="champ-podium">${podiumHTML}</div>
            <div class="champ-rest-grid">${restHTML}</div>`;
    }
}