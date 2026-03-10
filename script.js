/**
 * script.js — Yaddy Linktree
 * ──────────────────────────────────────────────────────
 * 1. Inyecta imagen del banner desde window.BANNER_SRC
 * 2. Animaciones de entrada escalonadas (fade-in)
 * 3. Efecto ripple al hacer clic en los botones
 * 4. Chispas rosas al hacer hover en los botones
 * 5. Partículas ambientales flotantes en el fondo
 * ──────────────────────────────────────────────────────
 */

/* ── 1. Inyectar banner ── */
(function injectBanner() {
  const banner = document.getElementById('banner');
  if (banner && window.BANNER_SRC) {
    banner.style.backgroundImage = `url("${window.BANNER_SRC}")`;
  }
})();

/* ── Inicializar todo al cargar el DOM ── */
document.addEventListener('DOMContentLoaded', () => {
  injectDynamicKeyframes();
  animatePageEntrance();
  initButtonEffects();
  initAmbientParticles();
});

/* ── 2. Animaciones de entrada ── */
function animatePageEntrance() {
  // Tarjeta
  const card = document.getElementById('main-card');
  if (card) requestAnimationFrame(() => setTimeout(() => card.classList.add('visible'), 60));

  // Texto con stagger
  [
    { id: 'el-name',    delay: 400  },
    { id: 'el-role',    delay: 540  },
    { id: 'el-tagline', delay: 660  },
    { id: 'el-divider', delay: 760  },
    { id: 'el-footer',  delay: 1500 },
  ].forEach(({ id, delay }) => {
    const el = document.getElementById(id);
    if (el) setTimeout(() => el.classList.add('visible'), delay);
  });

  // Botones escalonados
  document.querySelectorAll('.link-btn').forEach((btn, i) => {
    setTimeout(() => {
      btn.style.transition =
        'opacity .55s ease, transform .55s cubic-bezier(.22,1,.36,1), ' +
        'box-shadow .28s ease, filter .22s ease, background .22s ease';
      btn.classList.add('visible');
    }, 860 + i * 110);
  });
}

/* ── 3 & 4. Efectos en botones ── */
function initButtonEffects() {
  document.querySelectorAll('.link-btn').forEach(btn => {
    // No aplicar ripple/spark al botón "próximamente"
    const isComingSoon = btn.classList.contains('btn-coming-soon');

    if (!isComingSoon) {
      btn.addEventListener('click', e => createRipple(btn, e));
    } else {
      // Prevenir navegación en "próximamente"
      btn.addEventListener('click', e => e.preventDefault());
    }

    btn.addEventListener('mouseenter', () => spawnHoverSpark(btn));
  });
}

function createRipple(btn, e) {
  const old = btn.querySelector('.ripple');
  if (old) old.remove();
  const r = document.createElement('span');
  const rect = btn.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height) * 1.6;
  Object.assign(r.style, {
    position: 'absolute', width: `${size}px`, height: `${size}px`,
    left: `${e.clientX - rect.left - size / 2}px`,
    top:  `${e.clientY - rect.top  - size / 2}px`,
    borderRadius: '50%', background: 'rgba(255,255,255,0.28)',
    transform: 'scale(0)', pointerEvents: 'none',
    animation: 'rippleAnim 0.55s ease-out forwards', zIndex: '5',
  });
  btn.appendChild(r);
  r.addEventListener('animationend', () => r.remove());
}

function spawnHoverSpark(btn) {
  const spark = document.createElement('span');
  const rect  = btn.getBoundingClientRect();
  Object.assign(spark.style, {
    position: 'fixed', width: '6px', height: '6px', borderRadius: '50%',
    background: 'rgba(255,180,220,0.9)',
    left: `${rect.left + Math.random() * rect.width}px`,
    top:  `${rect.top  + rect.height * 0.5}px`,
    pointerEvents: 'none', zIndex: '9999',
    animation: 'sparkFloat 0.8s ease-out forwards',
  });
  document.body.appendChild(spark);
  spark.addEventListener('animationend', () => spark.remove());
}

/* ── 5. Partículas de fondo ── */
function initAmbientParticles() {
  const container = document.querySelector('.bg-gradient');
  if (!container) return;
  for (let i = 0; i < 22; i++) {
    const p = document.createElement('span');
    const size = Math.random() * 3 + 1, left = Math.random() * 100,
          dur  = Math.random() * 10 + 8, delay = Math.random() * 12,
          op   = Math.random() * 0.4 + 0.1;
    Object.assign(p.style, {
      position: 'absolute', width: `${size}px`, height: `${size}px`,
      borderRadius: '50%', left: `${left}%`, bottom: '-10px',
      background:  `rgba(233,30,140,${op})`,
      boxShadow:   `0 0 ${size * 2}px rgba(233,30,140,${op * 0.8})`,
      animation:   `ambientRise ${dur}s linear ${delay}s infinite`,
      pointerEvents: 'none',
    });
    container.appendChild(p);
  }
}

/* ── Keyframes dinámicos ── */
function injectDynamicKeyframes() {
  const s = document.createElement('style');
  s.textContent = `
    @keyframes rippleAnim {
      to { transform: scale(1); opacity: 0; }
    }
    @keyframes sparkFloat {
      0%   { transform: translateY(0) scale(1);    opacity: 1; }
      100% { transform: translateY(-50px) scale(0.3); opacity: 0; }
    }
    @keyframes ambientRise {
      0%   { transform: translateY(0) scale(1);          opacity: 0;   }
      10%  { opacity: 1; }
      90%  { opacity: 0.6; }
      100% { transform: translateY(-100vh) scale(0.5);   opacity: 0;   }
    }
  `;
  document.head.appendChild(s);
}
