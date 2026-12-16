import { isEscapeKey, toggleModal } from './util.js';

const COMMENTS_PER_PORTION = 5;
const COMMENT_TEMPLATE = '<img class="social__picture" src="" alt="" width="35" height="35"><p class="social__text"></p>';

const filtersElement = document.querySelector('.img-filters');
const picturesElement = document.querySelector('.pictures');
const footerElement = document.querySelector('.page-footer');
const bigPictureElement = document.querySelector('.big-picture');
const closePictureButtonElement = bigPictureElement.querySelector('.big-picture__cancel');
const bigPictureImgElement = bigPictureElement.querySelector('.big-picture__img img');
const likesCountElement = bigPictureElement.querySelector('.likes-count');
const socialCaptionElement = bigPictureElement.querySelector('.social__caption');
const commentListElement = bigPictureElement.querySelector('.social__comments');
const shownCommentsCountElement = bigPictureElement.querySelector('.social__comment-shown-count');
const totalCommentsCountElement = bigPictureElement.querySelector('.comments-count');
const commentsLoaderElement = bigPictureElement.querySelector('.comments-loader');

let comments = [];

const toggleBackgroundInert = (isInert) => {
  filtersElement.inert = isInert;
  picturesElement.inert = isInert;
  footerElement.inert = isInert;
};

const createComment = ({ avatar, name, message }) => {
  const commentElement = document.createElement('li');
  commentElement.classList.add('social__comment');
  commentElement.innerHTML = COMMENT_TEMPLATE;

  const commentImgElement = commentElement.querySelector('.social__picture');
  commentImgElement.src = avatar;
  commentImgElement.alt = name;
  commentElement.querySelector('.social__text').textContent = message;

  return commentElement;
};

const renderComments = () => {
  const shownCommentsCount = commentListElement.children.length;
  const nextShownCount = Math.min(shownCommentsCount + COMMENTS_PER_PORTION, comments.length);
  const fragment = document.createDocumentFragment();

  comments.slice(shownCommentsCount, nextShownCount).forEach((comment) => {
    fragment.append(createComment(comment));
  });

  commentListElement.append(fragment);
  shownCommentsCountElement.textContent = nextShownCount;

  const hasMoreComments = nextShownCount < comments.length;
  commentsLoaderElement.classList.toggle('hidden', !hasMoreComments);

  if (!hasMoreComments) {
    commentsLoaderElement.removeEventListener('click', onCommentsLoaderClick);
  }
};

function onCommentsLoaderClick() {
  renderComments();
}

const renderPictureDetails = ({ url, likes, description }) => {
  bigPictureImgElement.src = url;
  bigPictureImgElement.alt = description;
  likesCountElement.textContent = likes;
  socialCaptionElement.textContent = description;
};

const closeBigPicture = () => {
  comments = [];
  toggleBackgroundInert(false);
  toggleModal(bigPictureElement, false);
  document.removeEventListener('keydown', onDocumentKeydown);
  closePictureButtonElement.removeEventListener('click', onClosePictureButtonClick);
  commentsLoaderElement.removeEventListener('click', onCommentsLoaderClick);
};

function onDocumentKeydown(evt) {
  if (isEscapeKey(evt)) {
    evt.preventDefault();
    closeBigPicture();
  }
}

function onClosePictureButtonClick() {
  closeBigPicture();
}

const showBigPicture = (picture) => {
  toggleBackgroundInert(true);
  toggleModal(bigPictureElement, true);
  closePictureButtonElement.focus();

  document.addEventListener('keydown', onDocumentKeydown);
  closePictureButtonElement.addEventListener('click', onClosePictureButtonClick);

  renderPictureDetails(picture);
  comments = picture.comments;
  totalCommentsCountElement.textContent = comments.length;
  commentListElement.innerHTML = '';
  renderComments();

  if (comments.length > COMMENTS_PER_PORTION) {
    commentsLoaderElement.addEventListener('click', onCommentsLoaderClick);
  }
};

export { showBigPicture };
