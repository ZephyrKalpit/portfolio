/* ============================================
   Kalpit Baduwal — Portfolio Main JS
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  const nav = document.querySelector('nav');
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelectorAll('nav a[href^="#"]');
  const sections = document.querySelectorAll('section[id]');

  /* ------------------------------------------
     1. Navigation Scroll Effect
     ------------------------------------------ */
  const handleNavScroll = () => {
    if (window.scrollY > 50) {
      nav.classList.add('nav-scrolled');
    } else {
      nav.classList.remove('nav-scrolled');
    }
  };

  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll(); // run once on load

  /* ------------------------------------------
     2. Mobile Menu Toggle
     ------------------------------------------ */
  if (navToggle) {
    navToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      nav.classList.toggle('nav-open');
    });
  }

  // Close menu when a nav link is clicked
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('nav-open');
    });
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (nav.classList.contains('nav-open') && !nav.contains(e.target)) {
      nav.classList.remove('nav-open');
    }
  });

  /* ------------------------------------------
     3. Smooth Scroll
     ------------------------------------------ */
  const NAV_HEIGHT = 80;

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();

      const top = target.getBoundingClientRect().top + window.pageYOffset - NAV_HEIGHT;

      window.scrollTo({
        top,
        behavior: 'smooth',
      });
    });
  });

  /* ------------------------------------------
     4. Scroll Reveal Animations
     ------------------------------------------ */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target); // animate once
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll('.fade-in').forEach((el) => {
    revealObserver.observe(el);
  });

  /* ------------------------------------------
     5. Active Nav Link Highlighting
     ------------------------------------------ */
  const activeLinkObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${id}`) {
              link.classList.add('active');
            }
          });
        }
      });
    },
    {
      rootMargin: `-${NAV_HEIGHT + 1}px 0px -40% 0px`,
      threshold: 0,
    }
  );

  sections.forEach((section) => {
    activeLinkObserver.observe(section);
  });

  /* ------------------------------------------
     6. Typing / Counter Animation for Stats
     ------------------------------------------ */
  const animateCounter = (el) => {
    const target = parseInt(el.getAttribute('data-target'), 10);
    if (isNaN(target)) return;

    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 2000; // ms
    const startTime = performance.now();

    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // ease-out cubic for a satisfying deceleration
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);

      el.textContent = current.toLocaleString() + suffix;

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  };

  const statsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const counters = entry.target.querySelectorAll('[data-target]');
          counters.forEach((counter) => animateCounter(counter));
          statsObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  const statsSection = document.querySelector('.stats, #stats, [data-stats]');
  if (statsSection) {
    statsObserver.observe(statsSection);
  }

  // Also observe individual stat elements in case they're scattered
  document.querySelectorAll('.stat-number, .counter').forEach((el) => {
    const individualObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            individualObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );
    individualObserver.observe(el);
  });
});
