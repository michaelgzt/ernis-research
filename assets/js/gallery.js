const gallery = document.querySelector('.gallery');
const slides = gallery.querySelectorAll('figure');
const thumbs = gallery.querySelectorAll('.thumbs button');

if (slides.length > 1) {
  const [previous, next] = gallery.querySelectorAll('.controls button');
  const counter = gallery.querySelector('.counter');
  let current = 0;

  function selectPhoto(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.hidden = i !== current;
      thumbs[i].setAttribute('aria-pressed', String(i === current));
    });
    counter.textContent = (current + 1) + ' / ' + slides.length;
  }

  previous.addEventListener('click', () => selectPhoto(current - 1));
  next.addEventListener('click', () => selectPhoto(current + 1));
  thumbs.forEach((thumb, i) => thumb.addEventListener('click', () => selectPhoto(i)));
  gallery.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') selectPhoto(current - 1);
    if (event.key === 'ArrowRight') selectPhoto(current + 1);
  });

  selectPhoto(0);
  gallery.querySelector('.controls').hidden = false;
  gallery.querySelector('.thumbs').hidden = false;
}
