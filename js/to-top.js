(() => {
  if (document.querySelector('.page-to-top')) return;
  const button = document.createElement('button');
  button.className = 'page-to-top';
  button.type = 'button';
  button.title = '回到顶部';
  button.setAttribute('aria-label', button.title);
  button.hidden = true;
  const stamp = document.createElement('span');
  stamp.setAttribute('aria-hidden', 'true');
  button.append(stamp);
  document.body.append(button);
  let scheduled = false;
  function update() {
    scheduled = false;
    button.hidden = window.scrollY < 2 * document.documentElement.clientHeight;
  }
  function schedule() {
    if (!scheduled) { scheduled = true; requestAnimationFrame(update); }
  }
  button.addEventListener('click', () => {
    const body = document.body;
    const hadTabIndex = body.hasAttribute('tabindex');
    if (!hadTabIndex) body.tabIndex = -1;
    body.focus({preventScroll: true});
    if (!hadTabIndex) body.removeAttribute('tabindex');
    window.scrollTo({top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
  });
  addEventListener('scroll', schedule, {passive:true});
  addEventListener('resize', schedule);
  addEventListener('pageshow', schedule);
  update();
})();
