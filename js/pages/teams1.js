/**
 * Teams Page Module
 * Handles team grid, detail view, and comparison features
 */

class TeamsPage {
    constructor() {
        this.teams = [];
        this.currentFilter = 'all';
        this.searchQuery = '';
        this.selectedTeam = null;
        this.init();
    }

    init() {
        // Wait for data to be available
        if (window.f1Data && window.f1Data.teams) {
            this.loadTeams();
        } else {
            window.addEventListener('f1DataLoaded', () => this.loadTeams());
        }

        this.setupEventListeners();
    }

    loadTeams() {
        // Combine current and historic teams
        this.teams = [
            ...(window.f1Data.teams.current || []),
            ...(window.f1Data.teams.historic || [])
        ];
        
        // Add team color classes
        this.teams.forEach(team => {
            team.colorClass = `team-${team.id}`;
            team.colorRGB = this.getTeamRGB(team.id);
        });

        this.renderTeamsGrid();
    }

    getTeamRGB(teamId) {
        const rgbMap = {
            'mclaren': '255, 128, 0',
            'ferrari': '220, 0, 0',
            'redbull': '30, 65, 255',
            'mercedes': '0, 210, 190',
            'astonmartin': '0, 111, 98',
            'alpine': '0, 144, 255',
            'haas': '255, 255, 255',
            'racingbulls': '102, 146, 255',
            'williams': '0, 90, 255',
            'sauber': '82, 226, 82'
        };
        return rgbMap[teamId] || '128, 128, 128';
    }

    setupEventListeners() {
        // Search input
        const searchInput = document.getElementById('team-search');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.searchQuery = e.target.value.toLowerCase();
                this.renderTeamsGrid();
            });
        }

        // Filter select
        const filterSelect = document.getElementById('team-filter');
        if (filterSelect) {
            filterSelect.addEventListener('change', (e) => {
                this.currentFilter = e.target.value;
                this.renderTeamsGrid();
            });
        }

        // Close modal on backdrop click
        const modal = document.getElementById('team-modal');
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closeTeamModal();
                }
            });
        }

        // Escape key to close modal
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeTeamModal();
            }
        });
    }

    getFilteredTeams() {
        return this.teams.filter(team => {
            // Filter by category
            if (this.currentFilter === 'champions' && !team.championships) return false;
            if (this.currentFilter === 'current' && !team.isCurrent) return false;
            if (this.currentFilter === 'historic' && team.isCurrent) return false;

            // Filter by search
            if (this.searchQuery) {
                const searchStr = `${team.name} ${team.fullName} ${team.base}`.toLowerCase();
                return searchStr.includes(this.searchQuery);
            }

            return true;
        });
    }

    renderTeamsGrid() {
        const grid = document.getElementById('teams-grid');
        if (!grid) return;

        const filtered = this.getFilteredTeams();

        if (filtered.length === 0) {
            grid.innerHTML = `
                <div class="no-results" style="grid-column: 1/-1; text-align: center; padding: 60px; color: #666;">
                    <i class="fas fa-search" style="font-size: 48px; margin-bottom: 16px; display: block;"></i>
                    <p>No teams found matching your criteria</p>
                </div>
            `;
            return;
        }

        grid.innerHTML = filtered.map(team => this.createTeamCard(team)).join('');

        // Add click handlers to cards
        grid.querySelectorAll('.team-card').forEach(card => {
            card.addEventListener('click', () => {
                const teamId = card.getAttribute('data-team-id');
                this.selectTeam(teamId);
            });
        });
    }

    createTeamCard(team) {
        const drivers = team.drivers || [];
        const driverChips = drivers.map(d => 
            `<span class="mini-driver">${d.name.split(' ').pop()}</span>`
        ).join('');

        return `
            <div class="team-card ${team.colorClass}" data-team-id="${team.id}">
                <div class="team-color-bar" style="background: ${team.color}"></div>
                <div class="team-card-header">
                    <div class="team-logo-wrap" style="color: ${team.color}">
                        <i class="${team.logo || 'fas fa-shield-alt'}"></i>
                    </div>
                    <div class="team-title">
                        <h3>${team.name}</h3>
                        <div class="team-base">
                            <i class="fas fa-map-marker-alt"></i>
                            ${team.base || 'Unknown'}
                        </div>
                    </div>
                </div>
                
                <div class="team-quick-stats">
                    <div class="quick-stat">
                        <span class="quick-value" style="color: ${team.color}">${team.championships || 0}</span>
                        <span class="quick-label">Titles</span>
                    </div>
                    <div class="divider"></div>
                    <div class="quick-stat">
                        <span class="quick-value" style="color: ${team.color}">${team.wins || 0}</span>
                        <span class="quick-label">Wins</span>
                    </div>
                    <div class="divider"></div>
                    <div class="quick-stat">
                        <span class="quick-value" style="color: ${team.color}">${team.poles || 0}</span>
                        <span class="quick-label">Poles</span>
                    </div>
                </div>

                <div class="team-drivers-mini">
                    ${driverChips || '<span class="mini-driver">No drivers</span>'}
                </div>
            </div>
        `;
    }

    selectTeam(teamId) {
        // Update selected state in grid
        document.querySelectorAll('.team-card').forEach(card => {
            card.classList.remove('selected');
            if (card.getAttribute('data-team-id') === teamId) {
                card.classList.add('selected');
            }
        });

        this.selectedTeam = this.teams.find(t => t.id === teamId);
        if (this.selectedTeam) {
            this.openTeamModal(this.selectedTeam);
        }
    }

    openTeamModal(team) {
        const modal = document.getElementById('team-modal');
        const content = document.getElementById('team-profile-content');
        
        if (!modal || !content) return;

        // Set CSS variable for team color
        content.style.setProperty('--team-color', team.color);
        content.style.setProperty('--team-rgb', team.colorRGB);

        content.innerHTML = this.createTeamDetailContent(team);
        
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    closeTeamModal() {
        const modal = document.getElementById('team-modal');
        if (modal) {
            modal.classList.remove('active');
        }
        
        // Remove selected state from cards
        document.querySelectorAll('.team-card').forEach(card => {
            card.classList.remove('selected');
        });
        this.selectedTeam = null;
        document.body.style.overflow = '';
    }

    createTeamDetailContent(team) {
        const drivers = team.drivers || [];
        
        const driverCards = drivers.map(driver => `
            <div class="driver-showcase-card">
                <div class="driver-image-frame">
                    <div class="image-ring">
                        <img src="${driver.image || './assets1/drivers/default.png'}" 
                             alt="${driver.name}"
                             onerror="this.src='./assets1/drivers/default.png'">
                    </div>
                    <div class="driver-number" style="background: ${team.color}">${driver.number || '?'}</div>
                </div>
                <div class="driver-details">
                    <span class="driver-role">${driver.role || 'Driver'}</span>
                    <h5>${driver.name}</h5>
                    <span class="driver-flag">${driver.flag || '🏁'}</span>
                </div>
            </div>
        `).join('');

        return `
            <div class="detail-header">
                <div class="header-content">
                    <div class="team-logo-main">
                        <i class="${team.logo || 'fas fa-shield-alt'}"></i>
                    </div>
                    <div class="team-identity">
                        <h2>${team.name}</h2>
                        <p class="full-name">${team.fullName || team.name}</p>
                        <div class="team-meta">
                            <span class="meta-item">
                                <i class="fas fa-map-marker-alt"></i>
                                ${team.base || 'Unknown'}
                            </span>
                            <span class="meta-item">
                                <i class="fas fa-calendar"></i>
                                Since ${team.founded || 'N/A'}
                            </span>
                            <span class="meta-item">
                                <i class="fas fa-user-tie"></i>
                                ${team.principal || 'Unknown Principal'}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            <div class="detail-stats-section">
                <div class="stat-grid">
                    <div class="stat-tile">
                        <div class="tile-icon">
                            <i class="fas fa-trophy"></i>
                        </div>
                        <span class="tile-value">${team.championships || 0}</span>
                        <span class="tile-label">Championships</span>
                    </div>
                    <div class="stat-tile">
                        <div class="tile-icon">
                            <i class="fas fa-flag-checkered"></i>
                        </div>
                        <span class="tile-value">${team.wins || 0}</span>
                        <span class="tile-label">Race Wins</span>
                    </div>
                    <div class="stat-tile">
                        <div class="tile-icon">
                            <i class="fas fa-bullseye"></i>
                        </div>
                        <span class="tile-value">${team.poles || 0}</span>
                        <span class="tile-label">Pole Positions</span>
                    </div>
                    <div class="stat-tile">
                        <div class="tile-icon">
                            <i class="fas fa-stopwatch"></i>
                        </div>
                        <span class="tile-value">${team.fastestLaps || 0}</span>
                        <span class="tile-label">Fastest Laps</span>
                    </div>
                </div>
            </div>

            <div class="drivers-section">
                <h4><i class="fas fa-users"></i> Current Drivers</h4>
                <div class="drivers-showcase">
                    ${driverCards || '<p style="color: #666; text-align: center;">No driver information available</p>'}
                </div>
            </div>

            <div class="info-section">
                <div class="info-grid">
                    <div class="info-card">
                        <h5><i class="fas fa-history"></i> Team History</h5>
                        <p>${team.history || 'No history available for this team.'}</p>
                    </div>
                    <div class="info-card">
                        <h5><i class="fas fa-chart-line"></i> 2025 Performance</h5>
                        <div class="performance-stats">
                            <div class="perf-item">
                                <span class="perf-label">Championship Pos</span>
                                <span class="perf-value" style="color: ${team.color}">${team.currentPosition || 'N/A'}</span>
                            </div>
                            <div class="perf-item">
                                <span class="perf-label">Points</span>
                                <span class="perf-value">${team.currentPoints || 0}</span>
                            </div>
                            <div class="perf-item">
                                <span class="perf-label">Podiums</span>
                                <span class="perf-value">${team.currentPodiums || 0}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    onShow() {
        // Refresh grid when page is shown
        if (this.teams.length > 0) {
            this.renderTeamsGrid();
        }
    }
}

// Make close function globally available for onclick
window.closeTeamModal = function() {
    if (window.teamsPage) {
        window.teamsPage.closeTeamModal();
    }
};

// Initialize when script loads
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.teamsPage = new TeamsPage();
    });
} else {
    window.teamsPage = new TeamsPage();
}