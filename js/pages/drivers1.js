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

    content.innerHTML = `
        <!-- Background Video -->
        <div style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; z-index: 0; overflow: hidden; border-radius: 20px;">
            <video autoplay muted loop playsinline style="width: 100%; height: 100%; object-fit: cover; opacity: 0.15;">
                <source src="./assets1/drivercardvid5.mp4" type="video/mp4">
                <!-- Fallback gradient if video fails -->
            </video>
            <div style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.8) 100%);"></div>
        </div>

        <!-- Fixed Container Content -->
        <div style="position: relative; z-index: 1; height: 100%; display: flex; flex-direction: column; padding: 24px; overflow-y: auto;">
            
            <!-- Header with Team Color Bar -->
            <div style="position: absolute; top: 0; left: 0; right: 0; height: 4px; background: ${teamColor}; border-radius: 20px 20px 0 0;"></div>

            <!-- Close Button -->
            <button onclick="closeDriverModal()" style="position: absolute; top: 16px; right: 16px; background: rgba(255,255,255,0.1); border: none; color: #fff; width: 36px; height: 36px; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 18px; transition: all 0.3s; z-index: 10;">
                <i class="fas fa-times"></i>
            </button>

            <!-- Driver Image Centered -->
            <div style="text-align: center; margin-bottom: 20px; flex-shrink: 0;">
                <div style="position: relative; display: inline-block;">
                    <!-- Glow Effect -->
                    <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 180px; height: 180px; background: radial-gradient(circle, ${teamColor}40 0%, transparent 70%); filter: blur(20px);"></div>
                    
                    <!-- Image Container -->
                    <div style="position: relative; width: 150px; height: 150px; margin: 0 auto; border-radius: 50%; border: 4px solid ${teamColor}; overflow: hidden; box-shadow: 0 0 30px ${teamColor}40;">
                        <img src="${driver.image}" alt="${driver.name}" style="width: 100%; height: 100%; object-fit: cover;" onerror="this.src='https://via.placeholder.com/150'">
                    </div>
                    
                    <!-- Number Badge -->
                    <div style="position: absolute; bottom: -5px; left: 50%; transform: translateX(-50%); background: ${teamColor}; color: #000; padding: 6px 16px; border-radius: 20px; font-weight: bold; font-size: 16px; box-shadow: 0 4px 15px rgba(0,0,0,0.4); border: 2px solid #000;">
                        #${driver.number}
                    </div>
                </div>

                <!-- Name & Team -->
                <h2 style="margin: 20px 0 8px 0; font-size: 28px; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; display: flex; align-items: center; justify-content: center; gap: 10px;">
                    ${driver.name} <span style="font-size: 24px;">${driver.flag}</span>
                </h2>
                
                <div style="color: ${teamColor}; font-weight: 700; font-size: 16px; display: flex; align-items: center; justify-content: center; gap: 8px; text-transform: uppercase; letter-spacing: 2px;">
                    <i class="fas fa-shield-alt"></i> ${driver.teamName}
                </div>
                
                <div style="color: #666; font-size: 14px; margin-top: 4px;">${driver.nationality}</div>
            </div>

            <!-- Stats Grid - 4 Columns -->
            <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 20px; flex-shrink: 0;">
                ${[
                    { num: driver.stats.wins, label: 'Wins', icon: 'fa-trophy' },
                    { num: driver.stats.podiums, label: 'Podiums', icon: 'fa-medal' },
                    { num: driver.stats.championships, label: 'Titles', icon: 'fa-crown' },
                    { num: driver.stats.poles, label: 'Poles', icon: 'fa-flag-checkered' },
                    { num: driver.stats.fastestLaps, label: 'Fastest Laps', icon: 'fa-stopwatch' },
                    { num: driver.stats.races, label: 'Races', icon: 'fa-car' },
                    { num: driver.stats.points, label: 'Career Pts', icon: 'fa-star' },
                    { num: driver.stats.firstSeason, label: 'Debut', icon: 'fa-calendar' }
                ].map((stat, idx) => `
                    <div style="background: rgba(26, 26, 26, 0.8); backdrop-filter: blur(10px); padding: 16px 8px; border-radius: 12px; text-align: center; border: 1px solid rgba(255,255,255,0.1); transition: all 0.3s; position: relative; overflow: hidden;">
                        <div style="position: absolute; top: 0; left: 0; right: 0; height: 3px; background: ${teamColor}; opacity: ${idx < 4 ? '1' : '0.5'};"></div>
                        <i class="fas ${stat.icon}" style="color: ${teamColor}; font-size: 14px; margin-bottom: 6px; display: block; opacity: 0.7;"></i>
                        <div style="font-size: 22px; font-weight: 800; color: #fff; margin-bottom: 4px; text-shadow: 0 2px 4px rgba(0,0,0,0.5);">${stat.num}</div>
                        <div style="font-size: 10px; color: #888; text-transform: uppercase; letter-spacing: 1px;">${stat.label}</div>
                    </div>
                `).join('')}
            </div>

            <!-- Wet Weather Rating -->
            <div style="background: rgba(26, 26, 26, 0.8); backdrop-filter: blur(10px); padding: 16px 20px; border-radius: 12px; margin-bottom: 20px; border: 1px solid rgba(255,255,255,0.1); flex-shrink: 0;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
                    <div style="display: flex; align-items: center; gap: 10px; font-size: 14px;">
                        <i class="fas fa-cloud-rain" style="color: #4a90e2;"></i>
                        <span style="color: #aaa;">Wet Weather Performance</span>
                    </div>
                    <span style="color: ${teamColor}; font-weight: bold; font-size: 18px;">${driver.wetWeatherRating}%</span>
                </div>
                <div style="height: 8px; background: rgba(255,255,255,0.1); border-radius: 4px; overflow: hidden; position: relative;">
                    <div style="width: ${driver.wetWeatherRating}%; height: 100%; background: linear-gradient(90deg, ${teamColor} 0%, ${teamColor}dd 100%); border-radius: 4px; box-shadow: 0 0 10px ${teamColor}80; transition: width 0.8s ease;"></div>
                </div>
            </div>

            <!-- Career History - Horizontal Scroll -->
            <div style="flex-shrink: 0; margin-bottom: 16px;">
                <h3 style="margin-bottom: 12px; font-size: 14px; color: #888; text-transform: uppercase; letter-spacing: 2px; display: flex; align-items: center; gap: 8px;">
                    <i class="fas fa-history"></i> Career Timeline
                </h3>
                <div style="display: flex; gap: 12px; overflow-x: auto; padding-bottom: 8px; scrollbar-width: thin; scrollbar-color: ${teamColor} #1a1a1a;">
                    ${driver.careerHistory.map(year => `
                        <div style="flex-shrink: 0; background: rgba(26, 26, 26, 0.8); backdrop-filter: blur(10px); padding: 16px; border-radius: 12px; min-width: 160px; border-left: 4px solid ${teamColor}; position: relative;">
                            <div style="font-size: 20px; font-weight: 800; color: #fff; margin-bottom: 6px;">${year.season}</div>
                            <div style="font-size: 13px; color: ${teamColor}; margin-bottom: 8px; font-weight: 600;">${year.team}</div>
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <span style="background: ${year.position === '1st' ? '#ffd700' : 'rgba(255,255,255,0.1)'}; color: ${year.position === '1st' ? '#000' : '#fff'}; padding: 4px 10px; border-radius: 6px; font-size: 12px; font-weight: 700;">${year.position}</span>
                                <span style="font-size: 12px; color: #666;">${year.points} pts</span>
                            </div>
                            ${year.wins > 0 ? `<div style="margin-top: 8px; font-size: 11px; color: #ffd700;"><i class="fas fa-trophy"></i> ${year.wins} wins</div>` : ''}
                        </div>
                    `).join('')}
                </div>
            </div>

            <!-- 2025 Season -->
            <div style="flex: 1; min-height: 0;">
                <h3 style="margin-bottom: 12px; font-size: 14px; color: #888; text-transform: uppercase; letter-spacing: 2px; display: flex; align-items: center; gap: 8px;">
                    <i class="fas fa-calendar-alt"></i> 2025 Season
                </h3>
                <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(100px, 1fr)); gap: 10px; max-height: 200px; overflow-y: auto; padding-right: 8px;">
                    ${driver.season2025.map(race => `
                        <div style="background: ${race.position === 1 ? 'linear-gradient(135deg, rgba(255,215,0,0.2) 0%, rgba(26,26,26,0.9) 100%)' : race.position <= 3 ? 'linear-gradient(135deg, rgba(192,192,192,0.15) 0%, rgba(26,26,26,0.9) 100%)' : 'rgba(26, 26, 26, 0.8)'}; 
                                    border: 1px solid ${race.position === 1 ? '#ffd700' : race.position <= 3 ? '#c0c0c0' : 'rgba(255,255,255,0.1)'}; 
                                    padding: 12px 8px; border-radius: 10px; text-align: center; position: relative; backdrop-filter: blur(5px);">
                            <div style="position: absolute; top: -8px; left: 50%; transform: translateX(-50%); background: ${teamColor}; color: #000; padding: 2px 10px; border-radius: 10px; font-size: 11px; font-weight: bold;">R${race.round}</div>
                            <div style="font-size: 11px; color: #888; margin: 10px 0 4px 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${race.name}</div>
                            <div style="font-size: 24px; font-weight: 800; color: ${race.position === 1 ? '#ffd700' : race.position <= 3 ? '#c0c0c0' : '#fff'}; text-shadow: 0 2px 4px rgba(0,0,0,0.5);">${race.position || 'DNF'}</div>
                            <div style="font-size: 11px; color: #555; margin-top: 4px; font-weight: 600;">${race.points} PTS</div>
                        </div>
                    `).join('')}
                </div>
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