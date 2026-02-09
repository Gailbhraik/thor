// =============================================
// HATOM DESIGN CLONE - Interactions & Animations
// =============================================

(function () {
  'use strict';

  // --- Custom Cursor ---
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursor-follower');
  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
  });

  function animateFollower() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    follower.style.left = followerX + 'px';
    follower.style.top = followerY + 'px';
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  // Hover effects on interactive elements
  const interactiveEls = document.querySelectorAll('a, button, .product-card, .audit-card, .nav-link');
  interactiveEls.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(2)';
      cursor.style.background = 'var(--green)';
      follower.style.width = '50px';
      follower.style.height = '50px';
      follower.style.borderColor = 'rgba(193, 255, 18, 0.5)';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(1)';
      cursor.style.background = 'var(--pink)';
      follower.style.width = '36px';
      follower.style.height = '36px';
      follower.style.borderColor = 'rgba(247, 108, 254, 0.5)';
    });
  });

  // --- Loader ---
  const loader = document.getElementById('loader');
  const loaderProgress = document.getElementById('loader-progress');
  let progress = 0;

  function updateLoader() {
    progress += Math.random() * 15 + 5;
    if (progress > 100) progress = 100;
    loaderProgress.style.width = progress + '%';

    if (progress < 100) {
      setTimeout(updateLoader, 200 + Math.random() * 300);
    } else {
      setTimeout(() => {
        loader.classList.add('hidden');
      }, 400);
    }
  }
  updateLoader();

  // --- Navigation scroll ---
  const nav = document.getElementById('nav');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;
    if (currentScroll > 60) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
    lastScroll = currentScroll;
  });

  // --- Hamburger ---
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('active');
  });

  // --- Hero Canvas (Particle field) ---
  const heroCanvas = document.getElementById('hero-canvas');
  const heroCtx = heroCanvas.getContext('2d');
  let heroParticles = [];
  let heroW, heroH;

  function resizeHeroCanvas() {
    heroW = heroCanvas.parentElement.offsetWidth;
    heroH = heroCanvas.parentElement.offsetHeight;
    heroCanvas.width = heroW;
    heroCanvas.height = heroH;
  }

  function createHeroParticles() {
    heroParticles = [];
    const count = Math.min(Math.floor((heroW * heroH) / 8000), 150);
    for (let i = 0; i < count; i++) {
      heroParticles.push({
        x: Math.random() * heroW,
        y: Math.random() * heroH,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.5 + 0.1,
        color: Math.random() > 0.5 ? '247, 108, 254' : '193, 255, 18'
      });
    }
  }

  function drawHeroParticles() {
    heroCtx.clearRect(0, 0, heroW, heroH);

    heroParticles.forEach((p, i) => {
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0) p.x = heroW;
      if (p.x > heroW) p.x = 0;
      if (p.y < 0) p.y = heroH;
      if (p.y > heroH) p.y = 0;

      // Mouse attraction
      const dx = mouseX - p.x;
      const dy = mouseY - p.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 200) {
        p.x += dx * 0.002;
        p.y += dy * 0.002;
      }

      heroCtx.beginPath();
      heroCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      heroCtx.fillStyle = `rgba(${p.color}, ${p.opacity})`;
      heroCtx.fill();

      // Draw connections
      for (let j = i + 1; j < heroParticles.length; j++) {
        const p2 = heroParticles[j];
        const cdx = p.x - p2.x;
        const cdy = p.y - p2.y;
        const cdist = Math.sqrt(cdx * cdx + cdy * cdy);
        if (cdist < 120) {
          heroCtx.beginPath();
          heroCtx.moveTo(p.x, p.y);
          heroCtx.lineTo(p2.x, p2.y);
          heroCtx.strokeStyle = `rgba(${p.color}, ${(1 - cdist / 120) * 0.15})`;
          heroCtx.lineWidth = 0.5;
          heroCtx.stroke();
        }
      }
    });

    requestAnimationFrame(drawHeroParticles);
  }

  resizeHeroCanvas();
  createHeroParticles();
  drawHeroParticles();

  // --- Ecosystem Canvas (Connection lines) ---
  const ecoCanvas = document.getElementById('ecosystem-canvas');
  const ecoCtx = ecoCanvas.getContext('2d');

  function resizeEcoCanvas() {
    const parent = ecoCanvas.parentElement;
    ecoCanvas.width = parent.offsetWidth;
    ecoCanvas.height = parent.offsetHeight;
  }

  function drawEcoConnections() {
    const w = ecoCanvas.width;
    const h = ecoCanvas.height;
    ecoCtx.clearRect(0, 0, w, h);

    const centerX = w / 2;
    const centerY = h / 2;
    const nodes = document.querySelectorAll('.eco-node:not(.eco-node-center)');

    nodes.forEach(node => {
      const rect = node.getBoundingClientRect();
      const parentRect = ecoCanvas.parentElement.getBoundingClientRect();
      const nodeX = rect.left - parentRect.left + rect.width / 2;
      const nodeY = rect.top - parentRect.top + rect.height / 2;

      const gradient = ecoCtx.createLinearGradient(centerX, centerY, nodeX, nodeY);
      gradient.addColorStop(0, 'rgba(247, 108, 254, 0.3)');
      gradient.addColorStop(1, 'rgba(193, 255, 18, 0.1)');

      ecoCtx.beginPath();
      ecoCtx.moveTo(centerX, centerY);

      // Curved line
      const cpX = (centerX + nodeX) / 2 + (Math.random() - 0.5) * 30;
      const cpY = (centerY + nodeY) / 2 + (Math.random() - 0.5) * 30;
      ecoCtx.quadraticCurveTo(cpX, cpY, nodeX, nodeY);

      ecoCtx.strokeStyle = gradient;
      ecoCtx.lineWidth = 1;
      ecoCtx.stroke();
    });

    // Pulsing ring
    const time = Date.now() * 0.001;
    const ringRadius = 80 + Math.sin(time) * 20;
    ecoCtx.beginPath();
    ecoCtx.arc(centerX, centerY, ringRadius, 0, Math.PI * 2);
    ecoCtx.strokeStyle = `rgba(247, 108, 254, ${0.1 + Math.sin(time) * 0.05})`;
    ecoCtx.lineWidth = 1;
    ecoCtx.stroke();

    const ringRadius2 = 140 + Math.cos(time * 0.7) * 30;
    ecoCtx.beginPath();
    ecoCtx.arc(centerX, centerY, ringRadius2, 0, Math.PI * 2);
    ecoCtx.strokeStyle = `rgba(193, 255, 18, ${0.06 + Math.cos(time * 0.7) * 0.03})`;
    ecoCtx.lineWidth = 0.5;
    ecoCtx.stroke();

    requestAnimationFrame(drawEcoConnections);
  }

  resizeEcoCanvas();
  drawEcoConnections();

  // --- Scroll reveal ---
  const revealElements = document.querySelectorAll(
    '.section-header, .product-card, .stat-block, .audit-card, .cta-content, .stage, .ecosystem-visual'
  );

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, index * 100);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });

  // --- Stat counter animation ---
  const statNumbers = document.querySelectorAll('.stat-number');
  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const parent = el.closest('.stat-value');
        const target = parseInt(parent.dataset.count, 10);
        animateCount(el, 0, target, 2000);
        statObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(el => statObserver.observe(el));

  function animateCount(el, start, end, duration) {
    const startTime = performance.now();
    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(start + (end - start) * eased);
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  // --- Card tilt effect ---
  const tiltCards = document.querySelectorAll('[data-tilt]');
  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / centerY * -5;
      const rotateY = (x - centerX) / centerX * 5;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
    });
  });

  // --- Smooth parallax on hero orbs ---
  const orbs = document.querySelectorAll('.hero-gradient-orb');
  window.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 2;
    const y = (e.clientY / window.innerHeight - 0.5) * 2;
    orbs.forEach((orb, i) => {
      const speed = (i + 1) * 15;
      orb.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
    });
  });

  // --- Resize handler ---
  window.addEventListener('resize', () => {
    resizeHeroCanvas();
    createHeroParticles();
    resizeEcoCanvas();
  });

  // --- Ticker duplication for seamless loop ---
  const tickerTrack = document.querySelector('.ticker-track');
  if (tickerTrack) {
    const items = tickerTrack.innerHTML;
    tickerTrack.innerHTML = items + items;
  }

})();
