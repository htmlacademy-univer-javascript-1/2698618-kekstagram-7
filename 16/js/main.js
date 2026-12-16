import { getData } from './api.js';
import { renderGallery } from './gallery.js';
import { initUploadForm } from './form.js';
import { showAlert } from './message.js';
import { initFilters } from './filters.js';

initUploadForm();

getData()
  .then((pictures) => {
    renderGallery(pictures);
    initFilters(pictures, renderGallery);
  })
  .catch((err) => {
    showAlert(err.message);
  });
