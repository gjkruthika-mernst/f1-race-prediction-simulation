/**
 * Data Processor Utility
 * Handles data transformations and calculations
 */

const DataProcessor = {
    // Calculate championship gaps
    calculateGaps(standings) {
        if (!standings || standings.length === 0) return [];
        
        const leader = standings[0];
        return standings.map(driver => ({
            ...driver,
            gap: driver.points - leader.points
        }));
    },

    // Sort standings by points
    sortByPoints(data, descending = true) {
        return [...data].sort((a, b) => {
            return descending ? b.points - a.points : a.points - b.points;
        });
    },

    // Filter by team
    filterByTeam(data, teamId) {
        return data.filter(item => item.teamId === teamId || item.team === teamId);
    },

    // Search drivers/teams
    search(data, query, fields = ['name']) {
        const lowerQuery = query.toLowerCase();
        return data.filter(item => 
            fields.some(field => 
                item[field] && item[field].toLowerCase().includes(lowerQuery)
            )
        );
    },

    // Get top N performers
    getTopN(data, n = 10) {
        return this.sortByPoints(data).slice(0, n);
    },

    // Calculate statistics
    calculateStats(data) {
        const points = data.map(d => d.points);
        return {
            total: data.length,
            max: Math.max(...points),
            min: Math.min(...points),
            avg: points.reduce((a, b) => a + b, 0) / points.length,
            totalPoints: points.reduce((a, b) => a + b, 0)
        };
    },

    // Format driver name (Lastname, Firstname -> Firstname Lastname)
    formatDriverName(name) {
        const parts = name.split(', ');
        if (parts.length === 2) {
            return `${parts[1]} ${parts[0]}`;
        }
        return name;
    },

    // Parse lap time string (1:23.456 -> seconds)
    parseLapTime(timeStr) {
        const parts = timeStr.split(':');
        if (parts.length === 2) {
            const minutes = parseInt(parts[0]);
            const seconds = parseFloat(parts[1]);
            return minutes * 60 + seconds;
        }
        return parseFloat(timeStr);
    },

    // Format lap time (seconds -> 1:23.456)
    formatLapTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = (seconds % 60).toFixed(3);
        return `${mins}:${secs.padStart(6, '0')}`;
    },

    // Local storage wrapper
    storage: {
        save(key, data) {
            try {
                localStorage.setItem(key, JSON.stringify(data));
                return true;
            } catch (e) {
                console.error('Storage error:', e);
                return false;
            }
        },
        
        load(key) {
            try {
                const data = localStorage.getItem(key);
                return data ? JSON.parse(data) : null;
            } catch (e) {
                console.error('Load error:', e);
                return null;
            }
        },
        
        remove(key) {
            localStorage.removeItem(key);
        }
    }
};

window.DataProcessor = DataProcessor;