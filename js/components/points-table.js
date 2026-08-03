/**
 * Points Table Component
 * Handles championship standings display and sorting
 */

class PointsTable {
    constructor() {
        this.currentSeason = '2025';
        this.currentView = 'drivers';
        this.standings = {
            drivers: [],
            constructors: []
        };
        
        this.tableBody = document.getElementById('championship-tbody');
        this.seasonButtons = document.querySelectorAll('.season-btn');
        this.viewButtons = document.querySelectorAll('.view-btn');
        
        this.init();
    }

    init() {
        this.loadStandings();
        this.attachEventListeners();
    }

    attachEventListeners() {
        // Season selector
        this.seasonButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const season = e.target.getAttribute('data-season');
                this.switchSeason(season);
            });
        });

        // View toggle
        this.viewButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const view = e.target.closest('.view-btn').getAttribute('data-view');
                this.switchView(view);
            });
        });

        // Table sorting
        if (this.tableBody) {
            const headers = document.querySelectorAll('.championship-table th.sortable');
            headers.forEach(header => {
                header.addEventListener('click', () => this.handleSort(header));
            });
        }
    }

    loadStandings() {
        if (window.f1Data && window.f1Data.championships) {
            this.standings = window.f1Data.championships;
            this.render();
        } else {
            window.addEventListener('f1DataLoaded', () => {
                this.standings = window.f1Data.championships;
                this.render();
            });
        }
    }

    switchSeason(season) {
        this.currentSeason = season;
        
        // Update active button
        this.seasonButtons.forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-season') === season);
        });

        this.render();
        this.updateSeasonStats(season);
    }

    switchView(view) {
        this.currentView = view;
        
        // Update active button
        this.viewButtons.forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-view') === view);
        });

        // Update table headers
        this.updateTableHeaders();
        this.render();
    }

    updateTableHeaders() {
        const headers = document.querySelectorAll('.championship-table th');
        if (headers.length >= 2) {
            headers[1].textContent = this.currentView === 'drivers' ? 'Driver' : 'Constructor';
        }
    }

    render() {
        if (!this.tableBody) return;

        const data = this.standings[this.currentView][this.currentSeason] || [];
        this.tableBody.innerHTML = '';

        data.forEach((item, index) => {
            const row = this.createRow(item, index, data[0]?.points || 0);
            this.tableBody.appendChild(row);
        });

        // Animate rows
        this.animateRows();
    }

    createRow(item, index, leaderPoints) {
        const row = document.createElement('tr');
        const position = index + 1;
        const gap = leaderPoints - item.points;
        
        row.innerHTML = `
            <td class="position-cell">
                <div class="position-badge ${this.getPositionClass(position)}">
                    ${position}
                    ${item.change ? `<span class="position-change ${item.change > 0 ? 'up' : 'down'}">
                        <i class="fas fa-chevron-${item.change > 0 ? 'up' : 'down'}"></i>
                    </span>` : ''}
                </div>
            </td>
            <td class="competitor-cell">
                ${this.currentView === 'drivers' ? `
                    <img src="${item.image}" alt="${item.name}" class="competitor-image">
                    <div class="competitor-info">
                        <span class="competitor-name">${item.name}</span>
                        <span class="competitor-team">${item.team}</span>
                        <span class="competitor-nationality">
                            <span class="flag-icon">${item.flag}</span> ${item.nationality}
                        </span>
                    </div>
                ` : `
                    <div class="constructor-badge">
                        <div class="constructor-logo" style="color: ${item.color}">
                            <i class="fas fa-car"></i>
                        </div>
                        <div class="constructor-info">
                            <h4>${item.name}</h4>
                            <span class="constructor-drivers">${item.drivers}</span>
                        </div>
                    </div>
                `}
            </td>
            <td class="wins-cell">${item.wins}</td>
            <td class="podiums-cell">${item.podiums}</td>
            <td class="points-cell">${item.points}</td>
            <td class="gap-cell ${position === 1 ? 'leader' : ''}">
                ${position === 1 ? 'LEADER' : `+${gap}`}
            </td>
        `;

        return row;
    }

    getPositionClass(position) {
        if (position === 1) return 'champion';
        if (position === 2) return 'second';
        if (position === 3) return 'third';
        return 'points';
    }

    handleSort(header) {
        const column = header.getAttribute('data-sort');
        const isAsc = header.classList.contains('asc');
        
        // Reset all headers
        document.querySelectorAll('.championship-table th').forEach(th => {
            th.classList.remove('asc', 'desc');
        });

        // Set new sort direction
        header.classList.toggle('asc', !isAsc);
        header.classList.toggle('desc', isAsc);

        // Sort data
        const data = this.standings[this.currentView][this.currentSeason];
        data.sort((a, b) => {
            let aVal = a[column];
            let bVal = b[column];
            
            if (typeof aVal === 'string') {
                aVal = aVal.toLowerCase();
                bVal = bVal.toLowerCase();
            }
            
            if (aVal < bVal) return isAsc ? 1 : -1;
            if (aVal > bVal) return isAsc ? -1 : 1;
            return 0;
        });

        this.render();
    }

    updateSeasonStats(season) {
        // Update season stats cards if they exist
        const stats = this.getSeasonStats(season);
        
        document.querySelectorAll('.season-stat-value').forEach((el, index) => {
            const keys = ['races', 'winners', 'podiums', 'dnfs'];
            if (stats[keys[index]]) {
                el.textContent = stats[keys[index]];
            }
        });
    }

    getSeasonStats(season) {
        // Return stats for the selected season
        const stats = {
            '2025': { races: 24, winners: 5, podiums: 15, dnfs: 45 },
            '2024': { races: 24, winners: 6, podiums: 18, dnfs: 52 },
            '2023': { races: 22, winners: 4, podiums: 12, dnfs: 38 },
            '2022': { races: 22, winners: 5, podiums: 16, dnfs: 41 },
            '2021': { races: 22, winners: 5, podiums: 14, dnfs: 35 },
            '2020': { races: 17, winners: 4, podiums: 10, dnfs: 28 }
        };
        return stats[season] || stats['2025'];
    }

    animateRows() {
        const rows = this.tableBody.querySelectorAll('tr');
        rows.forEach((row, index) => {
            row.style.opacity = '0';
            row.style.transform = 'translateX(-20px)';
            setTimeout(() => {
                row.style.transition = 'all 0.3s ease';
                row.style.opacity = '1';
                row.style.transform = 'translateX(0)';
            }, index * 50);
        });
    }

    // Method to get current standings for predictions
    getCurrentStandings() {
        return this.standings[this.currentView][this.currentSeason];
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    window.pointsTable = new PointsTable();
});