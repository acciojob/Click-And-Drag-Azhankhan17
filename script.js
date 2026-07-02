// Your code here.
const slider = document.querySelector('.items');
let isDown = false;
let startX;
let scrollLeft;

slider.addEventListener('mousedown', (e) => {
  isDown = true;
  slider.classList.add('active');
  // Record where the drag started, relative to the slider
  startX = e.pageX - slider.offsetLeft;
  // Record the scroll position at the moment of click
  scrollLeft = slider.scrollLeft;
});

slider.addEventListener('mouseleave', () => {
  isDown = false;
  slider.classList.remove('active');
});

slider.addEventListener('mouseup', () => {
  isDown = false;
  slider.classList.remove('active');
});

slider.addEventListener('mousemove', (e) => {
  if (!isDown) return;          // only drag while mouse is held down
  e.preventDefault();           // stop text selection / native drag
  const x = e.pageX - slider.offsetLeft;
  const walk = (x - startX) * 3;        // multiplier = faster, snappier drag
  slider.scrollLeft = scrollLeft - walk;
});