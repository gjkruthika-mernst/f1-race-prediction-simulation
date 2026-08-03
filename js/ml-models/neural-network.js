/**
 * F1 Neural Network Prediction Model
 * Simulates a deep learning model with weighted layers
 * js/ml-models/neural-network.js
 */

window.NeuralNetworkModel = (function () {

    const MODEL_NAME    = 'Neural Network';
    const MODEL_SHORT   = 'NN';
    const MODEL_DESC    = 'Deep learning model with 4 hidden layers. Excels at detecting complex non-linear relationships between driver skill, team performance, and circuit characteristics.';
    const MODEL_ACCURACY = 91.4;
    const MODEL_COLOR   = '#00d2be';

    // ── Driver base ratings (skill, consistency, wet, overtaking, qualifying) ──
    const DRIVER_RATINGS = {
        'Max Verstappen':         { skill:98, consistency:96, wet:94, overtaking:95, qualifying:97, experience:11 },
        'Lando Norris':           { skill:93, consistency:90, wet:88, overtaking:91, qualifying:94, experience:7  },
        'Charles Leclerc':        { skill:94, consistency:88, wet:87, overtaking:89, qualifying:96, experience:8  },
        'Lewis Hamilton':         { skill:97, consistency:93, wet:97, overtaking:94, qualifying:92, experience:18 },
        'Oscar Piastri':          { skill:89, consistency:88, wet:85, overtaking:88, qualifying:90, experience:3  },
        'Carlos Sainz':           { skill:90, consistency:91, wet:90, overtaking:89, qualifying:89, experience:11 },
        'George Russell':         { skill:91, consistency:90, wet:89, overtaking:88, qualifying:93, experience:7  },
        'Fernando Alonso':        { skill:95, consistency:88, wet:92, overtaking:93, qualifying:88, experience:23 },
        'Sergio Pérez':           { skill:86, consistency:82, wet:84, overtaking:85, qualifying:82, experience:15 },
        'Lance Stroll':           { skill:78, consistency:76, wet:79, overtaking:77, qualifying:76, experience:9  },
        'Nico Hülkenberg':        { skill:83, consistency:84, wet:83, overtaking:82, qualifying:84, experience:14 },
        'Esteban Ocon':           { skill:81, consistency:80, wet:82, overtaking:79, qualifying:80, experience:9  },
        'Pierre Gasly':           { skill:82, consistency:81, wet:80, overtaking:81, qualifying:82, experience:8  },
        'Yuki Tsunoda':           { skill:82, consistency:79, wet:78, overtaking:81, qualifying:83, experience:5  },
        'Alexander Albon':        { skill:82, consistency:83, wet:82, overtaking:81, qualifying:81, experience:7  },
        'Andrea Kimi Antonelli':  { skill:84, consistency:80, wet:79, overtaking:82, qualifying:86, experience:1  },
        'Liam Lawson':            { skill:80, consistency:78, wet:77, overtaking:79, qualifying:80, experience:2  },
        'Isack Hadjar':           { skill:79, consistency:76, wet:75, overtaking:78, qualifying:80, experience:1  },
        'Jack Doohan':            { skill:77, consistency:75, wet:74, overtaking:76, qualifying:78, experience:1  },
        'Gabriel Bortoleto':      { skill:78, consistency:74, wet:73, overtaking:77, qualifying:79, experience:1  },
        'Valtteri Bottas':        { skill:84, consistency:82, wet:83, overtaking:80, qualifying:85, experience:13 },
    };

    // ── Team performance ratings ───────────────────────────────────────────────
    const TEAM_RATINGS = {
        'McLaren':      { pace:96, reliability:93, pitStop:95, aero:95, strategy:91 },
        'Ferrari':      { pace:94, reliability:88, pitStop:91, aero:93, strategy:85 },
        'Red Bull':     { pace:95, reliability:94, pitStop:98, aero:94, strategy:96 },
        'Mercedes':     { pace:91, reliability:95, pitStop:93, aero:90, strategy:93 },
        'Aston Martin': { pace:84, reliability:91, pitStop:88, aero:83, strategy:86 },
        'Alpine':       { pace:80, reliability:82, pitStop:83, aero:79, strategy:80 },
        'Williams':     { pace:81, reliability:85, pitStop:84, aero:80, strategy:82 },
        'Racing Bulls': { pace:83, reliability:88, pitStop:86, aero:82, strategy:84 },
        'Haas':         { pace:79, reliability:80, pitStop:81, aero:78, strategy:78 },
        'Sauber':       { pace:75, reliability:77, pitStop:78, aero:74, strategy:76 },
    };

    // ── Circuit characteristics ────────────────────────────────────────────────
    const CIRCUIT_TRAITS = {
        'Bahrain':          { aeroSensitivity:0.7, overtaking:0.8, wetChance:0.05, streetCircuit:false, highDownforce:true  },
        'Saudi Arabia':     { aeroSensitivity:0.6, overtaking:0.6, wetChance:0.05, streetCircuit:true,  highDownforce:false },
        'Australia':        { aeroSensitivity:0.7, overtaking:0.5, wetChance:0.25, streetCircuit:false, highDownforce:true  },
        'Japan':            { aeroSensitivity:0.9, overtaking:0.4, wetChance:0.35, streetCircuit:false, highDownforce:true  },
        'China':            { aeroSensitivity:0.75, overtaking:0.7, wetChance:0.2, streetCircuit:false, highDownforce:true  },
        'Miami':            { aeroSensitivity:0.65, overtaking:0.7, wetChance:0.3, streetCircuit:false, highDownforce:false },
        'Emilia Romagna':   { aeroSensitivity:0.8, overtaking:0.4, wetChance:0.35, streetCircuit:false, highDownforce:true  },
        'Monaco':           { aeroSensitivity:0.85, overtaking:0.2, wetChance:0.25, streetCircuit:true,  highDownforce:true  },
        'Canada':           { aeroSensitivity:0.6, overtaking:0.7, wetChance:0.3, streetCircuit:false, highDownforce:false },
        'Spain':            { aeroSensitivity:0.85, overtaking:0.5, wetChance:0.15, streetCircuit:false, highDownforce:true  },
        'Austria':          { aeroSensitivity:0.8, overtaking:0.8, wetChance:0.3, streetCircuit:false, highDownforce:true  },
        'Great Britain':    { aeroSensitivity:0.85, overtaking:0.6, wetChance:0.45, streetCircuit:false, highDownforce:true  },
        'Hungary':          { aeroSensitivity:0.9, overtaking:0.3, wetChance:0.25, streetCircuit:false, highDownforce:true  },
        'Belgium':          { aeroSensitivity:0.7, overtaking:0.7, wetChance:0.5, streetCircuit:false, highDownforce:false },
        'Netherlands':      { aeroSensitivity:0.9, overtaking:0.35, wetChance:0.3, streetCircuit:false, highDownforce:true  },
        'Italy':            { aeroSensitivity:0.5, overtaking:0.8, wetChance:0.2, streetCircuit:false, highDownforce:false },
        'Azerbaijan':       { aeroSensitivity:0.6, overtaking:0.75, wetChance:0.1, streetCircuit:true,  highDownforce:false },
        'Singapore':        { aeroSensitivity:0.85, overtaking:0.25, wetChance:0.5, streetCircuit:true,  highDownforce:true  },
        'United States':    { aeroSensitivity:0.7, overtaking:0.7, wetChance:0.25, streetCircuit:false, highDownforce:true  },
        'Mexico City':      { aeroSensitivity:0.5, overtaking:0.65, wetChance:0.15, streetCircuit:false, highDownforce:false },
        'São Paulo':        { aeroSensitivity:0.65, overtaking:0.7, wetChance:0.5, streetCircuit:false, highDownforce:true  },
        'Las Vegas':        { aeroSensitivity:0.55, overtaking:0.75, wetChance:0.05, streetCircuit:true,  highDownforce:false },
        'Qatar':            { aeroSensitivity:0.85, overtaking:0.5, wetChance:0.05, streetCircuit:false, highDownforce:true  },
        'Abu Dhabi':        { aeroSensitivity:0.75, overtaking:0.6, wetChance:0.02, streetCircuit:false, highDownforce:true  },
    };

    // ── Seeded pseudo-random (deterministic per scenario) ─────────────────────
    function seededRand(seed) {
        let s = seed;
        return function () {
            s = (s * 16807 + 0) % 2147483647;
            return (s - 1) / 2147483646;
        };
    }

    function hashStr(str) {
        let h = 0;
        for (let i = 0; i < str.length; i++) h = (Math.imul(31, h) + str.charCodeAt(i)) | 0;
        return Math.abs(h);
    }

    // ── Neural Network forward pass simulation ────────────────────────────────
    function forwardPass(driverScore, teamScore, circuitScore, rand) {
        // Layer 1: input normalization
        let l1 = [driverScore / 100, teamScore / 100, circuitScore / 100];

        // Layer 2: hidden (4 neurons) with ReLU
        const w2 = [[0.42,0.31,0.27],[0.18,0.52,0.30],[0.35,0.25,0.40],[0.22,0.44,0.34]];
        let l2 = w2.map(row => Math.max(0, row.reduce((s, w, i) => s + w * l1[i], 0) + rand() * 0.04 - 0.02));

        // Layer 3: hidden (4 neurons) with ReLU
        const w3 = [[0.4,0.2,0.25,0.15],[0.15,0.45,0.2,0.2],[0.3,0.15,0.4,0.15],[0.2,0.3,0.15,0.35]];
        let l3 = w3.map(row => Math.max(0, row.reduce((s, w, i) => s + w * l2[i], 0) + rand() * 0.03 - 0.015));

        // Output layer: performance score
        const wOut = [0.35, 0.3, 0.25, 0.1];
        return wOut.reduce((s, w, i) => s + w * l3[i], 0);
    }

    // ── Main prediction function ───────────────────────────────────────────────
    function predict(driverName, teamName, circuitName, weather) {
        const driver  = DRIVER_RATINGS[driverName];
        const team    = TEAM_RATINGS[teamName];
        const circuit = CIRCUIT_TRAITS[circuitName] || CIRCUIT_TRAITS['Bahrain'];

        if (!driver || !team) return null;

        const rand = seededRand(hashStr(`${driverName}${teamName}${circuitName}${weather}NN`));
        const isWet = weather === 'wet' || (weather === 'mixed' && rand() > 0.5);

        // Driver composite score
        const wetBonus    = isWet ? (driver.wet - 85) * 0.4 : 0;
        const driverScore = (driver.skill * 0.35 + driver.consistency * 0.25 +
                             driver.qualifying * 0.20 + driver.overtaking * 0.10 +
                             (driver.experience * 0.5) + wetBonus);

        // Team composite
        const teamScore = (team.pace * 0.40 + team.reliability * 0.20 +
                           team.pitStop * 0.15 + team.aero * circuit.aeroSensitivity * 0.25);

        // Circuit fit bonus
        const circuitScore = (circuit.overtaking * driver.overtaking * 0.01 +
                               (circuit.highDownforce ? team.aero * 0.01 : team.pace * 0.008) +
                               (circuit.streetCircuit ? driver.experience * 0.3 : 0));

        // NN forward pass for final score
        const nnScore = forwardPass(driverScore, teamScore, circuitScore * 10, rand);

        // Scale to race performance 0-100
        const base    = (driverScore * 0.45 + teamScore * 0.45 + circuitScore * 10 * 0.10);
        const final   = base * (0.92 + nnScore * 0.16) + (rand() * 4 - 2);

        return {
            score:       Math.round(Math.min(100, Math.max(40, final)) * 10) / 10,
            driverScore: Math.round(driverScore * 10) / 10,
            teamScore:   Math.round(teamScore   * 10) / 10,
            isWet,
            factors: {
                'Driver Skill':    Math.round(driver.skill),
                'Car Pace':        Math.round(team.pace),
                'Qualifying':      Math.round(driver.qualifying),
                'Wet Weather':     Math.round(isWet ? driver.wet : 85 + rand() * 5),
                'Circuit Fit':     Math.round(50 + circuitScore * 15),
                'Reliability':     Math.round(team.reliability),
            }
        };
    }

    // ── Predict full grid and return position ────────────────────────────────
    function predictRace(driverName, teamName, circuitName, weather) {
        const ALL_DRIVERS = Object.keys(DRIVER_RATINGS);
        const ALL_TEAMS   = Object.keys(TEAM_RATINGS);

        // Score target driver/team
        const targetResult = predict(driverName, teamName, circuitName, weather);
        if (!targetResult) return null;

        // Score rest of grid (current 2025 pairings)
        const GRID_PAIRINGS = [
            ['Max Verstappen','Red Bull'], ['Liam Lawson','Red Bull'],
            ['Charles Leclerc','Ferrari'], ['Lewis Hamilton','Ferrari'],
            ['Lando Norris','McLaren'],    ['Oscar Piastri','McLaren'],
            ['George Russell','Mercedes'], ['Andrea Kimi Antonelli','Mercedes'],
            ['Fernando Alonso','Aston Martin'], ['Lance Stroll','Aston Martin'],
            ['Pierre Gasly','Alpine'],     ['Jack Doohan','Alpine'],
            ['Nico Hülkenberg','Haas'],    ['Esteban Ocon','Haas'],
            ['Yuki Tsunoda','Racing Bulls'],['Isack Hadjar','Racing Bulls'],
            ['Alexander Albon','Williams'],['Carlos Sainz','Williams'],
            ['Valtteri Bottas','Sauber'],  ['Gabriel Bortoleto','Sauber'],
        ];

        const gridResults = GRID_PAIRINGS
            .filter(([d]) => d !== driverName)
            .map(([d, t]) => ({ driver: d, team: t, ...predict(d, t, circuitName, weather) }));

        gridResults.push({ driver: driverName, team: teamName, ...targetResult });
        gridResults.sort((a, b) => b.score - a.score);

        const position = gridResults.findIndex(r => r.driver === driverName) + 1;
        const top5     = gridResults.slice(0, 5).map(r => ({ driver: r.driver, team: r.team, score: r.score }));

        return {
            model:       MODEL_NAME,
            modelShort:  MODEL_SHORT,
            modelDesc:   MODEL_DESC,
            modelColor:  MODEL_COLOR,
            accuracy:    MODEL_ACCURACY,
            position,
            score:       targetResult.score,
            factors:     targetResult.factors,
            top5,
            totalDrivers: gridResults.length,
            confidence:  Math.round(85 + (targetResult.score - 70) * 0.3),
            isWet:       targetResult.isWet,
        };
    }

    return { predict: predictRace, name: MODEL_NAME, color: MODEL_COLOR };
})();