/* ============================================================
   PORTFOLIO — Ricardo Isaac Quijada Bonilla
   script.js — Interactividad, animaciones y comportamiento
   ============================================================ */

'use strict';

/* ---- 1. NAVBAR: scroll y hamburguesa ---- */
(function initNavbar() {
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');
  const links     = navLinks.querySelectorAll('.nav-link');

  /* Clase "scrolled" al hacer scroll */
  function onScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
    highlightActiveSection();
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // Llamar al inicio

  /* Hamburguesa */
  hamburger.addEventListener('click', () => {
    const open = hamburger.classList.toggle('open');
    navLinks.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', String(open));
  });

  /* Cerrar menú al hacer click en un enlace */
  links.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  /* Resaltar sección activa en el menú */
  function highlightActiveSection() {
    const sections = document.querySelectorAll('section[id]');
    let currentId  = '';
    sections.forEach(sec => {
      const top = sec.getBoundingClientRect().top;
      if (top <= 100) currentId = sec.id;
    });
    links.forEach(link => {
      const href = link.getAttribute('href')?.replace('#', '');
      link.classList.toggle('active', href === currentId);
    });
  }
})();


/* ---- 2. INTERSECTION OBSERVER: animaciones al aparecer ---- */
(function initReveal() {
  const items = document.querySelectorAll('.reveal');

  if (!items.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // Animar una sola vez
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  items.forEach(item => observer.observe(item));
})();


/* ---- 3. BARRAS DE HABILIDADES: animación de llenado ---- */
(function initSkillBars() {
  const bars = document.querySelectorAll('.skill-fill');
  if (!bars.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const bar = entry.target;
          const pct = bar.getAttribute('data-pct') || '0';
          /* Pequeño retraso para que la animación se vea después del reveal */
          setTimeout(() => {
            bar.style.width = pct + '%';
          }, 200);
          observer.unobserve(bar);
        }
      });
    },
    { threshold: 0.4 }
  );

  bars.forEach(bar => observer.observe(bar));
})();


/* ---- 4. FORMULARIO DE CONTACTO ---- */
(function initContactForm() {
  const form     = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');
  const btnText  = document.getElementById('btn-text');
  const btn      = document.getElementById('submit-btn');

  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    /* Limpiar mensajes previos */
    feedback.textContent = '';
    feedback.className   = 'form-feedback';

    /* Obtener valores */
    const nombre  = form.nombre.value.trim();
    const correo  = form.correo.value.trim();
    const mensaje = form.mensaje.value.trim();

    /* Validación básica */
    if (!nombre) {
      showFeedback('Por favor, ingresa tu nombre.', 'error');
      form.nombre.focus();
      return;
    }
    if (!isValidEmail(correo)) {
      showFeedback('Por favor, ingresa un correo válido.', 'error');
      form.correo.focus();
      return;
    }
    if (!mensaje || mensaje.length < 10) {
      showFeedback('El mensaje debe tener al menos 10 caracteres.', 'error');
      form.mensaje.focus();
      return;
    }

    /* Simular envío (en producción conectar a un backend o servicio) */
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      showFeedback('¡Mensaje enviado con éxito! Pronto me pondré en contacto contigo.', 'success');
      form.reset();
    }, 1800);
  });

  /* Validar email con expresión regular básica */
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  /* Estado de carga en el botón */
  function setLoading(loading) {
    btn.disabled = loading;
    btnText.textContent = loading ? 'Enviando...' : 'Enviar mensaje';
  }

  /* Mostrar mensaje de feedback */
  function showFeedback(msg, type) {
    feedback.textContent  = msg;
    feedback.className    = 'form-feedback ' + type;
  }
})();


/* ---- 5. SMOOTH SCROLL para navegadores sin soporte nativo ---- */
(function initSmoothScroll() {
  /* CSS scroll-behavior: smooth ya lo maneja en la mayoría de browsers.
     Este fallback es por compatibilidad con Safari antiguo. */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const id     = this.getAttribute('href').replace('#', '');
      const target = document.getElementById(id);
      if (!target) return;

      /* Si el browser soporta scroll-behavior en CSS, no hacer nada extra */
      if ('scrollBehavior' in document.documentElement.style) return;

      e.preventDefault();
      const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 70;
      const top  = target.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();


/* ---- 6. EFECTO TYPING en el nombre del Hero (opcional, sutil) ---- */
(function initTypingEffect() {
  const phrase  = document.querySelector('.hero-phrase');
  if (!phrase) return;

  /* Añadir cursor parpadeante al final de la frase */
  const cursor = document.createElement('span');
  cursor.textContent = '|';
  cursor.style.cssText = `
    color: #00BFFF;
    font-style: normal;
    animation: blinkCursor 1s step-end infinite;
    margin-left: 2px;
  `;

  /* Insertar keyframes dinámicamente */
  const style = document.createElement('style');
  style.textContent = `
    @keyframes blinkCursor {
      0%,100% { opacity:1; }
      50%      { opacity:0; }
    }
  `;
  document.head.appendChild(style);
  phrase.appendChild(cursor);

  /* Quitar cursor después de 6 segundos (efecto más natural) */
  setTimeout(() => { cursor.remove(); }, 6000);
})();


/* ---- 7. PARALLAX suave en el Hero ---- */
(function initParallax() {
  const heroGlow = document.querySelector('.hero-glow');
  if (!heroGlow) return;

  /* Solo en dispositivos sin preferencia de movimiento reducido */
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  window.addEventListener('mousemove', (e) => {
    const cx = window.innerWidth  / 2;
    const cy = window.innerHeight / 2;
    const dx = (e.clientX - cx) / cx;
    const dy = (e.clientY - cy) / cy;
    heroGlow.style.transform = `translate(calc(-50% + ${dx * 20}px), calc(-50% + ${dy * 20}px))`;
  }, { passive: true });
})();


/* ---- 8. GALERÍA: mensaje de "próximamente" al hacer click ---- */
(function initGallery() {
  const placeholders = document.querySelectorAll('.gallery-placeholder');
  placeholders.forEach(ph => {
    ph.addEventListener('click', () => {
      const original = ph.querySelector('span').textContent;
      const msg = '¡Pronto añadiré mis trabajos aquí!';
      ph.querySelector('span').textContent = msg;
      setTimeout(() => {
        ph.querySelector('span').textContent = original;
      }, 2500);
    });
  });
})();


/* ---- 9. ACTIVE NAV LINK (estilo CSS) ---- */
/* Agregar clase "active" en el CSS */
(function addActiveNavStyle() {
  const style = document.createElement('style');
  style.textContent = `
    .nav-link.active {
      color: var(--blue) !important;
      background: rgba(0, 191, 255, 0.08);
    }
  `;
  document.head.appendChild(style);
})();
