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
  const controller = new AbortController();
  const listenerOptions = { signal: controller.signal };

  const closeMessage = () => {
    controller.abort();
    messageElement.remove();
    toggleBackgroundInert(false);

    if (onClose) {
      onClose();
    }
  };

  const onDocumentKeydown = (evt) => {
    if (isEscapeKey(evt)) {
      evt.preventDefault();
      closeMessage();
    }
  };

  const onMessageClick = (evt) => {
    if (evt.target === messageElement) {
      closeMessage();
    }
  };

  const onCloseButtonClick = () => {
    closeMessage();
  };

  toggleBackgroundInert(true);
  document.body.append(messageElement);
  closeButtonElement.focus();
  document.addEventListener('keydown', onDocumentKeydown, listenerOptions);
  messageElement.addEventListener('click', onMessageClick, listenerOptions);
  closeButtonElement.addEventListener('click', onCloseButtonClick, listenerOptions);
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
