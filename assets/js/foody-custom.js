/**
 * Foody - Custom JavaScript for Dark Theme
 * Modern interactions and animations
 */

// Wait for jQuery to be loaded
(function() {
  'use strict';
  
  function initFoodyScripts() {
    // Check if jQuery is loaded
    if (typeof jQuery === 'undefined' || typeof window.jQuery === 'undefined') {
      console.warn('jQuery not loaded, retrying...');
      setTimeout(initFoodyScripts, 100);
      return;
    }
    
    var $ = window.jQuery || jQuery;

    // Wait for DOM to be ready
    jQuery(document).ready(function() {
    
    // ===========================================
    // Mobile Menu Toggle
    // ===========================================
    $('.menu-trigger').on('click', function() {
      $(this).toggleClass('active');
      $('.nav').toggleClass('active');
      $('body').toggleClass('menu-open');
    });

    // Close mobile menu when clicking outside
    $(document).on('click', function(e) {
      if (!$(e.target).closest('.main-nav').length) {
        $('.menu-trigger').removeClass('active');
        $('.nav').removeClass('active');
        $('body').removeClass('menu-open');
      }
    });

    // Close mobile menu when clicking on a link
    $('.nav a').on('click', function() {
      if ($(window).width() < 992) {
        $('.menu-trigger').removeClass('active');
        $('.nav').removeClass('active');
        $('body').removeClass('menu-open');
      }
    });

    // ===========================================
    // Smooth Scrolling
    // ===========================================
    $('.scroll-to-section a[href^="#"]').on('click', function(e) {
      e.preventDefault();
      
      var target = $(this.getAttribute('href'));
      if (target.length) {
        $('html, body').stop().animate({
          scrollTop: target.offset().top - 80
        }, 1000, 'easeInOutExpo');
      }
    });

    // ===========================================
    // Header Scroll Effect
    // ===========================================
    $(window).on('scroll', function() {
      var scroll = $(window).scrollTop();
      
      if (scroll >= 100) {
        $('.header-area').addClass('header-sticky');
      } else {
        $('.header-area').removeClass('header-sticky');
      }
    });

    // ===========================================
    // Active Navigation Link on Scroll
    // ===========================================
    $(window).on('scroll', function() {
      var scrollPos = $(document).scrollTop() + 100;
      
      $('.scroll-to-section a').each(function() {
        var currLink = $(this);
        var refElement = $(currLink.attr('href'));
        
        if (refElement.length && 
            refElement.position().top <= scrollPos && 
            refElement.position().top + refElement.height() > scrollPos) {
          $('.scroll-to-section a').removeClass('active');
          currLink.addClass('active');
        }
      });
    });

    // ===========================================
    // Back to Top Button
    // ===========================================
    $(window).on('scroll', function() {
      if ($(this).scrollTop() > 500) {
        $('.back-to-top').addClass('show');
      } else {
        $('.back-to-top').removeClass('show');
      }
    });

    $('.back-to-top').on('click', function(e) {
      e.preventDefault();
      $('html, body').animate({
        scrollTop: 0
      }, 1000, 'easeInOutExpo');
    });

    // ===========================================
    // Preloader
    // ===========================================
    $(window).on('load', function() {
      $('#preloader').fadeOut('slow', function() {
        $(this).remove();
      });
    });

    // ===========================================
    // Form Validation & Submission
    // ===========================================
    $('#contactForm').on('submit', function(e) {
      e.preventDefault();
      
      var form = $(this);
      var formData = form.serialize();
      
      // Simple validation
      var isValid = true;
      form.find('input[required], textarea[required]').each(function() {
        if (!$(this).val().trim()) {
          isValid = false;
          $(this).addClass('error');
        } else {
          $(this).removeClass('error');
        }
      });

      if (isValid) {
        // Here you would typically send the form data to a server
        // For now, we'll just show a success message
        alert('Thank you for your message! We\'ll get back to you soon.');
        form[0].reset();
      } else {
        alert('Please fill in all required fields.');
      }
    });

    // Remove error class on input
    $('.form-control').on('input', function() {
      $(this).removeClass('error');
    });

    // ===========================================
    // Newsletter Form
    // ===========================================
    $('.newsletter-form').on('submit', function(e) {
      e.preventDefault();
      
      var email = $(this).find('input[type="email"]').val();
      
      if (email && isValidEmail(email)) {
        alert('Thanks for subscribing! You\'ll receive our latest updates.');
        $(this)[0].reset();
      } else {
        alert('Please enter a valid email address.');
      }
    });

    // Email validation helper
    function isValidEmail(email) {
      var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return re.test(email);
    }

    // ===========================================
    // Gallery Lightbox (Simple Implementation)
    // ===========================================
    $('.gallery-zoom').on('click', function(e) {
      e.preventDefault();
      var imgSrc = $(this).attr('href');
      
      // Create lightbox overlay
      var lightbox = $('<div class="lightbox-overlay"><div class="lightbox-content"><img src="' + imgSrc + '" alt="Gallery Image"><button class="lightbox-close"><i class="fas fa-times"></i></button></div></div>');
      
      $('body').append(lightbox);
      $('body').addClass('lightbox-open');
      
      // Close lightbox
      $('.lightbox-close, .lightbox-overlay').on('click', function(e) {
        if (e.target === this) {
          $('.lightbox-overlay').fadeOut(300, function() {
            $(this).remove();
            $('body').removeClass('lightbox-open');
          });
        }
      });

      // Close on ESC key
      $(document).on('keydown.lightbox', function(e) {
        if (e.keyCode === 27) {
          $('.lightbox-overlay').fadeOut(300, function() {
            $(this).remove();
            $('body').removeClass('lightbox-open');
          });
          $(document).off('keydown.lightbox');
        }
      });
    });

    // ===========================================
    // Animate on Scroll
    // ===========================================
    function animateOnScroll() {
      $('.fade-in, .slide-in-up').each(function() {
        var elementTop = $(this).offset().top;
        var elementBottom = elementTop + $(this).outerHeight();
        var viewportTop = $(window).scrollTop();
        var viewportBottom = viewportTop + $(window).height();

        if (elementBottom > viewportTop && elementTop < viewportBottom) {
          $(this).addClass('animated');
        }
      });
    }

    $(window).on('scroll', animateOnScroll);
    animateOnScroll(); // Run on page load

    // ===========================================
    // Menu Tabs Animation
    // ===========================================
    $('.menu-tabs .nav-link').on('click', function() {
      var target = $(this).data('bs-target');
      
      // Add fade animation to tab content
      $(target).addClass('fade-in');
    });

    // ===========================================
    // Counter Animation (for experience badge)
    // ===========================================
    function animateCounter() {
      $('.experience h3').each(function() {
        var $this = $(this);
        var countTo = parseInt($this.text().replace(/\D/g, ''));
        
        if (!isNaN(countTo)) {
          $({ countNum: 0 }).animate({
            countNum: countTo
          }, {
            duration: 2000,
            easing: 'swing',
            step: function() {
              $this.text(Math.floor(this.countNum) + '+');
            },
            complete: function() {
              $this.text(countTo + '+');
            }
          });
        }
      });
    }

    // Trigger counter when about section is in view
    $(window).on('scroll', function() {
      var aboutSection = $('#about');
      if (aboutSection.length) {
        var aboutTop = aboutSection.offset().top;
        var aboutBottom = aboutTop + aboutSection.outerHeight();
        var viewportTop = $(window).scrollTop();
        var viewportBottom = viewportTop + $(window).height();

        if (aboutBottom > viewportTop && aboutTop < viewportBottom) {
          if (!$('.experience h3').hasClass('counted')) {
            $('.experience h3').addClass('counted');
            animateCounter();
          }
        }
      }
    });

    // ===========================================
    // Parallax Effect (Subtle)
    // ===========================================
    $(window).on('scroll', function() {
      var scrolled = $(window).scrollTop();
      var parallax = $('.hero-section');
      var speed = scrolled * 0.5;
      
      parallax.css('transform', 'translateY(' + speed + 'px)');
    });

    // ===========================================
    // Social Media Icons Animation
    // ===========================================
    $('.social-icons a, .social-links a').on('mouseenter', function() {
      $(this).css('transform', 'translateY(-5px) scale(1.1)');
    }).on('mouseleave', function() {
      $(this).css('transform', 'translateY(0) scale(1)');
    });

    // ===========================================
    // Menu Item Hover Effects
    // ===========================================
    $('.menu-item').on('mouseenter', function() {
      $(this).find('.menu-img img').css('transform', 'scale(1.1)');
    }).on('mouseleave', function() {
      $(this).find('.menu-img img').css('transform', 'scale(1)');
    });

    // ===========================================
    // Chef Card Hover Effects
    // ===========================================
    $('.chef-card').on('mouseenter', function() {
      $(this).find('.chef-img img').css('transform', 'scale(1.1)');
    }).on('mouseleave', function() {
      $(this).find('.chef-img img').css('transform', 'scale(1)');
    });

    // ===========================================
    // Gallery Item Hover Effects
    // ===========================================
    $('.gallery-item').on('mouseenter', function() {
      $(this).find('img').css('transform', 'scale(1.1)');
      $(this).find('.gallery-overlay').css('opacity', '1');
    }).on('mouseleave', function() {
      $(this).find('img').css('transform', 'scale(1)');
      $(this).find('.gallery-overlay').css('opacity', '0');
    });

    // ===========================================
    // Window Resize Handler
    // ===========================================
    $(window).on('resize', function() {
      // Close mobile menu on resize to desktop
      if ($(window).width() >= 992) {
        $('.menu-trigger').removeClass('active');
        $('.nav').removeClass('active');
        $('body').removeClass('menu-open');
      }
    });

  }); // End of document.ready
  
  } // End of initFoodyScripts function
  
  // ===========================================
  // Add Lightbox Styles (doesn't need jQuery)
  // ===========================================
  if (!document.getElementById('lightbox-styles')) {
    var lightboxStyle = document.createElement('style');
    lightboxStyle.id = 'lightbox-styles';
    lightboxStyle.textContent = 
      '.lightbox-overlay {' +
      '  position: fixed;' +
      '  top: 0;' +
      '  left: 0;' +
      '  width: 100%;' +
      '  height: 100%;' +
      '  background: rgba(0, 0, 0, 0.95);' +
      '  z-index: 99999;' +
      '  display: flex;' +
      '  align-items: center;' +
      '  justify-content: center;' +
      '  animation: fadeIn 0.3s ease;' +
      '}' +
      '.lightbox-content {' +
      '  position: relative;' +
      '  max-width: 90%;' +
      '  max-height: 90%;' +
      '}' +
      '.lightbox-content img {' +
      '  max-width: 100%;' +
      '  max-height: 90vh;' +
      '  border-radius: 10px;' +
      '  box-shadow: 0 10px 50px rgba(255, 107, 53, 0.3);' +
      '}' +
      '.lightbox-close {' +
      '  position: absolute;' +
      '  top: -40px;' +
      '  right: 0;' +
      '  background: #ff6b35;' +
      '  border: none;' +
      '  color: #fff;' +
      '  width: 40px;' +
      '  height: 40px;' +
      '  border-radius: 50%;' +
      '  cursor: pointer;' +
      '  font-size: 1.2rem;' +
      '  transition: all 0.3s ease;' +
      '}' +
      '.lightbox-close:hover {' +
      '  background: #f7931e;' +
      '  transform: rotate(90deg);' +
      '}' +
      'body.lightbox-open {' +
      '  overflow: hidden;' +
      '}' +
      'body.menu-open {' +
      '  overflow: hidden;' +
      '}' +
      '@keyframes fadeIn {' +
      '  from { opacity: 0; }' +
      '  to { opacity: 1; }' +
      '}' +
      '.form-control.error {' +
      '  border-color: #ff6b35 !important;' +
      '  box-shadow: 0 0 0 3px rgba(255, 107, 53, 0.1) !important;' +
      '}';
    document.head.appendChild(lightboxStyle);
  }

  // Start initialization
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFoodyScripts);
  } else {
    initFoodyScripts();
  }
  
})(); // End of main function

