const body = document.body;
const header = document.querySelector('[data-header]');
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');

document.querySelectorAll('[data-year]').forEach((node) => {
  node.textContent = new Date().getFullYear();
});

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const open = !body.classList.contains('menu-open');
    body.classList.toggle('menu-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
  });

  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      body.classList.remove('menu-open');
      menuButton.setAttribute('aria-expanded', 'false');
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      body.classList.remove('menu-open');
      menuButton.setAttribute('aria-expanded', 'false');
    }
  });
}

if (header && !header.classList.contains('solid')) {
  const updateHeader = () => header.classList.toggle('scrolled', window.scrollY > 80);
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });
}

const contactDisclosure = document.querySelector('#contact .contact-disclosure');
const revealContactFromHash = () => {
  if (contactDisclosure && window.location.hash === '#contact') contactDisclosure.open = true;
};
revealContactFromHash();
window.addEventListener('hashchange', revealContactFromHash);

const dialog = document.querySelector('[data-lightbox-dialog]');
if (dialog) {
  const dialogImage = dialog.querySelector('img');
  const dialogCaption = dialog.querySelector('p');
  const closeButton = dialog.querySelector('.lightbox-close');

  document.querySelectorAll('[data-lightbox]').forEach((button) => {
    button.addEventListener('click', () => {
      dialogImage.src = button.dataset.lightbox;
      dialogImage.alt = button.querySelector('img')?.alt || '';
      dialogCaption.textContent = button.dataset.caption || '';
      dialog.showModal();
    });
  });

  closeButton?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
}
