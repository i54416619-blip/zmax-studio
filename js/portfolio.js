/**
 * Z MAX — Portfolio Data & Modal Controller
 */

const portfolioProjects = [
  {
    id: 'vaelora',
    number: '01',
    title: 'VAELORA',
    industry: 'Interior Design Studio & Spatial Architecture',
    category: 'luxury-arch',
    tag: 'SPATIAL & BRANDING',
    image: 'assets/images/vaelora.webp',
    liveUrl: '/demos/velora/',
    metrics: [
      { label: 'Client Inquiries', value: '+240%' },
      { label: 'Avg Time on Site', value: '4m 12s' },
      { label: 'Page Load Speed', value: '0.55s' }
    ],
    headline: 'Redefining Spatial Elegance Through Digital Storytelling',
    challenge: 'Vaelora needed an ultra-premium digital presence to attract ultra-high-net-worth homeowners and international developers, moving away from cookie-cutter architectural templates.',
    solution: 'We engineered an editorial digital experience with cinematic typography, buttery smooth full-screen image transitions, and an interactive spatial project catalog that increased high-ticket consultation requests by 240%.',
    deliverables: ['Custom Web Architecture', 'Visual Identity & Art Direction', 'Interactive 3D Floorplan Viewer', 'CMS & SEO Infrastructure'],
    techStack: ['HTML5 / ES6+', 'Modern Vanilla CSS', 'WebGL Canvas', 'Headless CMS', 'Figma']
  },
  {
    id: 'nexora',
    number: '02',
    title: 'NEXORA',
    industry: 'Global Avant-Garde Architecture Firm',
    category: 'luxury-arch',
    tag: 'ARCHITECTURE & MONOSPACE',
    image: 'assets/images/nexora.webp',
    liveUrl: '/demos/form-architects/',
    metrics: [
      { label: 'Global Traffic', value: '+190%' },
      { label: 'Award Recognitions', value: '3x Nominee' },
      { label: 'Mobile Bounce Rate', value: '-42%' }
    ],
    headline: 'Brutalist Precision Meets Monospace Architectural Craft',
    challenge: 'Nexora wanted their digital identity to reflect the raw structural integrity and concrete geometry of their iconic brutalist developments across Zurich, London, and Tokyo.',
    solution: 'Designed a high-contrast monochromatic design system featuring technical monospace grid overlays, blueprints interactivity, and high-performance image reveal animations.',
    deliverables: ['Design System & UI/UX', 'Blueprint Vector Interactivity', 'Responsive Micro-Animations', 'Performance Optimization'],
    techStack: ['GSAP Motion', 'Vanilla JavaScript', 'SVG Blueprint Engine', 'CSS Grid']
  },
  {
    id: 'orenza',
    number: '03',
    title: 'ORÉNZA',
    industry: 'Botanical Skincare & D2C Luxury',
    category: 'ecommerce',
    tag: 'E-COMMERCE & BEAUTY',
    image: 'assets/images/orenza.webp',
    metrics: [
      { label: 'Checkout Conversion', value: '+318%' },
      { label: 'Average Order Value', value: '+45%' },
      { label: 'Repeat Customer Rate', value: '52%' }
    ],
    headline: 'Organic Minimalism Engineered for High-AOV Conversion',
    challenge: 'Orenza was suffering from an outdated Shopify theme that failed to communicate the purity and scientific rigor of their clinical botanical formulation.',
    solution: 'We rebuilt their entire store from the ground up with custom micro-interactions, an interactive ingredient ritual builder, and a frictionless slide-out bag checkout flow.',
    deliverables: ['D2C E-Commerce Experience', 'Ingredient Interactive Guide', 'Custom Cart Drawer UX', 'Mobile First Speed Optimization'],
    techStack: ['Custom Shopify Liquid', 'Vanilla ES6', 'Custom CSS Architecture', 'Stripe API']
  },
  {
    id: 'stronger',
    number: '04',
    title: 'STRONGER EVERY DAY',
    industry: 'Athletic Training & High-Performance Fitness',
    category: 'fitness-tech',
    tag: 'FITNESS & DIGITAL APP',
    image: 'assets/images/stronger.webp',
    liveUrl: '/demos/aether-athletics/',
    metrics: [
      { label: 'App Signups', value: '14,000+' },
      { label: 'Landing Conversion', value: '14.8%' },
      { label: 'Member Retention', value: '88%' }
    ],
    headline: 'High-Energy Kinetic Digital Platform for Elite Athletes',
    challenge: 'The brand required a high-octane web application that could immediately channel the intensity, discipline, and community of their hybrid athletic programs.',
    solution: 'Crafted a dark-mode website infused with electric lime accents, athletic condensed typography, and an interactive program selector that drove thousands of monthly subscriptions.',
    deliverables: ['Landing Page Funnel', 'Membership Portal Design', 'Custom Video Player Integration', 'Interactive Program Finder'],
    techStack: ['Next.js Architecture', 'Tailored CSS', 'Vimeo Player API', 'Interactive Sliders']
  },
  {
    id: 'luxora',
    number: '05',
    title: 'LUXORA',
    industry: 'Swiss Haute Horology & Timepieces',
    category: 'ecommerce',
    tag: 'HAUTE HOROLOGY',
    image: 'assets/images/luxora.webp',
    metrics: [
      { label: 'Bespoke Inquiries', value: '$2.4M ARR' },
      { label: 'Session Duration', value: '5m 45s' },
      { label: 'Client Net Score', value: '99/100' }
    ],
    headline: 'Macro Horological Craftsmanship Captured on Screen',
    challenge: 'Selling six-figure bespoke tourbillon watches requires an unprecedented level of visual fidelity and tactile interaction in the browser.',
    solution: 'Built a real-time 3D watch customizer interface allowing collectors to configure case alloys, dials, complications, and straps with studio lighting preview.',
    deliverables: ['Custom Watch Configurator', 'Bespoke Boutique Inquiry Gateway', 'Luxury Micro-Interactions', 'Editorial Copywriting'],
    techStack: ['Custom Interactive Canvas', 'CSS 3D Transforms', 'High-Res Asset Pipeline', 'Vanilla JS']
  },
  {
    id: 'flavorhouse',
    number: '06',
    title: 'THE FLAVOR HOUSE',
    industry: 'Modern Michelin-Star Gastronomy',
    category: 'hospitality',
    tag: 'FINE DINING & WINE',
    image: 'assets/images/flavorhouse.webp',
    liveUrl: '/demos/the-flavour-house/',
    metrics: [
      { label: 'Table Reservations', value: '100% Booked' },
      { label: 'Private Dining Sales', value: '+210%' },
      { label: 'Wine Pairing Upsell', value: '78%' }
    ],
    headline: 'Sensory Gastronomic Journey and Frictionless Reservation',
    challenge: 'The culinary studio needed an online tasting experience as refined and evocative as their multi-course tasting menu.',
    solution: 'Developed an atmospheric dark-mode web experience featuring tasting menu reveals, sommelier wine pairing guides, and an integrated reservation engine.',
    deliverables: ['Interactive Tasting Menu', 'Table Booking Integration', 'Atmospheric Dark Photography Layout', 'Mobile Concierge UX'],
    techStack: ['SevenRooms API Bridge', 'Modern CSS Architecture', 'Intersection Observer', 'ES6+ Modules']
  }
];

class PortfolioManager {
  constructor() {
    this.projects = portfolioProjects;
    this.activeFilter = 'all';
    this.modal = document.getElementById('caseStudyModal');
    this.modalContent = document.getElementById('modalContent');
    this.closeBtn = document.getElementById('modalCloseBtn');

    this.init();
  }

  init() {
    this.renderProjects();
    this.setupFilters();
    this.setupModalEvents();
  }

  renderProjects() {
    const grid = document.getElementById('portfolioGrid');
    if (!grid) return;

    const filtered = this.activeFilter === 'all'
      ? this.projects
      : this.projects.filter(p => p.category === this.activeFilter);

    grid.innerHTML = filtered.map(p => {
      const mobileImg = p.image.replace('.webp', '-640w.webp');
      return `
      <article class="project-card" data-project-id="${p.id}" data-reveal>
        <div class="project-image-wrap">
          <img src="${p.image}" srcset="${mobileImg} 640w, ${p.image} 1200w" sizes="(max-width: 768px) 100vw, 50vw" alt="${p.title} — ${p.industry} website design case study" class="project-img" width="1200" height="670" loading="lazy" decoding="async">
          <div class="project-card-overlay"></div>
          <span class="project-floating-tag">${p.tag}</span>
        </div>
        <div class="project-meta">
          <div class="project-title-group">
            <span class="project-number">${p.number} — ${p.industry}</span>
            <h3 class="project-title">${p.title}</h3>
          </div>
          <button type="button" class="project-arrow-btn" aria-label="View ${p.title} case study">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="7" y1="17" x2="17" y2="7"></line>
              <polyline points="7 7 17 7 17 17"></polyline>
            </svg>
          </button>
        </div>
      </article>
    `;
    }).join('');

    // Reattach click events
    grid.querySelectorAll('.project-card').forEach(card => {
      if (this.hasRenderedOnce) {
        card.classList.add('revealed');
      }
      card.addEventListener('click', () => {
        const id = card.dataset.projectId;
        this.openModal(id);
      });
    });
    this.hasRenderedOnce = true;

    // Re-init cursor listeners if cursor exists
    if (window.studioCursor) {
      window.studioCursor.setupHoverTriggers();
    }
  }

  setupFilters() {
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.activeFilter = btn.dataset.filter;
        this.renderProjects();
      });
    });
  }

  openModal(projectId) {
    const project = this.projects.find(p => p.id === projectId);
    if (!project || !this.modal || !this.modalContent) return;

    if (window.studioAudio) window.studioAudio.playClick();

    this.modalContent.innerHTML = `
      <span class="lime-badge" style="margin-bottom: 1.25rem;">CASE STUDY // ${project.number}</span>
      <h2 class="section-title" style="font-size: clamp(2rem, 4vw, 3.5rem); margin-bottom: 0.75rem;">${project.title}</h2>
      <p style="font-family: var(--font-mono); color: var(--lime); font-size: 1.1rem; margin-bottom: 2rem;">${project.headline}</p>

      <img src="${project.image}" srcset="${project.image.replace('.webp', '-640w.webp')} 640w, ${project.image} 1200w" sizes="(max-width: 768px) 95vw, 860px" alt="${project.title} — ${project.industry} website showcase" class="modal-hero-img" width="1200" height="670" decoding="async">

      <div class="modal-metrics-grid">
        ${project.metrics.map(m => `
          <div class="metric-card">
            <div class="metric-value">${m.value}</div>
            <div class="metric-label">${m.label}</div>
          </div>
        `).join('')}
      </div>

      <div class="modal-detail-grid">
        <div>
          <h3 style="font-family: var(--font-mono); font-size: 0.8125rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--text-secondary); margin-bottom: 0.75rem;">THE CHALLENGE</h3>
          <p style="color: var(--text-secondary); line-height: 1.6; font-size: 0.9375rem;">${project.challenge}</p>
        </div>
        <div>
          <h3 style="font-family: var(--font-mono); font-size: 0.8125rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--text-secondary); margin-bottom: 0.75rem;">THE Z MAX SOLUTION</h3>
          <p style="color: var(--text-secondary); line-height: 1.6; font-size: 0.9375rem;">${project.solution}</p>
        </div>
      </div>

      <div style="margin-bottom: 2.5rem;">
        <h3 style="font-family: var(--font-mono); font-size: 0.8125rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--text-secondary); margin-bottom: 1rem;">KEY DELIVERABLES</h3>
        <div style="display: flex; flex-wrap: wrap; gap: 0.6rem;">
          ${project.deliverables.map(d => `
            <span style="font-family: var(--font-mono); font-size: 0.75rem; padding: 0.35rem 0.85rem; background: var(--bg-tertiary); border: 1px solid var(--border-subtle); border-radius: var(--radius-xs); color: var(--text-primary);">${d}</span>
          `).join('')}
        </div>
      </div>

      <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1.5rem; padding-top: 2rem; border-top: 1px solid var(--border-subtle);">
        <div>
          <span style="font-family: var(--font-mono); font-size: 0.75rem; color: var(--text-muted); display: block;">READY FOR SIMILAR RESULTS?</span>
          <span style="font-family: var(--font-display); font-size: 1.25rem; font-weight: 800; color: var(--text-primary);">Let's craft your digital asset.</span>
        </div>
        <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
          ${project.liveUrl ? `<a href="${project.liveUrl}" target="_blank" rel="noopener" class="btn btn-primary">VIEW LIVE PROJECT ↗</a>` : ''}
          <a href="#contact" class="btn ${project.liveUrl ? 'btn-secondary' : 'btn-primary'}" onclick="window.portfolioManager.closeModal()">START YOUR PROJECT ↗</a>
          <a href="https://wa.me/918008371139?text=Hi%20Z%20MAX,%20I%20am%20interested%20in%20a%20project%20like%20${encodeURIComponent(project.title)}" target="_blank" rel="noopener" class="btn btn-whatsapp">WHATSAPP ↗</a>
        </div>
      </div>
    `;

    this.modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  closeModal() {
    if (!this.modal) return;
    this.modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  setupModalEvents() {
    if (this.closeBtn) {
      this.closeBtn.addEventListener('click', () => this.closeModal());
    }

    if (this.modal) {
      this.modal.addEventListener('click', (e) => {
        if (e.target === this.modal) {
          this.closeModal();
        }
      });
    }

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.modal && this.modal.classList.contains('open')) {
        this.closeModal();
      }
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.portfolioManager = new PortfolioManager();
});
