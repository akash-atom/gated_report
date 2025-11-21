const STORAGE_KEY = 'gated_form_submitted';

const toggleSections = showContent => {
  const formWrapper = document.getElementById('form_wrapper');
  const gatedBlock = document.getElementById('gated_block');

  if (formWrapper) {
    formWrapper.style.display = showContent ? 'none' : 'block';
  }

  if (gatedBlock) {
    gatedBlock.style.display = showContent ? 'block' : 'none';
  }
};

window.addEventListener('DOMContentLoaded', () => {
  const hasAccess = localStorage.getItem(STORAGE_KEY) === 'true';
  toggleSections(hasAccess);
});

window.addEventListener('message', event => {
  const data = event.data;
  if (data?.type !== 'hsFormCallback' || data.eventName !== 'onFormSubmit') return;

  console.log('Form submitted:', data.id);
  localStorage.setItem(STORAGE_KEY, 'true');
  toggleSections(true);
});