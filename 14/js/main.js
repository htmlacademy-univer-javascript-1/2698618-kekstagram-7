import { getData, sendData } from './api.js';
import { renderGallery } from './gallery.js';
import { initUploadForm, hideModal } from './form.js';
import { showAlert, showSuccessMessage, showErrorMessage } from './message.js';

const onFormSubmit = (data) => sendData(data)
  .then(() => {
    hideModal();
    showSuccessMessage();
  })
  .catch(() => {
    showErrorMessage();
  });

initUploadForm(onFormSubmit);

getData()
  .then((pictures) => {
    renderGallery(pictures);
  })
  .catch((err) => {
    showAlert(err.message);
  });
