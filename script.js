const $ = id => document.getElementById(id);

// الواجهة: نسخة سوداء فوق البيضاء، والخط يحدد كم يظهر منها
const hero = $('hero'), seam = $('seam');
const night = $('layer').cloneNode(true);
night.removeAttribute('id');
night.classList.add('night');
night.setAttribute('aria-hidden', 'true');
$('layer').after(night);
seam.hidden = false;

let x = 50, frame = 0;
function set(v) {
  x = Math.min(100, Math.max(0, v));
  hero.style.setProperty('--x', x + '%');
  const black = Math.round(x);
  seam.setAttribute('aria-valuenow', black);
  seam.setAttribute('aria-valuetext', `ميديا باير ${black}٪، مصمّم ${100 - black}٪`);
}
function glide(from, to, ms) {
  cancelAnimationFrame(frame);
  const start = performance.now();
  const step = now => {
    const t = Math.min(1, Math.max(0, (now - start) / ms));
    set(from + (to - from) * (1 - Math.pow(1 - t, 4)));
    if (t < 1) frame = requestAnimationFrame(step);
  };
  frame = requestAnimationFrame(step);
}
set(50);
if (!matchMedia('(prefers-reduced-motion: reduce)').matches && !document.hidden) glide(0, 50, 1400);

const follow = e => {
  const r = hero.getBoundingClientRect();
  set((e.clientX - r.left) / r.width * 100);
};
seam.addEventListener('pointerdown', e => {
  cancelAnimationFrame(frame);
  seam.setPointerCapture(e.pointerId);
});
seam.addEventListener('pointermove', e => { if (seam.hasPointerCapture(e.pointerId)) follow(e); });
seam.addEventListener('dblclick', () => glide(x, 50, 500));
seam.addEventListener('keydown', e => {
  const to = { ArrowLeft: x - 5, ArrowRight: x + 5, Home: 0, End: 100 }[e.key];
  if (to === undefined) return;
  e.preventDefault();
  cancelAnimationFrame(frame);
  set(to);
});

// الفيديو
const video = $('video'), play = $('play');
video.controls = false;
play.hidden = false;
play.addEventListener('click', () => {
  video.controls = true;
  play.hidden = true;
  video.focus();
  video.play();
});

// عرض العمل بألوانه
const box = $('box'), big = $('big');
document.querySelectorAll('.shot').forEach(b => b.addEventListener('click', () => {
  const img = b.querySelector('img');
  big.src = img.src;
  big.alt = img.alt;
  box.showModal();
}));
$('close').addEventListener('click', () => box.close());
box.addEventListener('click', e => { if (e.target === box) box.close(); });
