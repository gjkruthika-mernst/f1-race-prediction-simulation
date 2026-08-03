/**
 * Drivers Page
 * Handles driver listing, search, filter, and detail modal
 */

class DriversPage {
    constructor() {
        this.drivers = [];
        this.filteredDrivers = [];
        this.selectedDriver = null;
        this.modal = document.getElementById('driver-modal');
        this.grid = document.getElementById('drivers-grid');
        this.searchInput = document.getElementById('driver-search');
        this.filterSelect = document.getElementById('driver-filter');
    }

    onShow() {
        // Load data if not already loaded
        if (window.f1Data?.drivers) {
            this.drivers = window.f1Data.drivers;
            this.filteredDrivers = [...this.drivers];
            this.render();
            this.attachEventListeners();
        } else {
            window.addEventListener('f1DataLoaded', () => {
                this.drivers = window.f1Data.drivers;
                this.filteredDrivers = [...this.drivers];
                this.render();
                this.attachEventListeners();
            });
        }
    }

    attachEventListeners() {
        // Search
        if (this.searchInput) {
            this.searchInput.addEventListener('input', (e) => {
                this.handleSearch(e.target.value);
            });
        }

        // Filter
        if (this.filterSelect) {
            this.filterSelect.addEventListener('change', (e) => {
                this.handleFilter(e.target.value);
            });
        }

        // Modal close on outside click
        if (this.modal) {
            this.modal.addEventListener('click', (e) => {
                if (e.target === this.modal) this.closeModal();
            });
        }

        // Keyboard
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') this.closeModal();
        });
    }

    render() {
        if (!this.grid) return;

        this.grid.innerHTML = '';

        this.filteredDrivers.forEach((driver, index) => {
            const card = this.createDriverCard(driver);
            // Stagger animation
            card.style.animationDelay = `${index * 0.05}s`;
            this.grid.appendChild(card);
        });

        // Animate cards
        this.animateCards();
    }

    createDriverCard(driver) {
    const card = document.createElement('div');
    card.className = `driver-card ${driver.teamId}`;
    card.setAttribute('data-driver-id', driver.id);
    card.setAttribute('data-team', driver.teamId);

    // Team colors for dynamic styling
    const teamColors = {
        mclaren: '#ff8000',
        ferrari: '#dc0000',
        redbull: '#1e41ff',
        mercedes: '#00d2be',
        astonmartin: '#006f62',
        alpine: '#0090ff',
        haas: '#ffffff',
        racingbulls: '#6692ff',
        williams: '#005aff',
        sauber: '#52e252'
    };

    const teamColor = teamColors[driver.teamId] || '#666';

    card.innerHTML = `
        <div class="driver-header ${driver.teamId}" style="background: linear-gradient(135deg, ${teamColor}40 0%, ${teamColor}20 50%, transparent 100%), url('assets/images/driver-bg/${driver.teamId}.jpg') center/cover no-repeat;">
            <div class="driver-number">${driver.number}</div>
            <div class="driver-image-container">
                <img src="${driver.image}" alt="${driver.name}" class="driver-image" loading="lazy" onerror="this.src='https://via.placeholder.com/80'">
                <div class="driver-image-ring" style="border-color: ${teamColor}"></div>
            </div>
            <div class="team-logo-overlay">
                <i class="fas fa-car" style="color: ${teamColor}"></i>
            </div>
        </div>
        <div class="driver-info">
            <h3 class="driver-name">${driver.name}</h3>
            <div class="driver-team" style="color: ${teamColor}">${driver.teamName}</div>
            <div class="driver-stats-preview">
                <div class="stat-item">
                    <span class="stat-value" style="color: ${teamColor}">${driver.stats.wins}</span>
                    <span class="stat-label-small">Wins</span>
                </div>
                <div class="stat-item">
                    <span class="stat-value" style="color: ${teamColor}">${driver.stats.podiums}</span>
                    <span class="stat-label-small">Podiums</span>
                </div>
                <div class="stat-item">
                    <span class="stat-value" style="color: ${teamColor}">${driver.stats.championships}</span>
                    <span class="stat-label-small">Titles</span>
                </div>
            </div>
        </div>
    `;

    card.addEventListener('click', () => this.showDriverDetails(driver));

    return card;
}

    showDriverDetails(driver) {
        this.selectedDriver = driver;
        const content = document.getElementById('driver-profile-content');

        if (!content) return;

        content.innerHTML = `
            <div class="driver-profile-header">
                <img src="${driver.image}" alt="${driver.name}" class="driver-profile-image" onerror="this.src='https://via.placeholder.com/150'">
                <div class="driver-profile-info">
                    <h2>${driver.name} <span class="driver-flag">${driver.flag}</span></h2>
                    <div class="team-name">${driver.teamName}</div>
                    <div class="driver-number-large">#${driver.number}</div>
                </div>
            </div>
            
            <div class="career-stats-grid">
                <div class="career-stat-box">
                    <span class="number">${driver.stats.races}</span>
                    <span class="label">Races</span>
                </div>
                <div class="career-stat-box">
                    <span class="number">${driver.stats.wins}</span>
                    <span class="label">Wins</span>
                </div>
                <div class="career-stat-box">
                    <span class="number">${driver.stats.podiums}</span>
                    <span class="label">Podiums</span>
                </div>
                <div class="career-stat-box">
                    <span class="number">${driver.stats.championships}</span>
                    <span class="label">Championships</span>
                </div>
                <div class="career-stat-box">
                    <span class="number">${driver.stats.poles}</span>
                    <span class="label">Poles</span>
                </div>
                <div class="career-stat-box">
                    <span class="number">${driver.stats.fastestLaps}</span>
                    <span class="label">Fastest Laps</span>
                </div>
                <div class="career-stat-box">
                    <span class="number">${driver.stats.points}</span>
                    <span class="label">Career Points</span>
                </div>
                <div class="career-stat-box">
                    <span class="number">${driver.stats.firstSeason}</span>
                    <span class="label">Debut</span>
                </div>
            </div>

            <div class="career-timeline">
                <h3><i class="fas fa-history"></i> Career Timeline</h3>
                <div class="timeline">
                    ${driver.careerHistory.map(year => `
                        <div class="timeline-item">
                            <div class="timeline-year">${year.season}</div>
                            <div class="timeline-team">${year.team}</div>
                            <div class="timeline-result">${year.position} (${year.points} pts, ${year.wins} wins)</div>
                        </div>
                    `).join('')}
                </div>
            </div>

            <div class="season-performance">
                <h3><i class="fas fa-chart-line"></i> 2025 Season Performance</h3>
                <table class="performance-table">
                    <thead>
                        <tr>
                            <th>Round</th>
                            <th>Race</th>
                            <th>Position</th>
                            <th>Points</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${driver.season2025.map(race => `
                            <tr>
                                <td>${race.round}</td>
                                <td>${race.name}</td>
                                <td>${race.position || 'DNF'}</td>
                                <td>${race.points}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>

            <div class="wet-weather-rating">
                <h3><i class="fas fa-cloud-rain"></i> Wet Weather Rating</h3>
                <div class="rating-display">
                    <div class="rating-bar">
                        <div class="rating-fill" style="width: ${driver.wetWeatherRating}%"></div>
                    </div>
                    <span class="rating-value">${driver.wetWeatherRating}/100</span>
                </div>
            </div>
        `;

        this.modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    closeModal() {
        if (this.modal) {
            this.modal.classList.remove('active');
            document.body.style.overflow = '';
        }
        this.selectedDriver = null;
    }

    handleSearch(query) {
        const lowerQuery = query.toLowerCase();
        this.filteredDrivers = this.drivers.filter(driver =>
            driver.name.toLowerCase().includes(lowerQuery) ||
            driver.teamName.toLowerCase().includes(lowerQuery) ||
            driver.nationality.toLowerCase().includes(lowerQuery)
        );
        this.render();
    }

    handleFilter(teamId) {
        if (teamId === 'all') {
            this.filteredDrivers = [...this.drivers];
        } else {
            this.filteredDrivers = this.drivers.filter(driver => driver.teamId === teamId);
        }
        this.render();
    }

    animateCards() {
        const cards = this.grid.querySelectorAll('.driver-card');
        cards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            setTimeout(() => {
                card.style.transition = 'all 0.5s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 50);
        });
    }

    // Populate simulator dropdowns
    populateSimulatorDropdowns() {
        const driverSelect = document.getElementById('sim-driver');
        if (driverSelect && this.drivers.length > 0) {
            driverSelect.innerHTML = '<option value="">Choose Driver...</option>';
            this.drivers.forEach(driver => {
                const option = document.createElement('option');
                option.value = driver.id;
                option.textContent = `${driver.name} (${driver.teamName})`;
                driverSelect.appendChild(option);
            });
        }
    }
}

// Global close function
function closeDriverModal() {
    if (window.driversPage) {
        window.driversPage.closeModal();
    }
}

// Initialize
if (typeof window !== 'undefined') {
    window.DriversPage = DriversPage;
}