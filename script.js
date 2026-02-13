// Navigation Mobile
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : 'auto';
    });

    // Fermer le menu au clic sur un lien
    document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = 'auto';
    }));
}

// Fermer le menu en cliquant en dehors
document.addEventListener('click', (e) => {
    if (navMenu && navMenu.classList.contains('active') && 
        !navMenu.contains(e.target) && 
        !hamburger.contains(e.target)) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Gestion du défilement fluide
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            e.preventDefault();
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
            
            // Fermer le menu mobile si ouvert
            if (navMenu && navMenu.classList.contains('active')) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        }
    });
});

// Animation au défilement
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
            
            if (entry.target.classList.contains('oval-container')) {
                entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
            }
            
            if (entry.target.classList.contains('info-card') || 
                entry.target.classList.contains('testimonial-item')) {
                entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            }
        }
    });
}, observerOptions);

// Observer les éléments à animer
document.querySelectorAll('.info-card, .testimonial-item, .oval-container, .family-photo-container').forEach(el => {
    if (el.classList.contains('oval-container')) {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
    }
    
    if (el.classList.contains('info-card') || el.classList.contains('testimonial-item')) {
        el.style.opacity = '0';
        el.style.transform = 'translateY(15px)';
    }
    
    observer.observe(el);
});

// Initialisation
document.addEventListener('DOMContentLoaded', () => {
    // Animation d'entrée des éléments principaux
    const animatedElements = document.querySelectorAll('.bio-content, .ceremony-info, .family-message-content');
    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        
        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, 300 + (index * 200));
    });
    
    // Effet de parallaxe pour l'image hero
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroSection = document.querySelector('.hero-section');
        if (heroSection) {
            const rate = scrolled * -0.5;
            heroSection.style.transform = `translate3d(0, ${rate}px, 0)`;
        }
    });
    
    // Préchargement des images importantes
    const images = [
        'assets/images/photos/famille/cercueil.jpg',
        'assets/images/photos/famille/image.png',
        'assets/images/photos/famille/image8.jpeg',
        'assets/images/photos/famille/image9.jpeg'
    ];
    
    images.forEach(src => {
        const img = new Image();
        img.src = src;
    });
    
    // Mettre à jour l'année dans le footer
    const currentYear = new Date().getFullYear();
    const yearElements = document.querySelectorAll('.footer-bottom p');
    yearElements.forEach(element => {
        if (element.textContent.includes('2026')) {
            element.textContent = element.textContent.replace('2026', currentYear);
        }
    });
});

// Compteur de visiteurs
let visitCount = localStorage.getItem('visitCount') || 0;
visitCount = parseInt(visitCount) + 1;
localStorage.setItem('visitCount', visitCount);