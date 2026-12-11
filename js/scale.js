const SCALE_STEP = 25;
const MIN_SCALE = 25;
const MAX_SCALE = 100;
const DEFAULT_SCALE = 100;
const PERCENT_DIVISOR = 100;
const SCALE_RADIX = 10;

const smallerButtonElement = document.querySelector('.scale__control--smaller');
const biggerButtonElement = document.querySelector('.scale__control--bigger');
const scaleInputElement = document.querySelector('.scale__control--value');

const createScale = (imageElement) => {
  const applyScale = (value) => {
    imageElement.style.transform = `scale(${value / PERCENT_DIVISOR})`;
    scaleInputElement.value = `${value}%`;
  };

  const changeScale = (delta) => {
    const currentScale = parseInt(scaleInputElement.value, SCALE_RADIX);
    const nextScale = Math.min(Math.max(currentScale + delta, MIN_SCALE), MAX_SCALE);
    if (nextScale !== currentScale) {
      applyScale(nextScale);
    }
  };

  const onSmallerButtonClick = () => {
    changeScale(-SCALE_STEP);
  };

  const onBiggerButtonClick = () => {
    changeScale(SCALE_STEP);
  };

  const reset = () => {
    applyScale(DEFAULT_SCALE);
  };

  const init = () => {
    reset();
    smallerButtonElement.addEventListener('click', onSmallerButtonClick);
    biggerButtonElement.addEventListener('click', onBiggerButtonClick);
  };

  const destroy = () => {
    reset();
    smallerButtonElement.removeEventListener('click', onSmallerButtonClick);
    biggerButtonElement.removeEventListener('click', onBiggerButtonClick);
  };

  return { init, destroy };
};

export { createScale };
