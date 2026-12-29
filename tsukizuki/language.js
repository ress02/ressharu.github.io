const picker = document.querySelector('details.language-picker');

function closeOutside(event) {
  if (picker.open && !picker.contains(event.target)) picker.open = false;
}

document.addEventListener('click', closeOutside);
document.addEventListener('focusin', closeOutside);
document.addEventListener('keydown', event => {
  if (picker.open && event.key === 'Escape') {
    picker.open = false;
    picker.querySelector('summary').focus();
  }
});
window.addEventListener('pageshow', () => { picker.open = false; });
