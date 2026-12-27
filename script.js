const aura = document.querySelector('.cursor-aura');
window.addEventListener('pointermove', e => {
  if (window.matchMedia('(pointer:fine)').matches) {
    aura.style.opacity = '1';
    aura.style.left = e.clientX + 'px';
    aura.style.top = e.clientY + 'px';
  }
});

document.querySelectorAll('.social-card, .top-link, .scroll-link').forEach(el => {
  el.addEventListener('pointermove', e => {
    if (!window.matchMedia('(pointer:fine)').matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) * .025;
    const y = (e.clientY - r.top - r.height / 2) * .035;
    if (el.classList.contains('social-card')) el.style.transform = `translateY(-6px) rotateX(${-y}deg) rotateY(${x}deg)`;
  });
  el.addEventListener('pointerleave', () => {
    if (el.classList.contains('social-card')) el.style.transform = '';
  });
});

// Background video: slow black particle wave
(() => {
  const video = document.createElement('video');
  video.src = 'wave.mp4';
  video.muted = true;
  video.loop = true;
  video.playsInline = true;
  video.setAttribute('aria-hidden', 'true');
  video.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;object-fit:cover;z-index:-1;pointer-events:none;mix-blend-mode:multiply;opacity:.26';
  document.body.prepend(video);
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    video.autoplay = true;
    video.play().catch(() => {});
  }
})();

// Soft halo so small text stays readable over the wave
document.querySelectorAll('.summary, .scroll-link, .kicker').forEach(el => {
  el.style.textShadow = '0 0 6px #f5f7f2, 0 0 12px #f5f7f2';
  el.style.color = '#4f564b';
});

