// Page Loader
document.addEventListener('DOMContentLoaded', () => {
    const loader = document.querySelector('.bankio-loader');
    if (loader) {
        setTimeout(() => {
            loader.classList.add('hidden');
            setTimeout(() => loader.remove(), 600);
        }, 150);
    }
});

// AOS Initialization
if (typeof AOS !== 'undefined') {
    AOS.init({
        duration: 600,
        easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
        once: true,
        mirror: false,
        offset: 0,
    });
}

// Main Nav Toggle (Mobile Header)
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle && navLinks) {
    navToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        navLinks.classList.toggle('active');
        if (navToggle.innerText === '☰' || navToggle.innerText === '✕') {
            navToggle.innerText = navLinks.classList.contains('active') ? '✕' : '☰';
        }
    });
}

// Global Interaction: Close menus when clicking outside
document.addEventListener('click', (e) => {
    // Main Header Nav (Synchronized with 768px CSS breakpoint)
    if (window.innerWidth <= 768) {
        if (navLinks && navLinks.classList.contains('active') && !navLinks.contains(e.target) && !navToggle.contains(e.target)) {
            navLinks.classList.remove('active');
            if (navToggle.innerText === '✕') navToggle.innerText = '☰';
        }
    }
    
    // Dashboard Sidebar Toggle (if applicable)
    const dashboardSidebar = document.getElementById('sidebar');
    const dashboardMenuToggle = document.getElementById('menuToggle');
    if (window.innerWidth <= 991) {
        if (dashboardSidebar && dashboardSidebar.classList.contains('active') && !dashboardSidebar.contains(e.target) && !dashboardMenuToggle.contains(e.target)) {
            dashboardSidebar.classList.remove('active');
        }
    }
});

// Counter Animation for Tactical Stats
const counters = document.querySelectorAll('.counter');
const speed = 200;

const animateCounter = (counter) => {
    const target = +counter.getAttribute('data-target');
    const startingCount = +counter.innerText;
    const increment = target / speed;

    if (startingCount < target) {
        counter.innerText = Math.ceil(startingCount + increment);
        setTimeout(() => animateCounter(counter), 1);
    } else {
        counter.innerText = target;
    }
};

const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

counters.forEach(counter => counterObserver.observe(counter));

// Identity Sync Display (Local Storage)
const emailDisplay = document.getElementById('userEmailDisplay');
if (emailDisplay) {
    const savedEmail = localStorage.getItem('bankio_email');
    if (savedEmail) {
        emailDisplay.innerText = savedEmail;
    }
}

// Initialize Lucide Icons
if (typeof lucide !== 'undefined') {
    lucide.createIcons();
}
