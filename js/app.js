/**
 * Z MAX — Main Application Controller & Theme Manager
 */

class ThemeManager {
  constructor() {
    this.themeToggles = document.querySelectorAll('.theme-toggle-btn');
    this.storageKey = 'zmax_theme_mode';
    this.init();
  }

  init() {
    const savedTheme = localStorage.getItem(this.storageKey);
    const initialTheme = savedTheme || 'light';

    this.setTheme(initialTheme, false);
    this.bindEvents();
    this.listenSystemTheme();
  }

  setTheme(theme, save = true) {
    document.documentElement.setAttribute('data-theme', theme);
    if (save) {
      localStorage.setItem(this.storageKey, theme);
    }
    this.updateToggleButtons(theme);
  }

  toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    this.setTheme(newTheme, true);
    if (window.studioAudio) {
      window.studioAudio.playClick();
    }
  }

  updateToggleButtons(theme) {
    this.themeToggles = document.querySelectorAll('.theme-toggle-btn');
    this.themeToggles.forEach(btn => {
      const isDark = theme === 'dark';
      btn.setAttribute('aria-label', isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode');
      btn.setAttribute('title', isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode');
      const label = btn.querySelector('.theme-toggle-label');
      if (label) {
        label.textContent = isDark ? 'LIGHT' : 'DARK';
      }
    });
  }

  bindEvents() {
    this.themeToggles = document.querySelectorAll('.theme-toggle-btn');
    this.themeToggles.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        this.toggleTheme();
      });
    });
  }

  listenSystemTheme() {
    if (!window.matchMedia) return;
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      if (!localStorage.getItem(this.storageKey)) {
        this.setTheme(e.matches ? 'dark' : 'light', false);
      }
    });
  }
}

class StudioApp {
  constructor() {
    this.header = document.getElementById('siteHeader');
    this.mobileToggle = document.getElementById('mobileToggle');
    this.mobileMenu = document.getElementById('mobileMenuOverlay');
    this.contactForm = document.getElementById('contactForm');
    this.heroMockup = document.getElementById('heroMockup');
    this.themeManager = new ThemeManager();
    
    this.init();
  }

  init() {
    this.prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.setupStickyHeader();
    this.setupMobileMenu();
    this.setupScrollReveals();
    this.setupStatsCounter();
    this.setupHeroParallax();
    this.setupStudioClock();
    this.setupContactForm();
    this.setupFaqAccordion();
    this.setupSmoothScroll();
  }

  /* 1. Sticky Navigation Header */
  setupStickyHeader() {
    if (!this.header) return;

    window.addEventListener('scroll', () => {
      if (window.scrollY > 30) {
        this.header.classList.add('scrolled');
      } else {
        this.header.classList.remove('scrolled');
      }
      this.updateActiveNavLink();
    }, { passive: true });
  }

  updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
    const scrollPos = window.scrollY + 220;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }

  /* 2. Mobile Menu Toggle */
  setupMobileMenu() {
    if (!this.mobileToggle || !this.mobileMenu) return;

    this.mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = this.mobileMenu.classList.contains('open');
      if (isOpen) {
        this.closeMobileMenu();
      } else {
        this.openMobileMenu();
      }
    });

    // Close when clicking any link
    const mobileLinks = this.mobileMenu.querySelectorAll('.mobile-nav-link, .mobile-cta-btn');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        this.closeMobileMenu();
      });
    });

    // Close when clicking directly on overlay background
    this.mobileMenu.addEventListener('click', (e) => {
      if (e.target === this.mobileMenu) {
        this.closeMobileMenu();
      }
    });

    // Close on Escape key
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.mobileMenu.classList.contains('open')) {
        this.closeMobileMenu();
      }
    });
  }

  openMobileMenu() {
    this.mobileToggle.classList.add('active');
    this.mobileToggle.setAttribute('aria-expanded', 'true');
    this.mobileMenu.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (window.studioAudio) window.studioAudio.playClick();
  }

  closeMobileMenu() {
    this.mobileToggle.classList.remove('active');
    this.mobileToggle.setAttribute('aria-expanded', 'false');
    this.mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  }

  /* 3. Intersection Observer Scroll Reveals */
  setupScrollReveals() {
    const revealElements = document.querySelectorAll('[data-reveal]');
    if (!revealElements.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
        }
      });
    }, {
      rootMargin: '0px 0px -40px 0px',
      threshold: 0.1
    });

    revealElements.forEach(el => observer.observe(el));
  }

  /* 4. Animated Statistics Counter */
  setupStatsCounter() {
    const statElements = document.querySelectorAll('[data-stat-target]');
    if (!statElements.length) return;

    let hasCounted = false;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !hasCounted) {
          hasCounted = true;
          this.animateCounters(statElements);
        }
      });
    }, { threshold: 0.25 });

    const statsSection = document.getElementById('why');
    if (statsSection) {
      observer.observe(statsSection);
    }
  }

  animateCounters(elements) {
    elements.forEach(el => {
      const target = parseInt(el.dataset.statTarget, 10);
      const suffix = el.dataset.statSuffix || '';
      if (this.prefersReducedMotion) {
        el.textContent = target + suffix;
        return;
      }
      let current = 0;
      const duration = 1600;
      const stepTime = 25;
      const totalSteps = duration / stepTime;
      const increment = target / totalSteps;

      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        el.textContent = Math.floor(current) + suffix;
      }, stepTime);
    });
  }

  /* 5. 3D Tilt Parallax on Hero Mockup */
  setupHeroParallax() {
    if (!this.heroMockup || this.prefersReducedMotion) return;

    const container = document.querySelector('.hero-visual-wrapper');
    if (!container) return;

    const isDesktop = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!isDesktop) return;

    window.addEventListener('mousemove', (e) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 2;
      const y = (e.clientY / innerHeight - 0.5) * 2;

      // Subtle 3D tilt calculation
      const rotY = -8 + x * 10;
      const rotX = 6 - y * 8;

      this.heroMockup.style.transform = `rotateY(${rotY}deg) rotateX(${rotX}deg) rotateZ(-2deg)`;
    }, { passive: true });
  }

  /* 6. Live Studio Clock */
  setupStudioClock() {
    const clockEl = document.getElementById('studioClock');
    if (!clockEl) return;

    const updateClock = () => {
      const now = new Date();
      const options = {
        timeZone: 'Asia/Kolkata',
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      };
      try {
        const timeStr = new Intl.DateTimeFormat([], options).format(now);
        clockEl.textContent = `${timeStr} IST`;
      } catch (e) {
        clockEl.textContent = now.toTimeString().split(' ')[0];
      }
    };

    updateClock();
    setInterval(updateClock, 1000);
  }

  /* 7. Contact Form Handler */
  setupContactForm() {
    if (!this.contactForm) return;

    this.contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('formName')?.value.trim();
      const email = document.getElementById('formEmail')?.value.trim();
      const phone = document.getElementById('formPhone')?.value.trim();
      const business = document.getElementById('formBusiness')?.value.trim();
      const details = document.getElementById('formDetails')?.value.trim();

      const existingAlert = this.contactForm.querySelector('.form-feedback-alert');
      if (existingAlert) existingAlert.remove();

      if (!name || !email || !details) {
        const errorNotice = document.createElement('div');
        errorNotice.className = 'form-feedback-alert';
        errorNotice.setAttribute('role', 'alert');
        errorNotice.style.cssText = `
          margin-top: 1rem;
          padding: 0.9rem 1.1rem;
          background: rgba(255, 80, 80, 0.12);
          border: 1px solid #ff5050;
          border-radius: var(--radius-xs);
          font-family: var(--font-mono);
          font-size: 0.8125rem;
          color: var(--text-primary);
        `;
        errorNotice.textContent = 'Please fill in your Name, Email Address, and Project Details.';
        this.contactForm.appendChild(errorNotice);
        return;
      }

      const submitBtn = this.contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.textContent = 'SENDING...';
      submitBtn.disabled = true;

      // Simulate instantaneous submission & WhatsApp bridge option
      setTimeout(() => {
        submitBtn.textContent = 'PROJECT RECEIVED ✓';
        submitBtn.style.backgroundColor = 'var(--lime)';
        submitBtn.style.color = '#000000';

        // Prepare prefilled WhatsApp link
        const waMsg = encodeURIComponent(
          `Hi Z MAX,\nMy name is ${name} (${business || 'Independent'}).\nEmail: ${email}\nPhone: ${phone || 'Not provided'}\n\nProject details:\n${details}`
        );

        const successNotice = document.createElement('div');
        successNotice.style.cssText = `
          margin-top: 1.5rem;
          padding: 1.25rem;
          background: var(--lime-subtle);
          border: 1px solid var(--lime);
          border-radius: var(--radius-xs);
          font-family: var(--font-mono);
          font-size: 0.875rem;
          color: var(--text-primary);
        `;
        successNotice.innerHTML = `
          <strong style="color: var(--lime); display: block; margin-bottom: 0.5rem;">THANK YOU FOR YOUR INQUIRY</strong>
          We will review your project and get back to you within 24 hours.
          <div style="margin-top: 1rem;">
            <a href="https://wa.me/918008371139?text=${waMsg}" target="_blank" rel="noopener" class="btn btn-whatsapp" style="font-size: 0.75rem; padding: 0.5rem 1rem;">
              SEND DIRECTLY VIA WHATSAPP ↗
            </a>
          </div>
        `;

        this.contactForm.appendChild(successNotice);
        if (window.studioAudio) window.studioAudio.playChime();
      }, 700);
    });
  }

  /* 8. FAQ Accordion */
  setupFaqAccordion() {
    const triggers = document.querySelectorAll('.faq-trigger');
    if (!triggers.length) return;

    triggers.forEach(trigger => {
      trigger.addEventListener('click', () => {
        const item = trigger.closest('.faq-item');
        const panelId = trigger.getAttribute('aria-controls');
        const panel = panelId ? document.getElementById(panelId) : null;
        const isExpanded = trigger.getAttribute('aria-expanded') === 'true';

        trigger.setAttribute('aria-expanded', String(!isExpanded));
        if (item) item.setAttribute('data-open', String(!isExpanded));
        if (panel) panel.hidden = isExpanded;
        if (window.studioAudio) window.studioAudio.playClick();
      });
    });
  }

  /* 9. Smooth Scrolling */
  setupSmoothScroll() {
    const scrollBehavior = this.prefersReducedMotion ? 'auto' : 'smooth';
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#' || !targetId) return;

        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          e.preventDefault();
          targetEl.scrollIntoView({
            behavior: scrollBehavior,
            block: 'start'
          });
        }
      });
    });

    const backToTop = document.getElementById('backToTop');
    if (backToTop) {
      backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: scrollBehavior });
      });
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.studioApp = new StudioApp();
});
