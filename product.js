document.addEventListener('DOMContentLoaded', () => {
  const products = [
    { id: 1, name: 'Wireless Headphones', price: 3000, image: '3c48f2b4-bee3-4380-89a6-d06a49debd21.jpeg' },
    { id: 2, name: 'Bluetooth Pods', price: 20000, image: '#ad Wireless Earphones Bluetooth Sports Pods….jpeg' }
    // Add more products here...
  ];

  const productList = document.getElementById('product-list');
  const cartCountElement = document.getElementById('cart-count'); // For showing number of items

  // Show initial cart count
  updateCartCount();

  if (!productList) {
    console.error('Error: #product-list not found in HTML.');
    return;
  }

  // Render products
  products.forEach(product => {
    const card = document.createElement('div');
    card.classList.add('product-card');

    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}" class="product-img" />
      <h3>${product.name}</h3>
      <p>KES ${product.price.toLocaleString()}</p>
      <button class="add-to-cart" data-id="${product.id}">Add to Cart</button>
    `;

    productList.appendChild(card);
  });

  // Handle Add to Cart clicks
  productList.addEventListener('click', (e) => {
    if (e.target.classList.contains('add-to-cart')) {
      const productId = parseInt(e.target.dataset.id);
      const product = products.find(p => p.id === productId);

      if (product) {
        addToCart(product);
        updateCartCount();
      }
    }
  });

  // Function: Add to Cart
  function addToCart(product) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push(product);
    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`${product.name} added to cart!`);
  }

  // Function: Update cart count display
  function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cartCountElement) {
      cartCountElement.textContent = cart.length;
    }
  }
});
