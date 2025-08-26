(function () {
    // Espera a que DOM esté listo
    document.addEventListener('DOMContentLoaded', function () {
      const navbar = document.getElementById('navbar');
      if (!navbar) {
        console.warn('Navbar no encontrado: asegúrate que exista un elemento con id="navbar".');
        return;
      }

      let scrolled = false;
      const threshold = 50; // px para activar el estado scrolled

      function onScroll() {
        const y = window.scrollY || window.pageYOffset;
        if (y > threshold) {
          if (!scrolled) {
            scrolled = true;
            navbar.classList.add('navbar-scrolled');
            // console.log('navbar-scrolled added'); // descomenta para debug
          }
        } else {
          if (scrolled) {
            scrolled = false;
            navbar.classList.remove('navbar-scrolled');
            // console.log('navbar-scrolled removed'); // descomenta para debug
          }
        }
      }

      // Estado inicial (por si la página se carga con scroll)
      onScroll();

      // Listener con passive para performance
      window.addEventListener('scroll', onScroll, { passive: true });
    });
  })();