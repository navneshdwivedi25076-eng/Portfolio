/* ════════════════════════════════════════════
   PREMIUM CYBER PORTFOLIO — script.js
   Priyanshu Dwivedi
════════════════════════════════════════════ */

/* ── 1. LOADER ── */
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loader").classList.add("hidden");
  }, 1800);
});

/* ── 2. TYPING ANIMATION ── */
(function initTyping() {
  const phrases = [
    "Cloud Computing Enthusiast",
    "Java Developer",
    "Web Developer",
    "Problem Solver",
    "CSE Student @ SISTec"
  ];
  const el = document.getElementById("typedText");
  if (!el) return;

  let phraseIdx = 0, charIdx = 0, deleting = false;

  function type() {
    const current = phrases[phraseIdx];
    if (!deleting) {
      el.textContent = current.slice(0, ++charIdx);
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(type, 1800);
        return;
      }
    } else {
      el.textContent = current.slice(0, --charIdx);
      if (charIdx === 0) {
        deleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
      }
    }
    setTimeout(type, deleting ? 55 : 95);
  }
  setTimeout(type, 600);
})();

/* ── 3. PARTICLE CANVAS ── */
(function initParticles() {
  const canvas = document.getElementById("particleCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  function resize() {
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  const particles = [];
  const NUM = 60;

  for (let i = 0; i < NUM; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.3,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      alpha: Math.random() * 0.4 + 0.1
    });
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(74,222,128,${p.alpha})`;
      ctx.fill();
    });

    // Draw connections
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(74,222,128,${0.08 * (1 - dist / 100)})`;
          ctx.lineWidth = 0.5;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
})();

/* ── 4. SCROLL REVEAL ── */
(function initReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!els.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add("show"), i * 70);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.07 });
  els.forEach(el => obs.observe(el));
})();

/* ── 5. PROGRESS BARS ── */
(function initProgress() {
  const rows = document.querySelectorAll(".prog-row");
  if (!rows.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const fill = e.target.querySelector(".prog-fill");
        if (fill) fill.style.width = fill.dataset.progress + "%";
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });
  rows.forEach(r => obs.observe(r));
})();

/* ── 6. NAVBAR EFFECTS ── */
(function initNavbar() {
  const nav = document.getElementById("navbar");
  const links = document.querySelectorAll(".nav-link");
  const sections = ["home","skills","projects","certifications","about","contact"];
  let lastY = 0;

  nav.style.transition = "all 0.35s ease";

  window.addEventListener("scroll", () => {
    const currentY = window.scrollY;
    // Scroll hide/show
    if (currentY > lastY && currentY > 80) {
      nav.style.transform = "translateY(-100%)";
    } else {
      nav.style.transform = "translateY(0)";
    }
    if (currentY > 60) nav.classList.add("scrolled");
    else nav.classList.remove("scrolled");
    lastY = currentY;

    // Active section highlight
    const scrollPos = currentY + 140;
    let active = sections[0];
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el && el.offsetTop <= scrollPos) active = id;
    });
    links.forEach(a => {
      const href = a.getAttribute("href").replace("#","");
      if (href === active) a.classList.add("active");
      else a.classList.remove("active");
    });
  }, { passive: true });
})();

/* ── 7. HAMBURGER MOBILE MENU ── */
(function initMenu() {
  const btn = document.getElementById("hamburger");
  const nav = document.getElementById("navLinks");
  if (!btn || !nav) return;
  btn.addEventListener("click", () => {
    nav.classList.toggle("open");
  });
  nav.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => nav.classList.remove("open"));
  });
})();

/* ── 8. SMOOTH SCROLL ── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener("click", e => {
    const target = document.querySelector(a.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

/* ── 9. CARD GLOW ON MOUSE MOVE ── */
document.querySelectorAll(".proj-card, .cert-card, .skill-card, .contact-card, .edu-card").forEach(card => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top)  / rect.height) * 100;
    card.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(74,222,128,0.06) 0%, var(--card) 60%)`;
  });
  card.addEventListener("mouseleave", () => {
    card.style.background = "";
  });
});

/* ══ GESTURES & EXTRA EFFECTS JS ══ */

/* ── SCROLL PROGRESS BAR ── */
(function() {
  const bar = document.createElement('div');
  bar.id = 'scroll-progress';
  document.body.prepend(bar);
  window.addEventListener('scroll', () => {
    const pct = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
    bar.style.width = Math.min(pct, 100) + '%';
  }, { passive: true });
})();

/* ── CUSTOM CURSOR + TRAIL ── */
(function() {
  if (window.innerWidth < 768) return;
  const cursor = document.createElement('div');
  cursor.className = 'custom-cursor';
  document.body.appendChild(cursor);

  // Trail dots
  const trails = [];
  for (let i = 0; i < 5; i++) {
    const t = document.createElement('div');
    t.className = 'cursor-trail';
    t.style.opacity = (1 - i * 0.18).toString();
    t.style.width = (6 - i * 0.7) + 'px';
    t.style.height = (6 - i * 0.7) + 'px';
    document.body.appendChild(t);
    trails.push({ el: t, x: 0, y: 0 });
  }

  let mx = 0, my = 0;
  document.addEventListener('mousemove', (e) => {
    mx = e.clientX; my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top  = my + 'px';
  });

  // Smooth trail
  function animTrail() {
    let px = mx, py = my;
    trails.forEach((t, i) => {
      const delay = 0.35 + i * 0.08;
      t.x += (px - t.x) * delay;
      t.y += (py - t.y) * delay;
      t.el.style.left = t.x + 'px';
      t.el.style.top  = t.y + 'px';
      px = t.x; py = t.y;
    });
    requestAnimationFrame(animTrail);
  }
  animTrail();

  // Big cursor on hoverable elements
  document.querySelectorAll('a, button, .skill-card, .proj-card, .cert-card, .contact-card').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('big'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('big'));
  });
})();

/* ── CLICK RIPPLE ── */
document.addEventListener('click', (e) => {
  const r = document.createElement('div');
  r.className = 'ripple-fx';
  r.style.left   = e.clientX + 'px';
  r.style.top    = e.clientY + 'px';
  r.style.width  = '80px';
  r.style.height = '80px';
  document.body.appendChild(r);
  setTimeout(() => r.remove(), 700);
});

/* ── 3D TILT ON CARDS ── */
(function() {
  if (window.innerWidth < 768) return;
  document.querySelectorAll('.proj-card, .cert-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const cx = rect.left + rect.width  / 2;
      const cy = rect.top  + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width  / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);
      card.style.transform = `perspective(800px) rotateX(${-dy * 5}deg) rotateY(${dx * 5}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();

/* ── MAGNETIC BUTTONS ── */
(function() {
  if (window.innerWidth < 768) return;
  document.querySelectorAll('.hbtn, .btn-resume, .social-icon').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top  + rect.height / 2;
      const dx = (e.clientX - cx) * 0.3;
      const dy = (e.clientY - cy) * 0.3;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
})();

/* ── ANIMATED COUNTER FOR STATS ── */
(function() {
  const stats = document.querySelectorAll('.stat-val');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const text = el.textContent.trim();
      const num = parseFloat(text);
      if (isNaN(num)) return;
      const suffix = text.replace(num.toString(), '');
      let start = 0;
      const duration = 1400;
      const startTime = performance.now();
      function update(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const ease = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(ease * num * 10) / 10;
        el.textContent = current + suffix;
        if (progress < 1) requestAnimationFrame(update);
        else el.textContent = text;
      }
      requestAnimationFrame(update);
      obs.unobserve(el);
    });
  }, { threshold: 0.5 });
  stats.forEach(s => obs.observe(s));
})();

/* ── SKILL CARD STAGGER ON ENTER ── */
(function() {
  const cards = document.querySelectorAll('.skill-card');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, i * 60);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  cards.forEach(c => {
    c.style.opacity = '0';
    c.style.transform = 'translateY(20px)';
    c.style.transition = 'opacity 0.5s ease, transform 0.5s ease, border-color 0.22s, background 0.22s, box-shadow 0.22s';
    obs.observe(c);
  });
})();

/* ── BACK TO TOP BUTTON ── */
(function() {
  const btn = document.createElement('button');
  btn.id = 'backToTop';
  btn.innerHTML = '↑';
  btn.setAttribute('aria-label', 'Back to top');
  document.body.appendChild(btn);
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) btn.classList.add('visible');
    else btn.classList.remove('visible');
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();

/* ── TOAST WELCOME ── */
(function() {
  setTimeout(() => {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = '<span class="toast-dot"></span><span>Welcome to Priyanshu\'s Portfolio 👨‍💻</span>';
    document.body.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 100);
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 500);
    }, 4000);
  }, 2200);
})();

/* ── KEYBOARD SHORTCUT: press G to go to GitHub ── */
(function() {
  const hint = document.createElement('div');
  hint.className = 'kbd-hint';
  hint.textContent = 'Press G → GitHub';
  document.body.appendChild(hint);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'g' || e.key === 'G') {
      window.open('https://github.com/navneshdwivedi25076-eng', '_blank');
    }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      const sections = ['home','skills','projects','certifications','about','contact'];
      const current = sections.findIndex(id => {
        const el = document.getElementById(id);
        return el && el.offsetTop > window.scrollY - 10;
      });
      const next = e.key === 'ArrowDown'
        ? Math.min(current + 1, sections.length - 1)
        : Math.max(current - 1, 0);
      document.getElementById(sections[next])?.scrollIntoView({ behavior: 'smooth' });
    }
  });
  // Hide hint after 5s
  setTimeout(() => { hint.style.transition = 'opacity 1s'; hint.style.opacity = '0'; }, 5000);
})();

/* ── PROFILE IMAGE PARALLAX ── */
(function() {
  const ring = document.querySelector('.profile-ring-wrap');
  if (!ring) return;
  window.addEventListener('mousemove', (e) => {
    const cx = window.innerWidth  / 2;
    const cy = window.innerHeight / 2;
    const dx = (e.clientX - cx) / cx;
    const dy = (e.clientY - cy) / cy;
    ring.style.transform = `translate(${dx * 8}px, ${dy * 6}px)`;
  });
})();
