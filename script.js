const container = document.querySelector('#container');
const resizeBtn = document.querySelector('#resize-btn');

const DEFAULT_SIZE = 16;
const MAX_SIZE = 100;

function createGrid(size) {
  container.innerHTML = ''; // remove the old grid

  const basis = `${100 / size}%`;
  for (let i = 0; i < size * size; i++) {
    const square = document.createElement('div');
    square.classList.add('square');
    square.style.flexBasis = basis;
    container.appendChild(square);
  }
}

function randomColor() {
  const channel = () => Math.floor(Math.random() * 256);
  return `rgb(${channel()}, ${channel()}, ${channel()})`;
}

// One listener on the container handles every square (event delegation).
container.addEventListener('mouseover', (e) => {
  const square = e.target;
  if (!square.classList.contains('square')) return;

  // First visit: give the square a random color.
  if (!square.dataset.darkness) {
    square.style.backgroundColor = randomColor();
    square.dataset.darkness = 0;
  }

  // Each later visit darkens it by another 10%, reaching black after 10 passes.
  const darkness = Math.min(Number(square.dataset.darkness) + 1, 10);
  square.dataset.darkness = darkness;
  square.style.filter = `brightness(${1 - darkness / 10})`;
});

resizeBtn.addEventListener('click', () => {
  const input = prompt(`Squares per side (1-${MAX_SIZE}):`, DEFAULT_SIZE);
  if (input === null) return; // user cancelled

  const size = parseInt(input, 10);
  if (Number.isNaN(size) || size < 1 || size > MAX_SIZE) {
    alert(`Please enter a whole number from 1 to ${MAX_SIZE}.`);
    return;
  }
  createGrid(size);
});

createGrid(DEFAULT_SIZE);
