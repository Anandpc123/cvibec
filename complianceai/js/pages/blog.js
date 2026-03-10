document.addEventListener('DOMContentLoaded', () => {
  const filterButtons = document.querySelectorAll('.blog-filters .badge');
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((other) => other.classList.remove('is-active'));
      btn.classList.add('is-active');
    });
  });
});
