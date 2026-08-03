/**
 * Driver Selector Component
 * Handles driver dropdown, search, and modal display
 */

class DriverSelector {
    constructor() {
        this.drivers = [];
        this.selectedDriver = null;
        this.modal = document.getElementById('driver-modal');
        this.grid = document.getElementById('drivers-grid');
        this.searchInput = document.getElementById('driver-search');
        this.filterSelect = document.getElementById('driver-filter');
        
        this.init();
    }

    init() {
        // Load drivers data
        this.loadDrivers();
        
        // Event listeners
        if (this.searchInput) {
            this.searchInput.addEventListener('input', (e) => this.handleSearch(e.target.value));
        }
        
        if (this.filterSelect) {
            this.filterSelect.addEventListener('change', (e) => this.handleFilter(e.target.value));
        }

        // Close modal on outside click
        if (this.modal) {
            this.modal.addEventListener('click', (e) => {
                if (e.target === this.modal) this.closeModal();
            });
        }

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') this.closeModal();
        });
    }

    loadDrivers() {
        // Get drivers from global data
        if (window.f1Data && window.f1Data.drivers) {
            this.drivers = window.f1Data.drivers;
            this.renderDrivers();
        } else {
            // Wait for data to load
            window.addEventListener('f1DataLoaded', () => {
                this.drivers = window.f1Data.drivers;
                this.renderDrivers();
            });
        }
    }

    renderDrivers(driversToRender = null) {
        if (!this.grid) return;
        
        const drivers = driversToRender || this.drivers;
        this.grid.innerHTML = '';

        drivers.forEach(driver => {
            const card = this.createDriverCard(driver);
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
        
        card.innerHTML = `
            <div class="driver-header ${driver.teamId}">
                <div class="driver-number">${driver.number}</div>
                <img src="${driver.image}" alt="${driver.name}" class="driver-image" loading="lazy">
            </div>
            <div class="driver-info">
                <h3 class="driver-name">${driver.name}</h3>
                <div class="driver-team">${driver.teamName}</div>
                <div class="driver-stats-preview">
                    <div class="stat-item">
                        <span class="stat-value">${driver.stats.wins}</span>
                        <span class="stat-label-small">Wins</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-value">${driver.stats.podiums}</span>
                        <span class="stat-label-small">Podiums</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-value">${driver.stats.championships}</span>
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
                <img src="${driver.image}" alt="${driver.name}" class="driver-profile-image">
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
        const filtered = this.drivers.filter(driver => 
            driver.name.toLowerCase().includes(query.toLowerCase()) ||
            driver.teamName.toLowerCase().includes(query.toLowerCase())
        );
        this.renderDrivers(filtered);
    }

    handleFilter(teamId) {
        if (teamId === 'all') {
            this.renderDrivers();
        } else {
            const filtered = this.drivers.filter(driver => driver.teamId === teamId);
            this.renderDrivers(filtered);
        }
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
            }, index * 100);
        });
    }

    // Populate dropdowns for simulator
    populateSimulatorDropdowns() {
        const driverSelect = document.getElementById('sim-driver');
        if (driverSelect) {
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

// Global function for closing modal
function closeDriverModal() {
    if (window.driverSelector) {
        window.driverSelector.closeModal();
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    window.driverSelector = new DriverSelector();
});