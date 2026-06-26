const track = document.querySelector('.track');
const slides = document.querySelectorAll('.slide');
const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');

let index = 0;

function cambiarSlide() {
  track.style.transform = `translateX(-${index * 100}%)`;
}

btnNext.addEventListener('click', () => {
  index = (index + 1) % slides.length;
  cambiarSlide();
});

btnPrev.addEventListener('click', () => {
  index = (index - 1 + slides.length) % slides.length;
  cambiarSlide();
});

// Auto-play cada 4 segundos
setInterval(() => {
  index = (index + 1) % slides.length;
  cambiarSlide();
}, 4000);setInterval(siguienteSlide, 5000);
