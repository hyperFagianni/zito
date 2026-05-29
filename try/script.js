// ── Falling sakura petals ─────────────────────────────────────
const petalContainer = document.getElementById('petals');

function spawnPetal() {
  const el = document.createElement('div');
  el.className = 'sakura-petal';
  el.textContent = '🌸';
  el.style.left = (Math.random() * 100) + 'vw';
  const dur = 10 + Math.random() * 10;
  el.style.animationDuration = dur + 's';
  el.style.animationDelay   = (Math.random() * dur * 0.6) + 's';
  el.style.fontSize = (0.85 + Math.random() * 0.9) + 'rem';
  petalContainer.appendChild(el);
  el.addEventListener('animationend', () => el.remove());
}

for (let i = 0; i < 20; i++) spawnPetal();
setInterval(spawnPetal, 700);

// ── NO button: stays still, escapes only when hovered ─────────
const btnNo  = document.getElementById('btn-no');
const btnYes = document.getElementById('btn-yes');

function btnNoSize() {
  return { w: btnNo.offsetWidth || 130, h: btnNo.offsetHeight || 44 };
}

function clamp(x, y) {
  const { w, h } = btnNoSize();
  return {
    x: Math.max(12, Math.min(window.innerWidth  - w - 12, x)),
    y: Math.max(12, Math.min(window.innerHeight - h - 12, y)),
  };
}

function applyPos(x, y) {
  const p = clamp(x, y);
  btnNo.style.left = p.x + 'px';
  btnNo.style.top  = p.y + 'px';
}

// Place NO button aligned with the placeholder in the card
function initNoPos() {
  const ph = document.getElementById('btn-no-placeholder');
  if (ph) {
    const r = ph.getBoundingClientRect();
    applyPos(r.left, r.top);
  }
}

window.addEventListener('load', initNoPos);

// Scivola in una posizione vicina ma fuori portata
function escape() {
  const { w, h } = btnNoSize();
  const margin  = 16;
  const maxX    = window.innerWidth  - w - margin;
  const maxY    = window.innerHeight - h - margin;
  const curLeft = parseFloat(btnNo.style.left) || 0;
  const curTop  = parseFloat(btnNo.style.top)  || 0;

  // Spostamento breve: tra 90px e 180px in direzione casuale
  const angle = Math.random() * Math.PI * 2;
  const dist  = 90 + Math.random() * 90;
  let nx = curLeft + Math.cos(angle) * dist;
  let ny = curTop  + Math.sin(angle) * dist;

  // Rimani dentro i bordi
  nx = Math.max(margin, Math.min(maxX, nx));
  ny = Math.max(margin, Math.min(maxY, ny));

  applyPos(nx, ny);
}

// Trigger only on mouseenter (cursor first touches the button)
btnNo.addEventListener('mouseenter', escape);
btnNo.addEventListener('click', (e) => e.preventDefault());

// ── YES handler ───────────────────────────────────────────────
function sayYes() {
  window.location.href = 'yay.html';
}
