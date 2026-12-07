const isEscapeKey = (evt) => evt.key === 'Escape';

const toggleModal = (modalElement, isOpen) => {
  modalElement.classList.toggle('hidden', !isOpen);
  document.body.classList.toggle('modal-open', isOpen);
};

export { isEscapeKey, toggleModal };
