(() => {
  const nav = document.querySelector('.section-nav');
  const banner = document.querySelector('.section-banner');
  if (!nav || !banner || nav.classList.contains('return-nav')) return;
  // Keep the same six links (and keyboard focus) when moving the nav out of flow.
  const slot = document.createElement('div');
  nav.before(slot);
  slot.append(nav);
  nav.classList.add('return-nav');
  const sizeSlot = () => { slot.style.height = nav.offsetHeight + 'px'; };
  sizeSlot();
  if ('ResizeObserver' in window) new ResizeObserver(sizeSlot).observe(nav);
  else addEventListener('resize', sizeSlot);

  let past = false, shown = false, turn = 0, frame = 0;
  function update() {
    frame = 0;
    const y = Math.max(0, Math.min(scrollY, document.documentElement.scrollHeight - innerHeight));
    const next = banner.getBoundingClientRect().bottom <= 0;
    if (!next || !past) {
      turn = y;
      shown = false;
      nav.classList.remove('can-slide');
    } else {
      nav.classList.add('can-slide');
      turn = shown ? Math.min(turn, y) : Math.max(turn, y);
      if (shown ? y - turn >= 20 : turn - y >= 12) {
        shown = !shown;
        turn = y;
      }
    }
    past = next;
    nav.classList.toggle('past-banner', past);
    nav.classList.toggle('is-returning', past && shown);
  }
  function schedule() { if (!frame) frame = requestAnimationFrame(update); }
  addEventListener('scroll', schedule, {passive:true});
  addEventListener('resize', schedule);
  addEventListener('pageshow', schedule);
  update();
})();
