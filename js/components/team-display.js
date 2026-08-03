/**
 * Team Display Component
 * Handles team grid and detail panel
 */

class TeamDisplay {
    constructor() {
        this.teams = [];
        this.selectedTeam = null;
        this.grid = document.getElementById('teams-grid');
        this.detailPanel = document.getElementById('team-detail');
        
        this.init();
    }

    init() {
        this.loadTeams();
    }

    loadTeams() {
        if (window.f1Data && window.f1Data.teams) {
            this.teams = window.f1Data.teams;
            this.render();
        } else {
            window.addEventListener('f1DataLoaded', () => {
                this.teams = window.f1Data.teams;
                this.render();
            });
        }
    }

    render() {
        if (!this.grid) return;
        
        this.grid.innerHTML = '';
        
        this.teams.forEach(team => {
            const card = this.createTeamCard(team);
            this.grid.appendChild(card);
        });
    }

    createTeamCard(team) {
        const card = document.createElement('div');
        card.className = `team-card team-${team.id}`;
        card.setAttribute('data-team-id', team.id);
        card.style.setProperty('--team-color', team.color);
        
        card.innerHTML = `
            <div class="team-header">
                <div class="team-logo-container" style="color: ${team.color}">
                    <i class="${team.logoIcon || 'fas fa-car'}"></i>
                </div>
                <div class="team-info">
                    <h3>${team.name}</h3>
                    <span>${team.base}</span>
                </div>
            </div>
            <div class="team-stats-brief">
                <div class="brief-stat">
                    <span class="brief-value">${team.stats.championships}</span>
                    <span class="brief-label">Titles</span>
                </div>
                <div class="brief-stat">
                    <span class="brief-value">${team.stats.wins}</span>
                    <span class="brief-label">Wins</span>
                </div>
            </div>
            <div class="team-drivers">
                ${team.drivers.map(driver => `
                    <div class="team-driver" style="border-left-color: ${team.color}">
                        ${driver}
                    </div>
                `).join('')}
            </div>
        `;

        card.addEventListener('click', () => this.showTeamDetails(team, card));
        
        return card;
    }

    showTeamDetails(team, cardElement) {
        document.querySelectorAll('.team-card').forEach(c => c.classList.remove('selected'));
        cardElement.classList.add('selected');
        
        this.selectedTeam = team;
        
        if (!this.detailPanel) return;

        this.detailPanel.innerHTML = `
            <div class="team-detail-header" style="background: linear-gradient(135deg, ${team.color} 0%, #1a1a1a 100%)">
                <div class="team-detail-logo">
                    <i class="${team.logoIcon || 'fas fa-car'}" style="color: ${team.color}"></i>
                </div>
                <div class="team-detail-info">
                    <h3>${team.name}</h3>
                    <p>${team.fullName}</p>
                </div>
            </div>
            
            <div class="team-detail-stats">
                <div class="team-stat">
                    <span class="team-stat-value">${team.stats.championships}</span>
                    <span class="team-stat-label">Constructors' Championships</span>
                </div>
                <div class="team-stat">
                    <span class="team-stat-value">${team.stats.wins}</span>
                    <span class="team-stat-label">Race Wins</span>
                </div>
                <div class="team-stat">
                    <span class="team-stat-value">${team.stats.podiums}</span>
                    <span class="team-stat-label">Podiums</span>
                </div>
                <div class="team-stat">
                    <span class="team-stat-value">${team.stats.firstSeason}</span>
                    <span class="team-stat-label">First Season</span>
                </div>
            </div>

            <div class="team-drivers-detail">
                <h4><i class="fas fa-users"></i> 2025 Drivers</h4>
                <div class="drivers-list">
                    ${team.drivers.map((driver, index) => `
                        <div class="team-driver-card">
                            <img src="${team.driverImages[index]}" alt="${driver}" class="team-driver-image">
                            <div class="team-driver-info">
                                <h5>${driver}</h5>
                                <span>Driver ${index + 1}</span>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>

            <div class="team-history">
                <h4><i class="fas fa-history"></i> Recent History</h4>
                <p>${team.description}</p>
                <div class="recent-performance">
                    <h5>2024 Season: ${team.stats.lastSeasonPosition}</h5>
                    <p>${team.stats.lastSeasonPoints} points, ${team.stats.lastSeasonWins} wins</p>
                </div>
            </div>
        `;

        this.detailPanel.classList.add('active');
        this.detailPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    populateTeamDropdown() {
        const teamSelect = document.getElementById('sim-team');
        if (teamSelect) {
            teamSelect.innerHTML = '<option value="">Current Team</option>';
            this.teams.forEach(team => {
                const option = document.createElement('option');
                option.value = team.id;
                option.textContent = team.name;
                teamSelect.appendChild(option);
            });
        }
    }

    getTeamById(teamId) {
        return this.teams.find(t => t.id === teamId);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    window.teamDisplay = new TeamDisplay();
});