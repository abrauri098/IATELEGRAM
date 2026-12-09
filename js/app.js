document.addEventListener('DOMContentLoaded', function () {
    const filterSelect = document.getElementById('consoleFilter');
    const gameCatalog = document.getElementById('gameCatalog');
    const cartContent = document.getElementById('cartContent');
    let cartItems = [];

    if (filterSelect) {
        filterSelect.addEventListener('change', filterGames);
    }

    if (gameCatalog) {
        gameCatalog.addEventListener('click', addToCart);
    }

    function filterGames() {
        const selectedConsole = filterSelect.value;
        const games = gameCatalog.querySelectorAll('.card');
        games.forEach(game => {
            if (selectedConsole === 'all' || game.querySelector('.badge').textContent.toLowerCase() === selectedConsole) {
                game.style.display = 'block';
            } else {
                game.style.display = 'none';
            }
        });
    }

    function addToCart(event) {
        if (event.target.classList.contains('add-to-cart')) {
            const gameName = event.target.getAttribute('data-game');
            if (!cartItems.includes(gameName)) {
                cartItems.push(gameName);
                updateCartContent();
            }
        }
    }

    function updateCartContent() {
        cartContent.innerHTML = '';
        if (cartItems.length > 0) {
            cartItems.forEach(item => {
                const itemElement = document.createElement('p');
                itemElement.textContent = item;
                cartContent.appendChild(itemElement);
            });
        } else {
            cartContent.textContent = 'No hay productos en el carrito.';
        }
        const cartButton = document.querySelector('.btn-primary[data-bs-toggle="modal"]');
        if (cartButton) {
            cartButton.textContent = `Carrito (${cartItems.length})`;
        }
    }
});