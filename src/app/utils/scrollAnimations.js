// Scroll animation utility functions
export function initializeScrollAnimations() {
  // Only run on client side
  if (typeof window === 'undefined') return;

  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate');
      }
    });
  }, observerOptions);

  // Observe all elements with scroll animation classes
  const animatedElements = document.querySelectorAll(
    '.animate-on-scroll, .animate-slide-left, .animate-slide-right, .animate-zoom-in, .animate-rotate-in'
  );

  animatedElements.forEach(element => {
    observer.observe(element);
  });

  // Handle staggered animations
  const staggeredContainers = document.querySelectorAll('[data-stagger]');
  staggeredContainers.forEach(container => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const items = entry.target.querySelectorAll('.stagger-item');
          items.forEach((item, index) => {
            setTimeout(() => {
              item.classList.add('animate');
            }, index * 100);
          });
        }
      });
    }, observerOptions);

    observer.observe(container);
  });

  return () => {
    animatedElements.forEach(element => {
      observer.unobserve(element);
    });
  };
}

// Smooth scroll to element
export function scrollToElement(elementId, offset = 0) {
  const element = document.getElementById(elementId);
  if (element) {
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - offset;

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  }
}

// Parallax scroll effect
export function initializeParallax() {
  if (typeof window === 'undefined') return;

  let ticking = false;

  function updateParallax() {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.parallax-bg');

    parallaxElements.forEach(element => {
      const rate = element.dataset.parallax || 0.5;
      const yPos = -(scrolled * rate);
      element.style.transform = `translateY(${yPos}px)`;
    });

    ticking = false;
  }

  function requestTick() {
    if (!ticking) {
      requestAnimationFrame(updateParallax);
      ticking = true;
    }
  }

  window.addEventListener('scroll', requestTick, { passive: true });

  return () => {
    window.removeEventListener('scroll', requestTick);
  };
}

// Progressive enhancement for older browsers
export function supportsIntersectionObserver() {
  return 'IntersectionObserver' in window;
}

// Fallback animation for browsers without IntersectionObserver
export function fallbackAnimations() {
  if (!supportsIntersectionObserver()) {
    const animatedElements = document.querySelectorAll(
      '.animate-on-scroll, .animate-slide-left, .animate-slide-right, .animate-zoom-in, .animate-rotate-in'
    );

    animatedElements.forEach(element => {
      element.classList.add('animate');
    });
  }
}

// Initialize all scroll animations
export function initAllAnimations() {
  initializeScrollAnimations();
  initializeParallax();
  fallbackAnimations();
}
