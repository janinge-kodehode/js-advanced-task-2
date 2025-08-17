const box = document.getElementById('movableObject');

let posX = 900;

let posY = 100;

const posStep = 15;

document.addEventListener('keydown', (e) => {
  switch (e.key) {
    case 'ArrowUp':
      posY -= posStep;
      break;
    case 'ArrowDown':
      posY += posStep;
      break;
    case 'ArrowLeft':
      posX -= posStep;
      break;
    case 'ArrowRight':
      posX += posStep;
      break;
  }
  updatePos();
});

function updatePos() {
  box.style.left = posX + 'px';
  box.style.top = posY + 'px';
}
