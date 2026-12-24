document.querySelectorAll('.member').forEach((card, index) => {
  const front = card.querySelector('.card-front');
  const back = card.querySelector('.card-back');
  const show = front.querySelector('button');
  const photo = card.querySelector('.avatar');

  function useLogo() {
    photo.classList.add('fallback');
    photo.src = document.querySelector('.site-title img').src;
  }

  if (!photo.classList.contains('fallback')) {
    if (photo.complete && !photo.naturalWidth) useLogo();
    else photo.addEventListener('error', useLogo, { once: true });
  }

  back.id = 'research-' + index;
  show.setAttribute('aria-controls', back.id);
  back.inert = true;
  card.classList.add('interactive');

  function flip(open) {
    card.classList.toggle('open', open);
    front.inert = open;
    back.inert = !open;
    const target = open ? back.querySelector('a, button') : show;
    target.focus({ preventScroll: true });
  }

  card.addEventListener('click', event => {
    if (event.target.closest('a')) return;
    if (!event.target.closest('button') && !window.getSelection().isCollapsed) return;
    flip(!card.classList.contains('open'));
  });

  card.addEventListener('keydown', event => {
    if (event.key === 'Escape' && card.classList.contains('open')) flip(false);
  });
});
