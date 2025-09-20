document.addEventListener('DOMContentLoaded', function() {
  const ordersContainer = document.getElementById('ordersContainer');

  const orders = JSON.parse(localStorage.getItem('orders')) || [];

  if (orders.length === 0) {
    ordersContainer.innerHTML = '<p>No orders found.</p>';
    return;
  }

  orders.forEach(order => {
    order.items.forEach(item => {
      const orderCard = document.createElement('div');
      orderCard.classList.add('order-card');

      orderCard.innerHTML = `
        <img src="${item.image}" alt="${item.name}">
        <div>
          <h3>${item.name}</h3>
          <p>Total: ₹${item.price * item.quantity}</p>
          <p>Status: ${order.paymentMethod}</p>
          <p>Date: ${order.date}</p>
          
        </div>
      `;

      ordersContainer.appendChild(orderCard);
    });
  });
});
