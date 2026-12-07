const SCALE_STEP = 25;
const MIN_SCALE = 25;
const MAX_SCALE = 100;
const DEFAULT_SCALE = 100;
const PERCENT_DIVISOR = 100;

const smallerButtonElement = document.querySelector('.scale__control--smaller');
const biggerButtonElement = document.querySelector('.scale__control--bigger');
const scaleInputElement = document.querySelector('.scale__control--value');
const imageElement = document.querySelector('.img-upload__preview img');

let currentScale = DEFAULT_SCALE;

const applyScale = (value) => {
  currentScale = value;
  imageElement.style.transform = `scale(${value / PERCENT_DIVISOR})`;
  scaleInputElement.value = `${value}%`;
};

const onSmallerButtonClick = () => {
  const nextScale = Math.max(currentScale - SCALE_STEP, MIN_SCALE);
  if (nextScale !== currentScale) {
    applyScale(nextScale);
  }
};

const onBiggerButtonClick = () => {
  const nextScale = Math.min(currentScale + SCALE_STEP, MAX_SCALE);
  if (nextScale !== currentScale) {
    applyScale(nextScale);
  }
};

const resetScale = () => {
  applyScale(DEFAULT_SCALE);
};

const initScale = () => {
  resetScale();
  smallerButtonElement.addEventListener('click', onSmallerButtonClick);
  biggerButtonElement.addEventListener('click', onBiggerButtonClick);
};

const destroyScale = () => {
  resetScale();
  smallerButtonElement.removeEventListener('click', onSmallerButtonClick);
  biggerButtonElement.removeEventListener('click', onBiggerButtonClick);
};

export { initScale, destroyScale };
