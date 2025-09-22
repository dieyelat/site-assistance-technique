// Technology Assistance Technique Express - JavaScript Ultra-Professionnel
// Version 2.0 - Animations avancées et interactions fluides

class TechAssistanceApp {
    constructor() {
        this.init();
        this.setupEventListeners();
        this.setupAnimations();
        this.setupScrollEffects();
        this.setupParticleEffects();
    }

    init() {
        console.log('🚀 Technology Assistance Technique Express - Site initialisé');
        this.preloadAssets();
        this.setupLoadingAnimation();
    }

    // Préchargement des assets pour des performances optimales
    preloadAssets() {
        const criticalImages = [
            'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000"><defs><radialGradient id="a" cx="50%" cy="50%"><stop offset="0%" stop-color="rgba(255,255,255,0.1)"/><stop offset="100%" stop-color="rgba(255,255,255,0)"/></radialGradient></defs><circle cx="200" cy="200" r="100" fill="url(%23a)"/><circle cx="800" cy="300" r="150" fill="url(%23a)"/><circle cx="400" cy="700" r="120" fill="url(%23a)"/></svg>'
        ];
        
        criticalImages.forEach(src => {
            const img = new Image();
            img.src = src;
        });
    }

    // Animation de chargement élégante
    setupLoadingAnimation() {
        document.addEventListener('DOMContentLoaded', () => {
            const loader = document.createElement('div');
            loader.className = 'page-loader';
            loader.innerHTML = `
                <div class="loader-content">
                    <div class="loader-icon">
                        <i class="fas fa-tools"></i>
                    </div>
                    <div class="loader-text">Technology Assistance Technique Express</div>
                    <div class="loader-progress">
                        <div class="progress-bar"></div>
                    </div>
                </div>
            `;
            
            loader.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: linear-gradient(135deg, #1E2A38 0%, #2C3E50 100%);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 9999;
                transition: opacity 0.5s ease;
            `;
            
            document.body.appendChild(loader);
            
            // Animation de la barre de progression
            const progressBar = loader.querySelector('.progress-bar');
            let progress = 0;
            const interval = setInterval(() => {
                progress += Math.random() * 15;
                if (progress >= 100) {
                    progress = 100;
                    clearInterval(interval);
                    setTimeout(() => {
                        loader.style.opacity = '0';
                        setTimeout(() => loader.remove(), 500);
                    }, 300);
                }
                progressBar.style.width = progress + '%';
            }, 100);
        });
    }

    // Configuration des événements
    setupEventListeners() {
        // Menu mobile
        this.setupMobileMenu();
        
        // Navigation fluide
        this.setupSmoothScrolling();
        
        // Boutons interactifs
        this.setupInteractiveButtons();
        
        // Formulaire de contact
        this.setupContactForm();
        
        // Effets de survol avancés
        this.setupHoverEffects();
        
        // Gestion du clavier
        this.setupKeyboardNavigation();
    }

    // Menu mobile avec animations fluides
    setupMobileMenu() {
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');
        
        if (hamburger && navMenu) {
            hamburger.addEventListener('click', (e) => {
                e.preventDefault();
                hamburger.classList.toggle('active');
                navMenu.classList.toggle('active');
                
                // Animation du menu
                if (navMenu.classList.contains('active')) {
                    this.animateMenuItems(navMenu);
                }
            });
            
            // Fermer le menu en cliquant sur un lien
            const navLinks = document.querySelectorAll('.nav-link');
            navLinks.forEach(link => {
                link.addEventListener('click', () => {
                    hamburger.classList.remove('active');
                    navMenu.classList.remove('active');
                });
            });
            
            // Fermer le menu en cliquant à l'extérieur
            document.addEventListener('click', (e) => {
                if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
                    hamburger.classList.remove('active');
                    navMenu.classList.remove('active');
                }
            });
        }
    }

    // Animation des éléments du menu
    animateMenuItems(menu) {
        const items = menu.querySelectorAll('.nav-link');
        items.forEach((item, index) => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(-20px)';
            item.style.transition = 'all 0.3s ease';
            
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }

    // Navigation fluide avec easing avancé
    setupSmoothScrolling() {
        const navLinks = document.querySelectorAll('a[href^="#"]');
        
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                
                const targetId = link.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    const headerHeight = document.querySelector('.header').offsetHeight;
                    const targetPosition = targetSection.offsetTop - headerHeight - 20;
                    
                    // Animation fluide avec easing personnalisé
                    this.smoothScrollTo(targetPosition, 1000, this.easeInOutCubic);
                }
            });
        });
    }

    // Fonction de scroll fluide avec easing
    smoothScrollTo(target, duration, easingFunction) {
        const start = window.pageYOffset;
        const distance = target - start;
        const startTime = performance.now();
        
        const animateScroll = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easedProgress = easingFunction(progress);
            
            window.scrollTo(0, start + distance * easedProgress);
            
            if (progress < 1) {
                requestAnimationFrame(animateScroll);
            }
        };
        
        requestAnimationFrame(animateScroll);
    }

    // Fonction d'easing cubique
    easeInOutCubic(t) {
        return t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
    }

    // Boutons interactifs avec effets avancés
    setupInteractiveButtons() {
        const buttons = document.querySelectorAll('.btn');
        
        buttons.forEach(button => {
            // Effet de vague au clic
            button.addEventListener('click', (e) => {
                this.createRippleEffect(e, button);
            });
            
            // Effet de survol magnétique
            button.addEventListener('mousemove', (e) => {
                this.createMagneticEffect(e, button);
            });
            
            button.addEventListener('mouseleave', () => {
                this.resetMagneticEffect(button);
            });
        });
    }

    // Effet de vague au clic
    createRippleEffect(e, button) {
        const ripple = document.createElement('span');
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s ease-out;
            pointer-events: none;
        `;
        
        button.style.position = 'relative';
        button.style.overflow = 'hidden';
        button.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    }

    // Effet magnétique sur les boutons
    createMagneticEffect(e, button) {
        const rect = button.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        const distance = Math.sqrt(x * x + y * y);
        const maxDistance = 50;
        
        if (distance < maxDistance) {
            const moveX = (x / maxDistance) * 10;
            const moveY = (y / maxDistance) * 10;
            
            button.style.transform = `translate(${moveX}px, ${moveY}px) scale(1.05)`;
        }
    }

    // Reset de l'effet magnétique
    resetMagneticEffect(button) {
        button.style.transform = '';
    }

    // Configuration du formulaire de contact
    setupContactForm() {
        const formButton = document.querySelector('.btn-large');
        
        if (formButton) {
            // Animation au survol
            formButton.addEventListener('mouseenter', () => {
                this.animateButtonHover(formButton);
            });
            
            // Animation au clic
            formButton.addEventListener('click', (e) => {
                this.animateButtonClick(formButton);
                
                // Tracking de l'événement (pour analytics)
                this.trackEvent('form_button_click', {
                    button_text: formButton.textContent.trim(),
                    timestamp: new Date().toISOString()
                });
            });
        }
    }

    // Animation de survol du bouton
    animateButtonHover(button) {
        button.style.transform = 'translateY(-5px) scale(1.05)';
        button.style.boxShadow = '0 20px 50px rgba(255, 215, 0, 0.4)';
        
        // Animation de l'icône
        const icon = button.querySelector('i');
        if (icon) {
            icon.style.transform = 'rotate(15deg) scale(1.1)';
        }
    }

    // Animation de clic du bouton
    animateButtonClick(button) {
        button.style.transform = 'translateY(-2px) scale(0.95)';
        
        setTimeout(() => {
            button.style.transform = 'translateY(-5px) scale(1.05)';
        }, 150);
    }

    // Effets de survol avancés
    setupHoverEffects() {
        // Cartes de service
        const serviceCards = document.querySelectorAll('.service-card');
        serviceCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                this.animateCardHover(card);
            });
            
            card.addEventListener('mouseleave', () => {
                this.animateCardLeave(card);
            });
        });
        
        // Cartes de tarifs
        const pricingCards = document.querySelectorAll('.pricing-card');
        pricingCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                this.animatePricingCardHover(card);
            });
            
            card.addEventListener('mouseleave', () => {
                this.animatePricingCardLeave(card);
            });
        });
        
        // Éléments d'avantages
        const advantageItems = document.querySelectorAll('.advantage-item');
        advantageItems.forEach(item => {
            item.addEventListener('mouseenter', () => {
                this.animateAdvantageHover(item);
            });
            
            item.addEventListener('mouseleave', () => {
                this.animateAdvantageLeave(item);
            });
        });
    }

    // Animation de survol des cartes de service
    animateCardHover(card) {
        card.style.transform = 'translateY(-15px) scale(1.02) rotateX(5deg)';
        card.style.boxShadow = '0 25px 60px rgba(102, 126, 234, 0.2)';
        
        const icon = card.querySelector('.service-icon');
        if (icon) {
            icon.style.transform = 'scale(1.1) rotate(10deg)';
            icon.style.boxShadow = '0 15px 40px rgba(102, 126, 234, 0.4)';
        }
    }

    // Animation de sortie des cartes de service
    animateCardLeave(card) {
        card.style.transform = '';
        card.style.boxShadow = '';
        
        const icon = card.querySelector('.service-icon');
        if (icon) {
            icon.style.transform = '';
            icon.style.boxShadow = '';
        }
    }

    // Animation de survol des cartes de tarifs
    animatePricingCardHover(card) {
        card.style.transform = 'translateY(-10px) scale(1.02)';
        card.style.boxShadow = '0 20px 60px rgba(0, 0, 0, 0.15)';
        
        const price = card.querySelector('.price');
        if (price) {
            price.style.transform = 'scale(1.1)';
        }
    }

    // Animation de sortie des cartes de tarifs
    animatePricingCardLeave(card) {
        card.style.transform = '';
        card.style.boxShadow = '';
        
        const price = card.querySelector('.price');
        if (price) {
            price.style.transform = '';
        }
    }

    // Animation de survol des avantages
    animateAdvantageHover(item) {
        item.style.transform = 'translateY(-10px) scale(1.02)';
        item.style.boxShadow = '0 20px 60px rgba(0, 0, 0, 0.15)';
        
        const icon = item.querySelector('.advantage-icon');
        if (icon) {
            icon.style.transform = 'scale(1.1) rotate(10deg)';
        }
    }

    // Animation de sortie des avantages
    animateAdvantageLeave(item) {
        item.style.transform = '';
        item.style.boxShadow = '';
        
        const icon = item.querySelector('.advantage-icon');
        if (icon) {
            icon.style.transform = '';
        }
    }

    // Configuration des animations au scroll
    setupScrollEffects() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateElementOnScroll(entry.target);
                }
            });
        }, observerOptions);
        
        // Observer les éléments à animer
        const animatedElements = document.querySelectorAll('.service-card, .pricing-card, .advantage-item, .contact-item, .feature-item');
        animatedElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(60px)';
            el.style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            observer.observe(el);
        });
    }

    // Animation des éléments au scroll
    animateElementOnScroll(element) {
        element.style.opacity = '1';
        element.style.transform = 'translateY(0)';
        
        // Animation en cascade pour les éléments groupés
        const siblings = Array.from(element.parentNode.children);
        const index = siblings.indexOf(element);
        
        setTimeout(() => {
            element.classList.add('animate-in');
        }, index * 100);
    }

    // Configuration des animations générales
    setupAnimations() {
        // Animation du logo
        this.animateLogo();
        
        // Animation du hero
        this.animateHero();
        
        // Animation des titres
        this.animateTitles();
        
        // Animation des icônes
        this.animateIcons();
    }

    // Animation du logo
    animateLogo() {
        const logo = document.querySelector('.logo');
        if (logo) {
            logo.addEventListener('mouseenter', () => {
                logo.style.transform = 'scale(1.05) rotate(5deg)';
                logo.style.textShadow = '0 0 20px rgba(255, 215, 0, 0.5)';
            });
            
            logo.addEventListener('mouseleave', () => {
                logo.style.transform = '';
                logo.style.textShadow = '';
            });
        }
    }

    // Animation du hero
    animateHero() {
        const heroContent = document.querySelector('.hero-content');
        const heroImage = document.querySelector('.hero-image');
        
        if (heroContent) {
            heroContent.style.opacity = '0';
            heroContent.style.transform = 'translateX(-100px)';
            heroContent.style.transition = 'all 1s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            
            setTimeout(() => {
                heroContent.style.opacity = '1';
                heroContent.style.transform = 'translateX(0)';
            }, 300);
        }
        
        if (heroImage) {
            heroImage.style.opacity = '0';
            heroImage.style.transform = 'translateX(100px)';
            heroImage.style.transition = 'all 1s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            
            setTimeout(() => {
                heroImage.style.opacity = '1';
                heroImage.style.transform = 'translateX(0)';
            }, 600);
        }
    }

    // Animation des titres
    animateTitles() {
        const titles = document.querySelectorAll('.section-title');
        
        titles.forEach(title => {
            title.addEventListener('mouseenter', () => {
                title.style.transform = 'scale(1.05)';
                title.style.textShadow = '0 10px 30px rgba(102, 126, 234, 0.3)';
            });
            
            title.addEventListener('mouseleave', () => {
                title.style.transform = '';
                title.style.textShadow = '';
            });
        });
    }

    // Animation des icônes
    animateIcons() {
        const icons = document.querySelectorAll('.service-icon i, .advantage-icon i');
        
        icons.forEach(icon => {
            icon.addEventListener('mouseenter', () => {
                icon.style.transform = 'scale(1.2) rotate(15deg)';
                icon.style.filter = 'drop-shadow(0 5px 15px rgba(102, 126, 234, 0.4))';
            });
            
            icon.addEventListener('mouseleave', () => {
                icon.style.transform = '';
                icon.style.filter = '';
            });
        });
    }

    // Effets de particules pour le hero
    setupParticleEffects() {
        const hero = document.querySelector('.hero');
        if (hero) {
            this.createParticleSystem(hero);
        }
    }

    // Système de particules
    createParticleSystem(container) {
        const particleCount = 50;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            
            particle.style.cssText = `
                position: absolute;
                width: 2px;
                height: 2px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                pointer-events: none;
                animation: float ${5 + Math.random() * 10}s linear infinite;
            `;
            
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 5 + 's';
            
            container.appendChild(particle);
        }
    }

    // Navigation au clavier
    setupKeyboardNavigation() {
        document.addEventListener('keydown', (e) => {
            // Navigation avec les flèches
            if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                e.preventDefault();
                this.navigateWithKeyboard(e.key);
            }
            
            // Raccourci pour le formulaire (Ctrl + F)
            if (e.ctrlKey && e.key === 'f') {
                e.preventDefault();
                this.focusOnForm();
            }
        });
    }

    // Navigation au clavier
    navigateWithKeyboard(direction) {
        const sections = ['#accueil', '#services', '#tarifs', '#contact'];
        const currentSection = this.getCurrentSection();
        const currentIndex = sections.indexOf(currentSection);
        
        let targetIndex;
        if (direction === 'ArrowDown') {
            targetIndex = Math.min(currentIndex + 1, sections.length - 1);
        } else {
            targetIndex = Math.max(currentIndex - 1, 0);
        }
        
        const targetSection = document.querySelector(sections[targetIndex]);
        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });
        }
    }

    // Obtenir la section actuelle
    getCurrentSection() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 100;
        
        for (let section of sections) {
            const top = section.offsetTop;
            const bottom = top + section.offsetHeight;
            
            if (scrollPos >= top && scrollPos <= bottom) {
                return '#' + section.id;
            }
        }
        
        return '#accueil';
    }

    // Focus sur le formulaire
    focusOnForm() {
        const formButton = document.querySelector('.btn-large');
        if (formButton) {
            formButton.scrollIntoView({ behavior: 'smooth' });
            formButton.focus();
        }
    }

    // Tracking des événements
    trackEvent(eventName, data) {
        console.log(`📊 Event: ${eventName}`, data);
        
        // Ici vous pouvez ajouter votre code de tracking (Google Analytics, etc.)
        if (typeof gtag !== 'undefined') {
            gtag('event', eventName, data);
        }
    }

    // Méthode utilitaire pour les animations CSS
    addCSSAnimation(name, keyframes) {
        const style = document.createElement('style');
        style.textContent = `
            @keyframes ${name} {
                ${keyframes}
            }
        `;
        document.head.appendChild(style);
    }
}

// Initialisation de l'application
document.addEventListener('DOMContentLoaded', () => {
    new TechAssistanceApp();
});

// Gestion des erreurs
window.addEventListener('error', (e) => {
    console.error('❌ Erreur JavaScript:', e.error);
});

// Gestion de la performance
window.addEventListener('load', () => {
    const loadTime = performance.now();
    console.log(`⚡ Site chargé en ${Math.round(loadTime)}ms`);
});

// Gestion du redimensionnement
let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        console.log('📱 Redimensionnement détecté');
        // Recalculer les animations si nécessaire
    }, 250);
});

// Gestion de la visibilité de la page
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        console.log('👁️ Page masquée');
    } else {
        console.log('👁️ Page visible');
    }
});

// Export pour utilisation externe
window.TechAssistanceApp = TechAssistanceApp;