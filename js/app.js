/**
 * F1 What If Simulator - Main Application
 */

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    console.log('🏎️ F1 What If Simulator Starting...');
    
    // Wait for all scripts to load, then initialize
    setTimeout(() => {
        initializeApp();
    }, 100);
});

function initializeApp() {
    // Check if data is loaded
    if (!window.f1Data) {
        // Combine all data
        window.f1Data = {
            drivers: window.f1Drivers || [],
            teams: window.f1Teams || [],
            circuits: window.f1Circuits || [],
            championships: window.f1Championships || {}
        };
        
        // Dispatch data loaded event
        window.dispatchEvent(new CustomEvent('f1DataLoaded'));
    }

    // Initialize all page instances
    window.driversPage = new DriversPage();
    window.teamsPage = new TeamsPage();
    window.championshipPage = new ChampionshipPage();
    window.simulatorPage = new SimulatorPage();
    window.weatherPage = new WeatherPage();
    window.gamesPage = new GamesPage();

    // Setup navigation
    setupNavigation();
    
    // Setup mobile menu
    setupMobileMenu();
    
    // Handle initial route
    handleInitialRoute();
    
    // Start live ticker
    startLiveTicker();
    
    console.log('✅ F1 Simulator Ready');
}

function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.getAttribute('data-page');
            navigateTo(page);
        });
    });

    // Browser back/forward
    window.addEventListener('popstate', (e) => {
        if (e.state && e.state.page) {
            showPage(e.state.page, false);
        }
    });
}

function setupMobileMenu() {
    const mobileBtn = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileBtn && navLinks) {
        mobileBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = mobileBtn.querySelector('i');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
        });

        // Close menu when clicking a link
        navLinks.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                const icon = mobileBtn.querySelector('i');
                icon.classList.add('fa-bars');
                icon.classList.remove('fa-times');
            });
        });
    }
}

function navigateTo(page) {
    const currentPage = document.querySelector('.page.active')?.id || 'home';
    if (page === currentPage) return;
    
    showPage(page, true);
    updateActiveNav(page);
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showPage(pageId, addToHistory = true) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(p => {
        p.classList.remove('active');
    });

    // Show target page
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
        
        // Call onShow for the page
        const pageMap = {
            'home': null, // Home has no special init
            'drivers': window.driversPage,
            'teams': window.teamsPage,
            'championship': window.championshipPage,
            'simulator': window.simulatorPage,
            'weather': window.weatherPage,
            'games': window.gamesPage
        };
        
        if (pageMap[pageId] && pageMap[pageId].onShow) {
            pageMap[pageId].onShow();
        }
    }

    // Update history
    if (addToHistory) {
        history.pushState({ page: pageId }, '', `#${pageId}`);
    }

    // Update title
    updateTitle(pageId);
}

function updateActiveNav(pageId) {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.toggle('active', link.getAttribute('data-page') === pageId);
    });
}

function updateTitle(pageId) {
    const titles = {
        home: 'F1 What If Simulator',
        drivers: 'F1 Drivers | What If Simulator',
        teams: 'F1 Teams | What If Simulator',
        championship: 'Championships | What If Simulator',
        simulator: 'What If Simulator | F1 Predictor',
        weather: 'Weather Impact | F1 Simulator',
        games: 'F1 Arcade | What If Simulator'
    };
    document.title = titles[pageId] || 'F1 What If Simulator';
}

function handleInitialRoute() {
    const hash = window.location.hash.replace('#', '') || 'home';
    const validPages = ['home', 'drivers', 'teams', 'championship', 'simulator', 'weather', 'games'];
    const page = validPages.includes(hash) ? hash : 'home';
    
    showPage(page, false);
    updateActiveNav(page);
}

function startLiveTicker() {
    const ticker = document.getElementById('live-ticker');
    if (!ticker) return;

    const messages = [
        '2025 Season: McLaren leads Constructors',
        'Lando Norris 423 pts | Max Verstappen 421 pts',
        'Next Race: Abu Dhabi GP - Dec 5-7',
        'Breaking: Hamilton joins Ferrari for 2025',
        'Weather Alert: 60% rain probability at Spa',
        'Simulation Ready: 3 ML Models Active'
    ];

    let index = 0;
    setInterval(() => {
        index = (index + 1) % messages.length;
        // Could animate ticker here
    }, 5000);
}

// Global function for onclick handlers
window.navigateTo = navigateTo;