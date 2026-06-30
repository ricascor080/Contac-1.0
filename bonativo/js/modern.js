/* ============================================================
   ConTac — Modern JS 2026
   Loader épico · Partículas canvas · Typing · Ticker · WhatsApp · Reveal
   ============================================================ */

(function () {
  'use strict';

  /* ----------------------------------------------------------
     1. LOADER ÉPICO CON ANIMACIÓN DE LETRAS
  ---------------------------------------------------------- */
  function initLoader() {
    var loader = document.getElementById('page-loader');
    if (!loader) return;

    var logoImg  = document.getElementById('loaderLogoImg');
    var letters  = loader.querySelectorAll('.loader-letter');
    var tagline  = document.getElementById('loaderTagline');
    var location = document.getElementById('loaderLocation');

    /* Logo entra primero */
    setTimeout(function () {
      if (logoImg) logoImg.classList.add('active');
    }, 150);

    /* Letras aparecen escalonadas */
    letters.forEach(function (el, i) {
      setTimeout(function () {
        el.classList.add('active');
      }, 350 + i * 70);
    });

    /* Tagline y ubicación */
    setTimeout(function () { if (tagline)  tagline.classList.add('active');  }, 820);
    setTimeout(function () { if (location) location.classList.add('active'); }, 1050);

    /* Ocultar loader después de que cargue la página */
    function hideLoader() {
      setTimeout(function () {
        loader.classList.add('slide-out');
        setTimeout(function () {
          loader.style.display = 'none';
          initHeroParticles();
        }, 850);
      }, 1900);
    }

    if (document.readyState === 'complete') {
      hideLoader();
    } else {
      window.addEventListener('load', hideLoader);
    }
  }

  /* ----------------------------------------------------------
     2. CANVAS DE PARTÍCULAS EN EL HERO
  ---------------------------------------------------------- */
  function initHeroParticles() {
    var canvas = document.getElementById('hero-particles');
    if (!canvas) return;

    var ctx = canvas.getContext('2d');
    var parent = canvas.parentElement;

    function resize() {
      canvas.width  = parent.offsetWidth;
      canvas.height = parent.offsetHeight;
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });

    var COUNT = 55;
    var CONNECT = 130;
    var particles = [];

    for (var i = 0; i < COUNT; i++) {
      particles.push({
        x:  Math.random() * canvas.width,
        y:  Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r:  Math.random() * 1.8 + 0.8,
        a:  Math.random() * 0.45 + 0.10
      });
    }

    function draw() {
      var W = canvas.width;
      var H = canvas.height;
      ctx.clearRect(0, 0, W, H);

      /* Conexiones */
      for (var i = 0; i < particles.length; i++) {
        for (var j = i + 1; j < particles.length; j++) {
          var dx   = particles[i].x - particles[j].x;
          var dy   = particles[i].y - particles[j].y;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < CONNECT) {
            ctx.strokeStyle = 'rgba(0,210,200,' + ((1 - dist / CONNECT) * 0.28) + ')';
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      /* Puntos */
      particles.forEach(function (p) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,255,255,' + p.a + ')';
        ctx.fill();

        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
      });

      requestAnimationFrame(draw);
    }

    draw();
  }

  /* ----------------------------------------------------------
     3. TEXTO CON EFECTO TYPING
  ---------------------------------------------------------- */
  function initTypingText() {
    var el = document.getElementById('typing-text');
    if (!el) return;

    var words = [
      'Declaraciones de Impuestos',
      'Facturación Electrónica CFDI 4.0',
      'Devolución de ISR',
      'Contabilidad Mensual',
      'Régimen RESICO',
      'Asesoría Personalizada'
    ];

    var wordIdx = 0;
    var charIdx = 0;
    var deleting = false;
    var paused   = false;

    function type() {
      if (paused) return;
      var current = words[wordIdx];

      if (!deleting) {
        el.textContent = current.substring(0, charIdx + 1);
        charIdx++;
        if (charIdx === current.length) {
          paused = true;
          setTimeout(function () { paused = false; deleting = true; type(); }, 2400);
          return;
        }
      } else {
        el.textContent = current.substring(0, charIdx - 1);
        charIdx--;
        if (charIdx === 0) {
          deleting = false;
          wordIdx  = (wordIdx + 1) % words.length;
        }
      }

      setTimeout(type, deleting ? 35 : 65);
    }

    /* Esperar un poco antes de empezar */
    setTimeout(type, 1200);
  }

  /* ----------------------------------------------------------
     4. TICKER FISCAL — pausa al pasar el mouse
  ---------------------------------------------------------- */
  function initFiscalTicker() {
    var inner = document.getElementById('tickerInner');
    if (!inner) return;

    /* Duplicar contenido para scroll infinito continuo */
    inner.innerHTML = inner.innerHTML + inner.innerHTML;

    inner.addEventListener('mouseenter', function () {
      inner.style.animationPlayState = 'paused';
    });
    inner.addEventListener('mouseleave', function () {
      inner.style.animationPlayState = 'running';
    });

    /* Ocultar ticker al hacer scroll hacia abajo; mostrar al subir */
    var ticker  = document.querySelector('.fiscal-ticker');
    var lastY   = 0;
    window.addEventListener('scroll', function () {
      if (!ticker) return;
      var y = window.scrollY;
      if (y > lastY && y > 80) {
        ticker.style.top = '-40px';
      } else {
        ticker.style.top = '0';
      }
      lastY = y;
    }, { passive: true });
  }

  /* ----------------------------------------------------------
     5. BARRA DE PROGRESO DE SCROLL
  ---------------------------------------------------------- */
  function initScrollProgress() {
    var bar = document.createElement('div');
    bar.className = 'scroll-progress';
    document.body.appendChild(bar);

    window.addEventListener('scroll', function () {
      var total = document.documentElement.scrollHeight - window.innerHeight;
      var pct   = total > 0 ? (window.scrollY / total) * 100 : 0;
      bar.style.width = pct + '%';
    }, { passive: true });
  }

  /* ----------------------------------------------------------
     6. BOTÓN VOLVER ARRIBA
  ---------------------------------------------------------- */
  function initBackToTop() {
    var btn = document.createElement('a');
    btn.className = 'back-to-top';
    btn.innerHTML = '<i class="ion-chevron-up"></i>';
    btn.href      = '#';
    btn.setAttribute('aria-label', 'Volver arriba');
    document.body.appendChild(btn);

    window.addEventListener('scroll', function () {
      btn.classList.toggle('visible', window.scrollY > 400);
    }, { passive: true });

    btn.addEventListener('click', function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ----------------------------------------------------------
     7. CURSOR PERSONALIZADO
  ---------------------------------------------------------- */
  function initCursor() {
    if (!matchMedia('(pointer: fine)').matches) return;

    var dot  = document.createElement('div');
    var ring = document.createElement('div');
    dot.className  = 'cursor-dot';
    ring.className = 'cursor-ring';
    document.body.appendChild(dot);
    document.body.appendChild(ring);

    var mx = -200, my = -200, rx = -200, ry = -200;

    document.addEventListener('mousemove', function (e) {
      mx = e.clientX; my = e.clientY;
      dot.style.left = mx + 'px';
      dot.style.top  = my + 'px';
    });

    (function animRing() {
      rx += (mx - rx) * 0.13;
      ry += (my - ry) * 0.13;
      ring.style.left = rx + 'px';
      ring.style.top  = ry + 'px';
      requestAnimationFrame(animRing);
    })();

    document.addEventListener('mouseleave', function () {
      dot.style.opacity  = '0';
      ring.style.opacity = '0';
    });
    document.addEventListener('mouseenter', function () {
      dot.style.opacity  = '1';
      ring.style.opacity = '1';
    });

    /* Agrandar ring en elementos interactivos */
    var inters = document.querySelectorAll('a, button, .grev-card, .feature-icon-wrap, .caso-card');
    inters.forEach(function (el) {
      el.addEventListener('mouseenter', function () { ring.style.width = '52px'; ring.style.height = '52px'; });
      el.addEventListener('mouseleave', function () { ring.style.width = '36px'; ring.style.height = '36px'; });
    });
  }

  /* ----------------------------------------------------------
     8. SCROLL REVEAL
  ---------------------------------------------------------- */
  function initScrollReveal() {
    var els = document.querySelectorAll('.sr');
    if (!els.length) return;

    if (!('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('visible'); });
      return;
    }

    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.10, rootMargin: '0px 0px -30px 0px' });

    els.forEach(function (el) { obs.observe(el); });
  }

  /* ----------------------------------------------------------
     9. CONTADORES ANIMADOS
  ---------------------------------------------------------- */
  function animCounter(el, target, duration) {
    var start = 0, startTime = null;
    (function step(ts) {
      if (!startTime) startTime = ts;
      var progress = Math.min((ts - startTime) / duration, 1);
      var ease = 1 - Math.pow(1 - progress, 4);
      el.textContent = Math.floor(ease * target);
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target;
    })(performance.now());
  }

  function initCounters() {
    var els = document.querySelectorAll('[data-count]');
    if (!els.length) return;

    if (!('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.textContent = el.getAttribute('data-count'); });
      return;
    }

    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animCounter(entry.target, parseInt(entry.target.getAttribute('data-count'), 10), 1800);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    els.forEach(function (el) { obs.observe(el); });
  }

  /* ----------------------------------------------------------
     10. TILT 3D EN TARJETAS
  ---------------------------------------------------------- */
  function initTilt() {
    var cards = document.querySelectorAll('.grev-card, .feature-icon-wrap, .fact-box, .caso-card');
    cards.forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        var r  = card.getBoundingClientRect();
        var dx = (e.clientX - r.left - r.width  / 2) / (r.width  / 2);
        var dy = (e.clientY - r.top  - r.height / 2) / (r.height / 2);
        card.style.transform = 'perspective(700px) rotateY(' + (dx * 6) + 'deg) rotateX(' + (-dy * 6) + 'deg) translateY(-4px)';
        card.style.transition = 'none';
      });
      card.addEventListener('mouseleave', function () {
        card.style.transform  = '';
        card.style.transition = 'transform 0.5s cubic-bezier(0.23,1,0.32,1)';
      });
    });
  }

  /* ----------------------------------------------------------
     11. NAVBAR CAMBIO DE CLASE AL SCROLL
  ---------------------------------------------------------- */
  function initNavbar() {
    var nav = document.querySelector('nav.navbar');
    if (!nav) return;

    function update() {
      if (window.scrollY > 80) {
        nav.classList.remove('before-color');
        nav.classList.add('after-color');
      } else {
        nav.classList.remove('after-color');
        nav.classList.add('before-color');
      }
    }

    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  /* ----------------------------------------------------------
     12. DECORAR ELEMENTOS CON CLASES SR
  ---------------------------------------------------------- */
  function decorateElements() {
    var groups = [
      { sel: '#about .section-title',           cls: 'sr'              },
      { sel: '#about .feature-icon-wrap',        cls: 'sr sr-d%i'       },
      { sel: '.funfacts .fact-box',              cls: 'sr sr-scale sr-d%i' },
      { sel: '#services .section-title',         cls: 'sr'              },
      { sel: '#services .feature-icon-wrap',     cls: 'sr sr-d%i'       },
      { sel: '.google-reviews-section .section-title', cls: 'sr'        },
      { sel: '.grev-card',                       cls: 'sr sr-scale sr-d%i' },
      { sel: '#work .section-title',             cls: 'sr'              },
      { sel: '.caso-card',                       cls: 'sr sr-scale sr-d%i' },
      { sel: '#blog .section-title',             cls: 'sr'              },
      { sel: '.news-inner',                      cls: 'sr sr-d%i'       },
      { sel: '.contact-details .col-sm-4',       cls: 'sr sr-d%i'       },
      { sel: '.contact-form',                    cls: 'sr sr-scale'     },
      { sel: '.map-wrapper',                     cls: 'sr sr-right'     },
      { sel: '.cta-bg .container > *',           cls: 'sr sr-d%i'       }
    ];

    groups.forEach(function (g) {
      document.querySelectorAll(g.sel).forEach(function (el, idx) {
        var cls = g.cls.replace(/%i/g, Math.min(idx + 1, 6));
        cls.split(' ').forEach(function (c) { if (c) el.classList.add(c); });
      });
    });
  }

  /* ----------------------------------------------------------
     13. ANIMACIÓN DE ENTRADA GOOGLE REVIEWS (carrusel auto)
  ---------------------------------------------------------- */
  function initReviewsHover() {
    var cards = document.querySelectorAll('.grev-card');
    /* Añadir pequeño delay escalonado a la animación de entrada */
    cards.forEach(function (card, i) {
      card.style.transitionDelay = (i * 0.07) + 's';
    });
  }

  /* ----------------------------------------------------------
     14. SMOOTH SCROLL
  ---------------------------------------------------------- */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener('click', function (e) {
        var id = this.getAttribute('href');
        var target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        var offset = 110;
        var top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: top, behavior: 'smooth' });
      });
    });
  }

  /* ----------------------------------------------------------
     15. WHATSAPP — mostrar después de 4 segundos con animación
  ---------------------------------------------------------- */
  function initWhatsApp() {
    var btn = document.getElementById('waBtn');
    if (!btn) return;
    btn.style.opacity = '0';
    btn.style.transform = 'scale(0) translateY(20px)';
    btn.style.transition = 'opacity 0.5s, transform 0.5s cubic-bezier(0.34,1.56,0.64,1)';
    setTimeout(function () {
      btn.style.opacity   = '1';
      btn.style.transform = 'scale(1) translateY(0)';
    }, 4000);
  }

  /* ----------------------------------------------------------
     INICIALIZAR TODO
  ---------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', function () {
    initLoader();
    initTypingText();
    initFiscalTicker();
    initScrollProgress();
    initBackToTop();
    initCursor();
    decorateElements();
    initScrollReveal();
    initCounters();
    initNavbar();
    initSmoothScroll();
    initReviewsHover();
    initWhatsApp();

    if (matchMedia('(pointer: fine) and (min-width: 992px)').matches) {
      initTilt();
    }
  });

})();
