// js/pages/weather.js

class WeatherPage {
    constructor() {
        this.currentCircuit = null;
        this.weatherData = null;
        this.chart = null;
        this.init();
    }

    init() {
        // Initialize weather data
        this.weatherData = this.generateWeatherData();
        
        // Set up event listeners
        this.setupEventListeners();
        
        // Initialize circuit selector
        this.populateCircuitSelector();
        
        // Render initial weather ratings
        this.renderWeatherRatings();
        
        // Initialize weather map
        this.initWeatherMap();
    }

    // Called when page becomes active (from app.js)
    onShow() {
        this.refreshData();
    }

    generateWeatherData() {
        // Historical weather patterns for each circuit
        return {
            'monza': {
                name: 'Monza',
                country: 'Italy',
                rainProbability: 35,
                rainyRaces: 4,
                totalRaces: 10,
                avgTemp: 24,
                windSpeed: 12,
                historicalRain: [0, 1, 0, 0, 1, 0, 0, 1, 0, 0] // Last 10 races (1 = rain)
            },
            'spa': {
                name: 'Spa-Francorchamps',
                country: 'Belgium',
                rainProbability: 65,
                rainyRaces: 7,
                totalRaces: 10,
                avgTemp: 18,
                windSpeed: 18,
                historicalRain: [1, 1, 0, 1, 1, 0, 1, 1, 1, 0]
            },
            'silverstone': {
                name: 'Silverstone',
                country: 'UK',
                rainProbability: 45,
                rainyRaces: 5,
                totalRaces: 10,
                avgTemp: 19,
                windSpeed: 15,
                historicalRain: [0, 1, 0, 1, 0, 1, 0, 0, 1, 1]
            },
            'interlagos': {
                name: 'Interlagos',
                country: 'Brazil',
                rainProbability: 55,
                rainyRaces: 6,
                totalRaces: 10,
                avgTemp: 22,
                windSpeed: 14,
                historicalRain: [1, 0, 1, 1, 0, 1, 0, 1, 0, 1]
            },
            'monaco': {
                name: 'Monaco',
                country: 'Monaco',
                rainProbability: 25,
                rainyRaces: 3,
                totalRaces: 10,
                avgTemp: 26,
                windSpeed: 8,
                historicalRain: [0, 0, 1, 0, 0, 1, 0, 0, 1, 0]
            },
            'suzuka': {
                name: 'Suzuka',
                country: 'Japan',
                rainProbability: 50,
                rainyRaces: 5,
                totalRaces: 10,
                avgTemp: 21,
                windSpeed: 16,
                historicalRain: [0, 1, 1, 0, 0, 1, 0, 1, 0, 1]
            },
            'singapore': {
                name: 'Marina Bay',
                country: 'Singapore',
                rainProbability: 70,
                rainyRaces: 8,
                totalRaces: 10,
                avgTemp: 30,
                windSpeed: 10,
                historicalRain: [1, 1, 1, 0, 1, 1, 1, 0, 1, 1]
            },
            'zandvoort': {
                name: 'Zandvoort',
                country: 'Netherlands',
                rainProbability: 60,
                rainyRaces: 6,
                totalRaces: 10,
                avgTemp: 19,
                windSpeed: 22,
                historicalRain: [1, 0, 1, 1, 0, 1, 0, 1, 1, 0]
            }
        };
    }

    setupEventListeners() {
        // Circuit selection
        const circuitSelect = document.getElementById('weather-circuit-select');
        if (circuitSelect) {
            circuitSelect.addEventListener('change', (e) => {
                this.selectCircuit(e.target.value);
            });
        }

        // Weather scenario buttons
        document.querySelectorAll('.weather-scenario-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.weather-scenario-btn').forEach(b => 
                    b.classList.remove('active'));
                e.target.classList.add('active');
            });
        });

        // Analyze impact button
        const analyzeBtn = document.querySelector('.weather-simulator .btn-secondary');
        if (analyzeBtn) {
            analyzeBtn.addEventListener('click', () => {
                this.simulateWeatherImpact();
            });
        }
    }

    populateCircuitSelector() {
        const select = document.getElementById('weather-circuit-select');
        const mapSelect = document.getElementById('circuit-weather-map'); // For the map
        
        if (!select) return;

        // Clear existing options
        select.innerHTML = '<option value="">Select Circuit...</option>';
        
        // Add circuits from window.f1Data
        if (window.f1Data && window.f1Data.circuits) {
            window.f1Data.circuits.forEach(circuit => {
                const option = document.createElement('option');
                option.value = circuit.id || circuit.name.toLowerCase();
                option.textContent = circuit.name;
                select.appendChild(option);
            });
        } else {
            // Fallback to our weather data
            Object.keys(this.weatherData).forEach(key => {
                const option = document.createElement('option');
                option.value = key;
                option.textContent = this.weatherData[key].name;
                select.appendChild(option);
            });
        }
    }

    selectCircuit(circuitId) {
        this.currentCircuit = circuitId;
        
        if (!circuitId) {
            this.resetWeatherDisplay();
            return;
        }

        const circuit = this.weatherData[circuitId] || this.getCircuitFromF1Data(circuitId);
        if (circuit) {
            this.updateWeatherDisplay(circuit);
            this.highlightCircuitOnMap(circuitId);
        }
    }

    getCircuitFromF1Data(circuitId) {
        // Try to get circuit data from main f1Data
        if (window.f1Data && window.f1Data.circuits) {
            const circuit = window.f1Data.circuits.find(c => 
                c.id === circuitId || c.name.toLowerCase() === circuitId);
            if (circuit) {
                // Generate weather data for this circuit based on location
                return {
                    name: circuit.name,
                    country: circuit.country,
                    rainProbability: this.calculateRainProbability(circuit),
                    rainyRaces: Math.floor(Math.random() * 8) + 2,
                    totalRaces: 10,
                    avgTemp: Math.floor(Math.random() * 15) + 15,
                    windSpeed: Math.floor(Math.random() * 20) + 5
                };
            }
        }
        return null;
    }

    calculateRainProbability(circuit) {
        // Simple rain probability based on circuit location
        const rainyCountries = ['UK', 'Belgium', 'Netherlands', 'Japan', 'Brazil'];
        if (rainyCountries.includes(circuit.country)) {
            return 55 + Math.floor(Math.random() * 20);
        }
        return 25 + Math.floor(Math.random() * 30);
    }

    updateWeatherDisplay(circuit) {
        // Update rain probability
        const rainProb = document.getElementById('rain-prob');
        const rainValue = document.getElementById('rain-value');
        if (rainProb && rainValue) {
            rainProb.style.width = `${circuit.rainProbability}%`;
            rainValue.textContent = `${circuit.rainProbability}%`;
        }

        // Update rainy races
        const rainyRaces = document.getElementById('rainy-races');
        if (rainyRaces) {
            rainyRaces.textContent = `${circuit.rainyRaces}/${circuit.totalRaces}`;
        }

        // Update additional weather metrics
        this.updateWeatherMetrics(circuit);
    }

    updateWeatherMetrics(circuit) {
        const metricsContainer = document.querySelector('.weather-stats');
        if (!metricsContainer) return;

        // Add temperature and wind speed if they don't exist
        if (!document.getElementById('temp-metric')) {
            const tempMetric = document.createElement('div');
            tempMetric.className = 'weather-metric';
            tempMetric.id = 'temp-metric';
            tempMetric.innerHTML = `
                <span class="metric-label">Avg Temperature</span>
                <span class="metric-value" id="temp-value">${circuit.avgTemp}°C</span>
            `;
            
            const windMetric = document.createElement('div');
            windMetric.className = 'weather-metric';
            windMetric.id = 'wind-metric';
            windMetric.innerHTML = `
                <span class="metric-label">Wind Speed</span>
                <span class="metric-value" id="wind-value">${circuit.windSpeed} km/h</span>
            `;

            metricsContainer.appendChild(tempMetric);
            metricsContainer.appendChild(windMetric);
        } else {
            document.getElementById('temp-value').textContent = `${circuit.avgTemp}°C`;
            document.getElementById('wind-value').textContent = `${circuit.windSpeed} km/h`;
        }
    }

    renderWeatherRatings() {
        const ratingsContainer = document.getElementById('weather-ratings');
        if (!ratingsContainer) return;

        // Get drivers from window.f1Data
        const drivers = window.f1Data?.drivers || this.getSampleDrivers();
        
        // Calculate wet weather rating for each driver
        const driversWithWetRating = drivers.map(driver => ({
            ...driver,
            wetRating: this.calculateWetWeatherRating(driver)
        })).sort((a, b) => b.wetRating - a.wetRating);

        // Render top 10
        ratingsContainer.innerHTML = driversWithWetRating.slice(0, 10).map((driver, index) => `
            <div class="weather-rating-item">
                <div class="rating-position">${index + 1}</div>
                <div class="rating-driver">
                    <span class="driver-name">${driver.name || driver.firstName + ' ' + driver.lastName}</span>
                    <span class="driver-team">${driver.team || 'F1 Driver'}</span>
                </div>
                <div class="rating-bars">
                    <div class="rating-bar">
                        <div class="rating-fill" style="width: ${driver.wetRating}%"></div>
                    </div>
                    <span class="rating-value">${driver.wetRating}</span>
                </div>
            </div>
        `).join('');
    }

    calculateWetWeatherRating(driver) {
        // Sophisticated wet weather rating based on driver characteristics
        let rating = 70; // Base rating
        
        // Adjust based on driver experience
        if (driver.experience > 5) rating += 10;
        if (driver.experience > 10) rating += 5;
        
        // Adjust based on known wet weather specialists
        const wetWeatherSpecialists = ['Max Verstappen', 'Lewis Hamilton', 'Lando Norris', 
                                      'Charles Leclerc', 'George Russell'];
        if (wetWeatherSpecialists.includes(driver.name || driver.lastName)) {
            rating += 15;
        }
        
        // Random factor for uniqueness
        rating += Math.floor(Math.random() * 10);
        
        return Math.min(99, Math.max(60, rating));
    }

    getSampleDrivers() {
        return [
            { name: 'Max Verstappen', team: 'Red Bull Racing', experience: 9 },
            { name: 'Lewis Hamilton', team: 'Ferrari', experience: 17 },
            { name: 'Lando Norris', team: 'McLaren', experience: 6 },
            { name: 'Charles Leclerc', team: 'Ferrari', experience: 7 },
            { name: 'George Russell', team: 'Mercedes', experience: 6 },
            { name: 'Carlos Sainz', team: 'Williams', experience: 9 },
            { name: 'Fernando Alonso', team: 'Aston Martin', experience: 21 },
            { name: 'Sergio Perez', team: 'Red Bull Racing', experience: 13 },
            { name: 'Oscar Piastri', team: 'McLaren', experience: 2 },
            { name: 'Pierre Gasly', team: 'Alpine', experience: 6 }
        ];
    }

    initWeatherMap() {
        const mapContainer = document.getElementById('weather-map');
        if (!mapContainer) return;

        // Create a simple visual representation of circuits
        mapContainer.innerHTML = `
            <div class="weather-map-visualization">
                <svg viewBox="0 0 800 400" class="world-map-svg">
                    <!-- Simple world map outline -->
                    <path d="M100,200 Q200,150 300,200 T500,180 T700,220" stroke="#333" fill="none" stroke-width="2"/>
                    <!-- Circuit markers will be added by JS -->
                </svg>
                <div class="circuit-markers">
                    ${this.generateCircuitMarkers()}
                </div>
            </div>
        `;
    }

    generateCircuitMarkers() {
        const circuitPositions = {
            'monza': { left: '45%', top: '35%' },
            'spa': { left: '43%', top: '32%' },
            'silverstone': { left: '40%', top: '30%' },
            'interlagos': { left: '30%', top: '75%' },
            'monaco': { left: '44%', top: '38%' },
            'suzuka': { left: '80%', top: '40%' },
            'singapore': { left: '75%', top: '55%' },
            'zandvoort': { left: '42%', top: '28%' }
        };

        return Object.entries(circuitPositions).map(([id, pos]) => `
            <div class="circuit-marker" data-circuit="${id}" 
                 style="left: ${pos.left}; top: ${pos.top};"
                 onclick="window.weatherPage.selectCircuit('${id}')">
                <div class="marker-dot"></div>
                <span class="marker-label">${this.weatherData[id]?.name || id}</span>
            </div>
        `).join('');
    }

    highlightCircuitOnMap(circuitId) {
        // Remove previous highlights
        document.querySelectorAll('.circuit-marker').forEach(m => {
            m.classList.remove('active');
        });

        // Highlight selected circuit
        const marker = document.querySelector(`.circuit-marker[data-circuit="${circuitId}"]`);
        if (marker) {
            marker.classList.add('active');
        }
    }

    simulateWeatherImpact() {
        const circuitId = document.getElementById('weather-circuit-select')?.value;
        const activeScenario = document.querySelector('.weather-scenario-btn.active');
        
        if (!circuitId) {
            alert('Please select a circuit first');
            return;
        }

        const scenario = activeScenario?.getAttribute('data-scenario') || 'sunny';
        const resultsContainer = document.getElementById('weather-results');
        
        if (!resultsContainer) return;

        // Get drivers and simulate impact
        const drivers = window.f1Data?.drivers || this.getSampleDrivers();
        const impactedDrivers = this.calculateWeatherImpact(drivers, scenario, circuitId);

        resultsContainer.innerHTML = `
            <h4>Weather Impact Analysis: ${scenario.replace('-', ' ').toUpperCase()}</h4>
            <div class="impact-list">
                ${impactedDrivers.map(driver => `
                    <div class="impact-item ${driver.impact > 0 ? 'positive' : 'negative'}">
                        <span class="driver-name">${driver.name}</span>
                        <span class="impact-value">
                            ${driver.impact > 0 ? '+' : ''}${driver.impact}%
                        </span>
                        <div class="impact-bar">
                            <div class="impact-fill" style="width: ${Math.abs(driver.impact)}%"></div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    }

    calculateWeatherImpact(drivers, scenario, circuitId) {
        const circuit = this.weatherData[circuitId] || 
                       { rainProbability: 50, windSpeed: 15 };
        
        return drivers.map(driver => {
            let impact = 0;
            const wetRating = this.calculateWetWeatherRating(driver) / 100;

            switch(scenario) {
                case 'light-rain':
                case 'heavy-rain':
                    // Wet weather specialists gain, others lose
                    impact = (wetRating - 0.7) * 40;
                    break;
                case 'changing':
                    // Mixed conditions favor adaptable drivers
                    impact = (wetRating - 0.6) * 30;
                    break;
                default: // sunny
                    impact = (0.5 - wetRating) * 20;
            }

            // Circuit-specific adjustments
            if (circuit.windSpeed > 20) {
                impact -= 5; // High wind hurts everyone
            }

            return {
                name: driver.name || driver.firstName + ' ' + driver.lastName,
                impact: Math.round(impact * 10) / 10
            };
        }).sort((a, b) => b.impact - a.impact);
    }

    resetWeatherDisplay() {
        const rainProb = document.getElementById('rain-prob');
        const rainValue = document.getElementById('rain-value');
        const rainyRaces = document.getElementById('rainy-races');
        
        if (rainProb) rainProb.style.width = '0%';
        if (rainValue) rainValue.textContent = '0%';
        if (rainyRaces) rainyRaces.textContent = '0/10';
    }

    refreshData() {
        // Refresh weather ratings and map when page becomes active
        this.renderWeatherRatings();
        
        // Re-populate circuit selector in case data changed
        this.populateCircuitSelector();
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // WeatherPage will be initialized by app.js
    console.log('🌧️ Weather page module loaded');
});

// Add necessary CSS for weather page (add to your weather.css)
const weatherStyles = `
.weather-rating-item {
    display: flex;
    align-items: center;
    padding: 10px;
    background: rgba(255,255,255,0.05);
    margin: 5px 0;
    border-radius: 8px;
}

.rating-position {
    width: 30px;
    font-weight: bold;
    color: #e10600;
}

.rating-driver {
    flex: 1;
}

.driver-name {
    display: block;
    font-weight: 600;
}

.driver-team {
    font-size: 0.8em;
    opacity: 0.7;
}

.rating-bars {
    display: flex;
    align-items: center;
    gap: 10px;
    width: 150px;
}

.rating-bar {
    flex: 1;
    height: 8px;
    background: rgba(255,255,255,0.1);
    border-radius: 4px;
    overflow: hidden;
}

.rating-fill {
    height: 100%;
    background: linear-gradient(90deg, #e10600, #ff6b6b);
    border-radius: 4px;
}

.rating-value {
    font-weight: bold;
    min-width: 35px;
}

.weather-scenario-btn.active {
    background: #e10600;
    color: white;
    border-color: #e10600;
}

.impact-item {
    display: flex;
    align-items: center;
    gap: 15px;
    padding: 8px;
    border-bottom: 1px solid rgba(255,255,255,0.1);
}

.impact-item.positive .impact-value {
    color: #4caf50;
}

.impact-item.negative .impact-value {
    color: #f44336;
}

.impact-bar {
    flex: 1;
    height: 6px;
    background: rgba(255,255,255,0.1);
    border-radius: 3px;
    overflow: hidden;
}

.impact-fill {
    height: 100%;
    background: linear-gradient(90deg, #e10600, #ff6b6b);
    transition: width 0.3s ease;
}
`;

// Add styles to document
const styleSheet = document.createElement('style');
styleSheet.textContent = weatherStyles;
document.head.appendChild(styleSheet);