const DECIMAL_PLACES = 1;

const effectToConfig = {
  none: {
    min: 0,
    max: 100,
    step: 1,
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

const imageElement = document.querySelector('.img-upload__preview img');
const effectsListElement = document.querySelector('.effects__list');
const sliderContainerElement = document.querySelector('.img-upload__effect-level');
const sliderElement = document.querySelector('.effect-level__slider');
const effectLevelElement = document.querySelector('.effect-level__value');

let currentEffect = DEFAULT_EFFECT;

const onSliderUpdate = () => {
  if (currentEffect === DEFAULT_EFFECT) {
    return;
  }

  const sliderValue = sliderElement.noUiSlider.get();
  imageElement.style.filter = `${currentEffect.style}(${sliderValue}${currentEffect.unit})`;
  effectLevelElement.value = sliderValue;
};

const updateSlider = () => {
  const isDefault = currentEffect === DEFAULT_EFFECT;
  sliderContainerElement.classList.toggle('hidden', isDefault);

  if (isDefault) {
    imageElement.style.filter = '';
    effectLevelElement.value = '';
    return;
  }

  sliderElement.noUiSlider.updateOptions({
    range: {
      min: currentEffect.min,
      max: currentEffect.max,
    },
    start: currentEffect.max,
    step: currentEffect.step,
  });
};

const onEffectsListChange = (evt) => {
  currentEffect = effectToConfig[evt.target.value];
  updateSlider();
};

const resetEffects = () => {
  currentEffect = DEFAULT_EFFECT;
  updateSlider();
};

const initEffects = () => {
  window.noUiSlider.create(sliderElement, {
    range: {
      min: DEFAULT_EFFECT.min,
      max: DEFAULT_EFFECT.max,
    },
    start: DEFAULT_EFFECT.max,
    step: DEFAULT_EFFECT.step,
    connect: 'lower',
    format: {
      to(value) {
        return Number(value.toFixed(DECIMAL_PLACES));
      },
      from(value) {
        return parseFloat(value);
      },
    },
  });

  sliderElement.noUiSlider.on('update', onSliderUpdate);
  resetEffects();
  effectsListElement.addEventListener('change', onEffectsListChange);
};

const destroyEffects = () => {
  resetEffects();
  sliderElement.noUiSlider.destroy();
  effectsListElement.removeEventListener('change', onEffectsListChange);
};

export { initEffects, destroyEffects };
