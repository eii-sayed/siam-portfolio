/* ══════════════════════════════════════════
   Siddikur Rahman Siam – Portfolio Script
   Vanilla JS · No frameworks
   ══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  // ── DOM References ──────────────────────
  const navbar      = document.getElementById('navbar');
  const hamburger   = document.getElementById('hamburger');
  const navMenu     = document.getElementById('nav-menu');
  const navLinks    = document.querySelectorAll('.nav-link');
  const scrollTopBtn = document.getElementById('scroll-top');
  const sections    = document.querySelectorAll('.section, .hero');
  const reveals     = document.querySelectorAll('.reveal');
  const skillCards  = document.querySelectorAll('.skill-card');
  const typedEl     = document.getElementById('typed-text');
  const particles   = document.getElementById('particles');

  // ── Typing Animation ───────────────────
  const phrases = [
    'Mechanical Engineering Graduate',
    'Machine Maintenance Expert',
    'Welding & Fabrication Engineer',
    'CAD Designer'
  ];
  let phraseIdx = 0, charIdx = 0, isDeleting = false;

  function typeEffect() {
    const current = phrases[phraseIdx];
    typedEl.textContent = current.substring(0, charIdx);

    let delay = isDeleting ? 40 : 80;

    if (!isDeleting && charIdx === current.length) {
      delay = 2000;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      delay = 400;
    }

    charIdx += isDeleting ? -1 : 1;
    setTimeout(typeEffect, delay);
  }
  typeEffect();

  // ── Floating Particles ─────────────────
  function createParticles() {
    for (let i = 0; i < 35; i++) {
      const p = document.createElement('div');
      const size = Math.random() * 4 + 1;
      Object.assign(p.style, {
        position: 'absolute',
        width: size + 'px',
        height: size + 'px',
        borderRadius: '50%',
        background: `rgba(59,130,246,${Math.random() * 0.3 + 0.05})`,
        left: Math.random() * 100 + '%',
        top: Math.random() * 100 + '%',
        animation: `particleFloat ${Math.random() * 8 + 6}s ease-in-out infinite`,
        animationDelay: Math.random() * 5 + 's'
      });
      particles.appendChild(p);
    }

    // inject keyframes once
    const style = document.createElement('style');
    style.textContent = `
      @keyframes particleFloat {
        0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.4; }
        25% { transform: translate(${rand()}px, ${rand()}px) scale(1.2); opacity: 0.7; }
        50% { transform: translate(${rand()}px, ${rand()}px) scale(0.8); opacity: 0.3; }
        75% { transform: translate(${rand()}px, ${rand()}px) scale(1.1); opacity: 0.6; }
      }
    `;
    document.head.appendChild(style);
  }
  function rand() { return Math.floor(Math.random() * 60 - 30); }
  createParticles();

  // ── Navbar Scroll ──────────────────────
  function handleScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
    scrollTopBtn.classList.toggle('show', window.scrollY > 400);
    highlightNav();
    revealOnScroll();
    animateSkillBars();
  }
  window.addEventListener('scroll', handleScroll, { passive: true });

  // ── Active Nav Highlighting ────────────
  function highlightNav() {
    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 120;
      if (window.scrollY >= top) current = sec.getAttribute('id');
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.dataset.section === current);
    });
  }

  // ── Reveal on Scroll ──────────────────
  function revealOnScroll() {
    reveals.forEach(el => {
      const top = el.getBoundingClientRect().top;
      if (top < window.innerHeight - 80) el.classList.add('visible');
    });
  }

  // ── Skill Bar Animation ───────────────
  function animateSkillBars() {
    skillCards.forEach(card => {
      const top = card.getBoundingClientRect().top;
      if (top < window.innerHeight - 60) card.classList.add('animated');
    });
  }

  // ── Hamburger Toggle ──────────────────
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('open');
  });
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navMenu.classList.remove('open');
    });
  });

  // ── Scroll to Top ─────────────────────
  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ── Contact Form → Email ───────────────
  const form = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  const RECIPIENT = 'siddikursiam@gmail.com';

  function showStatus(type, message) {
    formStatus.textContent = message;
    formStatus.className = 'form-status show ' + type;
    if (type === 'success') {
      setTimeout(() => { formStatus.className = 'form-status'; }, 5000);
    }
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = document.getElementById('form-submit-btn');
    const name = document.getElementById('form-name').value.trim();
    const email = document.getElementById('form-email').value.trim();
    const subject = document.getElementById('form-subject').value.trim();
    const message = document.getElementById('form-message').value.trim();

    // Validation
    if (!name || !email || !subject || !message) {
      showStatus('error', 'Please fill in all fields.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showStatus('error', 'Please enter a valid email address.');
      return;
    }
    if (message.length < 10) {
      showStatus('error', 'Message must be at least 10 characters.');
      return;
    }

    // Build mailto link
    const body = `Hi Siam,\n\nMy name is ${name} (${email}).\n\n${message}\n\nBest regards,\n${name}`;
    const mailtoLink = `mailto:${RECIPIENT}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    // Open email client
    window.location.href = mailtoLink;

    // UI feedback
    btn.innerHTML = '<span class="btn-icon">✓</span> Opening Email Client…';
    btn.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';
    showStatus('success', 'Your default email app should open now. If it didn\'t, you can email me directly at ' + RECIPIENT);

    setTimeout(() => {
      btn.innerHTML = '<span class="btn-icon">📨</span> Send Message';
      btn.style.background = '';
      form.reset();
    }, 4000);
  });

  // ── Initial calls ─────────────────────
  handleScroll();
});
