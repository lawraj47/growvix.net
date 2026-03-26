// SalvonixTech - Optimized Main JavaScript File

// Lightweight DOM ready handler
document.addEventListener('DOMContentLoaded', function() {
    // Remove loading screen immediately if possible
    const loadingScreen = document.getElementById('loadingScreen');
    
    if (document.readyState === 'complete' || document.readyState === 'interactive') {
        hideLoadingScreen(loadingScreen);
    } else {
        // Use faster loading strategy
        initFastLoading(loadingScreen);
    }
    
    // Initialize critical functionality only
    initThemeToggle();
    initLanguageToggle();
    initScrollToTop();
    updateFooterYear();
    initCookieBanner(); // Added cookie banner initialization
    
    // Defer non-critical functionality
    setTimeout(initDeferredFeatures, 100);
});

// Fast loading screen removal
function initFastLoading(loadingScreen) {
    if (!loadingScreen) return;
    
    // Try to hide quickly - max 500ms wait
    let hidden = false;
    
    const hideLoader = () => {
        if (!hidden && loadingScreen) {
            hidden = true;
            hideLoadingScreen(loadingScreen);
        }
    };
    
    // Try DOMContentLoaded first
    if (document.readyState === 'interactive' || document.readyState === 'complete') {
        hideLoader();
    } else {
        document.addEventListener('DOMContentLoaded', hideLoader);
    }
    
    // Fallback - much shorter timeout
    setTimeout(hideLoader, 500);
    
    // Additional safety
    window.addEventListener('load', hideLoader);
}

function hideLoadingScreen(loadingScreen) {
    if (!loadingScreen) return;
    
    loadingScreen.classList.add('hidden');
    setTimeout(() => {
        if (loadingScreen && loadingScreen.parentNode) {
            loadingScreen.remove();
        }
    }, 200);
}

// Consolidated deferred features initialization
function initDeferredFeatures() {
    initScrollAnimations();
    initCounterAnimation();
    initFloatingElements();
    initSearchFunctionality();
    enhanceForms();
    initLazyLoading();
    
    // Additional deferred features
    setTimeout(initServiceCards, 500);
    setTimeout(initParallax, 1000);
}

// Cookie Management Functions - Optimized and Integrated
function initCookieBanner() {
    const cookieBanner = document.getElementById('cookieBanner');
    if (!cookieBanner) return;
    
    // Check if user has already made a choice
    const consentGiven = localStorage.getItem('cookie_consent_given') || 
                        document.cookie.includes('cookie_consent_given=true');
    
    if (!consentGiven) {
        // Show banner after a short delay (non-blocking)
        setTimeout(() => {
            cookieBanner.style.display = 'block';
            cookieBanner.classList.add('animate__animated', 'animate__fadeInUp');
        }, 800);
    } else {
        // Apply saved preferences immediately
        applyCookieSettings();
    }
}

function acceptAllCookies() {
    const preferences = {
        necessary: true,
        preferences: true,
        analytics: true,
        marketing: true
    };
    
    saveCookieSettings(preferences);
    showCookieConfirmation('allAccepted');
}

function rejectAllCookies() {
    const preferences = {
        necessary: true,
        preferences: false,
        analytics: false,
        marketing: false
    };
    
    saveCookieSettings(preferences);
    showCookieConfirmation('allRejected');
}

function showCookieSettings() {
    // If on index page, scroll to cookies page link
    if (window.location.pathname.endsWith('index.html') || window.location.pathname === '/') {
        window.location.href = '/cookies';
    } else {
        // If already on cookies page, scroll to controls
        const cookieControls = document.querySelector('.cookie-controls');
        if (cookieControls) {
            cookieControls.scrollIntoView({ behavior: 'smooth' });
        }
    }
}

function saveCookiePreferences() {
    // Get current language
    const isEnglish = document.documentElement.lang === 'en' || 
                      (document.querySelector('.lang-en') && 
                       document.querySelector('.lang-en').style.display !== 'none');
    
    // Get checkbox values based on language
    const preferencesChecked = isEnglish ? 
        (document.getElementById('preferencesCookiesEN')?.checked ?? true) : 
        (document.getElementById('preferencesCookies')?.checked ?? true);
    
    const analyticsChecked = isEnglish ? 
        (document.getElementById('analyticsCookiesEN')?.checked ?? true) : 
        (document.getElementById('analyticsCookies')?.checked ?? true);
    
    const marketingChecked = isEnglish ? 
        (document.getElementById('marketingCookiesEN')?.checked ?? false) : 
        (document.getElementById('marketingCookies')?.checked ?? false);
    
    // Save preferences
    const preferences = {
        necessary: true,
        preferences: preferencesChecked,
        analytics: analyticsChecked,
        marketing: marketingChecked
    };
    
    saveCookieSettings(preferences);
    showCookieConfirmation('preferencesSaved');
}

function saveCookieSettings(preferences) {
    // Store preferences in localStorage for quick access
    localStorage.setItem('cookie_preferences', JSON.stringify(preferences));
    localStorage.setItem('cookie_consent_given', 'true');
    
    // Set cookie with 1 year expiration
    const date = new Date();
    date.setFullYear(date.getFullYear() + 1);
    document.cookie = `cookie_consent_given=true; expires=${date.toUTCString()}; path=/; SameSite=Lax`;
    
    // Hide the banner
    const cookieBanner = document.getElementById('cookieBanner');
    if (cookieBanner) {
        cookieBanner.style.display = 'none';
    }
    
    // Apply the settings
    applyCookieSettings(preferences);
}

function getCookiePreference(type) {
    // First check localStorage
    try {
        const stored = localStorage.getItem('cookie_preferences');
        if (stored) {
            const preferences = JSON.parse(stored);
            return preferences[type] ?? (type === 'necessary');
        }
    } catch (e) {
        console.warn('Error reading cookie preferences:', e);
    }
    
    return type === 'necessary'; // Necessary cookies are always true by default
}

function applyCookieSettings(preferences = null) {
    const prefs = preferences || (() => {
        try {
            const stored = localStorage.getItem('cookie_preferences');
            return stored ? JSON.parse(stored) : {
                necessary: true,
                preferences: true,
                analytics: false,
                marketing: false
            };
        } catch (e) {
            return {
                necessary: true,
                preferences: true,
                analytics: false,
                marketing: false
            };
        }
    })();
    
    // Apply analytics cookies (Google Analytics, etc.)
    if (prefs.analytics) {
        enableAnalytics();
    } else {
        disableAnalytics();
    }
    
    // Apply marketing cookies (Facebook Pixel, etc.)
    if (prefs.marketing) {
        enableMarketing();
    } else {
        disableMarketing();
    }
    
    // Update toggle switches if they exist
    updateToggleSwitches(prefs);
}

function enableAnalytics() {
    // Add Google Analytics or other analytics scripts here
    // Example: window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);}
    console.log('Analytics cookies enabled');
    
    // You would typically load your analytics script here
    // loadScript('https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID');
}

function disableAnalytics() {
    // Remove or block analytics scripts here
    window['ga-disable-GA_MEASUREMENT_ID'] = true;
    console.log('Analytics cookies disabled');
}

function enableMarketing() {
    // Add Facebook Pixel or other marketing scripts here
    // Example: !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?...}
    console.log('Marketing cookies enabled');
    
    // You would typically load your marketing scripts here
    // loadScript('https://connect.facebook.net/en_US/fbevents.js');
}

function disableMarketing() {
    // Remove or block marketing scripts here
    // Example: fbq('optOut', true);
    console.log('Marketing cookies disabled');
}

function updateToggleSwitches(preferences) {
    const isEnglish = document.documentElement.lang === 'en' || 
                      (document.querySelector('.lang-en') && 
                       document.querySelector('.lang-en').style.display !== 'none');
    
    // Update preference switches
    const prefSwitch = isEnglish ? 
        document.getElementById('preferencesCookiesEN') : 
        document.getElementById('preferencesCookies');
    if (prefSwitch) prefSwitch.checked = preferences.preferences;
    
    // Update analytics switches
    const analyticsSwitch = isEnglish ? 
        document.getElementById('analyticsCookiesEN') : 
        document.getElementById('analyticsCookies');
    if (analyticsSwitch) analyticsSwitch.checked = preferences.analytics;
    
    // Update marketing switches
    const marketingSwitch = isEnglish ? 
        document.getElementById('marketingCookiesEN') : 
        document.getElementById('marketingCookies');
    if (marketingSwitch) marketingSwitch.checked = preferences.marketing;
}

function showCookieConfirmation(type) {
    const messages = {
        'allAccepted': {
            'es': 'Todas las cookies han sido aceptadas',
            'en': 'All cookies have been accepted'
        },
        'allRejected': {
            'es': 'Todas las cookies opcionales han sido rechazadas',
            'en': 'All optional cookies have been rejected'
        },
        'preferencesSaved': {
            'es': 'Preferencias de cookies guardadas',
            'en': 'Cookie preferences saved'
        }
    };
    
    const isEnglish = document.documentElement.lang === 'en' || 
                      (document.querySelector('.lang-en') && 
                       document.querySelector('.lang-en').style.display !== 'none');
    
    const message = isEnglish ? messages[type].en : messages[type].es;
    
    // Simple console log for now - you can implement a toast notification
    console.log('Cookie confirmation:', message);
    
    // Optional: Show a subtle notification to user
    showToastNotification(message, 'success');
}

function showToastNotification(message, type = 'info') {
    // Simple toast notification implementation
    const toast = document.createElement('div');
    toast.className = `cookie-toast cookie-toast-${type}`;
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: #333;
        color: white;
        padding: 12px 20px;
        border-radius: 4px;
        z-index: 10000;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        }, 300);
    }, 3000);
}

// Utility function to load scripts dynamically
function loadScript(src, callback) {
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    
    if (callback) {
        script.onload = callback;
    }
    
    document.head.appendChild(script);
}

// Optimized Theme Toggle
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    if (!themeToggle) return;
    
    const themeIcon = themeToggle.querySelector('i');
    const currentTheme = localStorage.getItem('theme') || 'light';
    
    // Apply theme immediately without transition
    document.documentElement.setAttribute('data-bs-theme', currentTheme);
    updateThemeIcon(themeIcon, currentTheme);
    
    themeToggle.addEventListener('click', function() {
        const currentTheme = document.documentElement.getAttribute('data-bs-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        document.documentElement.setAttribute('data-bs-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(themeIcon, newTheme);
    });
}

function updateThemeIcon(icon, theme) {
    if (!icon) return;
    
    if (theme === 'dark') {
        icon.classList.replace('bi-sun-fill', 'bi-moon-fill');
    } else {
        icon.classList.replace('bi-moon-fill', 'bi-sun-fill');
    }
}

// Optimized Language Toggle
function initLanguageToggle() {
    const langButtons = document.querySelectorAll('.lang-btn');
    const esElements = document.querySelectorAll('.lang-es');
    const enElements = document.querySelectorAll('.lang-en');
    
    if (!langButtons.length) return;
    
    // Set initial language from localStorage or default to Spanish
    const currentLang = localStorage.getItem('language') || 'es';
    setLanguage(currentLang);
    
    // Update active state for buttons
    langButtons.forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-lang') === currentLang);
    });
    
    langButtons.forEach(button => {
        button.addEventListener('click', function() {
            const lang = this.getAttribute('data-lang');
            setLanguage(lang);
            localStorage.setItem('language', lang);
            
            // Update active state
            langButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Update cookie toggle switches when language changes
            const preferences = getCookiePreference('all') || {
                necessary: true,
                preferences: true,
                analytics: false,
                marketing: false
            };
            updateToggleSwitches(preferences);
        });
    });
    
    function setLanguage(lang) {
        if (lang === 'es') {
            esElements.forEach(el => el.style.display = 'block');
            enElements.forEach(el => el.style.display = 'none');
        } else {
            esElements.forEach(el => el.style.display = 'none');
            enElements.forEach(el => el.style.display = 'block');
        }
        
        // Also update using class-based approach for compatibility
        const allLangElements = document.querySelectorAll('.lang-es, .lang-en');
        const targetElements = document.querySelectorAll(`.lang-${lang}`);
        
        allLangElements.forEach(el => el.classList.remove('active'));
        targetElements.forEach(el => el.classList.add('active'));
    }
}


// Optimized Scroll to Top and Navbar Effect
function initScrollToTop() {
    const scrollBtn = document.getElementById('scrollTopBtn');
    const navbar = document.querySelector('.navbar');
    
    let scrollTimeout;
    
    window.addEventListener('scroll', function() {
        if (scrollTimeout) return;
        
        scrollTimeout = setTimeout(() => {
            const scrolled = window.pageYOffset > 50;
            
            if (scrollBtn) {
                scrollBtn.style.display = window.pageYOffset > 300 ? 'flex' : 'none';
            }
            
            if (navbar) {
                navbar.classList.toggle('scrolled', scrolled);
            }
            
            scrollTimeout = null;
        }, 50);
    });
    
    if (scrollBtn) {
        scrollBtn.addEventListener('click', function() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
}

// Deferred functionality (non-critical)
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, { threshold: 0.1 });
    
    animatedElements.forEach(element => observer.observe(element));
}

function initCounterAnimation() {
    const counters = document.querySelectorAll('[data-count]');
    if (!counters.length) return;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-count'));
    const duration = 1500; // Reduced from 2000
    const step = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

function initFloatingElements() {
    const floatingElements = document.querySelectorAll('.floating-element');
    
    floatingElements.forEach((element, index) => {
        element.style.animationDelay = `${index * 0.3}s`; // Reduced delay
        element.style.animationDuration = `${5 + Math.random() * 3}s`; // Slightly faster
    });
}

function initSearchFunctionality() {
    const searchToggle = document.getElementById('searchToggle');
    const searchOverlay = document.getElementById('searchOverlay');
    
    if (!searchToggle || !searchOverlay) return;
    
    searchToggle.addEventListener('click', function() {
        searchOverlay.classList.add('active');
        document.getElementById('searchInput')?.focus();
    });
    
    document.getElementById('searchClose')?.addEventListener('click', function() {
        searchOverlay.classList.remove('active');
    });
    
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && searchOverlay.classList.contains('active')) {
            searchOverlay.classList.remove('active');
        }
    });
}

function enhanceForms() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        const inputs = form.querySelectorAll('input, textarea, select');
        
        inputs.forEach(input => {
            input.addEventListener('focus', function() {
                this.parentElement.classList.add('focused');
            });
            
            input.addEventListener('blur', function() {
                if (!this.value) {
                    this.parentElement.classList.remove('focused');
                }
            });
        });
    });
}

function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    if (!images.length) return;
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.getAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Service card interactions (deferred)
function initServiceCards() {
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)'; // Reduced movement for performance
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// Lightweight parallax (deferred)
function initParallax() {
    const heroBackground = document.querySelector('.hero-background');
    if (!heroBackground) return;
    
    let ticking = false;
    
    window.addEventListener('scroll', function() {
        if (!ticking) {
            requestAnimationFrame(() => {
                const scrolled = window.pageYOffset;
                heroBackground.style.transform = `translateY(${scrolled * -0.3}px)`; // Reduced effect
                ticking = false;
            });
            ticking = true;
        }
    });
}

// Footer year update
function updateFooterYear() {
    const yearElement = document.querySelector('footer .mb-2');
    if (yearElement) {
        const currentYear = new Date().getFullYear();
        yearElement.textContent = yearElement.textContent.replace('2024', currentYear.toString());
    }
}
// Contact Form Handler
function initContactForm() {
    const quoteForm = document.getElementById('quoteForm');
    if (!quoteForm) return;

    quoteForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        if (!quoteForm.checkValidity()) {
            e.stopPropagation();
            quoteForm.classList.add('was-validated');
            return;
        }

        const submitBtn = quoteForm.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.innerHTML;
        const isEnglish = localStorage.getItem('language') === 'en';
        
        submitBtn.disabled = true;
        submitBtn.innerHTML = isEnglish ? 
            '<i class="bi bi-hourglass-split me-2"></i>Sending...' : 
            '<i class="bi bi-hourglass-split me-2"></i>Enviando...';

        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value || '',
            company: document.getElementById('company').value || '',
            service: document.getElementById('service').value,
            budget: document.getElementById('budget').value || '',
            message: document.getElementById('message').value
        };

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });

            const result = await response.json();

            if (result.success) {
                showFormNotification(
                    isEnglish ? 'Message sent successfully! We will contact you soon.' : 
                    'Mensaje enviado con éxito! Nos pondremos en contacto pronto.',
                    'success'
                );
                quoteForm.reset();
                quoteForm.classList.remove('was-validated');
            } else {
                throw new Error(result.error || 'Unknown error');
            }
        } catch (error) {
            console.error('Form submission error:', error);
            showFormNotification(
                isEnglish ? 'Error sending message. Please try again or contact us directly.' : 
                'Error al enviar el mensaje. Por favor, inténtelo de nuevo o contáctenos directamente.',
                'error'
            );
        } finally {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnText;
        }
    });
}

function showFormNotification(message, type) {
    const existingNotification = document.querySelector('.form-notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    const notification = document.createElement('div');
    notification.className = 'form-notification form-notification-' + type;
    notification.style.cssText = 'position: fixed; top: 100px; right: 20px; max-width: 400px; padding: 16px 24px; border-radius: 8px; color: white; font-weight: 500; z-index: 10001; animation: slideInRight 0.3s ease; box-shadow: 0 4px 12px rgba(0,0,0,0.15); background: ' + (type === 'success' ? '#10b981' : '#ef4444') + ';';
    notification.innerHTML = '<div class="d-flex align-items-center"><i class="bi ' + (type === 'success' ? 'bi-check-circle' : 'bi-exclamation-circle') + ' me-2 fs-5"></i><span>' + message + '</span></div>';

    document.body.appendChild(notification);

    setTimeout(function() {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(function() {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 5000);
}

// Initialize contact form on page load
document.addEventListener('DOMContentLoaded', function() {
    initContactForm();
});
