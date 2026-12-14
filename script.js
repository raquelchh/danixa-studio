const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');

  menuButton.setAttribute('aria-expanded', String(open));
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});


// HEADER AO ROLAR

const header = document.querySelector('.header');

function updateHeader() {
  header.classList.toggle('scrolled', window.scrollY > 35);
}

window.addEventListener('scroll', updateHeader, { passive: true });

updateHeader();


// ANIMAÇÕES DE ENTRADA

const revealElements = document.querySelectorAll(
  '.reveal, .reveal-image'
);

if ('IntersectionObserver' in window) {

  const observer = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add('visible');

        observer.unobserve(entry.target);

      }

    });

  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -35px 0px'
  });

  revealElements.forEach(element => {
    observer.observe(element);
  });

} else {

  revealElements.forEach(element => {
    element.classList.add('visible');
  });

}


// EFEITO SUTIL NA FOTO PRINCIPAL

const heroMedia = document.querySelector('.hero-media');
const heroPhoto = document.querySelector('.hero-image-main img');

if (
  heroMedia &&
  heroPhoto &&
  window.matchMedia('(hover: hover) and (pointer: fine)').matches
) {

  heroMedia.addEventListener('mousemove', event => {

    const rect = heroMedia.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    heroPhoto.style.transform =
      `scale(1.04) translate(${x * -9}px, ${y * -9}px)`;

  });

  heroMedia.addEventListener('mouseleave', () => {
    heroPhoto.style.transform = '';
  });

}


// ANO AUTOMÁTICO

document.getElementById('year').textContent =
  new Date().getFullYear();


// FOTOS: IDENTIFICAR ARQUIVOS AUSENTES

document.querySelectorAll('img').forEach(img => {

  img.addEventListener('error', () => {

    img.classList.add('image-error');

    console.warn('No se encontró la imagen:', img.getAttribute('src'));

  });

});


