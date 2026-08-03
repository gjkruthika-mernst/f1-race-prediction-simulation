// js/components/weather-visualizer.js

class WeatherVisualizer {
    constructor() {
        this.canvas = null;
        this.ctx = null;
        this.animationFrame = null;
        this.weatherData = null;
        this.currentCondition = 'dry';
        this.rainParticles = [];
        this.clouds = [];
        this.isAnimating = false;
        
        // Bind methods
        this.animate = this.animate.bind(this);
        this.resize = this.resize.bind(this);
    }

    /**
     * Initialize the weather visualizer on a canvas
     * @param {string} canvasId - ID of the canvas element
     * @param {Object} data - Weather data
     */
    init(canvasId, data = null) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return false;

        this.ctx = this.canvas.getContext('2d');
        this.weatherData = data || this.getDefaultWeatherData();
        
        // Set canvas size
        this.resize();
        
        // Add resize listener
        window.addEventListener('resize', this.resize);
        
        // Initialize particles
        this.initParticles();
        
        return true;
    }

    /**
     * Resize canvas to match container
     */
    resize() {
        if (!this.canvas || !this.ctx) return;
        
        const container = this.canvas.parentElement;
        if (container) {
            this.canvas.width = container.offsetWidth;
            this.canvas.height = container.offsetHeight;
        }
    }

    /**
     * Default weather data structure
     */
    getDefaultWeatherData() {
        return {
            condition: 'dry',
            temperature: 24,
            humidity: 45,
            windSpeed: 12,
            windDirection: 'NW',
            rainProbability: 10,
            pressure: 1013,
            visibility: 95,
            trackTemp: 32,
            airTemp: 24
        };
    }

    /**
     * Initialize particles based on weather condition
     */
    initParticles() {
        const width = this.canvas?.width || 800;
        const height = this.canvas?.height || 400;
        
        // Rain particles
        this.rainParticles = [];
        const rainCount = this.currentCondition === 'heavy-rain' ? 200 :
                         this.currentCondition === 'light-rain' ? 80 : 0;
        
        for (let i = 0; i < rainCount; i++) {
            this.rainParticles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                length: 15 + Math.random() * 20,
                speed: 8 + Math.random() * 15,
                opacity: 0.3 + Math.random() * 0.5
            });
        }

        // Clouds
        this.clouds = [];
        const cloudCount = this.currentCondition === 'clear' ? 2 : 5;
        
        for (let i = 0; i < cloudCount; i++) {
            this.clouds.push({
                x: Math.random() * width,
                y: 50 + Math.random() * 150,
                width: 100 + Math.random() * 200,
                height: 40 + Math.random() * 60,
                speed: 0.2 + Math.random() * 0.8,
                opacity: 0.3 + Math.random() * 0.4
            });
        }
    }

    /**
     * Start weather animation
     * @param {string} condition - 'dry', 'light-rain', 'heavy-rain', 'changing'
     */
    startAnimation(condition = 'dry') {
        this.currentCondition = condition;
        this.isAnimating = true;
        this.initParticles();
        this.animate();
    }

    /**
     * Stop weather animation
     */
    stopAnimation() {
        this.isAnimating = false;
        if (this.animationFrame) {
            cancelAnimationFrame(this.animationFrame);
            this.animationFrame = null;
        }
        
        // Clear canvas
        if (this.ctx && this.canvas) {
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        }
    }

    /**
     * Animation loop
     */
    animate() {
        if (!this.isAnimating || !this.ctx || !this.canvas) return;

        // Clear canvas
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw based on condition
        switch(this.currentCondition) {
            case 'light-rain':
            case 'heavy-rain':
                this.drawRain();
                this.drawClouds();
                break;
            case 'changing':
                this.drawChangingConditions();
                break;
            default:
                this.drawClearSky();
        }

        // Draw track surface effect
        this.drawTrackEffect();

        // Continue animation
        this.animationFrame = requestAnimationFrame(this.animate);
    }

    /**
     * Draw rain effect
     */
    drawRain() {
        const isHeavy = this.currentCondition === 'heavy-rain';
        
        this.rainParticles.forEach(particle => {
            // Move rain
            particle.y += particle.speed * (isHeavy ? 1.5 : 1);
            
            // Reset if off screen
            if (particle.y > this.canvas.height) {
                particle.y = -particle.length;
                particle.x = Math.random() * this.canvas.width;
            }

            // Draw rain line
            this.ctx.beginPath();
            this.ctx.moveTo(particle.x, particle.y);
            this.ctx.lineTo(
                particle.x - (isHeavy ? 3 : 2), 
                particle.y + particle.length
            );
            
            this.ctx.strokeStyle = `rgba(180, 220, 255, ${particle.opacity})`;
            this.ctx.lineWidth = isHeavy ? 2 : 1;
            this.ctx.stroke();

            // Add wind effect
            particle.x += this.weatherData.windSpeed * 0.1;
        });

        // Add rain mist effect at bottom
        const gradient = this.ctx.createLinearGradient(0, this.canvas.height - 50, 0, this.canvas.height);
        gradient.addColorStop(0, 'rgba(180, 220, 255, 0)');
        gradient.addColorStop(1, 'rgba(180, 220, 255, 0.3)');
        
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, this.canvas.height - 50, this.canvas.width, 50);
    }

    /**
     * Draw clouds
     */
    drawClouds() {
        this.clouds.forEach(cloud => {
            // Move clouds
            cloud.x += cloud.speed * (this.weatherData.windSpeed * 0.05);
            
            // Reset if off screen
            if (cloud.x > this.canvas.width + cloud.width) {
                cloud.x = -cloud.width;
            }

            // Draw cloud
            this.ctx.fillStyle = `rgba(255, 255, 255, ${cloud.opacity})`;
            
            // Main cloud body
            this.ctx.beginPath();
            this.ctx.arc(cloud.x, cloud.y, cloud.height * 0.5, 0, Math.PI * 2);
            this.ctx.arc(cloud.x + cloud.width * 0.3, cloud.y - cloud.height * 0.2, cloud.height * 0.6, 0, Math.PI * 2);
            this.ctx.arc(cloud.x + cloud.width * 0.6, cloud.y, cloud.height * 0.5, 0, Math.PI * 2);
            this.ctx.arc(cloud.x + cloud.width * 0.8, cloud.y + cloud.height * 0.1, cloud.height * 0.4, 0, Math.PI * 2);
            this.ctx.fill();
        });
    }

    /**
     * Draw clear sky
     */
    drawClearSky() {
        // Sky gradient
        const gradient = this.ctx.createLinearGradient(0, 0, 0, this.canvas.height);
        gradient.addColorStop(0, '#87CEEB');
        gradient.addColorStop(1, '#B0E0E6');
        
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw sun
        const sunX = this.canvas.width - 100;
        const sunY = 80;
        
        // Sun glow
        const gradient2 = this.ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, 60);
        gradient2.addColorStop(0, 'rgba(255, 255, 200, 1)');
        gradient2.addColorStop(1, 'rgba(255, 255, 200, 0)');
        
        this.ctx.fillStyle = gradient2;
        this.ctx.beginPath();
        this.ctx.arc(sunX, sunY, 60, 0, Math.PI * 2);
        this.ctx.fill();

        // Sun core
        this.ctx.fillStyle = '#FFD700';
        this.ctx.beginPath();
        this.ctx.arc(sunX, sunY, 25, 0, Math.PI * 2);
        this.ctx.fill();
    }

    /**
     * Draw changing conditions
     */
    drawChangingConditions() {
        // Mix of sun and rain
        this.drawClearSky();
        this.drawClouds();
        
        // Add light rain with lower opacity
        const originalRain = [...this.rainParticles];
        this.rainParticles = originalRain.slice(0, 30);
        this.drawRain();
        this.rainParticles = originalRain;
        
        // Add rainbow effect
        this.drawRainbow();
    }

    /**
     * Draw rainbow
     */
    drawRainbow() {
        const centerX = this.canvas.width / 2;
        const centerY = this.canvas.height * 0.8;
        const radius = Math.min(this.canvas.width, this.canvas.height) * 0.3;
        
        const colors = ['#FF0000', '#FF7F00', '#FFFF00', '#00FF00', '#0000FF', '#4B0082', '#8F00FF'];
        
        for (let i = 0; i < colors.length; i++) {
            const gradient = this.ctx.createRadialGradient(
                centerX, centerY, radius - (i * 8),
                centerX, centerY, radius - ((i - 1) * 8)
            );
            gradient.addColorStop(0, 'rgba(0,0,0,0)');
            gradient.addColorStop(0.5, colors[i] + '40');
            gradient.addColorStop(1, 'rgba(0,0,0,0)');
            
            this.ctx.beginPath();
            this.ctx.arc(centerX, centerY, radius - (i * 8), 0, Math.PI);
            this.ctx.strokeStyle = gradient;
            this.ctx.lineWidth = 10;
            this.ctx.stroke();
        }
    }

    /**
     * Draw track surface effect
     */
    drawTrackEffect() {
        // Track surface reflection
        const trackGradient = this.ctx.createLinearGradient(0, this.canvas.height - 50, 0, this.canvas.height);
        
        if (this.currentCondition.includes('rain')) {
            trackGradient.addColorStop(0, 'rgba(50, 50, 50, 0.8)');
            trackGradient.addColorStop(0.5, 'rgba(80, 80, 80, 0.9)');
            trackGradient.addColorStop(1, 'rgba(100, 100, 100, 1)');
            
            // Water reflections
            this.ctx.fillStyle = trackGradient;
            this.ctx.fillRect(0, this.canvas.height - 50, this.canvas.width, 50);
            
            // Puddles
            for (let i = 0; i < 5; i++) {
                const x = (Date.now() * 0.001 + i * 100) % (this.canvas.width + 200) - 100;
                this.ctx.fillStyle = 'rgba(200, 220, 255, 0.2)';
                this.ctx.beginPath();
                this.ctx.ellipse(x, this.canvas.height - 25, 40, 10, 0, 0, Math.PI * 2);
                this.ctx.fill();
            }
        } else {
            trackGradient.addColorStop(0, 'rgba(30, 30, 30, 0.9)');
            trackGradient.addColorStop(1, 'rgba(60, 60, 60, 1)');
            
            this.ctx.fillStyle = trackGradient;
            this.ctx.fillRect(0, this.canvas.height - 50, this.canvas.width, 50);
            
            // Dry track lines
            this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
            this.ctx.lineWidth = 2;
            for (let i = 0; i < 5; i++) {
                const y = this.canvas.height - 30 + i * 5;
                this.ctx.beginPath();
                this.ctx.moveTo(0, y);
                this.ctx.lineTo(this.canvas.width, y);
                this.ctx.stroke();
            }
        }
    }

    /**
     * Update weather data
     * @param {Object} newData - New weather data
     */
    updateWeatherData(newData) {
        this.weatherData = { ...this.weatherData, ...newData };
        
        // Update condition if provided
        if (newData.condition) {
            this.currentCondition = newData.condition;
            this.initParticles();
        }
    }

    /**
     * Create a weather radar visualization
     * @param {string} canvasId - Canvas ID for radar
     * @param {Array} data - Radar data points
     */
    createRadar(canvasId, data) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const width = canvas.width;
        const height = canvas.height;

        // Clear
        ctx.clearRect(0, 0, width, height);

        // Draw radar background
        ctx.strokeStyle = 'rgba(225, 6, 0, 0.3)';
        ctx.lineWidth = 1;

        // Draw concentric circles
        for (let i = 1; i <= 4; i++) {
            ctx.beginPath();
            ctx.arc(width / 2, height / 2, (width / 2) * (i / 4), 0, Math.PI * 2);
            ctx.stroke();
        }

        // Draw radar lines
        for (let i = 0; i < 8; i++) {
            const angle = (i * Math.PI) / 4;
            ctx.beginPath();
            ctx.moveTo(width / 2, height / 2);
            ctx.lineTo(
                width / 2 + Math.cos(angle) * width / 2,
                height / 2 + Math.sin(angle) * height / 2
            );
            ctx.stroke();
        }

        // Draw data points
        if (data && data.length) {
            data.forEach(point => {
                const x = width / 2 + Math.cos(point.angle) * (point.distance * width / 2);
                const y = height / 2 + Math.sin(point.angle) * (point.distance * height / 2);

                ctx.fillStyle = `rgba(225, 6, 0, ${point.intensity})`;
                ctx.beginPath();
                ctx.arc(x, y, 5, 0, Math.PI * 2);
                ctx.fill();

                // Glow effect
                ctx.shadowColor = '#e10600';
                ctx.shadowBlur = 10;
                ctx.fill();
                ctx.shadowBlur = 0;
            });
        }

        // Sweeping radar line
        const time = Date.now() / 1000;
        const sweepAngle = (time * 2) % (Math.PI * 2);

        ctx.beginPath();
        ctx.moveTo(width / 2, height / 2);
        ctx.lineTo(
            width / 2 + Math.cos(sweepAngle) * width / 2,
            height / 2 + Math.sin(sweepAngle) * height / 2
        );
        ctx.strokeStyle = '#e10600';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Animation frame
        requestAnimationFrame(() => this.createRadar(canvasId, data));
    }

    /**
     * Create temperature gauge
     * @param {string} canvasId - Canvas ID
     * @param {number} temperature - Current temperature
     */
    drawTemperatureGauge(canvasId, temperature) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const width = canvas.width;
        const height = canvas.height;

        // Clear
        ctx.clearRect(0, 0, width, height);

        // Draw gauge background
        ctx.beginPath();
        ctx.arc(width / 2, height / 2, Math.min(width, height) * 0.4, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
        ctx.lineWidth = 10;
        ctx.stroke();

        // Draw temperature arc
        const tempPercent = (temperature - 10) / 30; // Assuming range 10-40°C
        const startAngle = Math.PI * 0.75;
        const endAngle = startAngle + (Math.PI * 1.5 * tempPercent);

        ctx.beginPath();
        ctx.arc(width / 2, height / 2, Math.min(width, height) * 0.4, startAngle, endAngle);
        ctx.strokeStyle = this.getTemperatureColor(temperature);
        ctx.lineWidth = 10;
        ctx.lineCap = 'round';
        ctx.stroke();

        // Draw temperature text
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 24px Orbitron';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`${temperature}°C`, width / 2, height / 2);
    }

    /**
     * Get color based on temperature
     */
    getTemperatureColor(temp) {
        if (temp < 15) return '#00b4d8';
        if (temp < 20) return '#48cae4';
        if (temp < 25) return '#ffb703';
        if (temp < 30) return '#fb8500';
        return '#e10600';
    }

    /**
     * Clean up resources
     */
    destroy() {
        this.stopAnimation();
        window.removeEventListener('resize', this.resize);
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = WeatherVisualizer;
}