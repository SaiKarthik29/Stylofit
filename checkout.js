document.getElementById('checkoutForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const name = document.getElementById('name').value;
  const address = document.getElementById('address').value;
  const paymentMethod = document.getElementById('paymentMethod').value;

  const cartItems = JSON.parse(localStorage.getItem('cart')) || [];

  const order = {
    id: Date.now(),
    customerName: name,
    address: address,
    paymentMethod: "Cash on Delivery",
    items: cartItems.map(item => ({
      name: item.name,
      price: item.price,        
      image: item.image,        
      quantity: item.quantity
     
    })),
    date: new Date().toLocaleDateString()
  };

  const orders = JSON.parse(localStorage.getItem('orders')) || [];
  orders.push(order);
  localStorage.setItem('orders', JSON.stringify(orders));

  localStorage.removeItem('cart');

  alert('Order placed successfully!');
  window.location.href = 'index.html';
});

