/**
 * Chart Helper Utility
 * Canvas-based chart rendering for F1 data visualization
 */

class ChartHelper {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;
        
        this.ctx = this.canvas.getContext('2d');
        this.resize();
        
        // Auto-resize on window resize
        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        if (!this.canvas) return;
        const parent = this.canvas.parentElement;
        if (parent) {
            this.canvas.width = parent.clientWidth;
            this.canvas.height = parent.clientHeight || 400;
        }
    }

    /**
     * Draw championship points progression line chart
     * @param {Array} data - Array of driver points arrays
     * @param {Array} labels - Race round labels
     */
    drawChampionshipProgression(data, labels) {
        if (!this.ctx || !data || data.length === 0) return;
        
        const ctx = this.ctx;
        const width = this.canvas.width;
        const height = this.canvas.height;
        const padding = 60;
        
        // Clear canvas
        ctx.clearRect(0, 0, width, height);
        
        // Calculate scales
        const chartWidth = width - (padding * 2);
        const chartHeight = height - (padding * 2);
        const allPoints = data.flat();
        const maxPoints = Math.max(...allPoints) || 100;
        
        const xScale = chartWidth / (labels.length - 1 || 1);
        const yScale = chartHeight / maxPoints;
        
        // Draw grid lines
        this.drawGrid(ctx, padding, chartWidth, chartHeight, maxPoints, labels, xScale);
        
        // Draw driver lines
        const colors = ['#e10600', '#00d2be', '#1e41ff', '#ff8000', '#dc0000', '#0090ff', '#ffd700', '#ffffff'];
        
        data.forEach((driverData, index) => {
            const color = colors[index % colors.length];
            this.drawDriverLine(ctx, driverData, color, padding, xScale, yScale, chartHeight, maxPoints);
        });
        
        // Draw title
        this.drawTitle(ctx, width, 'Championship Points Progression');
    }

    drawGrid(ctx, padding, chartWidth, chartHeight, maxPoints, labels, xScale) {
        const width = this.canvas.width;
        const height = this.canvas.height;
        
        ctx.strokeStyle = this.getCssVar('--border-color') || '#333';
        ctx.lineWidth = 1;
        
        // Horizontal grid lines
        for (let i = 0; i <= 5; i++) {
            const y = padding + (chartHeight * i / 5);
            ctx.beginPath();
            ctx.moveTo(padding, y);
            ctx.lineTo(width - padding, y);
            ctx.stroke();
            
            // Y-axis labels
            ctx.fillStyle = this.getCssVar('--text-muted') || '#666';
            ctx.font = '12px Rajdhani';
            ctx.textAlign = 'right';
            const value = Math.round(maxPoints * (1 - i/5));
            ctx.fillText(value.toString(), padding - 10, y + 4);
        }
        
        // X-axis labels
        labels.forEach((label, i) => {
            const x = padding + (i * xScale);
            ctx.fillStyle = this.getCssVar('--text-muted') || '#666';
            ctx.font = '12px Rajdhani';
            ctx.textAlign = 'center';
            ctx.fillText(label, x, height - padding + 20);
        });
    }

    drawDriverLine(ctx, driverData, color, padding, xScale, yScale, chartHeight, maxPoints) {
        ctx.strokeStyle = color;
        ctx.lineWidth = 3;
        ctx.beginPath();
        
        driverData.forEach((points, i) => {
            const x = padding + (i * xScale);
            const y = padding + chartHeight - ((points / maxPoints) * chartHeight);
            
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        });
        
        ctx.stroke();
        
        // Draw points
        ctx.fillStyle = color;
        driverData.forEach((points, i) => {
            const x = padding + (i * xScale);
            const y = padding + chartHeight - ((points / maxPoints) * chartHeight);
            
            ctx.beginPath();
            ctx.arc(x, y, 5, 0, Math.PI * 2);
            ctx.fill();
            
            // White border
            ctx.strokeStyle = this.getCssVar('--bg-secondary') || '#1a1a1a';
            ctx.lineWidth = 2;
            ctx.stroke();
        });
    }

    drawTitle(ctx, width, title) {
        ctx.fillStyle = this.getCssVar('--text-primary') || '#fff';
        ctx.font = 'bold 16px Orbitron';
        ctx.textAlign = 'center';
        ctx.fillText(title, width / 2, 30);
    }

    /**
     * Draw bar chart for model comparison
     * @param {Array} models - Model names
     * @param {Array} scores - Confidence scores
     */
    drawModelComparison(models, scores) {
        if (!this.ctx || !models || !scores) return;
        
        const ctx = this.ctx;
        const width = this.canvas.width;
        const height = this.canvas.height;
        const padding = 60;
        
        ctx.clearRect(0, 0, width, height);
        
        const chartWidth = width - (padding * 2);
        const chartHeight = height - (padding * 2);
        const barCount = models.length;
        const barWidth = (chartWidth / barCount) * 0.6;
        const barSpacing = chartWidth / barCount;
        
        const maxScore = Math.max(...scores, 100);
        
        // Draw bars
        const colors = ['#e10600', '#00d2be', '#666666'];
        
        models.forEach((model, i) => {
            const score = scores[i] || 0;
            const barHeight = (score / maxScore) * chartHeight;
            const x = padding + (i * barSpacing) + (barSpacing - barWidth) / 2;
            const y = padding + chartHeight - barHeight;
            
            // Gradient
            const gradient = ctx.createLinearGradient(0, y, 0, y + barHeight);
            gradient.addColorStop(0, colors[i % colors.length]);
            gradient.addColorStop(1, this.hexToRgba(colors[i % colors.length], 0.6));
            
            // Bar
            ctx.fillStyle = gradient;
            ctx.fillRect(x, y, barWidth, barHeight);
            
            // Border
            ctx.strokeStyle = colors[i % colors.length];
            ctx.lineWidth = 2;
            ctx.strokeRect(x, y, barWidth, barHeight);
            
            // Score label
            ctx.fillStyle = this.getCssVar('--text-primary') || '#fff';
            ctx.font = 'bold 14px Orbitron';
            ctx.textAlign = 'center';
            ctx.fillText(`${score.toFixed(1)}%`, x + barWidth / 2, y - 10);
            
            // Model label
            ctx.fillStyle = this.getCssVar('--text-secondary') || '#aaa';
            ctx.font = '12px Rajdhani';
            ctx.fillText(model, x + barWidth / 2, height - padding + 20);
        });
        
        this.drawTitle(ctx, width, 'ML Model Confidence Comparison');
    }

    /**
     * Draw pie chart for weather probability
     */
    drawWeatherPie(dry, wet, mixed) {
        if (!this.ctx) return;
        
        const ctx = this.ctx;
        const width = this.canvas.width;
        const height = this.canvas.height;
        const centerX = width / 2;
        const centerY = height / 2;
        const radius = Math.min(width, height) / 3;
        
        ctx.clearRect(0, 0, width, height);
        
        const total = dry + wet + mixed;
        if (total === 0) return;
        
        const data = [
            { value: dry, color: '#ffb700', label: 'Dry' },
            { value: wet, color: '#4a90e2', label: 'Wet' },
            { value: mixed, color: '#7ed321', label: 'Mixed' }
        ];
        
        let currentAngle = -Math.PI / 2;
        
        data.forEach(segment => {
            const angle = (segment.value / total) * Math.PI * 2;
            
            // Draw slice
            ctx.beginPath();
            ctx.moveTo(centerX, centerY);
            ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + angle);
            ctx.closePath();
            
            ctx.fillStyle = segment.color;
            ctx.fill();
            
            // Border
            ctx.strokeStyle = this.getCssVar('--bg-secondary') || '#1a1a1a';
            ctx.lineWidth = 3;
            ctx.stroke();
            
            // Label
            const labelAngle = currentAngle + angle / 2;
            const labelX = centerX + Math.cos(labelAngle) * (radius * 0.7);
            const labelY = centerY + Math.sin(labelAngle) * (radius * 0.7);
            
            ctx.fillStyle = '#fff';
            ctx.font = 'bold 14px Orbitron';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(`${segment.value}%`, labelX, labelY);
            
            currentAngle += angle;
        });
        
        // Legend
        this.drawLegend(ctx, width, height, data);
    }

    drawLegend(ctx, width, height, data) {
        const legendY = height - 40;
        const itemWidth = width / data.length;
        
        data.forEach((item, i) => {
            const x = (i * itemWidth) + (itemWidth / 2) - 40;
            
            // Color box
            ctx.fillStyle = item.color;
            ctx.fillRect(x, legendY - 8, 16, 16);
            
            // Label
            ctx.fillStyle = this.getCssVar('--text-primary') || '#fff';
            ctx.font = '12px Rajdhani';
            ctx.textAlign = 'left';
            ctx.fillText(item.label, x + 20, legendY);
        });
    }

    // Helper methods
    getCssVar(name) {
        return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    }

    hexToRgba(hex, alpha) {
        const r = parseInt(hex.slice(1, 3), 16);
        const g = parseInt(hex.slice(3, 5), 16);
        const b = parseInt(hex.slice(5, 7), 16);
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }

    clear() {
        if (this.ctx) {
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        }
    }
}

// Export
window.ChartHelper = ChartHelper;