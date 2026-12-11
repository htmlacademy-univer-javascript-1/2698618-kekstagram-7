const DECIMAL_PLACES = 1;

const effectToConfig = {
  none: {
    style: 'none',
    min: 0,
    max: 100,
    step: 1,
    unit: '',
  },
  chrome: {
    style: 'grayscale',
    min: 0,
    max: 1,
    step: 0.1,
    unit: '',
  },
  sepia: {
    style: 'sepia',
    min: 0,
    max: 1,
    step: 0.1,
    unit: '',
  },
  marvin: {
    style: 'invert',
    min: 0,
    max: 100,
    step: 1,
    unit: '%',
  },
  phobos: {
    style: 'blur',
    min: 0,
    max: 3,
    step: 0.1,
    unit: 'px',
  },
  heat: {
    style: 'brightness',
    min: 1,
    max: 3,
    step: 0.1,
    unit: '',
  },
};

const DEFAULT_EFFECT = effectToConfig.none;

const sliderFormat = {
  to(value) {
    return Number(value.toFixed(DECIMAL_PLACES));
  },
  from(value) {
    return Number(value);
  },
};

const effectsListElement = document.querySelector('.effects__list');
const sliderContainerElement = document.querySelector('.img-upload__effect-level');
const sliderElement = document.querySelector('.effect-level__slider');
const effectLevelElement = document.querySelector('.effect-level__value');

const getSliderOptions = ({ min, max, step }) => ({
  range: {
    min,
    max,
  },
  start: max,
  step,
});

const createEffects = (imageElement) => {
  let currentEffect = DEFAULT_EFFECT;

  const resetEffect = () => {
    sliderContainerElement.classList.add('hidden');
    imageElement.style.filter = '';
    effectLevelElement.value = '';
  };

  const onSliderUpdate = () => {
    if (currentEffect === DEFAULT_EFFECT) {
      return;
    }

    const sliderValue = sliderElement.noUiSlider.get();
    imageElement.style.filter = `${currentEffect.style}(${sliderValue}${currentEffect.unit})`;
    effectLevelElement.value = sliderValue;
  };

  const updateSlider = () => {
    if (currentEffect === DEFAULT_EFFECT) {
      resetEffect();
      sliderElement.noUiSlider.updateOptions(getSliderOptions(DEFAULT_EFFECT));
      return;
    }

    sliderContainerElement.classList.remove('hidden');
    sliderElement.noUiSlider.updateOptions(getSliderOptions(currentEffect));
  };

  const onEffectsListChange = (evt) => {
    currentEffect = effectToConfig[evt.target.value];
    updateSlider();
  };

  const init = () => {
    currentEffect = DEFAULT_EFFECT;
    window.noUiSlider.create(sliderElement, {
      ...getSliderOptions(DEFAULT_EFFECT),
      connect: 'lower',
      format: sliderFormat,
    });

    sliderElement.noUiSlider.on('update', onSliderUpdate);
    resetEffect();
    effectsListElement.addEventListener('change', onEffectsListChange);
  };

  const destroy = () => {
    currentEffect = DEFAULT_EFFECT;
    resetEffect();
    sliderElement.noUiSlider.destroy();
    effectsListElement.removeEventListener('change', onEffectsListChange);
  };

  return { init, destroy };
};

export { createEffects };
