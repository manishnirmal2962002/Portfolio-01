const container = document.getElementById('particles');
  for (let i = 0; i < 30; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = Math.random() * 100 + 'vw';
    p.style.animationDuration = (6 + Math.random() * 12) + 's';
    p.style.animationDelay = (Math.random() * 10) + 's';
    p.style.width = p.style.height = (Math.random() > 0.5 ? '3px' : '2px');
    container.appendChild(p);
  }

  // ====== HAMBURGER ======
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

  // ====== TYPING EFFECT ======
  const roles = ['Frontend Developer', 'UI Designer', 'Web Developer', 'Creative Coder'];
  let ri = 0, ci = 0, del = false;
  const typedEl = document.getElementById('typedText');
  function type() {
    const cur = roles[ri];
    if (!del) {
      typedEl.textContent = cur.slice(0, ++ci);
      if (ci === cur.length) { del = true; setTimeout(type, 1600); return; }
    } else {
      typedEl.textContent = cur.slice(0, --ci);
      if (ci === 0) { del = false; ri = (ri + 1) % roles.length; }
    }
    setTimeout(type, del ? 60 : 90);
  }
  type();

  // ====== SCROLL REVEAL ======
  const reveals = document.querySelectorAll('.reveal');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('visible'), i * 80);
        // skill bars
        e.target.querySelectorAll('.skill-fill').forEach(bar => {
          bar.style.width = bar.dataset.width + '%';
        });
        // counters
        e.target.querySelectorAll('.stat-num').forEach(el => {
          const target = parseInt(el.dataset.target);
          const suffix = el.dataset.suffix || '';
          let cur = 0;
          const step = Math.ceil(target / 40);
          const t = setInterval(() => {
            cur = Math.min(cur + step, target);
            el.textContent = cur + suffix;
            if (cur >= target) clearInterval(t);
          }, 40);
        });
      }
    });
  }, { threshold: 0.12 });
  reveals.forEach(r => obs.observe(r));

  // ====== FORM SUBMIT ======
  function handleSubmit(e) {
    e.preventDefault();
    const btn = document.getElementById('submitBtn');
    btn.textContent = 'SENDING...';
    btn.style.background = 'rgba(0,229,255,0.5)';
    setTimeout(() => {
      btn.textContent = '✓ SENT!';
      btn.style.background = '#00b894';
      btn.style.boxShadow = '0 0 20px rgba(0,184,148,0.5)';
      e.target.reset();
      setTimeout(() => {
        btn.textContent = 'SEND MESSAGE';
        btn.style.background = '';
        btn.style.boxShadow = '';
      }, 3000);
    }, 1200);
  }

  // ====== ACTIVE NAV ======
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    let cur = '';
    sections.forEach(s => { if (window.scrollY >= s.offsetTop - 120) cur = s.id; });
    document.querySelectorAll('.nav-links a').forEach(a => {
      a.style.color = a.getAttribute('href') === '#' + cur ? 'var(--aqua)' : '';
    });
  });
