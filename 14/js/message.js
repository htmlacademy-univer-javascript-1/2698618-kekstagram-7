import { isEscapeKey } from './util.js';

const ALERT_SHOW_TIME = 5000;
const MESSAGE_Z_INDEX = '100';

const successTemplateElement = document.querySelector('#success').content.querySelector('.success');
const errorTemplateElement = document.querySelector('#error').content.querySelector('.error');

let activeMessageElement = null;
let activeCloseButtonElement = null;

const isMessageOpen = () => Boolean(activeMessageElement);

const closeMessage = () => {
  activeMessageElement.remove();
  document.removeEventListener('keydown', onDocumentKeydown);
  activeMessageElement.removeEventListener('click', onOverlayClick);
  activeCloseButtonElement.removeEventListener('click', onCloseButtonClick);
  activeMessageElement = null;
  activeCloseButtonElement = null;
};

function onDocumentKeydown(evt) {
  if (isEscapeKey(evt)) {
    evt.preventDefault();
    closeMessage();
  }
}

function onOverlayClick(evt) {
  if (evt.target === activeMessageElement) {
    closeMessage();
  }
}

function onCloseButtonClick() {
  closeMessage();
}

const showMessage = (templateElement, buttonSelector) => {
  activeMessageElement = templateElement.cloneNode(true);
  activeMessageElement.style.zIndex = MESSAGE_Z_INDEX;
  activeCloseButtonElement = activeMessageElement.querySelector(buttonSelector);

  document.body.append(activeMessageElement);
  document.addEventListener('keydown', onDocumentKeydown);
  activeMessageElement.addEventListener('click', onOverlayClick);
  activeCloseButtonElement.addEventListener('click', onCloseButtonClick);
};

const showSuccessMessage = () => {
  showMessage(successTemplateElement, '.success__button');
};

const showErrorMessage = () => {
  showMessage(errorTemplateElement, '.error__button');
};

const showAlert = (message) => {
  const alertElement = document.createElement('div');
  alertElement.style.zIndex = MESSAGE_Z_INDEX;
  alertElement.style.position = 'fixed';
  alertElement.style.left = '0';
  alertElement.style.top = '0';
  alertElement.style.right = '0';
  alertElement.style.padding = '10px 3px';
  alertElement.style.fontSize = '30px';
  alertElement.style.textAlign = 'center';
  alertElement.style.backgroundColor = 'red';
  alertElement.textContent = message;

  document.body.append(alertElement);

  setTimeout(() => {
    alertElement.remove();
  }, ALERT_SHOW_TIME);
};

export { isMessageOpen, showSuccessMessage, showErrorMessage, showAlert };
