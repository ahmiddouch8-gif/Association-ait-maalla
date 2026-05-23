/* ============================================================
   animations.js — جمعية آيت معلا 2026
   Scroll animations + navbar effect + interactive polish
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ===== 1. NAVBAR SCROLL EFFECT ===== */
  const header = document.getElementById('home') || document.querySelector('.main-header');
  const mainHeader = document.querySelector('.main-header');

  window.addEventListener('scroll', function () {
    if (window.scrollY > 60) {
      mainHeader.classList.add('scrolled');
    } else {
      mainHeader.classList.remove('scrolled');
    }

    // Active nav link highlighting
    highlightActiveSection();
  }, { passive: true });

  function highlightActiveSection() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 120;

    sections.forEach(section => {
      const top    = section.offsetTop;
      const height = section.offsetHeight;
      const id     = section.getAttribute('id');
      const link   = document.querySelector(`.nav-links a[href="#${id}"]`);

      if (link) {
        if (scrollPos >= top && scrollPos < top + height) {
          document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
          link.classList.add('active');
        }
      }
    });
  }

  /* ===== 2. INTERSECTION OBSERVER — FADE-UP ANIMATIONS ===== */
  // Add fade-up class to key elements automatically
  const animTargets = [
    '.goal-card',
    '.team-card',
    '.album-card',
    '.member-card',
    '.contact-card',
    '.support-card',
    '.about-content',
    '.goals-container',
    '.section-header',
  ];

  animTargets.forEach(selector => {
    document.querySelectorAll(selector).forEach((el, i) => {
      el.classList.add('fade-up');
      el.style.transitionDelay = `${i * 0.06}s`;
    });
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.fade-up, .fade-left').forEach(el => observer.observe(el));

  /* ===== 3. HERO PARALLAX ===== */
  const heroOverlay = document.querySelector('.hero-overlay');
  window.addEventListener('scroll', function () {
    if (heroOverlay && window.scrollY < window.innerHeight) {
      heroOverlay.style.transform = `translateY(${window.scrollY * 0.25}px)`;
    }
  }, { passive: true });

  /* ===== 4. COUNTER ANIMATION (achievement bar) ===== */
  function animateCounter(el, target, suffix, duration) {
    const start = performance.now();
    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const value = Math.floor(progress * target);
      el.textContent = (value >= target ? '+' : '') + value + suffix;
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  // Observe achievement bar
  const achieveBar = document.querySelector('.achievement-bar');
  if (achieveBar) {
    const achieveObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const spans = achieveBar.querySelectorAll('.achieve-item span');
          spans.forEach(span => {
            const text = span.textContent || span.innerText;
            const match = text.match(/\+?(\d+)/);
            if (match) {
              const num = parseInt(match[1]);
              const suffix = text.replace(/\+?\d+/, '').trim().substring(0, 12);
              animateCounter(span, num, ' ' + suffix, 1500);
            }
          });
          achieveObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    achieveObserver.observe(achieveBar);
  }

  /* ===== 5. RIPPLE EFFECT ON BUTTONS ===== */
  document.querySelectorAll('.btn-gold, .more-btn, .copy-btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const rect   = btn.getBoundingClientRect();
      const ripple = document.createElement('span');
      const size   = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top  - size / 2;

      ripple.style.cssText = `
        position:absolute;width:${size}px;height:${size}px;
        left:${x}px;top:${y}px;
        background:rgba(255,255,255,0.25);
        border-radius:50%;transform:scale(0);
        animation:ripple-anim 0.55s ease-out forwards;
        pointer-events:none;
      `;

      if (getComputedStyle(btn).position === 'static') {
        btn.style.position = 'relative';
      }
      btn.style.overflow = 'hidden';
      btn.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });

  /* Inject ripple keyframe once */
  if (!document.getElementById('ripple-style')) {
    const style = document.createElement('style');
    style.id = 'ripple-style';
    style.textContent = '@keyframes ripple-anim{to{transform:scale(2.5);opacity:0}}';
    document.head.appendChild(style);
  }

  /* ===== 6. SMOOTH SCROLL for all anchor links ===== */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ===== 7. IMAGE LAZY LOAD FADE ===== */
  document.querySelectorAll('img[loading="lazy"]').forEach(img => {
    img.style.opacity = '0';
    img.style.transition = 'opacity 0.5s ease';
    img.addEventListener('load', () => { img.style.opacity = '1'; });
    if (img.complete) img.style.opacity = '1';
  });

  /* ===== 8. TYPING EFFECT on hero (optional — subtle) ===== */
  const heroSubtitle = document.querySelector('.hero-content p[data-ar]');
  if (heroSubtitle) {
    heroSubtitle.style.opacity = '0';
    setTimeout(() => {
      heroSubtitle.style.transition = 'opacity 1s ease 0.8s';
      heroSubtitle.style.opacity = '1';
    }, 400);
  }

  /* ===== 9. CARD TILT on hover (subtle 3D) ===== */
  document.querySelectorAll('.team-card, .goal-card, .contact-card').forEach(card => {
    card.addEventListener('mousemove', function (e) {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width  - 0.5;
      const y = (e.clientY - rect.top)  / rect.height - 0.5;
      card.style.transform = `
        translateY(-8px)
        rotateY(${x * 6}deg)
        rotateX(${-y * 4}deg)
        scale(1.02)
      `;
    });
    card.addEventListener('mouseleave', function () {
      card.style.transform = '';
      card.style.transition = 'transform 0.5s ease';
    });
    card.addEventListener('mouseenter', function () {
      card.style.transition = 'transform 0.12s ease';
    });
  });

  /* ===== 10. GOLD PARTICLE EFFECT on hero click ===== */
  document.querySelector('.hero')?.addEventListener('click', function (e) {
    for (let i = 0; i < 8; i++) {
      const dot = document.createElement('div');
      dot.style.cssText = `
        position:fixed;left:${e.clientX}px;top:${e.clientY}px;
        width:${4 + Math.random() * 5}px;height:${4 + Math.random() * 5}px;
        background:#c9a84c;border-radius:50%;pointer-events:none;
        z-index:9998;transition:none;
        animation:particle-fly ${0.6 + Math.random() * 0.4}s ease-out forwards;
        --dx:${(Math.random() - 0.5) * 120}px;
        --dy:${-50 - Math.random() * 80}px;
      `;
      document.body.appendChild(dot);
      setTimeout(() => dot.remove(), 1100);
    }
  });

  if (!document.getElementById('particle-style')) {
    const s = document.createElement('style');
    s.id = 'particle-style';
    s.textContent = '@keyframes particle-fly{to{transform:translate(var(--dx),var(--dy));opacity:0;}}';
    document.head.appendChild(s);
  }

});
