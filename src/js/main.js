document.addEventListener('DOMContentLoaded', function () {
  // 1. Funcionalidade do Menu de Navegação Responsivo

  // Seleciona os elementos necessários
  const navbar = document.querySelector('.navbar');
  const navLinks = document.querySelector('.nav-links');
  // Usamos o ícone de busca e o 'X' como toggle para simplificar.
  // Na implementação HTML que fizemos, os ícones estão dentro de .nav-actions
  const menuToggleIcon = document.querySelector(
    '.nav-actions .fa-magnifying-glass'
  ); // Ícone que funciona como "abrir"
  const menuCloseIcon = document.querySelector('.nav-actions .fa-xmark'); // Ícone que funciona como "fechar"

  // Inicialmente esconde o ícone de fechar, pois o menu está fechado
  if (menuCloseIcon) {
    menuCloseIcon.style.display = 'none';
  }

  function toggleMenu() {
    if (navLinks && menuToggleIcon && menuCloseIcon) {
      // Alterna a classe 'active' para exibir/esconder o menu (estilizado via CSS)
      navLinks.classList.toggle('active');

      // Troca a visibilidade dos ícones
      const isMenuOpen = navLinks.classList.contains('active');
      menuToggleIcon.style.display = isMenuOpen ? 'none' : 'inline-block';
      menuCloseIcon.style.display = isMenuOpen ? 'inline-block' : 'none';

      // Adiciona uma classe para evitar scroll no body quando o menu está aberto (opcional)
      document.body.classList.toggle('menu-open', isMenuOpen);
    }
  }

  // Adiciona o listener de clique nos ícones
  if (menuToggleIcon) {
    menuToggleIcon.addEventListener('click', toggleMenu);
  }
  if (menuCloseIcon) {
    menuCloseIcon.addEventListener('click', toggleMenu);
  }

  // 2. Funcionalidade Básica do Carrossel de Depoimentos

  const testimonialsContainer = document.querySelector('.testimonial-grid');
  const prevButton = document.querySelector(
    '.testimonial-nav .fa-circle-arrow-left'
  );
  const nextButton = document.querySelector(
    '.testimonial-nav .fa-circle-arrow-right'
  );
  const testimonialCards = document.querySelectorAll('.testimonial-card');

  if (testimonialsContainer && testimonialCards.length > 0) {
    const cardWidth = testimonialCards[0].offsetWidth + 30; // Largura do card + gap (30px definido no CSS)
    let currentIndex = 0;

    function updateCarousel() {
      // Calcula o deslocamento horizontal
      const offset = -currentIndex * cardWidth;
      testimonialsContainer.style.transform = `translateX(${offset}px)`;

      // Ajusta o CSS para suportar o carrossel (garantindo que o grid se mova)
      testimonialsContainer.style.transition = 'transform 0.5s ease-in-out';
      testimonialsContainer.style.display = 'flex'; // Muda de grid para flex para a rolagem
      testimonialsContainer.style.overflow = 'hidden'; // Oculta o que transborda

      // Desabilita os botões nos extremos
      prevButton.style.opacity = currentIndex === 0 ? '0.5' : '1';
      nextButton.style.opacity =
        currentIndex >= testimonialCards.length - 1 ? '0.5' : '1';
    }

    // Listener para o botão ANTERIOR
    if (prevButton) {
      prevButton.addEventListener('click', () => {
        if (currentIndex > 0) {
          currentIndex--;
          updateCarousel();
        }
      });
    }

    // Listener para o botão PRÓXIMO
    if (nextButton) {
      nextButton.addEventListener('click', () => {
        // A navegação deve parar antes do último card
        if (currentIndex < testimonialCards.length - 1) {
          currentIndex++;
          updateCarousel();
        }
      });
    }

    // Inicializa o carrossel (chame a função assim que o DOM carregar)
    updateCarousel();
  }
});
