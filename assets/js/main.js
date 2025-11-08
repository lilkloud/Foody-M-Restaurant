/**
 * Foody - Modern Restaurant Website
 * Main JavaScript File
 * 
 * Features:
 * - Theme management with system preference detection
 * - Smooth animations and transitions
 * - Lazy loading for better performance
 * - Accessibility enhancements
 * - Responsive navigation
 */

// Constants
const BREAKPOINTS = {
  sm: 576,
  md: 768,
  lg: 992,
  xl: 1200,
};

// Utility Functions
const utils = {
  /**
   * Debounce function to limit the rate at which a function can fire
   * @param {Function} func - Function to debounce
   * @param {number} wait - Wait time in milliseconds
   * @returns {Function} Debounced function
   */
  debounce(func, wait = 100) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func.apply(this, args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  },

  /**
   * Throttle function to limit the rate at which a function can fire
   * @param {Function} func - Function to throttle
   * @param {number} limit - Time limit in milliseconds
   * @returns {Function} Throttled function
   */
  throttle(func, limit = 100) {
    let inThrottle;
    return function executedFunction(...args) {
      if (!inThrottle) {
        func.apply(this, args);
        inThrottle = true;
        setTimeout(() => (inThrottle = false), limit);
      }
    };
  },

  /**
   * Check if element is in viewport
   * @param {HTMLElement} element - DOM element to check
   * @param {number} offset - Offset from viewport edges (0-1)
   * @returns {boolean} Whether the element is in viewport
   */
  isInViewport(element, offset = 0.2) {
    const rect = element.getBoundingClientRect();
    const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
    const viewportWidth = window.innerWidth || document.documentElement.clientWidth;
    
    const verticalVisible = 
      (rect.top >= 0 || rect.bottom >= viewportHeight * offset) && 
      (rect.bottom <= viewportHeight || rect.top <= viewportHeight * (1 - offset));
    const horizontalVisible = 
      (rect.left >= 0 || rect.right >= viewportWidth * offset) && 
      (rect.right <= viewportWidth || rect.left <= viewportWidth * (1 - offset));
    
    return verticalVisible && horizontalVisible;
  },
};

// Theme Management
const theme = {
    // Initialize theme from localStorage or system preference
    init() {
        // Check for saved theme preference or use system preference
        const savedTheme = localStorage.getItem('theme');
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        
        // Set initial theme
        if (savedTheme) {
            this.setTheme(savedTheme, false);
        } else {
            this.setTheme(systemPrefersDark ? 'dark' : 'light', false);
        }
        
        // Add event listener to theme toggle button
        const themeToggle = document.querySelector('[data-theme-toggle]');
        if (themeToggle) {
            // Click event
            themeToggle.addEventListener('click', (e) => {
                e.preventDefault();
                this.toggleTheme();
                
                // Add ripple effect
                this.createRipple(e);
            });
            
            // Keyboard navigation
            themeToggle.addEventListener('keydown', (e) => {
                if (['Enter', ' '].includes(e.key)) {
                    e.preventDefault();
                    this.toggleTheme();
                }
            });
        }
        
        // Listen for system theme changes (only if no preference is set)
        const colorSchemeQuery = window.matchMedia('(prefers-color-scheme: dark)');
        colorSchemeQuery.addEventListener('change', (e) => {
            if (!localStorage.getItem('theme')) {
                this.setTheme(e.matches ? 'dark' : 'light');
            }
        });
        
        // Add class to body to indicate JS is enabled
        document.documentElement.classList.add('js-enabled');
        
        // Dispatch event when theme is ready
        setTimeout(() => {
            document.documentElement.classList.add('theme-ready');
            document.dispatchEvent(new CustomEvent('themeReady', { 
                detail: { 
                    theme: document.documentElement.getAttribute('data-theme') || 'dark' 
                } 
            }));
        }, 100);
    },
    
    // Create ripple effect on button click
    createRipple(event) {
        const button = event.currentTarget;
        const circle = document.createElement('span');
        const diameter = Math.max(button.clientWidth, button.clientHeight);
        const radius = diameter / 2;
        
        circle.style.width = circle.style.height = `${diameter}px`;
        circle.style.left = `${event.clientX - (button.getBoundingClientRect().left + radius)}px`;
        circle.style.top = `${event.clientY - (button.getBoundingClientRect().top + radius)}px`;
        circle.classList.add('ripple');
        
        const ripple = button.getElementsByClassName('ripple')[0];
        if (ripple) {
            ripple.remove();
        }
        
        button.appendChild(circle);
        
        // Remove ripple after animation completes
        setTimeout(() => {
            const ripple = button.getElementsByClassName('ripple')[0];
            if (ripple) {
                ripple.remove();
            }
        }, 600);
    },
    
    // Toggle between light and dark theme
    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        this.setTheme(newTheme);
        localStorage.setItem('theme', newTheme);
        
        // Announce theme change for screen readers
        this.announceThemeChange(newTheme);
    },
    
    // Apply theme with smooth transition
    setTheme(theme, withTransition = true) {
        // Start transition
        if (withTransition) {
            document.documentElement.classList.add('theme-transition');
            document.documentElement.setAttribute('data-theme-changing', 'true');
            
            // Remove transition class after it completes
            const onTransitionEnd = () => {
                document.documentElement.classList.remove('theme-transition');
                document.documentElement.removeAttribute('data-theme-changing');
                document.documentElement.removeEventListener('transitionend', onTransitionEnd);
            };
            
            document.documentElement.addEventListener('transitionend', onTransitionEnd, { once: true });
        }
        
        // Apply theme
        if (theme === 'dark') {
            document.documentElement.removeAttribute('data-theme');
            document.documentElement.style.colorScheme = 'dark';
        } else {
            document.documentElement.setAttribute('data-theme', 'light');
            document.documentElement.style.colorScheme = 'light';
        }
        
        // Update theme toggle button state
        this.updateThemeToggle(theme);
        
        // Dispatch event for any components that need to know about theme changes
        document.dispatchEvent(new CustomEvent('themeChanged', { 
            detail: { 
                theme,
                systemTheme: !localStorage.getItem('theme')
            } 
        }));
    },
    
    // Update theme toggle button state
    updateThemeToggle(theme) {
        const themeToggle = document.querySelector('[data-theme-toggle]');
        if (!themeToggle) return;
        
        const isLight = theme === 'light';
        const newThemeLabel = isLight ? 'dark' : 'light';
        
        // Update ARIA attributes
        themeToggle.setAttribute('aria-label', `Switch to ${newThemeLabel} mode`);
        themeToggle.setAttribute('aria-pressed', isLight);
        themeToggle.setAttribute('data-theme', theme);
        
        // Update tooltip text
        const tooltip = themeToggle.querySelector('.theme-toggle-state');
        if (tooltip) {
            tooltip.textContent = `Switch to ${newThemeLabel} mode`;
        }
    },
    
    // Announce theme change for screen readers
    announceThemeChange(theme) {
        const announcement = document.createElement('div');
        announcement.setAttribute('aria-live', 'polite');
        announcement.setAttribute('aria-atomic', 'true');
        announcement.className = 'sr-only';
        announcement.textContent = `Switched to ${theme} mode`;
        
        document.body.appendChild(announcement);
        
        // Remove announcement after it's been read
        setTimeout(() => {
            announcement.remove();
        }, 1000);
    }
};

// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize theme
    theme.init();
    
    // Preloader
    const preloader = document.querySelector('#preloader');
    if (preloader) {
        window.addEventListener('load', function() {
            preloader.style.display = 'none';
        });
    }

    // Mobile menu toggle
    const menuToggle = document.querySelector('.menu-trigger');
    const nav = document.querySelector('.main-nav .nav');
    
    if (menuToggle && nav) {
        menuToggle.addEventListener('click', function(e) {
            e.preventDefault();
            this.classList.toggle('active');
            nav.classList.toggle('active');
        });
    }

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if (nav && nav.classList.contains('active')) {
                    menuToggle.classList.remove('active');
                    nav.classList.remove('active');
                }
            }
        });
    });

    // Back to top button
    const backToTop = document.querySelector('.back-to-top');
    if (backToTop) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                backToTop.classList.add('show');
            } else {
                backToTop.classList.remove('show');
            }
        });
        
        backToTop.addEventListener('click', function(e) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Sticky header on scroll
    const header = document.querySelector('.header-area');
    if (header) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 100) {
                header.classList.add('sticky');
            } else {
                header.classList.remove('sticky');
            }
        });
    }

    // Initialize Isotope for gallery filtering
    const galleryGrid = document.querySelector('.gallery-grid');
    if (galleryGrid) {
        const galleryIsotope = new Isotope(galleryGrid, {
            itemSelector: '.gallery-item',
            layoutMode: 'fitRows',
            percentPosition: true
        });

        // Filter items on button click
        const galleryFilters = document.querySelectorAll('.gallery-filters li');
        galleryFilters.forEach(filter => {
            filter.addEventListener('click', function() {
                const filterValue = this.getAttribute('data-filter');
                galleryIsotope.arrange({ filter: filterValue });
                
                // Update active class
                galleryFilters.forEach(el => el.classList.remove('active'));
                this.classList.add('active');
            });
        });
    }

    // Counter animation
    const counters = document.querySelectorAll('.counter');
    if (counters.length > 0) {
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    const target = +counter.getAttribute('data-target');
                    const count = +counter.innerText;
                    const increment = target / 100;
                    
                    if (count < target) {
                        counter.innerText = Math.ceil(count + increment);
                        setTimeout(updateCounter, 10);
                    } else {
                        counter.innerText = target;
                    }
                    
                    function updateCounter() {
                        const count = +counter.innerText;
                        if (count < target) {
                            counter.innerText = Math.ceil(count + increment);
                            setTimeout(updateCounter, 10);
                        } else {
                            counter.innerText = target;
                        }
                    }
                    
                    counterObserver.unobserve(counter);
                }
            });
        }, { threshold: 0.5 });
        
        counters.forEach(counter => {
            counterObserver.observe(counter);
        });
    }

    // Testimonials carousel
    const testimonialsCarousel = document.querySelector('.testimonials-carousel');
    if (testimonialsCarousel) {
        $(testimonialsCarousel).owlCarousel({
            loop: true,
            margin: 30,
            nav: false,
            dots: true,
            autoplay: true,
            autoplayTimeout: 5000,
            responsive: {
                0: {
                    items: 1
                },
                768: {
                    items: 2
                },
                992: {
                    items: 3
                }
            }
        });
    }

    // Menu tabs
    const menuTabs = document.querySelectorAll('#menu-tab button[data-bs-toggle="pill"]');
    menuTabs.forEach(tab => {
        tab.addEventListener('shown.bs.tab', function (e) {
            // Update active state
            menuTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Form submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            
            // Here you would typically send the form data to a server
            // For this example, we'll just show a success message
            alert('Thank you for your message! We will get back to you soon.');
            this.reset();
        });
    }

    // Newsletter subscription
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = this.querySelector('input[type="email"]');
            if (emailInput && emailInput.value) {
                // Here you would typically send the email to your server
                alert('Thank you for subscribing to our newsletter!');
                emailInput.value = '';
            }
        });
    }

    // Add animation on scroll with throttling
    const animateOnScroll = utils.throttle(() => {
        const elements = document.querySelectorAll('.animate-on-scroll');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;
            
            if (elementPosition < screenPosition) {
                element.classList.add('animated');
            }
        });
    }, 100);
    
    // Enhanced scroll event with debouncing
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          animateOnScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    // Add event listeners
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', utils.debounce(animateOnScroll, 200));
    
    // Run once on page load
    document.fonts.ready.then(() => {
      // Wait for fonts to be loaded before initial animation
      setTimeout(animateOnScroll, 100);
    });
});

// Initialize tooltips (requires jQuery and Bootstrap)
if (typeof jQuery !== 'undefined' && typeof jQuery.fn.tooltip !== 'undefined') {
    jQuery(function ($) {
        $('[data-bs-toggle="tooltip"]').tooltip();
    });
}

// Initialize popovers (requires jQuery and Bootstrap)
if (typeof jQuery !== 'undefined' && typeof jQuery.fn.popover !== 'undefined') {
    jQuery(function ($) {
        $('[data-bs-toggle="popover"]').popover();
    });
}
