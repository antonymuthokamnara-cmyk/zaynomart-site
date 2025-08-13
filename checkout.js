document.addEventListener('DOMContentLoaded', () => {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  const orderTotalElement = document.getElementById('orderTotal');
  const checkoutForm = document.getElementById('checkoutForm');

  // Calculate and display total
  let total = cart.reduce((sum, item) => sum + item.price, 0);
  orderTotalElement.textContent = `Total: KES ${total.toLocaleString()}`;

  // If cart is empty, disable form
  if (cart.length === 0) {
    orderTotalElement.textContent = "Your cart is empty.";
    checkoutForm.querySelector('button').disabled = true;
    return;
  }

  // Handle form submission
  checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Get customer details
    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const address = document.getElementById('address').value.trim();
    const paymentMethod = document.getElementById('paymentMethod').value;

    if (!name || !phone || !address) {
      alert("Please fill in all fields.");
      return;
    }

    // Create order message
    let orderMessage = `*New Zaynomart Order*\n\nCustomer: ${name}\nPhone: ${phone}\nAddress: ${address}\nPayment: ${paymentMethod}\n\n*Items Ordered:*\n`;
    cart.forEach((item, index) => {
      orderMessage += `${index + 1}. ${item.name} - KES ${item.price.toLocaleString()}\n`;
    });
    orderMessage += `\n*Total:* KES ${total.toLocaleString()}`;

    // Encode message for WhatsApp
    const encodedMessage = encodeURIComponent(orderMessage);

    // WhatsApp link (replace with full international format e.g., 254100846886 for Kenya)
    const whatsappNumber = "254100846886";
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

    // Open WhatsApp
    window.open(whatsappURL, '_blank');

    // Clear cart after sending
    localStorage.removeItem('cart');
  });
});
