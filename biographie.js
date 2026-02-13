// Script spécifique pour la page biographie

// Navigation Mobile (identique à script.js mais pour cette page)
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

// Animation au défilement pour la chronologie
const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

// Observer les éléments de la chronologie
document.querySelectorAll('.timeline-item').forEach(item => {
    timelineObserver.observe(item);
});

// Animation pour les cartes de valeurs
const cardsObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 200);
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

// Observer les cartes de valeurs et témoignages
document.querySelectorAll('.valeur-card, .temoignage-card, .photo-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    cardsObserver.observe(card);
});

// Effet de parallaxe pour l'image héro
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroSection = document.querySelector('.biographie-hero');
    if (heroSection) {
        const rate = scrolled * -0.3;
        heroSection.style.transform = `translate3d(0, ${rate}px, 0)`;
    }
});

// Initialisation des statistiques animées
function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(stat => {
        const targetValue = parseInt(stat.textContent);
        const duration = 2000;
        const startTime = Date.now();
        const startValue = 0;
        
        function updateNumber() {
            const currentTime = Date.now();
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Utilisation d'une fonction d'easing pour un effet plus naturel
            const easeOutQuad = t => t * (2 - t);
            const currentValue = Math.floor(easeOutQuad(progress) * targetValue);
            
            stat.textContent = currentValue;
            
            if (progress < 1) {
                requestAnimationFrame(updateNumber);
            } else {
                stat.textContent = targetValue;
            }
        }
        
        // Démarrer l'animation lorsque la section devient visible
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateNumber();
                    observer.unobserve(stat);
                }
            });
        }, {
            threshold: 0.5
        });
        
        observer.observe(stat);
    });
}

// Initialisation au chargement de la page
document.addEventListener('DOMContentLoaded', () => {
    // Lancer l'animation des statistiques
    animateStats();
    
    // Mettre à jour l'année dans le footer
    const currentYear = new Date().getFullYear();
    const yearElements = document.querySelectorAll('.footer-bottom p');
    yearElements.forEach(element => {
        if (element.textContent.includes('2026')) {
            element.textContent = element.textContent.replace('2026', currentYear);
        }
    });
    
    // Préchargement des images importantes
    const images = [
        'assets/images/photos/famille/biographie-hero.jpg',
        'assets/images/photos/jeunesse/naissance.jpg',
        'assets/images/photos/famille/mariage.jpg',
        'assets/images/photos/famille/ngondo.jpg',
        'assets/images/photos/famille/heritage.jpg',
        'assets/images/photos/famille/portrait1.jpg'
    ];
    
    images.forEach(src => {
        const img = new Image();
        img.src = src;
    });
    
    console.log('Page biographie chargée avec succès');
});

// Compteur de visiteurs spécifique à la page biographie
let visiteBiographie = localStorage.getItem('visiteBiographie') || 0;
visiteBiographie = parseInt(visiteBiographie) + 1;
localStorage.setItem('visiteBiographie', visiteBiographie);

console.log(`Visites de la page biographie: ${visiteBiographie}`);

// Gestion des images manquantes
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', function() {
        this.style.display = 'none';
        const parent = this.parentElement;
        if (parent.classList.contains('timeline-image') || 
            parent.classList.contains('photo-card')) {
            parent.innerHTML = '<div class="image-placeholder"><i class="fas fa-image"></i><p>Image non disponible</p></div>';
        }
    });
});