
document.addEventListener('DOMContentLoaded', () => {
  const cartItemsContainer = document.getElementById('cart-items');
  const subtotalElement = document.getElementById('cart-subtotal');
  const cartCountElement = document.getElementById('cart-count');

  // Load cart from localStorage
  let cart = JSON.parse(localStorage.getItem('cart')) || [];

  // Function to update cart count in header
  function updateCartCount() {
    if (cartCountElement) {
      cartCountElement.textContent = cart.length;
    }
  }

  // Function to render cart items
  function renderCart() {
    cartItemsContainer.innerHTML = '';

    if (cart.length === 0) {
      cartItemsContainer.innerHTML = '<p>Your cart is empty.</p>';
      subtotalElement.textContent = 'Subtotal: KES 0';
      updateCartCount();
      return;
    }

    let subtotal = 0;

    cart.forEach((item, index) => {
      subtotal += item.price;

      const cartItem = document.createElement('div');
      cartItem.classList.add('cart-item');

      cartItem.innerHTML = `
        <img src="${item.image}" alt="${item.name}" class="cart-item-img" />
        <div class="cart-item-details">
          <h4>${item.name}</h4>
          <p>KES ${item.price.toLocaleString()}</p>
          <button class="remove-btn" data-index="${index}">Remove</button>
        </div>
      `;

      cartItemsContainer.appendChild(cartItem);
    });

    subtotalElement.textContent = `Subtotal: KES ${subtotal.toLocaleString()}`;
    updateCartCount();
  }

  // Remove item from cart
  cartItemsContainer.addEventListener('click', (e) => {
    if (e.target.classList.contains('remove-btn')) {
      const index = parseInt(e.target.dataset.index);
      cart.splice(index, 1);
      localStorage.setItem('cart', JSON.stringify(cart));
      renderCart();
    }
  });

  // Initial render
  renderCart();
});
document.getElementById('checkout-btn').addEventListener('click', () => {
    // Redirect to checkout page
    window.location.href = 'checkout.html';
});
