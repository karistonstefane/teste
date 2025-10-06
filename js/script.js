// Inicialização do Slider Flickity
const carousel = document.querySelector('.main-carousel');
if (carousel) {
  const flkty = new Flickity(carousel, {
    cellAlign: 'left',
    contain: true,
    prevNextButtons: true,
    pageDots: true,
    wrapAround: true,
    autoPlay: 5000
  });
}


// Menu Hamburger para Mobile
const hamburgerButton = document.querySelector('[data-js="hamburger"]');
const navigation = document.querySelector('[data-js="nav"]');

if (hamburgerButton && navigation) {
  const toggleMenu = () => {
    hamburgerButton.classList.toggle('active');
    navigation.classList.toggle('active');
    
    // Trava o scroll do body quando o menu está aberto
    document.body.style.overflow = navigation.classList.contains('active') ? 'hidden' : '';
  };

  hamburgerButton.addEventListener('click', toggleMenu);
}
