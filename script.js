/* ===========
   Login + Navegación
   =========== */

// Credenciales
const validUser = "Cori";
const validPass = "tequiero";

/* LOGIN: función llamada desde index.html (botón)
   Detecta base path para redirigir correctamente desde file:// o http:// */
function login() {
  const userField = document.getElementById('user') || document.getElementById('username') || document.getElementById('usernameInput');
  const passField = document.getElementById('pass') || document.getElementById('password') || document.getElementById('passwordInput');
  const error = document.getElementById('error');

  const user = userField ? userField.value.trim() : '';
  const pass = passField ? passField.value.trim() : '';

  if (user === validUser && pass === validPass) {
    if (error) error.textContent = '';

    // efecto visual corto
    document.body.style.transition = 'opacity .7s';
    document.body.style.opacity = '0';

    setTimeout(() => {
      const base = window.location.href.substring(0, window.location.href.lastIndexOf('/') + 1);
      window.location.href = base + 'main.html';
    }, 700);
  } else {
    if (error) error.textContent = 'Usuario o contraseña incorrectos 💔';
  }
}

/* Navegación entre secciones en main.html.
   Llamar: showSection('inicio'), showSection('historia'), showSection('collage') */
function showSection(id) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  const target = document.getElementById(id);
  if (target) {
    target.classList.add('active');

    // pequeña animación de enfoque: scrollear al top de la sección
    window.scrollTo({ top: target.offsetTop - 20, behavior: 'smooth' });
  }
}

/* Auto-reproduce videos (en caso el navegador no lo haga de inmediato),
   inyecta playsinline y muted si faltan */
function ensureAutoPlay() {
  document.querySelectorAll('video').forEach(v => {
    try {
      v.muted = true;
      v.playsInline = true;
      v.setAttribute('playsinline','');
      v.setAttribute('muted','');
      v.setAttribute('loop','');
      // intenta reproducir (algunos navegadores bloquean hasta interacción)
      const playPromise = v.play();
      if (playPromise !== undefined) {
        playPromise.catch(()=>{/* silencio: si no se puede reproducir sin interacción */});
      }
    } catch(e){}
  });
}

// Ejecutar al cargar main.html
if (document.readyState === 'complete' || document.readyState === 'interactive') {
  setTimeout(ensureAutoPlay, 300);
} else {
  document.addEventListener('DOMContentLoaded', () => {
    ensureAutoPlay();
  });
}

/* (Opcional) efecto de corazones suaves en fondo: se puede activar
   inyectando un div.background-sparkles en index.html/main.html */
