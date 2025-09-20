// cart.js
function loadCart() {
  const cartItems = JSON.parse(localStorage.getItem('cart')) || [];
  const cartItemsDiv = document.getElementById('cartItems');
  const cartTotalSpan = document.getElementById('cartTotal');
  let total = 0;

  cartItemsDiv.innerHTML = '';

  cartItems.forEach((item, index) => {
    // Fallbacks if price or quantity is undefined
    const price = parseInt(item.price) || 0;
    const quantity = parseInt(item.quantity) || 1;

    const itemDiv = document.createElement('div');
    itemDiv.classList.add('cart-item');
    itemDiv.innerHTML = `
      <img src="${item.image}" alt="${item.name}" width="80" />
      <div>
        <h4>${item.name}</h4>
        <p>Price: ₹${price}</p>
        
        <button onclick="removeFromCart(${index})">Remove</button>
      </div>
    `;

  });

  cartTotalSpan.textContent = total;
  updateCartCount();
}


function removeFromCart(index) {
  const cartItems = JSON.parse(localStorage.getItem('cart')) || [];
  cartItems.splice(index, 1);
  localStorage.setItem('cart', JSON.stringify(cartItems));
  loadCart();
}

function updateCartCount() {
  const cartItems = JSON.parse(localStorage.getItem('cart')) || [];
  let count = cartItems.reduce((sum, item) => sum + (parseInt(item.quantity) || 1), 0);
  document.querySelectorAll('.cart-count').forEach(el => el.textContent = count);
}

function proceedToCheckout() {
  window.location.href = 'checkout.html';
}

window.onload = loadCart;
