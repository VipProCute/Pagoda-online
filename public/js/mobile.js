(() => {
  const layout = document.querySelector('.layout');
  const side = layout.querySelector('.side');
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'mobile-fold';
  button.setAttribute('aria-controls', 'pane-chat pane-prayers pane-merit pane-places');
  side.prepend(button);

  function fold(closed) {
    layout.classList.toggle('folded', closed);
    button.setAttribute('aria-expanded', String(!closed));
    button.setAttribute('aria-label', closed ? 'Mở cộng đồng' : 'Thu gọn cộng đồng');
    if (!closed && !document.querySelector('#pane-chat').hidden) {
      const feed = document.querySelector('#feed');
      feed.scrollTop = feed.scrollHeight;
    }
  }
  // iOS and Android may resize only the visual viewport when typing.
  const viewport = window.visualViewport;
  const msg = document.querySelector('#msg');
  function fitChat() {
    const typing = document.activeElement === msg && viewport.scale === 1 &&
      innerHeight - viewport.height > 100;
    document.body.classList.toggle('chat-keyboard', typing);
    if (typing) document.body.style.setProperty('--chat-height', viewport.height + 'px');
    else document.body.style.removeProperty('--chat-height');
  }
  if (viewport) {
    viewport.addEventListener('resize', fitChat);
    msg.addEventListener('focus', fitChat);
    msg.addEventListener('blur', () => setTimeout(fitChat, 180));
  }
  fold(matchMedia('(orientation: portrait) and (max-width: 600px) and (max-height: 740px), (orientation: landscape) and (max-height: 360px)').matches);
  button.addEventListener('click', () => fold(!layout.classList.contains('folded')));
  side.querySelector('.tabs').addEventListener('click', e => {
    if (e.target.closest('[role=tab]')) fold(false);
  }, true);
  document.querySelector('#meritPill').addEventListener('click', () => fold(false), true);
})();