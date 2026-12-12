/**
 * Z MAX — Interactive Project Scope & Investment Estimator
 */

class ProjectCalculator {
  constructor() {
    this.state = {
      projectType: 'business',
      scopeSize: 'medium',
      timeline: 'standard',
      features: ['seo', 'animations']
    };

    this.pricingMatrix = {
      types: {
        'landing': { base: 1175, label: 'High-Converting Landing Page' },
        'business': { base: 2200, label: 'Custom Business Website' },
        'ecommerce': { base: 3400, label: 'D2C E-Commerce Store' },
        'redesign': { base: 1850, label: 'Full Website Redesign' }
      },
      scopes: {
        'small': { mult: 0.85, label: '1 - 3 Pages / Sections', weeks: '2 - 3 Weeks' },
        'medium': { mult: 1.0, label: '4 - 8 Core Pages', weeks: '3 - 4 Weeks' },
        'large': { mult: 1.45, label: '9 - 15 Comprehensive Pages', weeks: '5 - 6 Weeks' },
        'enterprise': { mult: 2.1, label: '15+ Pages / Custom Portal', weeks: '6 - 8 Weeks' }
      },
      features: {
        'animations': { price: 400, label: 'Bespoke 3D & Micro-Animations' },
        'cms': { price: 500, label: 'Headless CMS Integration' },
        'seo': { price: 300, label: 'Technical SEO & Speed Guarantee' },
        'copywriting': { price: 450, label: 'High-Impact Editorial Copywriting' },
        'multilingual': { price: 400, label: 'Multi-Language Support' },
        'analytics': { price: 250, label: 'Advanced Conversion Funnel Analytics' }
      },
      timelines: {
        'standard': { mult: 1.0, label: 'Standard Delivery' },
        'priority': { mult: 1.25, label: 'Fast-Track Priority (+25%)' },
        'sprint': { mult: 1.5, label: 'Express Studio Sprint (+50%)' }
      }
    };

    this.init();
  }

  init() {
    this.bindEvents();
    this.recalculate();
  }

  bindEvents() {
    // Project Type buttons
    const typeBtns = document.querySelectorAll('[data-calc-type]');
    typeBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        typeBtns.forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        this.state.projectType = btn.dataset.calcType;
        this.recalculate();
      });
    });

    // Scope buttons
    const scopeBtns = document.querySelectorAll('[data-calc-scope]');
    scopeBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        scopeBtns.forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        this.state.scopeSize = btn.dataset.calcScope;
        this.recalculate();
      });
    });

    // Timeline buttons
    const timelineBtns = document.querySelectorAll('[data-calc-timeline]');
    timelineBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        timelineBtns.forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        this.state.timeline = btn.dataset.calcTimeline;
        this.recalculate();
      });
    });

    // Feature Checkboxes
    const featureCards = document.querySelectorAll('.calc-checkbox-card');
    featureCards.forEach(card => {
      card.addEventListener('click', () => {
        const featureKey = card.dataset.feature;
        const isChecked = card.classList.toggle('checked');
        card.setAttribute('aria-checked', String(isChecked));

        if (this.state.features.includes(featureKey)) {
          this.state.features = this.state.features.filter(f => f !== featureKey);
        } else {
          this.state.features.push(featureKey);
        }
        this.recalculate();
      });
    });

    // Send to WhatsApp Button
    const waBtn = document.getElementById('calcWhatsAppBtn');
    if (waBtn) {
      waBtn.addEventListener('click', (e) => {
        e.preventDefault();
        this.sendToWhatsApp();
      });
    }

    // Prefill Contact Form Button
    const prefillBtn = document.getElementById('calcPrefillBtn');
    if (prefillBtn) {
      prefillBtn.addEventListener('click', (e) => {
        e.preventDefault();
        this.prefillForm();
      });
    }
  }

  recalculate() {
    const typeConfig = this.pricingMatrix.types[this.state.projectType];
    const scopeConfig = this.pricingMatrix.scopes[this.state.scopeSize];
    const timelineConfig = this.pricingMatrix.timelines[this.state.timeline];

    let basePrice = typeConfig.base * scopeConfig.mult;

    let featureTotal = 0;
    this.state.features.forEach(fKey => {
      if (this.pricingMatrix.features[fKey]) {
        featureTotal += this.pricingMatrix.features[fKey].price;
      }
    });

    let totalPrice = Math.round((basePrice + featureTotal) * timelineConfig.mult);

    // Update UI
    const priceDisplay = document.getElementById('calcEstimatedPrice');
    const timelineDisplay = document.getElementById('calcEstimatedTimeline');
    const summaryScope = document.getElementById('calcSummaryScope');

    if (priceDisplay) {
      priceDisplay.textContent = `₹${totalPrice.toLocaleString('en-IN')} INR`;
    }
    if (timelineDisplay) {
      timelineDisplay.textContent = `Estimated Delivery: ${scopeConfig.weeks}`;
    }
    if (summaryScope) {
      summaryScope.textContent = `${typeConfig.label} • ${scopeConfig.label} • ${this.state.features.length} Features`;
    }
  }

  generateSummaryText() {
    const typeLabel = this.pricingMatrix.types[this.state.projectType].label;
    const scopeLabel = this.pricingMatrix.scopes[this.state.scopeSize].label;
    const timelineLabel = this.pricingMatrix.timelines[this.state.timeline].label;
    const featuresList = this.state.features.map(f => this.pricingMatrix.features[f].label).join(', ');
    const price = document.getElementById('calcEstimatedPrice')?.textContent || '';

    return `Hi Z MAX, I used your project calculator and would like to discuss a project:\n- Type: ${typeLabel}\n- Scope: ${scopeLabel}\n- Features: ${featuresList || 'None'}\n- Timeline: ${timelineLabel}\n- Estimated Budget: ${price}`;
  }

  sendToWhatsApp() {
    const msg = encodeURIComponent(this.generateSummaryText());
    window.open(`https://wa.me/918008371139?text=${msg}`, '_blank');
  }

  prefillForm() {
    const contactSection = document.getElementById('contact');
    const projectTypeSelect = document.getElementById('formProjectType');
    const projectDetails = document.getElementById('formDetails');

    if (projectTypeSelect) {
      projectTypeSelect.value = this.state.projectType;
    }
    if (projectDetails) {
      projectDetails.value = this.generateSummaryText();
    }

    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.projectCalculator = new ProjectCalculator();
});
