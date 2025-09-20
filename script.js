document.addEventListener("DOMContentLoaded", function () {
  // Carousel
  let slides = document.querySelectorAll('.slide');
  let current = 0;
  setInterval(() => {
    slides[current].classList.remove('active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('active');
  }, 4000);

  // Timer
  const endTime = new Date();
  endTime.setHours(endTime.getHours() + 2);
  function updateTimer() {
    const now = new Date();
    const diff = endTime - now;
    if (diff <= 0) {
      document.getElementById('timer').textContent = 'Deal expired!';
      return;
    }
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((diff % (1000 * 60)) / 1000);
    document.getElementById('timer').textContent = `${hours}h ${mins}m ${secs}s`;
  }
  setInterval(updateTimer, 1000);
  updateTimer();
});

function addToCart(name, price, image) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  
  const existingItem = cart.find(item => item.name === name);
  
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ name, price, image, quantity: 1 });
  }
  
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`${name} added to cart!`);
}

function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const count = cart.reduce((acc, item) => acc + item.quantity, 0);
  document.getElementById("cart-count").textContent = count;
}


document.querySelectorAll(".filter-btn").forEach(button => {
  button.addEventListener("click", () => {
    const category = button.getAttribute("data-category");
    filterProducts(category);
  });
});

function filterProducts(category) {
  const allProducts = document.querySelectorAll(".product-card");
  
  allProducts.forEach(product => {
    const productCategory = product.getAttribute("data-category");
    if (category === "all" || productCategory === category) {
      product.style.display = "block";
    } else {
      product.style.display = "none";
    }
  });
}


document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const selectedCategory = btn.getAttribute("data-category");
    const allProducts = document.querySelectorAll(".product-card");

    allProducts.forEach(product => {
      const category = product.getAttribute("data-category");
      if (selectedCategory === "all" || selectedCategory === category) {
        product.style.display = "block";
      } else {
        product.style.display = "none";
      }
    });
  });
});




// trial

document.addEventListener("DOMContentLoaded", () => {
  const slides = document.querySelectorAll(".slide");
  let current = 0;
  setInterval(() => {
    slides[current].classList.remove("active");
    current = (current + 1) % slides.length;
    slides[current].classList.add("active");
  }, 4000);

  updateCartCount();
  renderProducts(products); // from products.js
});

function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const count = cart.reduce((acc, item) => acc + item.quantity, 0);
  const el = document.getElementById("cart-count");
  if (el) el.textContent = count;
}

function addToCart(name, price, image) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const existingItem = cart.find(item => item.name === name);
  if (existingItem) existingItem.quantity++;
  else cart.push({ name, price, image, quantity: 1 });
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  alert(`${name} added to cart!`);
}



function viewProduct(productId) {
  const productData = {
    tshirt1: {
      name: "Premium Tshirt",
      price: 1200,
      image: "images/tshirt1.jpg",
      rating: "4.5",
      reviews: "1,200",
      category: "men"
    },
    tshirt2: {
      name: "TreeScape Shirt",
      price: 1000,
      image: "images/tshirt2.jpg",
      rating: "4.4",
      reviews: "1,000",
      category: "men"
    },
    tshirt3: {
      name: "TShirt",
      price: 800,
      image: "images/tshirt3.jpg",
      rating: "3.9",
      reviews: "800",
      category: "men"
    },
    tshirt4: {
      name: "Summer TShirt",
      price: 1500,
      image: "images/tshirt4.jpg",
      rating: "4.8",
      reviews: "1,550",
      category: "men"
    },
    
    shirt1: {
      name: "Premium Green Sweat Shirt",
      price: 2299,
      image: "images/shirt1.jpg",
      rating: "4.9",
      reviews: "1,900",
      category: "men"
    },
    shirt2: {
      name: "Luxury Tshirt",
      price: 2100,
      image: "images/shirt2.jpg",
      rating: "4.8",
      reviews: "1,800",
      category: "men"
    },
    womenshirt1: {
      name: "Formal Blazer",
      price: 3000,
      image: "images/womenshirt1.jpg",
      rating: "5.0",
      reviews: "2,000",
      category: "women"
    },

    womenshirt2: {
      name: "Grey Luxe",
      price: 2400,
      image: "images/womenshirt2.jpg",
      rating: "4.9",
      reviews: "1,900",
      category: "women"
    },
    womenshirt3: {
      name: "Red CheckShirt",
      price: 1400,
      image: "images/womenshirt3.jpg",
      rating: "4.4",
      reviews: "1,200",
      category: "women"
    },
    womenpant1: {
      name: "Crema",
      price: 2400,
      image: "images/womenpant1.jpg",
      rating: "4.9",
      reviews: "1,900",
      category: "pant"
    },
    womenpant2: {
      name: "DenimDrip",
      price: 1900,
      image: "images/womenpant2.jpg",
      rating: "4.7",
      reviews: "1,600",
      category: "pant"
    },

    pant1: {
      name: "Black Cargo",
      price: 1999,
      image: "images/pant1.jpg",
      rating: "4.2",
      reviews: "1,300",
      category: "pant"
    },
    pant2: {
      name: "Dusk",
      price: 1599,
      image: "images/pant2.jpg",
      rating: "4.4",
      reviews: "1,700",
      category: "pant"
    },
    pant3: {
      name: "TrimLine",
      price: 799,
      image: "images/pant3.jpg",
      rating: "3.9",
      reviews: "1,000",
      category: "pant"
    },

    pant4: {
      name: "TaperX",
      price: 999,
      image: "images/pant4.jpg",
      rating: "4.3",
      reviews: "1,200",
      category: "pant"
    },
    pant5: {
      name: "FogRunner",
      price: 799,
      image: "images/pant5.jpg",
      rating: "4.5",
      reviews: "1,200",
      category: "pant"
    },
    
  };

  const selectedProduct = productData[productId];
  if (selectedProduct) {
    localStorage.setItem('selectedProduct', JSON.stringify(selectedProduct));
    window.location.href = 'product.html';
  }
}


function filterProducts(category) {
  renderProducts(products.filter(p => category === "all" || p.category === category));
}

function renderProducts(filteredProducts) {
  const container = document.getElementById("product-list");
  container.innerHTML = "";
  filteredProducts.forEach(product => {
    container.innerHTML += `
      <div class="product-card" onclick="viewProduct('${product.id}')">
        <img src="${product.images[0]}" alt="${product.name}" />
        <h4>${product.name}</h4>
        <div class="rating">⭐ ${product.rating} | ${product.reviews}</div>
        <p class="price">₹${product.price}</p>
        <button onclick="addToCart('${product.name}', ${product.price}, '${product.images[0]}'); event.stopPropagation();">Add to Cart</button>
      </div>`;
  });
}


// chatbot

document.getElementById("chatbot-toggle").onclick = function () {
  const box = document.getElementById("chatbot-box");
  box.style.display = box.style.display === "flex" ? "none" : "flex";
};

document.getElementById("chatbot-input").addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    const input = e.target.value.trim();
    if (input) {
      addMessage("You", input);
      respond(input);
      e.target.value = "";
    }
  }
});


// // Toggle chatbot visibility
// document.getElementById("chatbot-toggle").onclick = function () {
//   const box = document.getElementById("chatbot-box");
//   box.style.display = box.style.display === "block" ? "none" : "block";
// };

// // Handle message input
// document.getElementById("chatbot-input").addEventListener("keypress", function (e) {
//   if (e.key === "Enter") {
//     const input = e.target.value.trim();
//     if (input) {
//       addMessage("You", input);
//       sendToAI(input); // Call to AI logic
//       e.target.value = "";
//     }
//   }
// });

// // Show message in chatbox
// function addMessage(sender, text) {
//   const messages = document.getElementById("chatbot-messages");
//   const msg = document.createElement("div");
//   msg.innerHTML = `<strong>${sender}:</strong> ${text}`;
//   messages.appendChild(msg);
//   messages.scrollTop = messages.scrollHeight;
// }


// function sendToAI(userMessage) {
//   // Simulate AI response
//   let response = "Sorry, I didn’t understand that.";

//   if (userMessage.toLowerCase().includes("order")) {
//     response = "You can check your orders on the 'Orders' page.";
//   } else if (userMessage.toLowerCase().includes("return")) {
//     response = "We offer 7-day easy returns. Need help with a return?";
//   } else if (userMessage.toLowerCase().includes("hello")) {
//     response = "Hi there! How can I help you today?";
//   }

//   setTimeout(() => addMessage("StyloBot", response), 500);
// }


function addMessage(sender, text) {
  const messages = document.getElementById("chatbot-messages");
  const msg = document.createElement("div");
  msg.innerHTML = `<strong>${sender}:</strong> ${text}`;
  messages.appendChild(msg);
  messages.scrollTop = messages.scrollHeight;
}

function respond(message) {
  const msg = message.toLowerCase();
  let reply = "Sorry, I didn't understand that.";

  if (msg.includes("order") || msg.includes("status")) {
    reply = "Please go to the 'Orders' page to view your order status. <a href='orders.html'>Click here</a>";
  } else if (msg.includes("return")) {
    reply = "Our return policy allows returns within 7 days. Want help with a return?";
  } else if (msg.includes("size") || msg.includes("fit")) {
    reply = "You can enter your measurements at checkout for personalized fitting!";
  } else if (msg.includes("hello") || msg.includes("hi")) {
    reply = "Hello! How can I help you today?";
  }

  setTimeout(() => addMessage("StyloBot", reply), 500);
}



// personalised fitting

function processFitting() {
  const productCategory = document.getElementById("product-category").textContent.trim().toLowerCase();
  const productName = document.getElementById("product-name").textContent;
  const price = parseFloat(document.getElementById("product-price").textContent.replace("₹", ""));
  const image = document.querySelector(".product-image img").src;

  let recommendedSize = "M";
  let fitSurcharge = 0;
  let finalPrice = price;

  if (productCategory === "pant") {
    const waist = parseInt(document.getElementById("pant-waist").value);
    const length = parseInt(document.getElementById("pant-length").value);
    const hip = parseInt(document.getElementById("pant-hip").value);
    if (waist && length && hip) {
      if (waist < 75) recommendedSize = "S";
      else if (waist > 90) recommendedSize = "L";
      if (waist > 100 || length > 110 || hip > 110) fitSurcharge = 299;
    }
  } else {
    const height = parseInt(document.getElementById("height").value);
    const chest = parseInt(document.getElementById("chest").value);
    const waist = parseInt(document.getElementById("waist").value);
    if (height && chest && waist) {
      if (chest < 90 && waist < 80) recommendedSize = "S";
      else if (chest > 105 || waist > 95) recommendedSize = "L";
      if (chest > 115 || waist > 100 || height > 190 || height < 150) fitSurcharge = 299;
    }
  }

  finalPrice += fitSurcharge;
  addToCart(`${productName} (Size: ${recommendedSize})`, finalPrice, image);

  if (fitSurcharge > 0) {
    alert(`Recommended Size: ${recommendedSize}. Extra tailoring charge ₹${fitSurcharge} applied.`);
  } else {
    alert(`Recommended Size: ${recommendedSize}.`);
  }
}