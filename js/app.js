/**
 * Z MAX — Main Application Controller
 */

class StudioApp {
  constructor() {
    this.header = document.getElementById('siteHeader');
    this.mobileToggle = document.getElementById('mobileToggle');
    this.mobileMenu = document.getElementById('mobileMenuOverlay');
    this.contactForm = document.getElementById('contactForm');
    this.heroMockup = document.getElementById('heroMockup');
    
    this.init();
  }

  init() {
    this.setupStickyHeader();
    this.setupMobileMenu();
    this.setupScrollReveals();
    this.setupStatsCounter();
    this.setupHeroParallax();
    this.setupStudioClock();
    this.setupContactForm();
    this.setupSmoothScroll();
  }

  /* 1. Sticky Navigation Header */
  setupStickyHeader() {
    if (!this.header) return;

    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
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
    const scrollPos = window.scrollY + 200;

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

    this.mobileToggle.addEventListener('click', () => {
      const isOpen = this.mobileMenu.classList.contains('open');
      if (isOpen) {
        this.closeMobileMenu();
      } else {
        this.openMobileMenu();
      }
    });

    const mobileLinks = this.mobileMenu.querySelectorAll('.mobile-nav-link, .mobile-cta-btn');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        this.closeMobileMenu();
      });
    });
  }

  openMobileMenu() {
    this.mobileToggle.classList.add('active');
    this.mobileMenu.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  closeMobileMenu() {
    this.mobileToggle.classList.remove('active');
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
      rootMargin: '0px 0px -60px 0px',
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
    }, { threshold: 0.3 });

    const statsSection = document.getElementById('why');
    if (statsSection) {
      observer.observe(statsSection);
    }
  }

  animateCounters(elements) {
    elements.forEach(el => {
      const target = parseInt(el.dataset.statTarget, 10);
      const suffix = el.dataset.statSuffix || '';
      let current = 0;
      const duration = 1800;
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
    if (!this.heroMockup) return;

    const container = document.querySelector('.hero-visual-wrapper');
    if (!container) return;

    window.addEventListener('mousemove', (e) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 2;
      const y = (e.clientY / innerHeight - 0.5) * 2;

      // Subtle 3D tilt calculation
      const rotY = -8 + x * 12;
      const rotX = 6 - y * 10;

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

      if (!name || !email || !details) {
        alert('Please fill in the required fields (Name, Email, and Project Details).');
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
          background: rgba(204, 255, 0, 0.1);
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

  /* 8. Smooth Scrolling */
  setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#' || !targetId) return;

        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          e.preventDefault();
          targetEl.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });

    const backToTop = document.getElementById('backToTop');
    if (backToTop) {
      backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.studioApp = new StudioApp();
});
