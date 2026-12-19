import { isEscapeKey, toggleModal } from './util.js';
import { createScale } from './scale.js';
import { createEffects } from './effect.js';
import { showSuccessMessage, showErrorMessage } from './message.js';
import { sendData, isAbortError } from './api.js';

const MAX_HASHTAG_COUNT = 5;
const MAX_HASHTAG_LENGTH = 20;
const MAX_COMMENT_LENGTH = 140;
const HASHTAG_PATTERN = /^#[a-zа-яё0-9]+$/i;

const ErrorText = {
  INVALID_COUNT: `Максимум ${MAX_HASHTAG_COUNT} хэш-тегов`,
  NOT_UNIQUE: 'Хэш-теги не должны повторяться',
  INVALID_PATTERN: 'Неправильный хэш-тег',
  INVALID_COMMENT_LENGTH: `Длина комментария не может составлять больше ${MAX_COMMENT_LENGTH} символов`,
};

const SubmitButtonText = {
  IDLE: 'Опубликовать',
  SENDING: 'Публикую...',
};

const formElement = document.querySelector('.img-upload__form');
const overlayElement = formElement.querySelector('.img-upload__overlay');
const uploadStartElement = formElement.querySelector('.img-upload__start');
const cancelButtonElement = formElement.querySelector('.img-upload__cancel');
const fileFieldElement = formElement.querySelector('.img-upload__input');
const previewImageElement = formElement.querySelector('.img-upload__preview img');
const effectPreviewElements = formElement.querySelectorAll('.effects__preview');
const hashtagFieldElement = formElement.querySelector('.text__hashtags');
const commentFieldElement = formElement.querySelector('.text__description');
const submitButtonElement = formElement.querySelector('.img-upload__submit');

const defaultPreviewSrc = previewImageElement.src;
const scale = createScale(previewImageElement);
const effects = createEffects(previewImageElement);

const pristine = new window.Pristine(formElement, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__field-wrapper--error',
}, false);

let abortController = null;
let hashtagError = '';

const getHashtagError = (value) => {
  const trimmedValue = value.trim();
  if (!trimmedValue) {
    return '';
  }

  const tags = trimmedValue.toLowerCase().split(' ');
  const uniqueTags = new Set();
  let tagCount = 0;
  let firstError = '';

  for (const tag of tags) {
    if (!tag) {
      continue;
    }

    tagCount += 1;
    if (tagCount > MAX_HASHTAG_COUNT) {
      return ErrorText.INVALID_COUNT;
    }

    if (firstError) {
      continue;
    }

    if (tag.length > MAX_HASHTAG_LENGTH || !HASHTAG_PATTERN.test(tag)) {
      firstError = ErrorText.INVALID_PATTERN;
    } else if (uniqueTags.has(tag)) {
      firstError = ErrorText.NOT_UNIQUE;
    } else {
      uniqueTags.add(tag);
    }
  }

  return firstError;
};

const validateHashtags = (value) => {
  hashtagError = getHashtagError(value);
  return !hashtagError;
};

const getHashtagErrorMessage = () => hashtagError;

const isValidComment = (value) => value.length <= MAX_COMMENT_LENGTH;

const isTextFieldFocused = () =>
  document.activeElement === hashtagFieldElement ||
  document.activeElement === commentFieldElement;

const setEffectPreviews = (imageSrc = '') => {
  const backgroundImage = imageSrc ? `url("${imageSrc}")` : '';

  effectPreviewElements.forEach((effectPreviewElement) => {
    effectPreviewElement.style.backgroundImage = backgroundImage;
  });
};

const resetPreview = () => {
  const imageSrc = previewImageElement.src;
  previewImageElement.src = defaultPreviewSrc;
  URL.revokeObjectURL(imageSrc);
};

const toggleSubmitButton = (isDisabled) => {
  submitButtonElement.disabled = isDisabled;
  submitButtonElement.textContent = isDisabled
    ? SubmitButtonText.SENDING
    : SubmitButtonText.IDLE;
};

const onFieldInput = (evt) => {
  pristine.validate(evt.target);
};

const onErrorMessageClose = () => {
  document.addEventListener('keydown', onDocumentKeydown);
  submitButtonElement.focus();
};

const hideModal = () => {
  if (abortController) {
    abortController.abort();
    abortController = null;
  }

  hashtagError = '';
  toggleSubmitButton(false);
  formElement.reset();
  pristine.reset();
  scale.destroy();
  effects.destroy();
  setEffectPreviews();
  resetPreview();
  uploadStartElement.inert = false;
  toggleModal(overlayElement, false);
  document.removeEventListener('keydown', onDocumentKeydown);
  cancelButtonElement.removeEventListener('click', onCancelButtonClick);
  formElement.removeEventListener('submit', onFormSubmit);
  hashtagFieldElement.removeEventListener('input', onFieldInput);
  commentFieldElement.removeEventListener('input', onFieldInput);
};

function onFormSubmit(evt) {
  evt.preventDefault();

  if (!pristine.validate()) {
    return;
  }

  const controller = new AbortController();
  abortController = controller;
  toggleSubmitButton(true);

  sendData(new FormData(evt.target), controller.signal)
    .then(() => {
      if (abortController !== controller) {
        return;
      }
      abortController = null;
      hideModal();
      showSuccessMessage();
    })
    .catch((err) => {
      if (isAbortError(err) || abortController !== controller) {
        return;
      }
      abortController = null;
      toggleSubmitButton(false);
      document.removeEventListener('keydown', onDocumentKeydown);
      showErrorMessage(onErrorMessageClose);
    });
}

const showModal = () => {
  if (!overlayElement.classList.contains('hidden')) {
    return;
  }

  setEffectPreviews(previewImageElement.src);
  toggleModal(overlayElement, true);
  scale.init();
  effects.init();
  cancelButtonElement.focus();
  document.addEventListener('keydown', onDocumentKeydown);
  cancelButtonElement.addEventListener('click', onCancelButtonClick);
  formElement.addEventListener('submit', onFormSubmit);
  hashtagFieldElement.addEventListener('input', onFieldInput);
  commentFieldElement.addEventListener('input', onFieldInput);
};

function onDocumentKeydown(evt) {
  if (isEscapeKey(evt) && !isTextFieldFocused()) {
    evt.preventDefault();
    hideModal();
  }
}

function onCancelButtonClick(evt) {
  evt.preventDefault();
  hideModal();
}

const onFileInputChange = () => {
  if (document.body.classList.contains('modal-open')) {
    fileFieldElement.value = '';
    return;
  }

  const [file] = fileFieldElement.files;
  if (!file) {
    return;
  }

  document.body.classList.add('modal-open');
  uploadStartElement.inert = true;
  previewImageElement.src = URL.createObjectURL(file);

  previewImageElement.decode().then(showModal, () => {
    resetPreview();
    fileFieldElement.value = '';
    uploadStartElement.inert = false;
    document.body.classList.remove('modal-open');
  });
};

pristine.addValidator(
  hashtagFieldElement,
  validateHashtags,
  getHashtagErrorMessage
);

pristine.addValidator(
  commentFieldElement,
  isValidComment,
  ErrorText.INVALID_COMMENT_LENGTH
);

const initUploadForm = () => {
  fileFieldElement.addEventListener('change', onFileInputChange);
};

export { initUploadForm };
