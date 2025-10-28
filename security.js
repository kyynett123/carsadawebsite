const devtools = /devtool/i;
window.addEventListener('keydown', (e) => {
  if (e.keyCode === 123 || (e.ctrlKey && e.shiftKey && e.keyCode === 73)) {
    alert('this is an sensetive part of the website, please do not touch.');
    e.preventDefault();
  }
});