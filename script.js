// Portfolio Website - Optimized JavaScript
// Performance optimized with debouncing and efficient DOM manipulation

(function() {
    'use strict';

    // ===================================
    // Configuration & State
    // ===================================
    const config = {
        navSelector: '.nav-link',
        activeClass: 'active',
        debounceDelay: 150,
        observerThreshold: 0.1
    };

    let isScrolling = false;

    // ===================================
    // Utility Functions
    // ===================================
    
    // Debounce function for performance
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // Get current page name
    function getCurrentPage() {
        const path = window.location.pathname;
        const page = path.split('/').pop() || 'index.html';
        return page.toLowerCase();
    }

    // ===================================
    // Navigation Active State
    // ===================================
    function setActiveNavLink() {
        const currentPage = getCurrentPage();
        const navLinks = document.querySelectorAll(config.navSelector);
        
        navLinks.forEach(link => {
            const navItem = link.closest('.nav-item');
            const href = link.getAttribute('href').toLowerCase();
            
            // Remove active class from all
            navItem.classList.remove(config.activeClass);
            
            // Add active class to current page
            if (href === currentPage || 
                (currentPage === '' && href === 'index.html') ||
                (currentPage === 'index.html' && href === 'index.html')) {
                navItem.classList.add(config.activeClass);
            }
        });
    }

    // ===================================
    // Smooth Scroll Enhancement
    // ===================================
    function initSmoothScroll() {
        const links = document.querySelectorAll('a[href^="#"]');
        
        links.forEach(link => {
            link.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                
                // Only handle anchor links on the same page
                if (href === '#' || href.startsWith('#')) {
                    const targetId = href.substring(1);
                    const targetElement = document.getElementById(targetId);
                    
                    if (targetElement) {
                        e.preventDefault();
                        
                        targetElement.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                        
                        // Update URL without triggering scroll
                        if (history.pushState) {
                            history.pushState(null, null, href);
                        }
                    }
                }
            });
        });
    }

    // ===================================
    // Intersection Observer for Animations
    // ===================================
    function initIntersectionObserver() {
        // Check if IntersectionObserver is supported
        if (!('IntersectionObserver' in window)) {
            // Fallback: Make all elements visible
            document.querySelectorAll('.fade-in, .fade-in-up').forEach(el => {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            });
            return;
        }

        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: config.observerThreshold
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    // Stop observing once animated
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Observe all animated elements
        const animatedElements = document.querySelectorAll('.fade-in, .fade-in-up, .stat-card');
        animatedElements.forEach(el => observer.observe(el));
    }

    // ===================================
    // Image Loading Optimization
    // ===================================
    function handleImageLoading() {
        const images = document.querySelectorAll('img');
        
        // Progressive image loading
        images.forEach(img => {
            // Add loading class
            img.classList.add('loading');
            
            // When image loads
            img.addEventListener('load', function() {
                this.classList.remove('loading');
                this.classList.add('loaded');
            });
            
            // Error handling
            img.addEventListener('error', function() {
                console.warn(`Failed to load image: ${this.src}`);
                
                // Set fallback image
                if (!this.src.includes('ui-avatars.com')) {
                    const name = this.alt || 'Image';
                    this.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&size=400&background=0ea5e9&color=fff`;
                }
            });
        });
    }

    // ===================================
    // Scroll Direction Detection
    // ===================================
    let lastScrollTop = 0;
    const nav = document.querySelector('.nav');
    
    function handleScrollDirection() {
        if (!nav) return;
        
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            // Scrolling down
            nav.style.transform = 'translateX(-50%) translateY(100px)';
        } else {
            // Scrolling up
            nav.style.transform = 'translateX(-50%) translateY(0)';
        }
        
        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    }

    const debouncedScrollDirection = debounce(handleScrollDirection, config.debounceDelay);

    // ===================================
    // Performance Monitoring (Development)
    // ===================================
    function logPerformance() {
        if (window.performance && window.performance.timing) {
            window.addEventListener('load', () => {
                setTimeout(() => {
                    const perfData = window.performance.timing;
                    const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
                    const connectTime = perfData.responseEnd - perfData.requestStart;
                    const renderTime = perfData.domComplete - perfData.domLoading;
                    
                    console.log('%c⚡ Performance Metrics', 'color: #0ea5e9; font-weight: bold; font-size: 14px');
                    console.log(`Page Load Time: ${pageLoadTime}ms`);
                    console.log(`Server Response Time: ${connectTime}ms`);
                    console.log(`DOM Render Time: ${renderTime}ms`);
                }, 0);
            });
        }
    }

    // ===================================
    // Nav Hover Effects Enhancement
    // ===================================
    function enhanceNavEffects() {
        const navLinks = document.querySelectorAll(config.navSelector);
        
        navLinks.forEach(link => {
            link.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-2px) scale(1.05)';
            });
            
            link.addEventListener('mouseleave', function() {
                if (!this.closest('.nav-item').classList.contains(config.activeClass)) {
                    this.style.transform = '';
                }
            });
        });
    }

    // ===================================
    // Reduce Motion for Accessibility
    // ===================================
    function respectReducedMotion() {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        
        if (prefersReducedMotion.matches) {
            // Disable animations
            document.documentElement.style.setProperty('--transition-fast', '0s');
            document.documentElement.style.setProperty('--transition-base', '0s');
            document.documentElement.style.setProperty('--transition-slow', '0s');
            
            // Remove animation classes
            document.querySelectorAll('[class*="fade-in"]').forEach(el => {
                el.style.animation = 'none';
                el.style.opacity = '1';
                el.style.transform = 'none';
            });
        }
    }

    // ===================================
    // Project Card Click Handler
    // ===================================
    function initProjectCardClick() {
        const cards = document.querySelectorAll('.project-card[data-href]');
        
        cards.forEach(card => {
            card.addEventListener('click', function(e) {
                // Don't navigate if the button inside was clicked
                if (e.target.closest('.btn')) return;
                
                const href = this.getAttribute('data-href');
                if (href && href !== '#') {
                    window.location.href = href;
                }
            });
        });
    }

    // ===================================
    // Dark Mode Toggle (Future Enhancement)
    // ===================================
    function initDarkMode() {
        // Check for saved theme preference or default to dark
        const currentTheme = localStorage.getItem('theme') || 'dark';
        document.documentElement.setAttribute('data-theme', currentTheme);
    }

    // ===================================
    // Initialize Everything
    // ===================================
    function init() {
        // Wait for DOM to be fully loaded
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', init);
            return;
        }

        // Core functionality
        setActiveNavLink();
        initSmoothScroll();
        initIntersectionObserver();
        handleImageLoading();
        enhanceNavEffects();
        initProjectCardClick();
        respectReducedMotion();
        initDarkMode();
        
        // Scroll handlers
        window.addEventListener('scroll', debouncedScrollDirection, { passive: true });
        
        // Development tools
        if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
            logPerformance();
        }

        // Announce to console
        console.log('%c✨ Portfolio Loaded Successfully', 'color: #0ea5e9; font-weight: bold; font-size: 16px');
    }

    // Start the app
    init();

})();
