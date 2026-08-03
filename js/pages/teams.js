/**
 * F1 Teams Page — pages/teams.js  (2025 Season)
 * F1.com-style cards: team colour background + car image + drivers overlay
 * Self-contained: injects its own CSS.
 */

// ── Inject styles ─────────────────────────────────────────────────────────────
(function injectTeamsCSS() {
    if (document.getElementById('teams-injected-css')) return;
    const style = document.createElement('style');
    style.id = 'teams-injected-css';
    style.textContent = `
    /* ---- Video Header ---- */
    .teams-header-video {
        position: relative; height: 420px; overflow: hidden;
    }
    .teams-header-video .header-video {
        width: 100%; height: 100%; object-fit: cover; display: block;
    }
    .teams-header-video .header-video-overlay {
        position: absolute; inset: 0;
        background: linear-gradient(to bottom, rgba(8,8,16,0.4) 0%, rgba(8,8,16,0.88) 100%);
    }
    .teams-hero {
        position: absolute; bottom: 40px; left: 50%; transform: translateX(-50%);
        text-align: center; z-index: 2; width: 100%; padding: 0 20px;
    }
    .teams-hero-label {
        font-family: 'Orbitron', monospace; font-size: .65rem; letter-spacing: .5em;
        color: #e8002d; text-transform: uppercase; margin-bottom: 12px; display: block;
    }
    .teams-hero-title {
        font-family: 'Orbitron', monospace;
        font-size: clamp(2rem, 5vw, 4rem); font-weight: 900; line-height: 1;
        background: linear-gradient(135deg, #fff 30%, #888899 100%);
        -webkit-background-clip: text; -webkit-text-fill-color: transparent;
        background-clip: text; margin-bottom: 12px;
    }
    .teams-hero-sub {
        font-family: 'Rajdhani', sans-serif; font-size: 1rem;
        color: rgba(255,255,255,.6); letter-spacing: .12em;
    }

    /* ---- Controls ---- */
    .teams-controls {
        display: flex; align-items: center; justify-content: center;
        gap: 12px; padding: 32px 40px; flex-wrap: wrap;
    }
    .teams-search { position: relative; flex: 1; max-width: 320px; }
    .teams-search input {
        width: 100%; background: rgba(255,255,255,.05);
        border: 1px solid rgba(255,255,255,.08); border-radius: 4px;
        padding: 11px 18px 11px 42px; font-family: 'Rajdhani', sans-serif;
        font-size: .95rem; color: #f0f0ff; outline: none;
        transition: border-color .3s, box-shadow .3s; letter-spacing: .04em;
    }
    .teams-search input:focus { border-color: #e8002d; box-shadow: 0 0 0 2px rgba(232,0,45,.15); }
    .teams-search input::placeholder { color: #555570; }
    .teams-search-icon {
        position: absolute; left: 13px; top: 50%; transform: translateY(-50%);
        color: #555570; pointer-events: none;
    }
    .teams-sort-btn {
        padding: 11px 18px; background: rgba(255,255,255,.04);
        border: 1px solid rgba(255,255,255,.08); border-radius: 4px;
        color: rgba(255,255,255,.5); font-family: 'Rajdhani', sans-serif;
        font-size: .85rem; letter-spacing: .08em; cursor: pointer;
        transition: all .3s; text-transform: uppercase; white-space: nowrap;
    }
    .teams-sort-btn:hover, .teams-sort-btn.active {
        border-color: #ffd700; color: #ffd700; box-shadow: 0 0 16px rgba(255,215,0,.2);
    }

    /* ---- Grid: 2-column like F1.com ---- */
    .teams-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 4px;
        padding: 0 0 80px;
        max-width: 100%;
    }

    /* ---- F1-style Team Card ---- */
    .tc-card {
        position: relative;
        height: 260px;
        overflow: hidden;
        cursor: pointer;
        background-color: var(--tc-color, #111);
        transition: transform .3s ease, box-shadow .3s ease;
        animation: tcCardIn .5s ease both;
    }
    @keyframes tcCardIn {
        from { opacity: 0; transform: translateY(16px); }
        to   { opacity: 1; transform: translateY(0); }
    }
    .tc-card:hover { transform: scale(1.01); box-shadow: 0 12px 50px rgba(0,0,0,.6); z-index: 2; }

    /* Dot pattern overlay like F1.com */
    .tc-card::before {
        content: '';
        position: absolute; inset: 0; z-index: 1;
        background-image: radial-gradient(circle, rgba(0,0,0,.18) 1px, transparent 1px);
        background-size: 12px 12px;
        pointer-events: none;
    }

    /* Gradient fade on the left so text is readable */
    .tc-card-grad {
        position: absolute; inset: 0; z-index: 2;
        background: linear-gradient(
            90deg,
            rgba(0,0,0,.75) 0%,
            rgba(0,0,0,.45) 40%,
            rgba(0,0,0,0) 70%
        );
    }

    /* Car image — right-aligned, bottom-anchored */
    .tc-car-img {
        position: absolute;
        right: -20px; bottom: 0;
        height: 72%;
        width: auto;
        object-fit: contain;
        z-index: 2;
        transition: transform .4s ease, right .4s ease;
        filter: drop-shadow(0 8px 24px rgba(0,0,0,.5));
    }
    .tc-card:hover .tc-car-img { transform: translateX(-12px) scale(1.04); }

    /* Fallback when no image — coloured car silhouette */
    .tc-car-fallback {
        position: absolute;
        right: 40px; bottom: 30px;
        width: 340px; height: 120px;
        z-index: 2;
        opacity: .25;
        background: currentColor;
        clip-path: polygon(
            0% 70%, 5% 55%, 12% 40%, 20% 30%, 30% 20%, 42% 15%,
            55% 12%, 68% 15%, 78% 22%, 85% 30%, 92% 40%, 100% 55%,
            100% 70%, 88% 70%, 80% 90%, 60% 90%, 40% 90%, 20% 90%, 12% 70%
        );
    }

    /* Text overlay */
    .tc-info {
        position: absolute; top: 0; left: 0; bottom: 0;
        z-index: 3; padding: 24px 28px;
        display: flex; flex-direction: column; justify-content: space-between;
    }

    .tc-top { display: flex; align-items: flex-start; justify-content: space-between; }

    .tc-team-name {
        font-family: 'Orbitron', monospace;
        font-size: clamp(1.1rem, 2.2vw, 1.6rem);
        font-weight: 900; color: #fff;
        letter-spacing: .02em; line-height: 1.1;
        text-shadow: 0 2px 8px rgba(0,0,0,.5);
        margin: 0;
    }

    .tc-logo-badge {
        width: 46px; height: 46px; border-radius: 50%;
        background: rgba(255,255,255,.15);
        border: 2px solid rgba(255,255,255,.3);
        backdrop-filter: blur(4px);
        display: flex; align-items: center; justify-content: center;
        font-family: 'Orbitron', monospace;
        font-size: .55rem; font-weight: 900; letter-spacing: .06em;
        color: #fff; flex-shrink: 0;
    }

    .tc-bottom {}

    .tc-drivers {
        display: flex; flex-direction: column; gap: 4px; margin-bottom: 0;
    }

    .tc-driver-row {
        display: flex; align-items: center; gap: 8px;
    }

    .tc-driver-num {
        font-family: 'Orbitron', monospace;
        font-size: .7rem; font-weight: 700;
        color: rgba(255,255,255,.5); min-width: 22px;
    }

    .tc-driver-name {
        font-family: 'Rajdhani', sans-serif;
        font-size: .95rem; font-weight: 400; color: rgba(255,255,255,.85);
        letter-spacing: .06em; text-transform: uppercase;
    }

    .tc-driver-name b {
        font-weight: 700; color: #fff;
    }

    /* Coloured bottom bar */
    .tc-bottom-bar {
        position: absolute; bottom: 0; left: 0; right: 0;
        height: 4px; z-index: 4;
        background: var(--tc-accent, #ffd700);
    }

    /* ---- Detail Modal ---- */
    .team-modal-overlay {
        position: fixed; inset: 0;
        background: rgba(0,0,0,.9); backdrop-filter: blur(8px);
        z-index: 9999; display: none;
        align-items: center; justify-content: center; padding: 20px;
    }
    .team-modal {
        background: #0d0d1a;
        border: 1px solid rgba(255,255,255,.1);
        border-radius: 4px; max-width: 700px; width: 100%;
        max-height: 92vh; overflow-y: auto; position: relative;
        animation: tcModalIn .3s ease;
    }
    @keyframes tcModalIn {
        from { opacity: 0; transform: scale(.96) translateY(16px); }
        to   { opacity: 1; transform: scale(1) translateY(0); }
    }

    /* Modal hero — car image on team-colour background */
    .tc-modal-hero {
        position: relative; height: 220px;
        background-color: var(--tc-color, #111); overflow: hidden;
    }
    .tc-modal-hero::before {
        content: ''; position: absolute; inset: 0; z-index: 1;
        background-image: radial-gradient(circle, rgba(0,0,0,.18) 1px, transparent 1px);
        background-size: 12px 12px;
    }
    .tc-modal-hero-grad {
        position: absolute; inset: 0; z-index: 2;
        background: linear-gradient(90deg, rgba(0,0,0,.7) 0%, transparent 60%);
    }
    .tc-modal-car {
        position: absolute; right: -10px; bottom: 0;
        height: 80%; width: auto; object-fit: contain;
        z-index: 3; filter: drop-shadow(0 6px 20px rgba(0,0,0,.5));
    }
    .tc-modal-hero-text {
        position: absolute; bottom: 20px; left: 24px; z-index: 4;
    }
    .tc-modal-team-name {
        font-family: 'Orbitron', monospace; font-size: 1.5rem;
        font-weight: 900; color: #fff; margin: 0 0 4px;
        text-shadow: 0 2px 8px rgba(0,0,0,.6);
    }
    .tc-modal-founded {
        font-family: 'Rajdhani', sans-serif; font-size: .75rem;
        color: rgba(255,255,255,.55); letter-spacing: .15em; text-transform: uppercase;
    }
    .tc-modal-accent-bar {
        position: absolute; bottom: 0; left: 0; right: 0;
        height: 4px; background: var(--tc-accent, #ffd700); z-index: 5;
    }

    .team-modal-close {
        position: absolute; top: 14px; right: 14px;
        width: 32px; height: 32px; display: flex;
        align-items: center; justify-content: center;
        background: rgba(0,0,0,.5); border: 1px solid rgba(255,255,255,.15);
        border-radius: 50%; cursor: pointer; color: #aaa;
        font-size: .9rem; transition: all .25s; z-index: 10;
        font-family: 'Rajdhani', sans-serif;
    }
    .team-modal-close:hover { background: rgba(232,0,45,.2); border-color: #e8002d; color: #fff; }

    /* Modal body */
    .tc-modal-body { padding: 28px; }

    .tc-modal-drivers-row {
        display: flex; gap: 12px; margin-bottom: 24px; flex-wrap: wrap;
    }
    .tc-modal-driver-chip {
        flex: 1; min-width: 140px;
        padding: 14px 18px;
        background: rgba(255,255,255,.04);
        border: 1px solid rgba(255,255,255,.08);
        border-radius: 4px;
        border-left: 3px solid var(--tc-accent, #ffd700);
    }
    .tc-modal-driver-chip small {
        display: block; font-size: .6rem; letter-spacing: .2em;
        text-transform: uppercase; color: #555570;
        font-family: 'Rajdhani', sans-serif; margin-bottom: 4px;
    }
    .tc-modal-driver-chip span {
        font-family: 'Rajdhani', sans-serif; font-size: 1rem;
        font-weight: 600; color: #f0f0ff; letter-spacing: .04em;
    }

    .tc-modal-info {
        display: grid; grid-template-columns: 1fr 1fr;
        gap: 14px; margin-bottom: 24px;
    }
    .tc-modal-info-item label {
        display: block; font-size: .6rem; letter-spacing: .2em;
        text-transform: uppercase; color: #555570; margin-bottom: 3px;
        font-family: 'Rajdhani', sans-serif;
    }
    .tc-modal-info-item p {
        font-size: .9rem; color: #f0f0ff; font-weight: 600;
        letter-spacing: .04em; font-family: 'Rajdhani', sans-serif; margin: 0;
    }

    .tc-modal-stats {
        display: grid; grid-template-columns: repeat(4,1fr);
        gap: 10px; margin-bottom: 24px;
    }
    .tc-modal-stat {
        text-align: center; padding: 14px 6px;
        background: rgba(255,255,255,.03); border-radius: 4px;
        border: 1px solid rgba(255,255,255,.06);
    }
    .tc-modal-stat span {
        display: block; font-family: 'Orbitron', monospace;
        font-size: 1.3rem; font-weight: 900;
        color: var(--tc-accent, #ffd700); margin-bottom: 4px;
    }
    .tc-modal-stat small {
        font-size: .6rem; text-transform: uppercase;
        letter-spacing: .14em; color: #555570; font-family: 'Rajdhani', sans-serif;
    }

    .tc-modal-desc {
        font-size: .9rem; color: #8888aa; line-height: 1.75;
        font-family: 'Rajdhani', sans-serif; font-weight: 300; margin: 0;
        padding-top: 20px; border-top: 1px solid rgba(255,255,255,.06);
    }

    .team-modal::-webkit-scrollbar { width: 3px; }
    .team-modal::-webkit-scrollbar-track { background: #080810; }
    .team-modal::-webkit-scrollbar-thumb { background: #e8002d; border-radius: 2px; }

    /* ---- Responsive ---- */
    @media (max-width: 900px) {
        .teams-grid { grid-template-columns: 1fr; }
        .tc-card { height: 220px; }
    }
    @media (max-width: 600px) {
        .teams-header-video { height: 280px; }
        .teams-controls { padding: 20px 16px; }
        .tc-team-name { font-size: 1.1rem; }
        .tc-modal-info { grid-template-columns: 1fr; }
        .tc-modal-stats { grid-template-columns: repeat(2,1fr); }
    }
    `;
    document.head.appendChild(style);
})();


// ── Car image URLs (official F1 livery images) ────────────────────────────────
const CAR_IMAGES = {
    'mclaren':      './assets1/mclaren.png',
    'ferrari':      'https://media.formula1.com/content/dam/fom-website/teams/2025/ferrari.png',
    'red-bull':     'https://media.formula1.com/content/dam/fom-website/teams/2025/red-bull-racing.png',
    'mercedes':     'https://media.formula1.com/content/dam/fom-website/teams/2025/mercedes.png',
    'aston-martin': 'https://media.formula1.com/content/dam/fom-website/teams/2025/aston-martin.png',
    'alpine':       'https://media.formula1.com/content/dam/fom-website/teams/2025/alpine.png',
    'haas':         'https://media.formula1.com/content/dam/fom-website/teams/2025/haas.png',
    'rb':           'https://media.formula1.com/content/dam/fom-website/teams/2025/racing-bulls.png',
    'williams':     'https://media.formula1.com/content/dam/fom-website/teams/2025/williams.png',
    'sauber':       'https://media.formula1.com/content/dam/fom-website/teams/2025/kick-sauber.png',
};

// Driver numbers for display
const DRIVER_NUMBERS = {
    'Max Verstappen': 1, 'Liam Lawson': 30,
    'Charles Leclerc': 16, 'Lewis Hamilton': 44,
    'Lando Norris': 4, 'Oscar Piastri': 81,
    'George Russell': 63, 'Andrea Kimi Antonelli': 12,
    'Fernando Alonso': 14, 'Lance Stroll': 18,
    'Pierre Gasly': 10, 'Jack Doohan': 7,
    'Nico Hülkenberg': 27, 'Esteban Ocon': 31,
    'Yuki Tsunoda': 22, 'Isack Hadjar': 6,
    'Alexander Albon': 23, 'Carlos Sainz': 55,
    'Valtteri Bottas': 77, 'Gabriel Bortoleto': 5,
};

// Split driver name into first/last for the bold-surname style
function splitName(full) {
    const parts = full.trim().split(' ');
    const last = parts.pop();
    return { first: parts.join(' '), last };
}


// ── Teams Page Class ──────────────────────────────────────────────────────────
class TeamsPage {
    constructor() {
        this.teams = window.f1Teams || [];
        this.filtered = [...this.teams];
        this.sortMode = 'default';
        this.initialized = false;
    }

    onShow() {
        if (!this.initialized) {
            this.teams = window.f1Teams || [];
            this.filtered = [...this.teams];
            this.renderGrid();
            this.bindEvents();
            this.initialized = true;
        }
    }

    renderGrid() {
        const grid = document.getElementById('teams-grid');
        if (!grid) return;

        if (!this.teams.length) {
            grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:80px 20px;
                color:#555570;font-family:'Orbitron',monospace;font-size:.9rem;letter-spacing:.1em">
                NO TEAM DATA — check js/data/teams.js</div>`;
            return;
        }

        grid.innerHTML = this.filtered.map((t, i) => this.cardHTML(t, i)).join('');

        grid.querySelectorAll('.tc-card').forEach(card => {
            card.addEventListener('click', () => this.openModal(card.dataset.id));
            card.addEventListener('keydown', e => {
                if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.openModal(card.dataset.id); }
            });
        });
    }

    cardHTML(t, i) {
        const carImg = CAR_IMAGES[t.id] || '';
        const carEl = carImg
            ? `<img class="tc-car-img" src="${carImg}" alt="${t.shortName} car" loading="lazy" onerror="this.style.display='none'">`
            : '';

        const driversHTML = (t.drivers || []).map(d => {
            const num = DRIVER_NUMBERS[d] || '';
            const { first, last } = splitName(d);
            return `<div class="tc-driver-row">
                <span class="tc-driver-num">${num}</span>
                <span class="tc-driver-name">${first} <b>${last.toUpperCase()}</b></span>
            </div>`;
        }).join('');

        return `
        <div class="tc-card" data-id="${t.id}" tabindex="0"
             style="--tc-color:${t.color};--tc-accent:${t.accent};animation-delay:${i * 0.05}s">
            <div class="tc-card-grad"></div>
            ${carEl}
            <div class="tc-info">
                <div class="tc-top">
                    <h2 class="tc-team-name">${t.shortName || t.name}</h2>
                    <div class="tc-logo-badge">${t.logo}</div>
                </div>
                <div class="tc-bottom">
                    <div class="tc-drivers">${driversHTML}</div>
                </div>
            </div>
            <div class="tc-bottom-bar"></div>
        </div>`;
    }

    openModal(id) {
        const t = this.teams.find(x => x.id === id);
        if (!t) return;

        const overlay = document.getElementById('team-modal-overlay');
        const modal   = document.getElementById('team-modal');
        const inner   = document.getElementById('team-modal-inner');
        if (!overlay || !modal || !inner) return;

        modal.style.setProperty('--tc-color',  t.color);
        modal.style.setProperty('--tc-accent', t.accent);

        const carImg = CAR_IMAGES[t.id] || '';
        const carEl  = carImg
            ? `<img class="tc-modal-car" src="${carImg}" alt="${t.shortName} car" loading="lazy" onerror="this.style.display='none'">`
            : '';

        const pts = (t.stats?.points || 0) >= 1000
            ? (t.stats.points / 1000).toFixed(1) + 'k'
            : (t.stats?.points || 0);

        const driversChips = (t.drivers || []).map((d, idx) => `
            <div class="tc-modal-driver-chip">
                <small>Driver ${idx + 1}</small>
                <span>${d}</span>
            </div>`).join('');

        inner.innerHTML = `
            <div class="tc-modal-hero">
                <div class="tc-modal-hero-grad"></div>
                ${carEl}
                <div class="tc-modal-hero-text">
                    <h2 class="tc-modal-team-name">${t.name}</h2>
                    <p class="tc-modal-founded">Est. ${t.founded} &nbsp;·&nbsp; ${t.championships} Championship${t.championships !== 1 ? 's' : ''}</p>
                </div>
                <div class="tc-modal-accent-bar"></div>
            </div>
            <div class="tc-modal-body">
                <div class="tc-modal-drivers-row">${driversChips}</div>
                <div class="tc-modal-info">
                    <div class="tc-modal-info-item"><label>Team Principal</label><p>${t.teamPrincipal}</p></div>
                    <div class="tc-modal-info-item"><label>Base</label><p>${t.base}</p></div>
                    <div class="tc-modal-info-item"><label>Chassis</label><p>${t.chassis}</p></div>
                    <div class="tc-modal-info-item"><label>Power Unit</label><p>${t.powerUnit}</p></div>
                </div>
                <div class="tc-modal-stats">
                    <div class="tc-modal-stat"><span>${t.championships}</span><small>Titles</small></div>
                    <div class="tc-modal-stat"><span>${t.stats?.wins || 0}</span><small>Wins</small></div>
                    <div class="tc-modal-stat"><span>${t.stats?.podiums || 0}</span><small>Podiums</small></div>
                    <div class="tc-modal-stat"><span>${pts}</span><small>Points</small></div>
                </div>
                <p class="tc-modal-desc">${t.description}</p>
            </div>`;

        overlay.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }

    closeModal() {
        const overlay = document.getElementById('team-modal-overlay');
        if (overlay) overlay.style.display = 'none';
        document.body.style.overflow = '';
    }

    search(q) {
        q = q.toLowerCase().trim();
        this.filtered = q
            ? this.teams.filter(t =>
                t.name.toLowerCase().includes(q) ||
                (t.shortName || '').toLowerCase().includes(q) ||
                (t.base || '').toLowerCase().includes(q) ||
                (t.teamPrincipal || '').toLowerCase().includes(q) ||
                (t.drivers || []).some(d => d.toLowerCase().includes(q)))
            : [...this.teams];
        this.applySort();
        this.renderGrid();
    }

    setSort(mode) {
        this.sortMode = this.sortMode === mode ? 'default' : mode;
        document.querySelectorAll('.teams-sort-btn').forEach(b =>
            b.classList.toggle('active', b.dataset.sort === this.sortMode));
        this.applySort();
        this.renderGrid();
    }

    applySort() {
        if (this.sortMode === 'champs')
            this.filtered.sort((a, b) => (b.championships || 0) - (a.championships || 0));
        else if (this.sortMode === 'wins')
            this.filtered.sort((a, b) => (b.stats?.wins || 0) - (a.stats?.wins || 0));
        else if (this.sortMode === 'founded')
            this.filtered.sort((a, b) => (a.founded || 0) - (b.founded || 0));
        else
            this.filtered.sort((a, b) => this.teams.indexOf(a) - this.teams.indexOf(b));
    }

    bindEvents() {
        const searchInput = document.getElementById('team-search');
        if (searchInput) searchInput.addEventListener('input', e => this.search(e.target.value));

        document.querySelectorAll('.teams-sort-btn').forEach(btn =>
            btn.addEventListener('click', () => this.setSort(btn.dataset.sort)));

        const closeBtn = document.getElementById('modal-close');
        if (closeBtn) closeBtn.addEventListener('click', () => this.closeModal());

        const overlay = document.getElementById('team-modal-overlay');
        if (overlay) overlay.addEventListener('click', e => { if (e.target === overlay) this.closeModal(); });

        document.addEventListener('keydown', e => { if (e.key === 'Escape') this.closeModal(); });
    }
}