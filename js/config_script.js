const viewer = document.querySelector('#mk5');
const wheelLayer = document.querySelector('#wheel-layer');
const swatches = document.querySelectorAll('.color');
const wheelButtons = document.querySelectorAll('.wheel');

let currentPaintColor = null;

function applyPaintColor() {
  if (!currentPaintColor || !viewer.model) return;

  const paintMaterial = viewer.model.materials.find(m => m.name === 'Supra_body_paint') || viewer.model.materials[0];
  if (paintMaterial) {
    paintMaterial.pbrMetallicRoughness.setBaseColorFactor(currentPaintColor);
  }
}

viewer.addEventListener('load', () => {
  applyPaintColor();
});

swatches.forEach((btn) => {
  btn.addEventListener('click', () => {
    swatches.forEach(s => s.classList.remove('active'));
    btn.classList.add('active');

    currentPaintColor = btn.dataset.color;
    applyPaintColor();
  });
});

wheelButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    wheelButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    wheelLayer.src = btn.dataset.wheels;
  });
});
