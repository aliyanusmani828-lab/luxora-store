// LUXORA DEMO PRODUCT DATA
const products = [
  {
    id: 1,
    name: "Studio Wireless Headphones",
    category: "Audio",
    price: 12500,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
    description: "A stylish wireless audio experience with a comfortable design, rich sound and everyday convenience."
  },
  {
    id: 2,
    name: "Modern Smartphone",
    category: "Smartphones",
    price: 89900,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80",
    description: "A modern smartphone concept with an elegant design, vibrant display and powerful everyday performance."
  },
  {
    id: 3,
    name: "Ultra Slim Laptop",
    category: "Computers",
    price: 185000,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=80",
    description: "A sleek laptop concept designed for productivity, creativity and modern workspaces."
  },
  {
    id: 4,
    name: "Minimal Smart Watch",
    category: "Accessories",
    price: 18500,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
    description: "A minimal everyday watch concept that brings modern style to your daily routine."
  },
  {
    id: 5,
    name: "Premium Camera",
    category: "Accessories",
    price: 112000,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80",
    description: "A camera concept for capturing creative moments with a premium photography experience."
  },
  {
    id: 6,
    name: "Wireless Earbuds",
    category: "Audio",
    price: 9500,
    image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=800&q=80",
    description: "Compact wireless earbuds designed for music, calls and everyday convenience."
  },
  {
    id: 7,
    name: "Desktop Setup",
    category: "Computers",
    price: 225000,
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
    description: "A modern desktop workspace concept for focused work and creative projects."
  },
  {
    id: 8,
    name: "Classic Tablet",
    category: "Accessories",
    price: 65000,
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=800&q=80",
    description: "A versatile tablet concept for reading, browsing and everyday entertainment."
  }
];

// Currency formatting
function formatPrice(price) {
  return "Rs. " + Number(price).toLocaleString("en-PK");
}

// Cart storage
function getCart() {
  return JSON.parse(localStorage.getItem("luxoraCart") || "[]");
}

function saveCart(cart) {
  localStorage.setItem("luxoraCart", JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const cart = getCart();
  const total = cart.reduce((sum, item) => sum + item.quantity, 0);

  document.querySelectorAll(".cart-count").forEach(element => {
    element.textContent = total;
  });
}

// Add product to cart
function addToCart(id) {
  const product = products.find(item => item.id === Number(id));
  if (!product) return;

  const cart = getCart();
  const existing = cart.find(item => item.id === product.id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ id: product.id, quantity: 1 });
  }

  saveCart(cart);
  alert(product.name + " added to your cart!");
}

// Product card
function productCard(product) {
  return `
    <article class="product-card">
      <a href="product.html?id=${product.id}" class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <span class="product-tag">${product.category}</span>
      </a>
      <div class="product-info">
        <span class="product-category">${product.category.toUpperCase()}</span>
        <h3>${product.name}</h3>
        <div class="product-price">${formatPrice(product.price)}</div>
        <div class="product-actions">
          <a href="product.html?id=${product.id}">View details</a>
          <button onclick="addToCart(${product.id})">Add to cart</button>
        </div>
      </div>
    </article>
  `;
}

// Home featured products
const featuredContainer = document.getElementById("featured-products");
if (featuredContainer) {
  featuredContainer.innerHTML = products.slice(0, 4).map(productCard).join("");
}

// Shop page
const shopContainer = document.getElementById("shop-products");
const categoryFilter = document.getElementById("category-filter");

if (shopContainer) {
  const params = new URLSearchParams(window.location.search);
  const selectedCategory = params.get("category");

  if (selectedCategory && categoryFilter) {
    categoryFilter.value = selectedCategory;
  }

  function displayShopProducts() {
    const category = categoryFilter ? categoryFilter.value : "All";

    const filtered = category === "All"
      ? products
      : products.filter(product => product.category === category);

    shopContainer.innerHTML = filtered.length
      ? filtered.map(productCard).join("")
      : '<p class="empty-state">No products found in this category.</p>';
  }

  displayShopProducts();

  if (categoryFilter) {
    categoryFilter.addEventListener("change", displayShopProducts);
  }
}

// Product details page
const detailContainer = document.getElementById("product-detail");

if (detailContainer) {
  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get("id"));
  const product = products.find(item => item.id === id);

  if (product) {
    document.title = product.name + " | LUXORA";

    detailContainer.innerHTML = `
      <div class="product-detail">
        <img src="${product.image}" alt="${product.name}">
        <div>
          <p class="eyebrow">${product.category.toUpperCase()}</p>
          <h1>${product.name}</h1>
          <div class="product-price">${formatPrice(product.price)}</div>
          <p>${product.description}</p>
          <p>Product reference: LX-${product.id}</p>
          <button class="btn btn-gold" onclick="addToCart(${product.id})">Add to cart →</button>
          <p><a class="text-link" href="shop.html">← Back to shop</a></p>
        </div>
      </div>
    `;
  } else {
    detailContainer.innerHTML = `
      <div class="empty-state">
        <h2>Product not found</h2>
        <p>Please explore our collection.</p>
        <a href="shop.html" class="btn btn-gold">Visit shop →</a>
      </div>
    `;
  }
}

// Cart page
const cartContainer = document.getElementById("cart-content");

function renderCart() {
  if (!cartContainer) return;

  const cart = getCart();

  if (cart.length === 0) {
    cartContainer.innerHTML = `
      <div class="empty-state">
        <h2>Your cart is empty.</h2>
        <p>Discover something you'll love.</p>
        <a href="shop.html" class="btn btn-gold">Explore products →</a>
      </div>
    `;
    return;
  }

  let total = 0;

  const rows = cart.map(item => {
    const product = products.find(p => p.id === item.id);
    if (!product) return "";

    const subtotal = product.price * item.quantity;
    total += subtotal;

    return `
      <div class="cart-row">
        <img src="${product.image}" alt="${product.name}">
        <div>
          <h3>${product.name}</h3>
          <p>${formatPrice(product.price)} × ${item.quantity}</p>
        </div>
        <strong>${formatPrice(subtotal)}</strong>
        <button onclick="removeFromCart(${product.id})">Remove</button>
      </div>
    `;
  }).join("");

  cartContainer.innerHTML = `
    ${rows}
    <div class="cart-total">
      <p>Subtotal</p>
      <h2>${formatPrice(total)}</h2>
      <a href="checkout.html" class="btn btn-gold">Proceed to checkout →</a>
    </div>
  `;
}

function removeFromCart(id) {
  const updatedCart = getCart().filter(item => item.id !== id);
  saveCart(updatedCart);
  renderCart();
}

renderCart();

// Checkout summary
const checkoutSummary = document.getElementById("checkout-summary");

if (checkoutSummary) {
  const cart = getCart();
  const total = cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);

  checkoutSummary.innerHTML = cart.length
    ? `<p>${cart.length} product type(s) in your cart</p><h2>${formatPrice(total)}</h2><p>This is a demo checkout. No real payment will be taken.</p>`
    : `<p>Your cart is empty. <a class="text-link" href="shop.html">Shop now →</a></p>`;
}

// Contact form demo
const contactForm = document.getElementById("contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", function(event) {
    event.preventDefault();
    document.getElementById("contact-message").textContent =
      "Thank you! This demo form does not send messages to a server.";
    contactForm.reset();
  });
}

// Newsletter demo
const newsletterForm = document.getElementById("newsletter-form");

if (newsletterForm) {
  newsletterForm.addEventListener("submit", function(event) {
    event.preventDefault();
    document.getElementById("newsletter-message").textContent =
      "Thank you for subscribing to this demo!";
    newsletterForm.reset();
  });
}

// Checkout demo
const checkoutForm = document.getElementById("checkout-form");

if (checkoutForm) {
  checkoutForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (getCart().length === 0) {
      document.getElementById("checkout-message").textContent =
        "Your cart is empty. Please add a product first.";
      return;
    }

    document.getElementById("checkout-message").textContent =
      "Demo order completed! No real order or payment was processed.";

    saveCart([]);
    checkoutForm.reset();

    if (checkoutSummary) {
      checkoutSummary.innerHTML = "<p>Your demo cart has been cleared.</p>";
    }
  });
}

// Mobile navigation
document.querySelectorAll(".menu-toggle").forEach(button => {
  button.addEventListener("click", () => {
    const nav =
    document.querySelector(".nav-menu");
    nav.classList.toggle("active");
  });
  });