const HEADER_SELECTOR = '.site-header';

function setStickyHeader() {
  const header = document.querySelector(HEADER_SELECTOR);
  if (!header) return;
  header.classList.toggle('is-scrolled', window.scrollY > 80);
}

function setActiveNavLink() {
  const page = document.body.dataset.page || 'index';
  const pageToPath = {
    index: 'index.html',
    features: 'features.html',
    pricing: 'pricing.html',
    blog: 'blog.html',
    about: 'about.html',
  };

  const activePath = pageToPath[page];
  document.querySelectorAll('.site-nav__link').forEach((link) => {
    const isActive = link.getAttribute('href') === activePath;
    link.classList.toggle('is-active', isActive);
    if (isActive) link.setAttribute('aria-current', 'page');
  });
}

function setupMobileMenu() {
  const menu = document.querySelector('[data-mobile-menu]');
  const openBtn = document.querySelector('[data-mobile-menu-toggle]');
  const closeBtn = document.querySelector('[data-mobile-menu-close]');
  if (!menu || !openBtn || !closeBtn) return;

  const close = () => {
    menu.classList.remove('is-open');
    menu.setAttribute('aria-hidden', 'true');
    openBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  const open = () => {
    menu.classList.add('is-open');
    menu.setAttribute('aria-hidden', 'false');
    openBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  };

  openBtn.addEventListener('click', open);
  closeBtn.addEventListener('click', close);
  menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', close));
  window.addEventListener('resize', () => {
    if (window.innerWidth > 900) close();
  });
}

async function injectChrome() {
  const headerSlot = document.getElementById('site-header');
  const footerSlot = document.getElementById('site-footer');

  if (headerSlot) {
    const headerResponse = await fetch('components/header.html');
    headerSlot.innerHTML = await headerResponse.text();
  }

  if (footerSlot) {
    const footerResponse = await fetch('components/footer.html');
    footerSlot.innerHTML = await footerResponse.text();
    const year = footerSlot.querySelector('#footer-year');
    if (year) year.textContent = new Date().getFullYear();
  }

  setActiveNavLink();
  setupMobileMenu();
  setStickyHeader();
}

window.addEventListener('scroll', setStickyHeader);
document.addEventListener('DOMContentLoaded', injectChrome);
