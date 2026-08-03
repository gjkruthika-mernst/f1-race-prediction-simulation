/**
 * Theme Switcher Component
 * Handles dark/light mode toggling and persistence
 */

class ThemeSwitcher {
    constructor() {
        this.currentTheme = localStorage.getItem('f1-theme') || 'dark';
        this.toggleBtn = document.getElementById('theme-toggle');
        this.htmlElement = document.documentElement;
        this.stylesheet = document.getElementById('theme-stylesheet');
        
        this.init();
    }

    init() {
        // Apply saved theme
        this.applyTheme(this.currentTheme);
        
        // Event listener
        if (this.toggleBtn) {
            this.toggleBtn.addEventListener('click', () => this.toggleTheme());
        }

        // Listen for system preference changes
        window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', (e) => {
            if (!localStorage.getItem('f1-theme')) {
                this.applyTheme(e.matches ? 'light' : 'dark');
            }
        });
    }

    toggleTheme() {
        const newTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
        this.applyTheme(newTheme);
        this.saveTheme(newTheme);
        
        // Dispatch custom event
        window.dispatchEvent(new CustomEvent('themeChanged', { 
            detail: { theme: newTheme } 
        }));
    }

    applyTheme(theme) {
        this.currentTheme = theme;
        this.htmlElement.setAttribute('data-theme', theme);
        
        // Update stylesheet
        if (this.stylesheet) {
            this.stylesheet.href = `css/${theme}-theme.css`;
        }

        // Update meta theme-color
        const metaThemeColor = document.querySelector('meta[name="theme-color"]');
        if (metaThemeColor) {
            metaThemeColor.content = theme === 'dark' ? '#0f0f0f' : '#ffffff';
        }

        console.log(`Theme switched to: ${theme}`);
    }

    saveTheme(theme) {
        localStorage.setItem('f1-theme', theme);
    }

    getCurrentTheme() {
        return this.currentTheme;
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.themeSwitcher = new ThemeSwitcher();
});