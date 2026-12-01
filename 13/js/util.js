const getRandomInteger = (minimum, maximum) => {
  const lower = Math.ceil(Math.min(minimum, maximum));
  const upper = Math.floor(Math.max(minimum, maximum));
  const result = Math.random() * (upper - lower + 1) + lower;
  return Math.floor(result);
};

const getRandomItem = (items) => items[getRandomInteger(0, items.length - 1)];

const isEscapeKey = (evt) => evt.key === 'Escape';

const toggleModal = (modalElement, isOpen) => {
  modalElement.classList.toggle('hidden', !isOpen);
  document.body.classList.toggle('modal-open', isOpen);
};

export { getRandomInteger, getRandomItem, isEscapeKey, toggleModal };
