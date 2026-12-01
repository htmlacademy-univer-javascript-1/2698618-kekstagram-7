import { generatePictures } from './data.js';
import { renderGallery } from './gallery.js';
import { initUploadForm } from './form.js';

const PICTURE_COUNT = 25;
const pictures = generatePictures(PICTURE_COUNT);

renderGallery(pictures);
initUploadForm();
