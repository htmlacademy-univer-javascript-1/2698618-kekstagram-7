import { renderThumbnails } from './thumbnails.js';
import { showBigPicture } from './big-picture.js';
import { picturesElement } from './dom.js';

let currentPictures = [];

const onPicturesClick = (evt) => {
  const thumbnailElement = evt.target.closest('[data-picture-id]');
  if (!thumbnailElement) {
    return;
  }

  evt.preventDefault();

  if (document.body.classList.contains('modal-open')) {
    return;
  }

  const pictureId = Number(thumbnailElement.dataset.pictureId);
  const picture = currentPictures.find(({ id }) => id === pictureId);

  showBigPicture(picture);
};

picturesElement.addEventListener('click', onPicturesClick);

const renderGallery = (pictures) => {
  currentPictures = pictures;
  renderThumbnails(pictures, picturesElement);
};

export { renderGallery };
