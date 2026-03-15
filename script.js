// Mobile menu toggle
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Close mobile menu when a link is clicked
navMenu.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// Close mobile menu when tapping outside
document.addEventListener('click', (e) => {
    if (navMenu.classList.contains('active') &&
        !navMenu.contains(e.target) &&
        !navToggle.contains(e.target)) {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    }
});

// Navbar shadow on scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}, { passive: true });

// Pause testimonials carousel on touch (mobile equivalent of hover)
const testimonialsScroll = document.querySelector('.testimonials-scroll');
if (testimonialsScroll) {
    const track = testimonialsScroll.querySelector('.testimonials-track');
    testimonialsScroll.addEventListener('touchstart', () => {
        track.style.animationPlayState = 'paused';
    }, { passive: true });
    testimonialsScroll.addEventListener('touchend', () => {
        track.style.animationPlayState = 'running';
    }, { passive: true });
}

// Fade-in on scroll (Intersection Observer)
const fadeElements = document.querySelectorAll(
    '.subject-card, .stat-card, .contact-card, .about-content, .section-title'
);

fadeElements.forEach(el => el.classList.add('fade-in'));

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.1 }
);

fadeElements.forEach(el => observer.observe(el));
