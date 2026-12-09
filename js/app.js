document.addEventListener('DOMContentLoaded', function () {
  const filterSelect = document.getElementById('consoleFilter');
  const gameCatalog = document.getElementById('gameCatalog');
  const cartContent = document.getElementById('cartContent');
  let cartItems = [];

  // ---------- Filtrar juegos ----------
  if (filterSelect) {
    filterSelect.addEventListener('change', filterGames);
  }

  function filterGames() {
    if (!gameCatalog || !filterSelect) return;
    const selectedConsole = filterSelect.value.toLowerCase();
    const games = gameCatalog.querySelectorAll('.card');

    games.forEach((game) => {
      const badge = game.querySelector('.badge');
      if (!badge) return;

      const consoleType = badge.textContent.trim().toLowerCase();

      if (selectedConsole === 'all' || consoleType === selectedConsole) {
        game.style.display = '';
      } else {
        game.style.display = 'none';
      }
    });
  }

  // ---------- Añadir al carrito ----------
  if (gameCatalog) {
    gameCatalog.addEventListener('click', addToCart);
  }

  function addToCart(event) {
    const target = event.target;
    if (!target.classList.contains('add-to-cart')) return;

    const gameName = target.getAttribute('data-game');
    if (!gameName) return;

    if (!cartItems.includes(gameName)) {
      cartItems.push(gameName);
      updateCartContent();
    }
  }

  // ---------- Actualizar contenido del carrito ----------
  function updateCartContent() {
    if (!cartContent) return;

    cartContent.innerHTML = '';

    if (cartItems.length > 0) {
      cartItems.forEach((item) => {
        const p = document.createElement('p');
        p.textContent = item;
        cartContent.appendChild(p);
      });
    } else {
      cartContent.textContent = 'No hay productos en el carrito.';
    }

    // Actualizar botón de carrito
    const cartButton = document.querySelector(
      'button[data-bs-target="#cartModal"]'
    );
    if (cartButton) {
      cartButton.textContent = `Carrito (${cartItems.length})`;
    }
  }
});