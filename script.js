const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
menuButton.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
}));
document.getElementById('year').textContent = new Date().getFullYear();

// Click a hardware image to view it full size
const lightbox = document.getElementById('lightbox');
if (lightbox) {
  const lbImg = lightbox.querySelector('img');
  const lbText = lightbox.querySelector('p');
  document.querySelectorAll('.hardware-gallery img').forEach(img => img.addEventListener('click', () => {
    lbImg.src = img.src; lbImg.alt = img.alt;
    const cap = img.closest('figure').querySelector('figcaption strong');
    lbText.textContent = cap ? cap.textContent : img.alt;
    lightbox.hidden = false; document.body.style.overflow = 'hidden';
  }));
  const close = () => { lightbox.hidden = true; document.body.style.overflow = ''; };
  lightbox.addEventListener('click', close);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !lightbox.hidden) close(); });
}
