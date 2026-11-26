for (const root of document.querySelectorAll('.research-carousel')) {
  const slides = [...root.querySelectorAll('.research-slide')];
  let index = 0, pointerStart = null;
  root.querySelector('.carousel-controls').hidden = false;
  function show(next) {
    index = (next + slides.length) % slides.length;
    slides.forEach((slide, i) => { slide.hidden = i !== index; });
  }
  root.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button || !root.contains(button)) return;
    if (button.dataset.action === 'next') show(index + 1);
    else if (button.dataset.action === 'previous') show(index - 1);
  });
  root.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault(); show(index + (event.key === 'ArrowRight' ? 1 : -1));
  });
  root.addEventListener('pointerdown', event => { pointerStart = {x:event.clientX,y:event.clientY}; });
  root.addEventListener('pointerup', event => {
    if (!pointerStart) return;
    const dx = event.clientX - pointerStart.x, dy = event.clientY - pointerStart.y;
    pointerStart = null;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      show(index + (dx < 0 ? 1 : -1));
      const suppress = e => { e.preventDefault(); e.stopPropagation(); };
      root.addEventListener('click', suppress, {once:true,capture:true});
      setTimeout(() => root.removeEventListener('click', suppress, true), 0);
    }
  });
  root.addEventListener('pointercancel', () => { pointerStart = null; });
}
