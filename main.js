/**
 * Vert Laboratoire - Main JavaScript
 * Clean, accessible, and performant interactions
 */

(function() {
  'use strict';

  // ========================================
  // Mobile Menu Toggle
  // ========================================
  const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
  const navMenu = document.querySelector('.nav-menu');

  if (mobileMenuToggle && navMenu) {
    mobileMenuToggle.addEventListener('click', function() {
      const isExpanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', !isExpanded);
      this.classList.toggle('active');
      navMenu.classList.toggle('active');
      document.body.style.overflow = isExpanded ? '' : 'hidden';
    });

    // Close menu when clicking on nav links
    const navLinks = navMenu.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', function() {
        mobileMenuToggle.setAttribute('aria-expanded', 'false');
        mobileMenuToggle.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // ========================================
  // Header Scroll Effect
  // ========================================
  const header = document.querySelector('.header');

  function handleScroll() {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  // Throttled scroll handler
  let scrollTimeout;
  window.addEventListener('scroll', function() {
    if (scrollTimeout) return;
    scrollTimeout = setTimeout(function() {
      handleScroll();
      scrollTimeout = null;
    }, 50);
  }, { passive: true });

  // Initial check
  handleScroll();

  // ========================================
  // Smooth Scroll for Navigation Links
  // ========================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // ========================================
  // FAQ Accordion (Optional Enhancement)
  // ========================================
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    item.addEventListener('toggle', function() {
      if (this.open) {
        // Close other items (optional - remove if you want multiple open)
        faqItems.forEach(otherItem => {
          if (otherItem !== this && otherItem.open) {
            otherItem.open = false;
          }
        });
      }
    });
  });

  // ========================================
  // Contact Form Handling
  // ========================================
  const contactForm = document.getElementById('quoteForm');

  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();

      const formData = new FormData(this);
      const data = Object.fromEntries(formData.entries());

      // Basic validation
      const requiredFields = ['name', 'company', 'email'];
      const missingFields = requiredFields.filter(field => !data[field]);

      if (missingFields.length > 0) {
        showNotification('Please fill in all required fields', 'error');
        return;
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(data.email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
      }

      // Simulate form submission
      const submitButton = this.querySelector('.form-submit');
      const originalText = submitButton.innerHTML;
      submitButton.disabled = true;
      submitButton.innerHTML = 'Sending...';

      // Here you would normally send the data to your server
      // For now, we'll simulate a successful submission
      setTimeout(function() {
        showNotification('Thank you! We\'ll be in touch within 24 hours.', 'success');
        contactForm.reset();
        submitButton.disabled = false;
        submitButton.innerHTML = originalText;
      }, 1500);
    });
  }

  // ========================================
  // Notification System
  // ========================================
  function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();

    const notification = document.createElement('div');
    notification.className = `notification notification--${type}`;
    notification.textContent = message;

    // Add styles
    notification.style.cssText = `
      position: fixed;
      top: 100px;
      right: 20px;
      padding: 16px 24px;
      border-radius: 8px;
      font-weight: 500;
      z-index: 10000;
      animation: slideIn 0.3s ease;
      max-width: 400px;
      box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
    `;

    // Set color based on type
    if (type === 'error') {
      notification.style.backgroundColor = '#C44D4D';
      notification.style.color = 'white';
    } else if (type === 'success') {
      notification.style.backgroundColor = '#2A6B55';
      notification.style.color = 'white';
    } else {
      notification.style.backgroundColor = '#1B4D3E';
      notification.style.color = 'white';
    }

    document.body.appendChild(notification);

    // Add animation keyframes if not present
    if (!document.getElementById('notification-styles')) {
      const style = document.createElement('style');
      style.id = 'notification-styles';
      style.textContent = `
        @keyframes slideIn {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOut {
          from { transform: translateX(0); opacity: 1; }
          to { transform: translateX(100%); opacity: 0; }
        }
      `;
      document.head.appendChild(style);
    }

    // Remove after 5 seconds
    setTimeout(function() {
      notification.style.animation = 'slideOut 0.3s ease forwards';
      setTimeout(function() {
        notification.remove();
      }, 300);
    }, 5000);
  }

  // Make showNotification available globally
  window.showNotification = showNotification;

  // ========================================
  // Intersection Observer for Animations
  // ========================================
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe elements that should animate on scroll
  const animateElements = document.querySelectorAll(
    '.service-card, .product-card, .testimonial-card, .process-step, .capability-item'
  );

  animateElements.forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    el.style.transitionDelay = `${index * 0.05}s`;
    observer.observe(el);
  });

  // Add CSS for visible state
  const visibilityStyle = document.createElement('style');
  visibilityStyle.textContent = `
    .is-visible {
      opacity: 1 !important;
      transform: translateY(0) !important;
    }
  `;
  document.head.appendChild(visibilityStyle);

  // ========================================
  // Lazy Loading Images (when you add real images)
  // ========================================
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
          }
          imageObserver.unobserve(img);
        }
      });
    }, { rootMargin: '50px' });

    document.querySelectorAll('img[data-src]').forEach(img => {
      imageObserver.observe(img);
    });
  }

  // ========================================
  // Performance: Preload critical resources
  // ========================================
  function preloadResources() {
    const criticalResources = [
      // Add critical fonts or images here when ready
    ];

    criticalResources.forEach(url => {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.href = url;
      link.as = url.endsWith('.woff2') ? 'font' : 'image';
      if (link.as === 'font') {
        link.crossOrigin = 'anonymous';
      }
      document.head.appendChild(link);
    });
  }

  // Run preload after initial load
  if (document.readyState === 'complete') {
    preloadResources();
  } else {
    window.addEventListener('load', preloadResources);
  }

  // ========================================
  // Analytics: Track form engagement (if needed)
  // ========================================
  const formInputs = document.querySelectorAll('.form-input, .form-textarea, .form-select');
  let formEngagementTracked = false;

  formInputs.forEach(input => {
    input.addEventListener('focus', function() {
      if (!formEngagementTracked) {
        formEngagementTracked = true;
        // You can add analytics event here
        // gtag('event', 'form_engagement', { event_category: 'engagement' });
      }
    }, { once: true });
  });

  console.log('Vert Laboratoire website initialized');
})();
