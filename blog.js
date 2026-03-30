/**
 * Vert Laboratoire Blog - JavaScript Functionality
 */

(function() {
  'use strict';

  // ========================================
  // Category Filter
  // ========================================
  const categoryBtns = document.querySelectorAll('.category-btn');
  const blogCards = document.querySelectorAll('.blog-card[data-category]');

  if (categoryBtns.length && blogCards.length) {
    categoryBtns.forEach(btn => {
      btn.addEventListener('click', function() {
        const category = this.dataset.category;

        // Update active state
        categoryBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');

        // Filter cards
        blogCards.forEach(card => {
          if (category === 'all' || card.dataset.category === category) {
            card.classList.remove('hidden');
            card.style.animation = 'fadeIn 0.4s ease forwards';
          } else {
            card.classList.add('hidden');
          }
        });

        // Update URL hash for sharing
        if (category !== 'all') {
          history.pushState(null, null, `#${category}`);
        } else {
          history.pushState(null, null, window.location.pathname);
        }
      });
    });

    // Check for hash on page load
    const hash = window.location.hash.slice(1);
    if (hash) {
      const matchingBtn = document.querySelector(`.category-btn[data-category="${hash}"]`);
      if (matchingBtn) {
        matchingBtn.click();
      }
    }
  }

  // ========================================
  // Reading Time Calculator (for individual posts)
  // ========================================
  function calculateReadingTime() {
    const content = document.querySelector('.blog-post-content');
    if (!content) return;

    const text = content.textContent || '';
    const wordsPerMinute = 200;
    const words = text.trim().split(/\s+/).length;
    const minutes = Math.ceil(words / wordsPerMinute);

    const readingTimeEl = document.querySelector('.reading-time-display');
    if (readingTimeEl) {
      readingTimeEl.textContent = `${minutes} min read`;
    }
  }

  calculateReadingTime();

  // ========================================
  // Share Functionality
  // ========================================
  const shareBtns = document.querySelectorAll('.share-btn[data-platform]');

  shareBtns.forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      const platform = this.dataset.platform;
      const url = encodeURIComponent(window.location.href);
      const title = encodeURIComponent(document.title);

      let shareUrl = '';

      switch(platform) {
        case 'twitter':
          shareUrl = `https://twitter.com/intent/tweet?url=${url}&text=${title}`;
          break;
        case 'linkedin':
          shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
          break;
        case 'facebook':
          shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
          break;
        case 'email':
          shareUrl = `mailto:?subject=${title}&body=${url}`;
          break;
      }

      if (shareUrl) {
        window.open(shareUrl, '_blank', 'width=600,height=400');
      }
    });
  });

  // ========================================
  // Smooth Scroll for Anchor Links
  // ========================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const headerOffset = 100;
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
  // Add fade-in animation
  // ========================================
  const style = document.createElement('style');
  style.textContent = `
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `;
  document.head.appendChild(style);

  console.log('Blog functionality initialized');
})();
