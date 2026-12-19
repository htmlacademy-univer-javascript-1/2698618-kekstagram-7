const DECIMAL_PLACES = 1;

const PERCENT_SLIDER_OPTIONS = {
  range: {
    min: 0,
    max: 100,
  },
  start: 100,
  step: 1,
};

const FRACTION_SLIDER_OPTIONS = {
  range: {
    min: 0,
    max: 1,
  },
  start: 1,
  step: 0.1,
};

const DEFAULT_EFFECT = {
  style: 'none',
  unit: '',
  sliderOptions: PERCENT_SLIDER_OPTIONS,
};

const effectToConfig = {
  none: DEFAULT_EFFECT,
  chrome: {
    style: 'grayscale',
    unit: '',
    sliderOptions: FRACTION_SLIDER_OPTIONS,
  },
  sepia: {
    style: 'sepia',
    unit: '',
    sliderOptions: FRACTION_SLIDER_OPTIONS,
  },
  marvin: {
    style: 'invert',
    unit: '%',
    sliderOptions: PERCENT_SLIDER_OPTIONS,
  },
  phobos: {
    style: 'blur',
    unit: 'px',
    sliderOptions: {
      range: {
        min: 0,
        max: 3,
      },
      start: 3,
      step: 0.1,
    },
  },
  heat: {
    style: 'brightness',
    unit: '',
    sliderOptions: {
      range: {
        min: 1,
        max: 3,
      },
      start: 3,
      step: 0.1,
    },
  },
};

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
    } else {
      sliderContainerElement.classList.remove('hidden');
    }

    sliderElement.noUiSlider.updateOptions(currentEffect.sliderOptions);
  };

  const onEffectsListChange = (evt) => {
    currentEffect = effectToConfig[evt.target.value];
    updateSlider();
  };

  const init = () => {
    currentEffect = DEFAULT_EFFECT;
    window.noUiSlider.create(sliderElement, {
      ...DEFAULT_EFFECT.sliderOptions,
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
