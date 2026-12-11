import { isEscapeKey } from './util.js';

const ALERT_SHOW_TIME = 5000;

const mainElement = document.querySelector('main');
const footerElement = document.querySelector('.page-footer');
const successTemplateElement = document.querySelector('#success').content.querySelector('.success');
const errorTemplateElement = document.querySelector('#error').content.querySelector('.error');

const toggleBackgroundInert = (isInert) => {
  mainElement.inert = isInert;
  footerElement.inert = isInert;
};

const showMessage = (templateElement, buttonSelector, onClose = null) => {
  const messageElement = templateElement.cloneNode(true);
  const closeButtonElement = messageElement.querySelector(buttonSelector);

  const closeMessage = () => {
    messageElement.remove();
    toggleBackgroundInert(false);
    document.removeEventListener('keydown', onDocumentKeydown);
    messageElement.removeEventListener('click', onMessageClick);
    closeButtonElement.removeEventListener('click', onCloseButtonClick);

    if (onClose) {
      onClose();
    }
  };

  function onDocumentKeydown(evt) {
    if (isEscapeKey(evt)) {
      evt.preventDefault();
      closeMessage();
    }
  }

  function onMessageClick(evt) {
    if (evt.target === messageElement) {
      closeMessage();
    }
  }

  function onCloseButtonClick() {
    closeMessage();
  }

  toggleBackgroundInert(true);
  document.body.append(messageElement);
  closeButtonElement.focus();
  document.addEventListener('keydown', onDocumentKeydown);
  messageElement.addEventListener('click', onMessageClick);
  closeButtonElement.addEventListener('click', onCloseButtonClick);
};

const showSuccessMessage = () => {
  showMessage(successTemplateElement, '.success__button');
};

const showErrorMessage = (onClose = null) => {
  showMessage(errorTemplateElement, '.error__button', onClose);
};

const showAlert = (message) => {
  const alertElement = document.createElement('div');
  alertElement.classList.add('data-error');
  alertElement.textContent = message;

  document.body.append(alertElement);

  setTimeout(() => {
    alertElement.remove();
  }, ALERT_SHOW_TIME);
};

export { showSuccessMessage, showErrorMessage, showAlert };
