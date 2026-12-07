import { isEscapeKey, toggleModal } from './util.js';

const COMMENTS_PER_PORTION = 5;
const COMMENT_TEMPLATE = '<img class="social__picture" src="" alt="" width="35" height="35"><p class="social__text"></p>';

const bigPictureElement = document.querySelector('.big-picture');
const closePictureButtonElement = bigPictureElement.querySelector('.big-picture__cancel');
const bigPictureImgElement = bigPictureElement.querySelector('.big-picture__img img');
const likesCountElement = bigPictureElement.querySelector('.likes-count');
const socialCaptionElement = bigPictureElement.querySelector('.social__caption');
const commentListElement = bigPictureElement.querySelector('.social__comments');
const shownCommentsCountElement = bigPictureElement.querySelector('.social__comment-shown-count');
const totalCommentsCountElement = bigPictureElement.querySelector('.comments-count');
const commentsLoaderElement = bigPictureElement.querySelector('.comments-loader');

let shownCommentsCount = 0;
let comments = [];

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
  const nextComments = comments.slice(shownCommentsCount, shownCommentsCount + COMMENTS_PER_PORTION);
  shownCommentsCount += nextComments.length;

  const fragment = document.createDocumentFragment();
  nextComments.forEach((comment) => {
    const commentElement = createComment(comment);
    fragment.append(commentElement);
  });

  commentListElement.append(fragment);
  shownCommentsCountElement.textContent = shownCommentsCount;
  commentsLoaderElement.classList.toggle('hidden', shownCommentsCount >= comments.length);
};

const onCommentsLoaderClick = () => {
  renderComments();
};

const renderPictureDetails = ({ url, likes, description }) => {
  bigPictureImgElement.src = url;
  bigPictureImgElement.alt = description;
  likesCountElement.textContent = likes;
  socialCaptionElement.textContent = description;
};

const closeBigPicture = () => {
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
  toggleModal(bigPictureElement, true);

  document.addEventListener('keydown', onDocumentKeydown);
  closePictureButtonElement.addEventListener('click', onClosePictureButtonClick);
  commentsLoaderElement.addEventListener('click', onCommentsLoaderClick);

  renderPictureDetails(picture);
  comments = picture.comments;
  shownCommentsCount = 0;
  totalCommentsCountElement.textContent = comments.length;
  commentListElement.innerHTML = '';
  renderComments();
};

export { showBigPicture };
