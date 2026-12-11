import { debounce } from './util.js';

const RANDOM_PICTURES_COUNT = 10;
const RERENDER_DELAY = 500;
const ACTIVE_BUTTON_CLASS = 'img-filters__button--active';
const INACTIVE_FILTERS_CLASS = 'img-filters--inactive';

const Filter = {
  DEFAULT: 'filter-default',
  RANDOM: 'filter-random',
  DISCUSSED: 'filter-discussed',
};

const filtersElement = document.querySelector('.img-filters');
const filtersFormElement = filtersElement.querySelector('.img-filters__form');

let defaultPictures = [];
let discussedPictures = [];
let currentFilter = Filter.DEFAULT;
let activeButtonElement = filtersFormElement.querySelector(`.${ACTIVE_BUTTON_CLASS}`);

const compareByCommentsCount = (pictureA, pictureB) =>
  pictureB.comments.length - pictureA.comments.length;

const getRandomPictures = () => {
  const shuffledPictures = defaultPictures.slice();
  const count = Math.min(RANDOM_PICTURES_COUNT, shuffledPictures.length);

  for (let i = 0; i < count; i += 1) {
    const randomIndex = i + Math.floor(Math.random() * (shuffledPictures.length - i));
    const currentPicture = shuffledPictures[i];
    shuffledPictures[i] = shuffledPictures[randomIndex];
    shuffledPictures[randomIndex] = currentPicture;
  }

  return shuffledPictures.slice(0, count);
};

const getFilteredPictures = () => {
  switch (currentFilter) {
    case Filter.RANDOM:
      return getRandomPictures();
    case Filter.DISCUSSED:
      return discussedPictures;
    default:
      return defaultPictures;
  }
};

const initFilters = (loadedPictures, cb) => {
  defaultPictures = loadedPictures.slice();
  discussedPictures = defaultPictures.slice().sort(compareByCommentsCount);
  filtersElement.classList.remove(INACTIVE_FILTERS_CLASS);

  const debouncedRender = debounce(() => {
    cb(getFilteredPictures());
  }, RERENDER_DELAY);

  const onFiltersFormClick = (evt) => {
    const clickedButtonElement = evt.target.closest('.img-filters__button');
    if (!clickedButtonElement || clickedButtonElement === activeButtonElement) {
      return;
    }

    activeButtonElement.classList.remove(ACTIVE_BUTTON_CLASS);
    clickedButtonElement.classList.add(ACTIVE_BUTTON_CLASS);
    activeButtonElement = clickedButtonElement;
    currentFilter = clickedButtonElement.id;

    debouncedRender();
  };

  filtersFormElement.addEventListener('click', onFiltersFormClick);
};

export { initFilters };
