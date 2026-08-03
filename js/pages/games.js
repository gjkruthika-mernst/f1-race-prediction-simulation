/**
 * F1 ARCADE - 5 Mini Games
 * Games: Lights Out, Pit Stop, Driver Memory Match, Podium Predictor, F1 Car Race
 */

class GamesPage {
    constructor() {
        this.activeGame = null;
    }

    onShow() {
        this.render();
    }

    render() {
        const container = document.getElementById('games');
        if (!container) return;

        container.innerHTML = `
        <style>
            .games-page-wrapper { padding: 0; }

            /* ── Hero ── */
            .games-hero {
                position: relative; min-height: 280px;
                display: flex; align-items: flex-end;
                padding: 3rem 3rem 2.5rem; overflow: hidden;
                background: linear-gradient(135deg, #0f0f0f 0%, #1a0000 50%, #0f0f0f 100%);
                border-bottom: 1px solid #333;
                margin-top: -70px; padding-top: calc(70px + 2.5rem);
            }
            .games-hero-track { position:absolute; inset:0; overflow:hidden; pointer-events:none; }
            .games-hero-track::before {
                content:''; position:absolute; inset:0;
                background: repeating-linear-gradient(90deg,transparent,transparent 60px,rgba(225,6,0,0.04) 60px,rgba(225,6,0,0.04) 120px);
                animation: trackSlide 12s linear infinite;
            }
            @keyframes trackSlide { 0%{background-position:0 0} 100%{background-position:120px 0} }
            .games-hero-glow {
                position:absolute; top:-100px; left:-100px; width:500px; height:500px;
                background: radial-gradient(circle, rgba(225,6,0,0.15) 0%, transparent 70%);
                pointer-events:none;
            }
            .games-hero-content { position:relative; z-index:2; }
            .games-hero-badge {
                display:inline-block; background:#e10600; color:#fff;
                font-family:'Orbitron',sans-serif; font-size:10px; letter-spacing:4px;
                padding:5px 14px; border-radius:2px; margin-bottom:16px; text-transform:uppercase;
            }
            .games-hero h1 {
                font-family:'Orbitron',sans-serif; font-size:clamp(2.5rem,6vw,5rem);
                font-weight:900; line-height:1; color:#fff; margin-bottom:12px;
                text-shadow:0 0 40px rgba(225,6,0,0.3);
            }
            .games-hero h1 span { color:#e10600; }
            .games-hero p { font-family:'Rajdhani',sans-serif; font-size:1.2rem; color:rgba(255,255,255,0.5); letter-spacing:1px; }
            .games-hero-meta { margin-left:auto; display:flex; gap:2rem; align-items:flex-end; position:relative; z-index:2; }
            .games-meta-stat { text-align:right; }
            .games-meta-num { font-family:'Orbitron',sans-serif; font-size:2.2rem; font-weight:900; color:#e10600; line-height:1; }
            .games-meta-label { font-family:'Rajdhani',sans-serif; font-size:11px; letter-spacing:2px; color:rgba(255,255,255,0.35); text-transform:uppercase; }

            /* ── Cards Grid ── */
            .games-arcade-grid {
                display:grid; grid-template-columns:repeat(auto-fill,minmax(300px,1fr));
                gap:1.5rem; padding:2.5rem 3rem;
            }
            .game-arcade-card {
                background:#1a1a1a; border:1px solid #2a2a2a; border-radius:12px;
                overflow:hidden; cursor:pointer; transition:all 0.3s ease; position:relative;
            }
            .game-arcade-card:hover { transform:translateY(-8px); border-color:var(--card-accent,#e10600); box-shadow:0 16px 40px rgba(0,0,0,0.5); }
            .game-arcade-card::before {
                content:''; position:absolute; top:0; left:0; right:0; height:3px;
                background:var(--card-accent,#e10600); transform:scaleX(0);
                transition:transform 0.3s ease; transform-origin:left;
            }
            .game-arcade-card:hover::before { transform:scaleX(1); }
            .game-card-preview {
                height:160px; position:relative; overflow:hidden;
                display:flex; align-items:center; justify-content:center;
            }
            .game-card-icon { font-size:4.5rem; position:relative; z-index:2; transition:transform 0.3s ease; }
            .game-arcade-card:hover .game-card-icon { transform:scale(1.2) rotate(-5deg); }
            .game-card-bg { position:absolute; inset:0; opacity:0.15; transition:opacity 0.3s; }
            .game-arcade-card:hover .game-card-bg { opacity:0.28; }
            .game-card-body { padding:1.3rem; }
            .game-card-top { display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:0.5rem; }
            .game-card-title { font-family:'Orbitron',sans-serif; font-size:0.92rem; font-weight:700; color:#fff; text-transform:uppercase; letter-spacing:1px; }
            .game-card-sub { font-family:'Rajdhani',sans-serif; font-size:0.8rem; letter-spacing:1px; text-transform:uppercase; margin-top:2px; }
            .game-card-difficulty { font-family:'Rajdhani',sans-serif; font-size:10px; font-weight:700; letter-spacing:2px; padding:3px 8px; border-radius:2px; text-transform:uppercase; }
            .diff-easy   { background:rgba(0,210,190,0.15); color:#00d2be; border:1px solid rgba(0,210,190,0.3); }
            .diff-medium { background:rgba(255,107,0,0.15); color:#ff6b00; border:1px solid rgba(255,107,0,0.3); }
            .game-card-desc { font-family:'Rajdhani',sans-serif; font-size:0.95rem; color:rgba(255,255,255,0.45); line-height:1.5; margin-bottom:0.9rem; }
            .game-card-footer { display:flex; justify-content:space-between; align-items:center; padding-top:0.85rem; border-top:1px solid #2a2a2a; }
            .game-card-best { font-family:'Orbitron',sans-serif; font-size:0.72rem; color:rgba(255,255,255,0.28); }
            .game-card-best span { color:#ffd700; margin-left:5px; }
            .game-card-play { display:flex; align-items:center; gap:7px; font-family:'Rajdhani',sans-serif; font-size:0.85rem; font-weight:700; letter-spacing:2px; text-transform:uppercase; color:#e10600; transition:gap 0.2s; }
            .game-arcade-card:hover .game-card-play { gap:13px; }

            /* ── Modal ── */
            .game-modal-backdrop {
                display:none; position:fixed; inset:0; background:rgba(0,0,0,0.92);
                z-index:9999; align-items:center; justify-content:center; backdrop-filter:blur(4px);
            }
            .game-modal-backdrop.open { display:flex; }
            .game-modal-box {
                background:#111; border:1px solid #2a2a2a; border-radius:16px;
                width:90%; max-width:660px; max-height:90vh; overflow-y:auto;
                position:relative; animation:modalIn 0.3s ease;
            }
            @keyframes modalIn { from{opacity:0;transform:scale(0.95) translateY(20px)} to{opacity:1;transform:none} }
            .game-modal-header {
                display:flex; align-items:center; gap:1rem; padding:1.3rem 1.8rem;
                border-bottom:1px solid #1e1e1e; position:sticky; top:0; background:#111; z-index:2;
            }
            .game-modal-title { font-family:'Orbitron',sans-serif; font-size:0.95rem; font-weight:700; color:#fff; flex:1; }
            .game-modal-close {
                background:none; border:none; color:rgba(255,255,255,0.35); font-size:1.3rem;
                cursor:pointer; width:32px; height:32px; display:flex; align-items:center;
                justify-content:center; border-radius:50%; transition:all 0.2s;
            }
            .game-modal-close:hover { background:rgba(225,6,0,0.2); color:#e10600; }
            .game-modal-body { padding:1.6rem; }

            /* ── Shared ── */
            .g-btn {
                display:inline-flex; align-items:center; justify-content:center; gap:8px;
                padding:0.82rem 1.7rem; font-family:'Orbitron',sans-serif; font-size:0.8rem;
                font-weight:700; text-transform:uppercase; letter-spacing:1px;
                border:none; border-radius:8px; cursor:pointer; transition:all 0.2s;
            }
            .g-btn-primary { background:#e10600; color:#fff; box-shadow:0 4px 18px rgba(225,6,0,0.35); }
            .g-btn-primary:hover { background:#c00500; transform:translateY(-2px); }
            .g-btn-primary:disabled { background:#2a2a2a; color:#555; box-shadow:none; cursor:default; transform:none; }
            .g-btn-secondary { background:#1e1e1e; color:#fff; border:1px solid #3a3a3a; }
            .g-btn-secondary:hover { background:#2a2a2a; border-color:#555; }
            .g-score-bar {
                display:flex; justify-content:space-around; padding:0.9rem 1.2rem;
                background:#0d0d0d; border-radius:10px; margin-bottom:1.4rem; border:1px solid #1e1e1e;
            }
            .g-score-item { text-align:center; }
            .g-score-val { font-family:'Orbitron',sans-serif; font-size:1.25rem; font-weight:700; color:#e10600; }
            .g-score-lbl { font-family:'Rajdhani',sans-serif; font-size:10px; letter-spacing:2px; text-transform:uppercase; color:rgba(255,255,255,0.28); }
            .g-result-box {
                background:#0d0d0d; border:1px solid #2a2a2a; border-radius:12px;
                padding:1.8rem; margin-top:1.4rem; text-align:center; animation:fadeIn 0.4s ease;
            }
            .g-result-big { font-family:'Orbitron',sans-serif; font-size:3.2rem; font-weight:900; line-height:1; margin-bottom:0.4rem; }
            .g-result-label { font-family:'Rajdhani',sans-serif; font-size:0.88rem; letter-spacing:3px; text-transform:uppercase; color:rgba(255,255,255,0.4); }

            @keyframes fadeIn { from{opacity:0} to{opacity:1} }
            @keyframes shake  { 0%,100%{transform:translateX(0)} 25%{transform:translateX(-8px)} 75%{transform:translateX(8px)} }
        </style>

        <div class="games-page-wrapper">
            <div class="games-hero">
                <div class="games-hero-glow"></div>
                <div class="games-hero-track"></div>
                <div class="games-hero-content">
                    <div class="games-hero-badge">🎮 Arcade Mode</div>
                    <h1>F1 <span>ARCADE</span></h1>
                    <p>5 Mini Games · Test Your Formula 1 Skills</p>
                </div>
                <div class="games-hero-meta">
                    <div class="games-meta-stat"><div class="games-meta-num">5</div><div class="games-meta-label">Games</div></div>
                    <div class="games-meta-stat"><div class="games-meta-num" id="total-plays-display">0</div><div class="games-meta-label">Total Plays</div></div>
                </div>
            </div>

            <div class="games-arcade-grid">${this._renderCards()}</div>

            <div class="game-modal-backdrop" id="game-modal-backdrop">
                <div class="game-modal-box">
                    <div class="game-modal-header">
                        <div class="game-modal-title" id="game-modal-title">Game</div>
                        <button class="game-modal-close" onclick="window.gamesPage.closeModal()">✕</button>
                    </div>
                    <div class="game-modal-body" id="game-modal-body"></div>
                </div>
            </div>
        </div>`;

        this._updateTotalPlays();
    }

    _renderCards() {
        const cards = [
            { id:'lights_out', icon:'🚦', title:'Lights Out',       sub:'Reaction Test',  desc:'Five lights come on one by one. The moment they go dark — click! Jump starts are penalised.',            difficulty:'easy',   accent:'#00d2be', bestKey:'f1_best_reaction', bestSuffix:'ms' },
            { id:'pit_stop',   icon:'🔧', title:'Pit Stop',         sub:'Key Sequence',   desc:'Hit ◀ ▲ ▶ buttons in the right order before the 5s clock runs out. Beat the record!',                   difficulty:'medium', accent:'#ff6b00', bestKey:'f1_best_pitstop',  bestSuffix:'s'  },
            { id:'memory',     icon:'🃏', title:'Driver Match',     sub:'Memory Game',    desc:'Flip cards to find matching F1 driver pairs. Clear the board as fast as you can!',                       difficulty:'easy',   accent:'#9b59b6', bestKey:'f1_best_memory',   bestSuffix:'s'  },
            { id:'podium',     icon:'🏆', title:'Podium Predictor', sub:'Pick P1·P2·P3',  desc:'A race scenario drops. Drag the 3 drivers onto the podium. Score points for every correct position!',   difficulty:'easy',   accent:'#ffd700', bestKey:'f1_best_podium',   bestSuffix:' pts' },
            { id:'racer',      icon:'🏎️', title:'F1 Racer',        sub:'Dodge & Survive', desc:'Steer your F1 car and dodge rival cars on track. How long can you survive before crashing out?',        difficulty:'medium', accent:'#e10600', bestKey:'f1_best_racer',    bestSuffix:' pts' },
        ];
        return cards.map(c => {
            const best = localStorage.getItem(c.bestKey);
            const bestTxt = best ? `BEST <span>${best}${c.bestSuffix}</span>` : `BEST <span>--</span>`;
            return `
            <div class="game-arcade-card" style="--card-accent:${c.accent}" onclick="window.gamesPage.openGame('${c.id}')">
                <div class="game-card-preview">
                    <div class="game-card-bg" style="background:radial-gradient(circle at 50% 60%,${c.accent} 0%,transparent 72%)"></div>
                    <div class="game-card-icon">${c.icon}</div>
                </div>
                <div class="game-card-body">
                    <div class="game-card-top">
                        <div>
                            <div class="game-card-title">${c.title}</div>
                            <div class="game-card-sub" style="color:${c.accent}">${c.sub}</div>
                        </div>
                        <span class="game-card-difficulty diff-${c.difficulty}">${c.difficulty.toUpperCase()}</span>
                    </div>
                    <div class="game-card-desc">${c.desc}</div>
                    <div class="game-card-footer">
                        <div class="game-card-best">${bestTxt}</div>
                        <div class="game-card-play">PLAY <i class="fas fa-play" style="font-size:0.65rem"></i></div>
                    </div>
                </div>
            </div>`;
        }).join('');
    }

    _updateTotalPlays() {
        const keys = ['f1_plays_lights_out','f1_plays_pit_stop','f1_plays_memory','f1_plays_podium','f1_plays_racer'];
        const total = keys.reduce((s,k) => s + (parseInt(localStorage.getItem(k))||0), 0);
        const el = document.getElementById('total-plays-display');
        if (el) el.textContent = total;
    }

    openGame(id) {
        this.activeGame = id;
        const backdrop = document.getElementById('game-modal-backdrop');
        const body     = document.getElementById('game-modal-body');
        const titleEl  = document.getElementById('game-modal-title');

        backdrop.classList.add('open');
        document.body.style.overflow = 'hidden';

        const pk = `f1_plays_${id}`;
        localStorage.setItem(pk, (parseInt(localStorage.getItem(pk))||0)+1);
        this._updateTotalPlays();

        const map = {
            lights_out : () => { titleEl.textContent = '🚦 LIGHTS OUT';        this._gameLightsOut(body); },
            pit_stop   : () => { titleEl.textContent = '🔧 PIT STOP CHALLENGE'; this._gamePitStop(body);   },
            memory     : () => { titleEl.textContent = '🃏 DRIVER MATCH';       this._gameMemory(body);    },
            podium     : () => { titleEl.textContent = '🏆 PODIUM PREDICTOR';   this._gamePodium(body);    },
            racer      : () => { titleEl.textContent = '🏎️ F1 RACER';           this._gameRacer(body);     },
        };
        if (map[id]) map[id]();
    }

    closeModal() {
        if (this._racerLoop) { cancelAnimationFrame(this._racerLoop); this._racerLoop = null; }
        if (this._rcKeyDown) { document.removeEventListener('keydown', this._rcKeyDown); document.removeEventListener('keyup', this._rcKeyUp); }
        clearInterval(this._psTimerInterval);
        clearInterval(this._memTimerInt);
        document.getElementById('game-modal-backdrop').classList.remove('open');
        document.body.style.overflow = '';
        this.render();
    }

    /* ════════════════════════════════════════════
       GAME 1 — LIGHTS OUT
    ════════════════════════════════════════════ */
    _gameLightsOut(body) {
        const best = parseInt(localStorage.getItem('f1_best_reaction')) || null;
        body.innerHTML = `
        <style>
            .lo-lights { display:flex; gap:14px; justify-content:center; margin:1.5rem 0; }
            .lo-light { width:56px; height:56px; border-radius:50%; background:#1a1a1a; border:3px solid #2a2a2a; transition:all 0.15s; }
            .lo-light.on { background:#e10600; border-color:#e10600; box-shadow:0 0 22px rgba(225,6,0,0.8),0 0 44px rgba(225,6,0,0.3); }
            .lo-area {
                min-height:150px; display:flex; flex-direction:column; align-items:center;
                justify-content:center; gap:0.7rem; cursor:pointer; border-radius:12px;
                user-select:none; transition:background 0.2s;
            }
            .lo-area.wait  { background:rgba(225,6,0,0.04); border:2px dashed #2a2a2a; }
            .lo-area.go    { background:rgba(0,210,190,0.07); border:2px solid #00d2be; }
            .lo-area.early { background:rgba(225,6,0,0.1); border:2px solid #e10600; animation:shake 0.4s ease; }
            .lo-big { font-family:'Orbitron',sans-serif; font-size:2rem; font-weight:900; }
            .lo-sub { font-family:'Rajdhani',sans-serif; font-size:1rem; letter-spacing:2px; color:rgba(255,255,255,0.38); }
            .lo-hist { display:flex; gap:6px; margin-top:1rem; justify-content:center; flex-wrap:wrap; }
            .lo-tag { font-family:'Orbitron',sans-serif; font-size:0.68rem; padding:3px 9px; border-radius:4px; background:#1a1a1a; border:1px solid #2a2a2a; color:#fff; }
            .lo-tag.best { border-color:#ffd700; color:#ffd700; }
        </style>
        <div class="g-score-bar">
            <div class="g-score-item"><div class="g-score-val" id="lo-att">0</div><div class="g-score-lbl">Attempts</div></div>
            <div class="g-score-item"><div class="g-score-val" id="lo-last">--</div><div class="g-score-lbl">Last</div></div>
            <div class="g-score-item"><div class="g-score-val" id="lo-best">${best ? best+'ms' : '--'}</div><div class="g-score-lbl">Best</div></div>
        </div>
        <div class="lo-lights">${[0,1,2,3,4].map(i=>`<div class="lo-light" id="ll${i}"></div>`).join('')}</div>
        <div class="lo-area wait" id="lo-area" onclick="window.gamesPage._loClick()">
            <div class="lo-big" id="lo-msg" style="color:#333">PRESS START</div>
            <div class="lo-sub" id="lo-sub">Click the panel to react</div>
        </div>
        <div class="lo-hist" id="lo-hist"></div>
        <div style="text-align:center;margin-top:1.3rem">
            <button class="g-btn g-btn-primary" id="lo-btn" onclick="window.gamesPage._loStart()">🚦 START</button>
        </div>`;

        this._loState = 'idle'; this._loAttempts = 0; this._loBest = best; this._loTimeout = null;
    }

    _loStart() {
        if (this._loState !== 'idle') return;
        this._loState = 'waiting';
        document.getElementById('lo-btn').disabled = true;
        document.getElementById('lo-area').className = 'lo-area wait';
        document.getElementById('lo-msg').textContent = 'WAIT...';
        document.getElementById('lo-msg').style.color = '#e10600';
        document.getElementById('lo-sub').textContent = 'Lights coming on…';
        let lit = 0;
        const next = () => {
            if (lit < 5) { document.getElementById('ll'+lit).classList.add('on'); lit++; setTimeout(next, 480+Math.random()*80); }
            else {
                this._loTimeout = setTimeout(() => {
                    for(let i=0;i<5;i++) document.getElementById('ll'+i).classList.remove('on');
                    this._loState = 'go';
                    this._loStartTime = performance.now();
                    document.getElementById('lo-area').className = 'lo-area go';
                    document.getElementById('lo-msg').textContent = 'GO!';
                    document.getElementById('lo-msg').style.color = '#00d2be';
                    document.getElementById('lo-sub').textContent = 'CLICK NOW!';
                }, 900 + Math.random()*2400);
            }
        };
        setTimeout(next, 500);
    }

    _loClick() {
        if (this._loState === 'idle') return;
        if (this._loState === 'waiting') {
            clearTimeout(this._loTimeout); this._loState = 'idle';
            for(let i=0;i<5;i++) document.getElementById('ll'+i).classList.remove('on');
            document.getElementById('lo-area').className = 'lo-area early';
            document.getElementById('lo-msg').textContent = 'JUMP START! ⚠️';
            document.getElementById('lo-msg').style.color = '#e10600';
            document.getElementById('lo-sub').textContent = 'Penalty — wait for lights out!';
            setTimeout(()=>{ document.getElementById('lo-area').className='lo-area wait'; document.getElementById('lo-btn').disabled=false; }, 1300);
            return;
        }
        if (this._loState === 'go') {
            const ms = Math.round(performance.now() - this._loStartTime);
            this._loState = 'idle'; this._loAttempts++;
            let color='#ff6b00', grade='OK';
            if(ms<150){color='#ffd700';grade='SUPERHUMAN! 👽';}
            else if(ms<200){color='#00d2be';grade='EXCELLENT! 🏆';}
            else if(ms<260){color='#00d2be';grade='GREAT! 🎯';}
            else if(ms<350){color='#ff6b00';grade='DECENT 👍';}
            else{color='#e10600';grade='TOO SLOW 🐢';}
            document.getElementById('lo-area').className = 'lo-area wait';
            document.getElementById('lo-msg').textContent = ms+'ms';
            document.getElementById('lo-msg').style.color = color;
            document.getElementById('lo-sub').textContent = grade;
            document.getElementById('lo-att').textContent = this._loAttempts;
            document.getElementById('lo-last').textContent = ms+'ms';
            if (!this._loBest || ms < this._loBest) {
                this._loBest = ms; localStorage.setItem('f1_best_reaction', ms);
                document.getElementById('lo-best').textContent = ms+'ms';
            }
            const hist = document.getElementById('lo-hist');
            const tag = document.createElement('div');
            tag.className = 'lo-tag' + (ms===this._loBest?' best':'');
            tag.textContent = ms+'ms';
            hist.prepend(tag);
            if(hist.children.length > 8) hist.removeChild(hist.lastChild);
            for(let i=0;i<5;i++) document.getElementById('ll'+i).classList.remove('on');
            setTimeout(()=>{ document.getElementById('lo-btn').disabled=false; }, 1100);
        }
    }

    /* ════════════════════════════════════════════
       GAME 2 — PIT STOP
    ════════════════════════════════════════════ */
    _gamePitStop(body) {
        const best = parseFloat(localStorage.getItem('f1_best_pitstop')) || null;
        body.innerHTML = `
        <style>
            .ps-seq { display:flex; gap:9px; justify-content:center; flex-wrap:wrap; margin:1.1rem 0; }
            .ps-k { width:48px; height:48px; border-radius:8px; display:flex; align-items:center; justify-content:center; font-family:'Orbitron',sans-serif; font-size:1.1rem; font-weight:900; background:#1a1a1a; border:2px solid #2a2a2a; transition:all 0.15s; }
            .ps-k.active { transform:scale(1.18); box-shadow:0 0 16px currentColor; }
            .ps-k.done   { opacity:0.22; }
            .ps-k.wrong  { background:rgba(225,6,0,0.2)!important; border-color:#e10600!important; animation:shake 0.3s ease; }
            .ps-tbar-w { height:7px; background:#0d0d0d; border-radius:4px; overflow:hidden; margin:0.7rem 0; }
            .ps-tbar   { height:100%; background:#00d2be; border-radius:4px; transition:width 0.07s linear; }
            .ps-status { text-align:center; font-family:'Orbitron',sans-serif; font-size:1.25rem; font-weight:700; min-height:1.9rem; margin:0.5rem 0; }
            .ps-btns   { display:flex; gap:1rem; justify-content:center; margin:1.1rem 0; }
            .ps-tap {
                width:96px; height:96px; border-radius:50%; display:flex; flex-direction:column;
                align-items:center; justify-content:center; font-family:'Orbitron',sans-serif;
                font-size:0.6rem; font-weight:900; letter-spacing:1px; border:3px solid;
                cursor:pointer; transition:all 0.1s; user-select:none; gap:4px;
            }
            .ps-tap span { font-size:1.6rem; line-height:1; }
            .ps-tap:active { transform:scale(0.9); }
            .ps-tap-L { border-color:#00d2be; color:#00d2be; background:rgba(0,210,190,0.06); }
            .ps-tap-F { border-color:#ffd700; color:#ffd700; background:rgba(255,215,0,0.06); }
            .ps-tap-R { border-color:#e10600; color:#e10600; background:rgba(225,6,0,0.06); }
        </style>
        <div class="g-score-bar">
            <div class="g-score-item"><div class="g-score-val" id="ps-round">1</div><div class="g-score-lbl">Round</div></div>
            <div class="g-score-item"><div class="g-score-val" id="ps-time">--</div><div class="g-score-lbl">Time</div></div>
            <div class="g-score-item"><div class="g-score-val" id="ps-best">${best ? best+'s' : '--'}</div><div class="g-score-lbl">Best</div></div>
        </div>
        <div class="ps-tbar-w"><div class="ps-tbar" id="ps-tbar" style="width:100%"></div></div>
        <div class="ps-status" id="ps-status" style="color:#333">Press START!</div>
        <div class="ps-seq" id="ps-seq"></div>
        <div class="ps-btns">
            <div class="ps-tap ps-tap-L" onclick="window.gamesPage._psTap('L')"><span>◀</span>LEFT</div>
            <div class="ps-tap ps-tap-F" onclick="window.gamesPage._psTap('F')"><span>▲</span>UP</div>
            <div class="ps-tap ps-tap-R" onclick="window.gamesPage._psTap('R')"><span>▶</span>RIGHT</div>
        </div>
        <div style="text-align:center">
            <button class="g-btn g-btn-primary" id="ps-btn" onclick="window.gamesPage._psStart()">🔧 START PIT STOP</button>
        </div>`;
        this._psSeqs = [['R','R','L','F','R','L','F','F'],['L','F','R','R','L','F','R','F'],['F','L','L','R','F','R','L','F'],['R','F','F','L','R','L','F','R']];
        this._psSeq=[]; this._psIdx=0; this._psRunning=false; this._psRound=1; this._psBest=best; this._psTimerInterval=null; this._psLimit=5000;
    }

    _psRenderSeq() {
        const icons={R:'▶',L:'◀',F:'▲'}, colors={R:'#e10600',L:'#00d2be',F:'#ffd700'};
        const cont=document.getElementById('ps-seq'); if(!cont) return;
        cont.innerHTML=this._psSeq.map((k,i)=>`<div class="ps-k ${i<this._psIdx?'done':i===this._psIdx?'active':''}" id="psk${i}" style="color:${colors[k]};border-color:${i===this._psIdx?colors[k]:'#2a2a2a'}">${icons[k]}</div>`).join('');
    }

    _psStart() {
        this._psSeq=this._psSeqs[Math.floor(Math.random()*this._psSeqs.length)];
        this._psIdx=0; this._psRunning=true; this._psStartTime=performance.now();
        document.getElementById('ps-btn').disabled=true;
        document.getElementById('ps-status').textContent='GO!';
        document.getElementById('ps-status').style.color='#00d2be';
        this._psRenderSeq();
        clearInterval(this._psTimerInterval);
        this._psTimerInterval=setInterval(()=>{
            const el=performance.now()-this._psStartTime;
            const pct=Math.max(0,100-(el/this._psLimit)*100);
            const bar=document.getElementById('ps-tbar');
            if(bar){bar.style.width=pct+'%';bar.style.background=pct>50?'#00d2be':pct>25?'#ff6b00':'#e10600';}
            if(el>this._psLimit){clearInterval(this._psTimerInterval);this._psFail('TOO SLOW! 🐢');}
        },60);
    }

    _psTap(key) {
        if(!this._psRunning) return;
        if(key===this._psSeq[this._psIdx]){
            this._psIdx++; this._psRenderSeq();
            if(this._psIdx>=this._psSeq.length){
                clearInterval(this._psTimerInterval);
                const t=((performance.now()-this._psStartTime)/1000).toFixed(2);
                this._psRunning=false;
                document.getElementById('ps-time').textContent=t+'s';
                if(!this._psBest||parseFloat(t)<this._psBest){
                    this._psBest=parseFloat(t); localStorage.setItem('f1_best_pitstop',t);
                    document.getElementById('ps-best').textContent=t+'s';
                    document.getElementById('ps-status').textContent=`⭐ NEW BEST: ${t}s!`;
                    document.getElementById('ps-status').style.color='#ffd700';
                } else {
                    document.getElementById('ps-status').textContent=`PIT OUT! ${t}s 🏁`;
                    document.getElementById('ps-status').style.color='#00d2be';
                }
                this._psRound++; document.getElementById('ps-round').textContent=this._psRound;
                document.getElementById('ps-tbar').style.width='100%';
                setTimeout(()=>{const b=document.getElementById('ps-btn');if(b){b.disabled=false;b.textContent='🔧 NEXT STOP';}},900);
            }
        } else {
            const el=document.getElementById('psk'+this._psIdx);
            if(el){el.classList.add('wrong');setTimeout(()=>el.classList.remove('wrong'),380);}
        }
    }

    _psFail(msg) {
        this._psRunning=false; clearInterval(this._psTimerInterval);
        const el=document.getElementById('ps-status');
        if(el){el.textContent=msg;el.style.color='#e10600';}
        setTimeout(()=>{const b=document.getElementById('ps-btn');if(b)b.disabled=false;},900);
    }

    /* ════════════════════════════════════════════
       GAME 3 — DRIVER MEMORY MATCH
    ════════════════════════════════════════════ */
    _gameMemory(body) {
        const best = parseInt(localStorage.getItem('f1_best_memory')) || null;
        const drivers = [
            {id:'ver',label:'Verstappen',flag:'🇳🇱',color:'#0061ff'},
            {id:'ham',label:'Hamilton',  flag:'🇬🇧',color:'#e10600'},
            {id:'nor',label:'Norris',    flag:'🇬🇧',color:'#ff8000'},
            {id:'lec',label:'Leclerc',   flag:'🇲🇨',color:'#e8002d'},
            {id:'rus',label:'Russell',   flag:'🇬🇧',color:'#00d2be'},
            {id:'alo',label:'Alonso',    flag:'🇪🇸',color:'#006f62'},
        ];
        const pairs = [...drivers,...drivers].map((d,i)=>({...d,uid:i}));
        for(let i=pairs.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pairs[i],pairs[j]]=[pairs[j],pairs[i]];}

        body.innerHTML = `
        <style>
            .mem-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:9px; margin:1.1rem 0; }
            .mem-card { aspect-ratio:1; cursor:pointer; perspective:600px; user-select:none; }
            .mem-inner { width:100%; height:100%; position:relative; transform-style:preserve-3d; transition:transform 0.38s ease; border-radius:10px; }
            .mem-card.flipped .mem-inner,
            .mem-card.matched .mem-inner { transform:rotateY(180deg); }
            .mem-face,.mem-back { position:absolute; inset:0; border-radius:10px; display:flex; flex-direction:column; align-items:center; justify-content:center; backface-visibility:hidden; -webkit-backface-visibility:hidden; }
            .mem-back { background:#1a1a1a; border:2px solid #2a2a2a; font-size:1.6rem; }
            .mem-back:hover { border-color:#3a3a3a; background:#222; }
            .mem-face { transform:rotateY(180deg); border:2px solid; font-family:'Orbitron',sans-serif; font-size:0.6rem; font-weight:700; letter-spacing:0.5px; text-align:center; padding:6px; gap:3px; }
            .mem-flag { font-size:1.4rem; line-height:1; }
            .mem-name { font-size:0.55rem; }
            .mem-card.matched .mem-face { opacity:0.45; }
            .mem-info { text-align:center; font-family:'Orbitron',sans-serif; font-size:1.1rem; font-weight:700; color:#e10600; }
        </style>
        <div class="g-score-bar">
            <div class="g-score-item"><div class="g-score-val mem-info" id="mem-time">0s</div><div class="g-score-lbl">Time</div></div>
            <div class="g-score-item"><div class="g-score-val" id="mem-pairs">0/6</div><div class="g-score-lbl">Pairs Found</div></div>
            <div class="g-score-item"><div class="g-score-val" id="mem-best">${best ? best+'s' : '--'}</div><div class="g-score-lbl">Best</div></div>
        </div>
        <div class="mem-grid" id="mem-grid">
            ${pairs.map((d,i)=>`
            <div class="mem-card" id="mc${i}" onclick="window.gamesPage._memFlip(${i},'${d.id}',${d.uid})">
                <div class="mem-inner">
                    <div class="mem-back">🏎️</div>
                    <div class="mem-face" style="background:rgba(0,0,0,0.4);border-color:${d.color};color:${d.color}">
                        <div class="mem-flag">${d.flag}</div>
                        <div class="mem-name">${d.label}</div>
                    </div>
                </div>
            </div>`).join('')}
        </div>
        <div style="text-align:center" id="mem-start-wrap">
            <button class="g-btn g-btn-primary" onclick="window.gamesPage._memStart()">🃏 START GAME</button>
        </div>`;

        this._memFlipped=[]; this._memMatched=0; this._memLocked=true; this._memStart_t=null; this._memTimerInt=null; this._memBest=best; this._memPairs=pairs;
    }

    _memStart() {
        document.getElementById('mem-start-wrap').innerHTML='';
        this._memLocked=false;
        this._memStart_t=Date.now();
        this._memTimerInt=setInterval(()=>{
            const el=document.getElementById('mem-time');
            if(el) el.textContent=Math.floor((Date.now()-this._memStart_t)/1000)+'s';
        },500);
    }

    _memFlip(idx, driverId, uid) {
        if(this._memLocked) return;
        const card=document.getElementById('mc'+idx);
        if(!card||card.classList.contains('flipped')||card.classList.contains('matched')) return;
        card.classList.add('flipped');
        this._memFlipped.push({idx,driverId,uid});
        if(this._memFlipped.length===2){
            this._memLocked=true;
            const[a,b]=this._memFlipped;
            if(a.driverId===b.driverId&&a.uid!==b.uid){
                setTimeout(()=>{
                    document.getElementById('mc'+a.idx).classList.add('matched');
                    document.getElementById('mc'+b.idx).classList.add('matched');
                    this._memMatched++;
                    document.getElementById('mem-pairs').textContent=this._memMatched+'/6';
                    this._memFlipped=[]; this._memLocked=false;
                    if(this._memMatched===6) this._memFinish();
                },500);
            } else {
                setTimeout(()=>{
                    document.getElementById('mc'+a.idx).classList.remove('flipped');
                    document.getElementById('mc'+b.idx).classList.remove('flipped');
                    this._memFlipped=[]; this._memLocked=false;
                },850);
            }
        }
    }

    _memFinish() {
        clearInterval(this._memTimerInt);
        const t=Math.floor((Date.now()-this._memStart_t)/1000);
        if(!this._memBest||t<this._memBest){this._memBest=t;localStorage.setItem('f1_best_memory',t);}
        let grade,color;
        if(t<18){grade='PHOTOGRAPHIC MEMORY 🧠';color='#ffd700';}
        else if(t<32){grade='SHARP MIND 🎯';color='#00d2be';}
        else if(t<50){grade='GOOD EFFORT 👍';color='#ff6b00';}
        else{grade='KEEP PRACTISING 📚';color='#e10600';}
        const mb=document.getElementById('game-modal-body');
        if(mb) mb.innerHTML+=`<div class="g-result-box"><div class="g-result-big" style="color:${color}">${t}s</div><div class="g-result-label">${grade}</div><div style="margin-top:1.4rem"><button class="g-btn g-btn-primary" onclick="window.gamesPage.openGame('memory')">🔄 Play Again</button></div></div>`;
    }

    /* ════════════════════════════════════════════
       GAME 4 — PODIUM PREDICTOR
    ════════════════════════════════════════════ */
    _gamePodium(body) {
        const best=parseInt(localStorage.getItem('f1_best_podium'))||0;
        const scenarios=[
            {race:'Monaco GP',condition:'☀️ Dry',desc:'Street circuit. No overtaking. Qualifying decides everything.',drivers:['Leclerc','Verstappen','Norris','Russell','Alonso'],answer:['Leclerc','Verstappen','Norris']},
            {race:'Spa GP',condition:'🌧️ Wet',desc:'Full wet conditions. Rain specialists shine here.',drivers:['Alonso','Hamilton','Verstappen','Norris','Sainz'],answer:['Verstappen','Alonso','Hamilton']},
            {race:'Monza GP',condition:'☀️ Dry',desc:'Temple of Speed. Low downforce. Slipstreaming battles on straights.',drivers:['Norris','Russell','Hamilton','Leclerc','Verstappen'],answer:['Russell','Hamilton','Norris']},
            {race:'Singapore GP',condition:'🌙 Night',desc:'Bumpy street track under lights. Ultra physical race.',drivers:['Verstappen','Alonso','Leclerc','Norris','Hamilton'],answer:['Alonso','Leclerc','Verstappen']},
            {race:'Silverstone GP',condition:'🌦️ Mixed',desc:'Fast sweeping corners. Mixed weather. Tyre management crucial.',drivers:['Hamilton','Russell','Norris','Verstappen','Leclerc'],answer:['Hamilton','Norris','Russell']},
        ];
        const q=scenarios[Math.floor(Math.random()*scenarios.length)];

        body.innerHTML=`
        <style>
            .pod-scenario{background:#0d0d0d;border-left:3px solid #ffd700;border-radius:8px;padding:1.1rem 1.4rem;margin-bottom:1.3rem;}
            .pod-race{font-family:'Orbitron',sans-serif;font-size:1rem;font-weight:700;color:#ffd700;margin-bottom:3px;}
            .pod-cond{font-family:'Rajdhani',sans-serif;font-size:0.85rem;color:rgba(255,255,255,0.4);margin-bottom:5px;letter-spacing:1px;}
            .pod-desc{font-family:'Rajdhani',sans-serif;font-size:0.95rem;color:rgba(255,255,255,0.6);line-height:1.5;}
            .pod-area{display:grid;grid-template-columns:1fr 1fr;gap:1.3rem;margin-bottom:1.3rem;}
            .pod-drivers h4,.pod-podium h4{font-family:'Orbitron',sans-serif;font-size:0.65rem;letter-spacing:3px;color:rgba(255,255,255,0.28);margin-bottom:8px;text-transform:uppercase;}
            .pod-driver-list{display:flex;flex-direction:column;gap:7px;}
            .pod-drv{padding:9px 12px;background:#1a1a1a;border:1px solid #2a2a2a;border-radius:8px;font-family:'Rajdhani',sans-serif;font-size:0.95rem;font-weight:600;cursor:grab;user-select:none;transition:all 0.18s;display:flex;align-items:center;gap:7px;}
            .pod-drv:hover{border-color:#444;background:#222;transform:translateX(4px);}
            .pod-drv.dragging{opacity:0.35;}
            .pod-slots{display:flex;flex-direction:column;gap:9px;}
            .pod-slot{min-height:50px;border-radius:8px;border:2px dashed #2a2a2a;display:flex;align-items:center;padding:0 12px;gap:9px;transition:all 0.18s;font-family:'Rajdhani',sans-serif;font-size:0.95rem;}
            .pod-slot.drag-over{border-color:#ffd700;background:rgba(255,215,0,0.04);}
            .pod-slot.filled{border-style:solid;}
            .slot-pos{font-family:'Orbitron',sans-serif;font-size:1.1rem;font-weight:900;min-width:28px;}
            .slot-name{font-weight:600;color:#fff;flex:1;}
            .slot-remove{cursor:pointer;color:rgba(255,255,255,0.25);font-size:0.9rem;transition:color 0.15s;}
            .slot-remove:hover{color:#e10600;}
            .p1{border-color:#ffd700;}.p1 .slot-pos{color:#ffd700;}
            .p2{border-color:#c0c0c0;}.p2 .slot-pos{color:#c0c0c0;}
            .p3{border-color:#cd7f32;}.p3 .slot-pos{color:#cd7f32;}
            .pod-rev-row{display:flex;align-items:center;gap:10px;padding:9px 14px;border-radius:8px;margin-bottom:7px;}
            .pod-rev-row.correct{background:rgba(0,210,190,0.08);border:1px solid rgba(0,210,190,0.25);}
            .pod-rev-row.wrong{background:rgba(225,6,0,0.06);border:1px solid rgba(225,6,0,0.18);}
        </style>
        <div class="g-score-bar">
            <div class="g-score-item"><div class="g-score-val" id="pod-round">1</div><div class="g-score-lbl">Round</div></div>
            <div class="g-score-item"><div class="g-score-val" id="pod-score">0</div><div class="g-score-lbl">Points</div></div>
            <div class="g-score-item"><div class="g-score-val" id="pod-best">${best} pts</div><div class="g-score-lbl">Best</div></div>
        </div>
        <div class="pod-scenario">
            <div class="pod-race">🏁 ${q.race}</div>
            <div class="pod-cond">${q.condition}</div>
            <div class="pod-desc">${q.desc}</div>
        </div>
        <div class="pod-area">
            <div class="pod-drivers">
                <h4>Drivers — Drag or tap</h4>
                <div class="pod-driver-list" id="pod-driver-list">
                    ${q.drivers.map(d=>`<div class="pod-drv" draggable="true" id="pd-${d}" ondragstart="window.gamesPage._podDragStart('${d}')" ondragend="window.gamesPage._podDragEnd()" onclick="window.gamesPage._podTap('${d}')">🏎️ ${d}</div>`).join('')}
                </div>
            </div>
            <div class="pod-podium">
                <h4>Podium</h4>
                <div class="pod-slots">
                    ${[['P1','🥇','p1'],['P2','🥈','p2'],['P3','🥉','p3']].map(([pos,trophy,cls])=>`
                    <div class="pod-slot ${cls}" id="slot-${pos}" ondragover="event.preventDefault();this.classList.add('drag-over')" ondragleave="this.classList.remove('drag-over')" ondrop="window.gamesPage._podDrop('${pos}',this)">
                        <span class="slot-pos">${pos}</span><span style="font-size:1.1rem">${trophy}</span>
                        <span class="slot-name" id="slot-name-${pos}">—</span>
                        <span class="slot-remove" id="slot-rm-${pos}" style="display:none" onclick="window.gamesPage._podRemove('${pos}')">✕</span>
                    </div>`).join('')}
                </div>
            </div>
        </div>
        <div style="text-align:center">
            <button class="g-btn g-btn-primary" id="pod-submit-btn" onclick="window.gamesPage._podSubmit()" disabled>🏆 LOCK IN PODIUM</button>
        </div>`;

        this._podQ=q; this._podSlots={P1:null,P2:null,P3:null}; this._podDragging=null; this._podRound=1; this._podScore=0; this._podBest=best;
    }

    _podDragStart(name){this._podDragging=name;const el=document.getElementById('pd-'+name);if(el)el.classList.add('dragging');}
    _podDragEnd(){if(this._podDragging){const el=document.getElementById('pd-'+this._podDragging);if(el)el.classList.remove('dragging');}}
    _podTap(name){const empty=['P1','P2','P3'].find(s=>!this._podSlots[s]);if(empty)this._podAssign(empty,name);}
    _podDrop(pos,slotEl){slotEl.classList.remove('drag-over');if(!this._podDragging)return;this._podAssign(pos,this._podDragging);this._podDragging=null;}

    _podAssign(pos,name){
        Object.keys(this._podSlots).forEach(s=>{if(this._podSlots[s]===name)this._podRemove(s);});
        if(this._podSlots[pos]){const prev=this._podSlots[pos];const pe=document.getElementById('pd-'+prev);if(pe)pe.style.display='flex';}
        this._podSlots[pos]=name;
        document.getElementById('slot-name-'+pos).textContent=name;
        document.getElementById('slot-rm-'+pos).style.display='block';
        document.getElementById('slot-'+pos).classList.add('filled');
        const drv=document.getElementById('pd-'+name);if(drv)drv.style.display='none';
        this._podCheckReady();
    }

    _podRemove(pos){
        const name=this._podSlots[pos];if(!name)return;
        this._podSlots[pos]=null;
        document.getElementById('slot-name-'+pos).textContent='—';
        document.getElementById('slot-rm-'+pos).style.display='none';
        document.getElementById('slot-'+pos).classList.remove('filled');
        const drv=document.getElementById('pd-'+name);if(drv)drv.style.display='flex';
        this._podCheckReady();
    }

    _podCheckReady(){const ready=this._podSlots.P1&&this._podSlots.P2&&this._podSlots.P3;const btn=document.getElementById('pod-submit-btn');if(btn)btn.disabled=!ready;}

    _podSubmit(){
        const ans=this._podQ.answer;
        const rows=['P1','P2','P3'].map((pos,i)=>{const pick=this._podSlots[pos];const correct=ans[i];const isRight=pick===correct;return{pos,pick,correct,isRight};});
        const pts=rows.filter(r=>r.isRight).length;
        this._podScore+=pts;
        if(this._podScore>this._podBest){this._podBest=this._podScore;localStorage.setItem('f1_best_podium',this._podScore);}
        document.getElementById('pod-score').textContent=this._podScore;
        document.getElementById('pod-best').textContent=this._podBest+' pts';

        const podArea=document.querySelector('.pod-area');
        if(podArea) podArea.outerHTML=`<div style="margin-bottom:1.2rem">
            ${rows.map(r=>`<div class="pod-rev-row ${r.isRight?'correct':'wrong'}">
                <span style="font-family:'Orbitron',sans-serif;font-size:0.85rem;font-weight:700;color:${r.pos==='P1'?'#ffd700':r.pos==='P2'?'#c0c0c0':'#cd7f32'}">${r.pos}</span>
                <span style="flex:1;font-family:'Rajdhani',sans-serif;font-size:1rem;">${r.isRight?'✅':'❌'} ${r.pick}</span>
                ${!r.isRight?`<span style="font-family:'Rajdhani',sans-serif;font-size:0.85rem;color:rgba(255,255,255,0.35)">→ ${r.correct}</span>`:''}
            </div>`).join('')}
            <div class="g-result-box">
                <div class="g-result-big" style="color:${pts===3?'#ffd700':pts>=1?'#00d2be':'#e10600'}">${pts}/3</div>
                <div class="g-result-label">${pts===3?'PERFECT PODIUM 🏆':pts===2?'RACE ENGINEER 🎧':pts===1?'DECENT CALL 👍':'BACK TO STRATEGY 📋'}</div>
                <div style="margin-top:1.2rem"><button class="g-btn g-btn-primary" onclick="window.gamesPage.openGame('podium')">🔄 Next Race</button></div>
            </div>
        </div>`;

        const submitWrap=document.getElementById('pod-submit-btn');
        if(submitWrap)submitWrap.style.display='none';
    }

    /* ════════════════════════════════════════════
       GAME 5 — F1 RACER (Canvas Dodge)
    ════════════════════════════════════════════ */
    _gameRacer(body) {
        const best=parseInt(localStorage.getItem('f1_best_racer'))||0;
        body.innerHTML=`
        <style>
            .racer-wrap{position:relative;text-align:center;}
            #racer-canvas{display:block;margin:0 auto;border-radius:10px;border:1px solid #2a2a2a;background:#111;touch-action:none;max-width:100%;}
            .racer-controls{display:flex;justify-content:center;gap:1rem;margin-top:1rem;}
            .racer-arrow{width:72px;height:72px;border-radius:12px;background:#1a1a1a;border:2px solid #2a2a2a;display:flex;align-items:center;justify-content:center;font-size:1.9rem;cursor:pointer;user-select:none;transition:all 0.1s;-webkit-tap-highlight-color:transparent;}
            .racer-arrow.pressed{background:#2a2a2a;border-color:#e10600;transform:scale(0.92);}
            .racer-overlay{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;border-radius:10px;background:rgba(0,0,0,0.82);gap:0.9rem;}
            .racer-overlay h3{font-family:'Orbitron',sans-serif;font-size:1.4rem;font-weight:900;color:#fff;}
            .racer-overlay p{font-family:'Rajdhani',sans-serif;font-size:0.95rem;color:rgba(255,255,255,0.45);}
        </style>
        <div class="g-score-bar">
            <div class="g-score-item"><div class="g-score-val" id="rc-score">0</div><div class="g-score-lbl">Score</div></div>
            <div class="g-score-item"><div class="g-score-val" id="rc-speed">1.0x</div><div class="g-score-lbl">Speed</div></div>
            <div class="g-score-item"><div class="g-score-val" id="rc-best">${best}</div><div class="g-score-lbl">Best</div></div>
        </div>
        <div class="racer-wrap">
            <canvas id="racer-canvas" width="360" height="320"></canvas>
            <div class="racer-overlay" id="racer-overlay">
                <h3>🏎️ F1 RACER</h3>
                <p>Dodge rivals &amp; stay on track!</p>
                <p style="font-size:0.8rem;color:rgba(255,255,255,0.25)">Arrow buttons below or ← → keyboard</p>
                <button class="g-btn g-btn-primary" onclick="window.gamesPage._rcStart()">⚡ START RACE</button>
            </div>
        </div>
        <div class="racer-controls">
            <div class="racer-arrow" id="rc-left"  onpointerdown="window.gamesPage._rcKey('left',true)"  onpointerup="window.gamesPage._rcKey('left',false)"  onpointerleave="window.gamesPage._rcKey('left',false)">◀</div>
            <div class="racer-arrow" id="rc-right" onpointerdown="window.gamesPage._rcKey('right',true)" onpointerup="window.gamesPage._rcKey('right',false)" onpointerleave="window.gamesPage._rcKey('right',false)">▶</div>
        </div>`;

        this._rcRunning=false; this._rcScore=0; this._rcBest=best;
        this._rcKeys={left:false,right:false}; this._racerLoop=null;
        this._rcKeyDown=(e)=>{if(e.key==='ArrowLeft')this._rcKey('left',true);if(e.key==='ArrowRight')this._rcKey('right',true);};
        this._rcKeyUp  =(e)=>{if(e.key==='ArrowLeft')this._rcKey('left',false);if(e.key==='ArrowRight')this._rcKey('right',false);};
        document.addEventListener('keydown',this._rcKeyDown);
        document.addEventListener('keyup',  this._rcKeyUp);
    }

    _rcKey(dir,down){
        this._rcKeys[dir]=down;
        const el=document.getElementById('rc-'+dir);
        if(el) down?el.classList.add('pressed'):el.classList.remove('pressed');
    }

    _rcStart(){
        const overlay=document.getElementById('racer-overlay');
        if(overlay)overlay.style.display='none';
        const canvas=document.getElementById('racer-canvas');
        const ctx=canvas.getContext('2d');
        const W=canvas.width,H=canvas.height;

        const trackL=W*0.15, trackR=W*0.85;
        const laneW=(trackR-trackL)/4;
        const lanes=[trackL+laneW*0.5, trackL+laneW*1.5, trackL+laneW*2.5, trackL+laneW*3.5];

        let playerX=W/2, playerY=H-65;
        const pw=24,ph=42;
        let rivals=[], score=0, speed=3, roadOff=0, frame=0;
        this._rcRunning=true;

        const spawnRival=()=>{
            rivals.push({x:lanes[Math.floor(Math.random()*lanes.length)],y:-55,color:['#e10600','#0061ff','#ff8000','#9b59b6'][Math.floor(Math.random()*4)]});
        };

        const drawCar=(x,y,color,isPlayer)=>{
            const w=isPlayer?pw:20,h=isPlayer?ph:36;
            ctx.save();
            const g=ctx.createLinearGradient(x,y-h/2,x,y+h/2);
            g.addColorStop(0,color); g.addColorStop(1,'#111');
            ctx.fillStyle=g;
            ctx.beginPath(); ctx.roundRect(x-w/2,y-h/2,w,h,5); ctx.fill();
            ctx.fillStyle='rgba(0,0,0,0.55)';
            ctx.beginPath(); ctx.roundRect(x-w*0.27,y-h*0.18,w*0.54,h*0.28,3); ctx.fill();
            ctx.fillStyle=color;
            ctx.fillRect(x-w/2-3,y+h*0.28,w+6,4);
            ctx.fillRect(x-w/2-3,y-h/2-3,w+6,3);
            ctx.fillStyle='#1a1a1a';
            [[-1,-0.33],[1,-0.33],[-1,0.33],[1,0.33]].forEach(([sx,sy])=>{
                ctx.beginPath(); ctx.roundRect(x+sx*(w/2+1)-3.5,y+sy*h-4.5,7,9,2); ctx.fill();
            });
            if(isPlayer){
                ctx.fillStyle='rgba(225,100,0,0.55)';
                ctx.beginPath(); ctx.ellipse(x,y+h/2+5,4.5,9,0,0,Math.PI*2); ctx.fill();
            }
            ctx.restore();
        };

        const loop=()=>{
            if(!this._rcRunning)return;
            frame++; roadOff+=speed; score++;
            speed=3+Math.floor(score/220)*0.45;

            if(this._rcKeys.left)  playerX=Math.max(trackL+pw/2,  playerX-4.5);
            if(this._rcKeys.right) playerX=Math.min(trackR-pw/2, playerX+4.5);

            if(frame%Math.max(52-Math.floor(score/160),22)===0) spawnRival();
            rivals.forEach(r=>r.y+=speed*1.35);
            rivals=rivals.filter(r=>r.y<H+70);

            // Draw
            ctx.fillStyle='#111'; ctx.fillRect(0,0,W,H);
            // Grass
            ctx.fillStyle='#131a13'; ctx.fillRect(0,0,trackL,H); ctx.fillRect(trackR,0,W-trackR,H);
            // Tarmac
            ctx.fillStyle='#1c1c1c'; ctx.fillRect(trackL,0,trackR-trackL,H);
            // Edge lines
            ctx.strokeStyle='#e10600'; ctx.lineWidth=3;
            ctx.beginPath(); ctx.moveTo(trackL,0); ctx.lineTo(trackL,H); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(trackR,0); ctx.lineTo(trackR,H); ctx.stroke();
            // Lane dashes
            ctx.strokeStyle='rgba(255,255,255,0.08)'; ctx.lineWidth=1.5; ctx.setLineDash([18,22]);
            for(let i=1;i<4;i++){const lx=trackL+laneW*i;ctx.beginPath();ctx.moveTo(lx,0);ctx.lineTo(lx,H);ctx.stroke();}
            ctx.setLineDash([]);
            // Road marks
            for(let y=(roadOff%55)-55;y<H+55;y+=55){ctx.fillStyle='rgba(255,255,255,0.04)';ctx.fillRect(trackL+2,y,trackR-trackL-4,2);}

            rivals.forEach(r=>drawCar(r.x,r.y,r.color,false));
            drawCar(playerX,playerY,'#00d2be',true);

            // HUD
            ctx.fillStyle='rgba(0,0,0,0.5)';ctx.fillRect(6,6,80,26);ctx.fillRect(W-86,6,80,26);
            ctx.fillStyle='#fff';ctx.font='bold 10px Orbitron,sans-serif';
            ctx.fillText('SCORE: '+score,10,24);
            ctx.fillText('SPD: '+speed.toFixed(1)+'x',W-82,24);

            const scEl=document.getElementById('rc-score');const spEl=document.getElementById('rc-speed');
            if(scEl)scEl.textContent=score;if(spEl)spEl.textContent=speed.toFixed(1)+'x';

            // Collision
            for(const r of rivals){
                if(Math.abs(playerX-r.x)<(pw/2+10)&&Math.abs(playerY-r.y)<(ph/2+18)){this._rcGameOver(score);return;}
            }
            if(playerX<trackL+pw/2-8||playerX>trackR-pw/2+8){this._rcGameOver(score);return;}

            this._racerLoop=requestAnimationFrame(loop);
        };
        this._racerLoop=requestAnimationFrame(loop);
    }

    _rcGameOver(score){
        this._rcRunning=false;
        cancelAnimationFrame(this._racerLoop);
        document.removeEventListener('keydown',this._rcKeyDown);
        document.removeEventListener('keyup',  this._rcKeyUp);
        if(score>this._rcBest){this._rcBest=score;localStorage.setItem('f1_best_racer',score);const el=document.getElementById('rc-best');if(el)el.textContent=score;}
        let grade,color;
        if(score>800){grade='WORLD CHAMPION 🏆';color='#ffd700';}
        else if(score>500){grade='PODIUM FINISHER 🥇';color='#00d2be';}
        else if(score>250){grade='POINTS SCORER 📈';color='#ff6b00';}
        else{grade='BACKMARKER 🏳️';color='#e10600';}
        const ov=document.getElementById('racer-overlay');
        if(ov){
            ov.style.display='flex';
            ov.innerHTML=`<h3 style="color:#e10600">CRASHED OUT! 💥</h3><div style="font-family:'Orbitron',sans-serif;font-size:2.5rem;font-weight:900;color:${color}">${score}</div><p>${grade}</p><button class="g-btn g-btn-primary" onclick="window.gamesPage.openGame('racer')">🔄 Try Again</button>`;
        }
    }
}

window.GamesPage = GamesPage;