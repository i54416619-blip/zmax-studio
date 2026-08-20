/**
 * Z MAX — Custom Magnetic Cursor & Tooltip Controller
 */

class StudioCursor {
  constructor() {
    this.dot = document.getElementById('cursorDot');
    this.ring = document.getElementById('cursorRing');
    this.badge = document.getElementById('cursorBadge');

    this.mouse = { x: -100, y: -100 };
    this.ringPos = { x: -100, y: -100 };
    this.isHovering = false;
    this.badgeText = '';

    this.init();
  }

  init() {
    if (!this.dot || !this.ring) return;

    // Track mouse coordinates
    window.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;

      // Position immediate dot
      this.dot.style.transform = `translate(${this.mouse.x}px, ${this.mouse.y}px)`;
      if (this.badge) {
        this.badge.style.transform = `translate(${this.mouse.x + 20}px, ${this.mouse.y + 20}px) ${this.badgeText ? 'scale(1)' : 'scale(0)'}`;
      }
    });

    // Animate smooth trailing ring
    const render = () => {
      this.ringPos.x += (this.mouse.x - this.ringPos.x) * 0.18;
      this.ringPos.y += (this.mouse.y - this.ringPos.y) * 0.18;

      this.ring.style.transform = `translate(${this.ringPos.x}px, ${this.ringPos.y}px)`;
      requestAnimationFrame(render);
    };
    requestAnimationFrame(render);

    // Setup interactive hover listeners
    this.setupHoverTriggers();
  }

  setupHoverTriggers() {
    // Links and buttons hover
    const interactables = document.querySelectorAll('a, button, input, select, textarea, .calc-option-btn, .calc-checkbox-card');
    interactables.forEach((el) => {
      el.addEventListener('mouseenter', () => {
        this.ring.classList.add('hovered');
        if (window.studioAudio) window.studioAudio.playHover();
      });
      el.addEventListener('mouseleave', () => {
        this.ring.classList.remove('hovered');
      });
      el.addEventListener('click', () => {
        if (window.studioAudio) window.studioAudio.playClick();
      });
    });

    // Portfolio project cards preview badge
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach((card) => {
      card.addEventListener('mouseenter', () => {
        this.badgeText = 'VIEW CASE';
        if (this.badge) {
          this.badge.textContent = this.badgeText;
          this.badge.classList.add('visible');
        }
      });
      card.addEventListener('mouseleave', () => {
        this.badgeText = '';
        if (this.badge) {
          this.badge.classList.remove('visible');
        }
      });
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.studioCursor = new StudioCursor();
});
