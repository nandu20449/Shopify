/* Digital Heroes Store - Main JavaScript */

// Mock Product Data
const products = [
  {
    id: 1,
    name: "Classic Hero Tee",
    price: 29.99,
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    description: "High-quality cotton t-shirt featuring our signature Digital Heroes logo. Comfortable for everyday wear."
  },
  {
    id: 2,
    name: "Developer Hoodie",
    price: 59.99,
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    description: "Stay warm and stylish while you code. Premium fleece material with a modern fit."
  },
  {
    id: 3,
    name: "Wireless Noise-Canceling Headphones",
    price: 199.99,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    description: "Immerse yourself in your work or music with these top-tier noise-canceling headphones."
  },
  {
    id: 4,
    name: "Mechanical Keyboard",
    price: 129.99,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    description: "Tactile and responsive mechanical switches for the ultimate typing experience."
  },
  {
    id: 5,
    name: "Digital Watch",
    price: 89.99,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    description: "Sleek digital watch with smart features to keep you on schedule."
  },
  {
    id: 6,
    name: "Laptop Backpack",
    price: 49.99,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    description: "Durable and spacious backpack designed to protect your gear on the go."
  },
  {
    id: 7,
    name: "Smart Speaker",
    price: 79.99,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1589492477829-5e65395b66cc?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    description: "Voice-controlled smart speaker for your home office."
  },
  {
    id: 8,
    name: "Coding Cap",
    price: 24.99,
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    description: "Adjustable cap with embroidered logo. Perfect for sunny days or bad hair days."
  }
];

// Cart State Management
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Helper Functions
const saveCart = () => {
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
};

const updateCartCount = () => {
  const countElement = document.querySelector('.cart-count');
  if (countElement) {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    countElement.textContent = totalItems;
  }
};

const addToCart = (productId, quantity = 1) => {
  const product = products.find(p => p.id === parseInt(productId));
  if (!product) return;

  const existingItemIndex = cart.findIndex(item => item.id === parseInt(productId));

  if (existingItemIndex > -1) {
    cart[existingItemIndex].quantity += quantity;
  } else {
    cart.push({ ...product, quantity });
  }

  saveCart();
  alert(`${product.name} added to cart!`);
};

const removeFromCart = (productId) => {
  cart = cart.filter(item => item.id !== parseInt(productId));
  saveCart();
  renderCart(); // Re-render cart if on cart page
};

const updateQuantity = (productId, change) => {
  const itemIndex = cart.findIndex(item => item.id === parseInt(productId));
  if (itemIndex > -1) {
    cart[itemIndex].quantity += change;
    if (cart[itemIndex].quantity <= 0) {
      removeFromCart(productId);
    } else {
      saveCart();
      renderCart();
    }
  }
};

// Page Specific Logic
document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();

  // Home Page: Featured Products
  const featuredContainer = document.getElementById('featured-products');
  if (featuredContainer) {
    products.slice(0, 4).forEach(product => {
      featuredContainer.innerHTML += createProductCard(product);
    });
  }

  // Products Page: All Products
  const allProductsContainer = document.getElementById('all-products');
  if (allProductsContainer) {
    renderProducts(products); // Initial render

    // Filter Logic
    const categoryFilter = document.getElementById('category-filter');
    const searchInput = document.getElementById('search-input');

    const filterProducts = () => {
      const category = categoryFilter.value;
      const searchTerm = searchInput.value.toLowerCase();

      const filtered = products.filter(p => {
        const matchesCategory = category === 'all' || p.category === category;
        const matchesSearch = p.name.toLowerCase().includes(searchTerm);
        return matchesCategory && matchesSearch;
      });

      renderProducts(filtered);
    };

    if (categoryFilter) categoryFilter.addEventListener('change', filterProducts);
    if (searchInput) searchInput.addEventListener('input', filterProducts);
  }

  // Product Details Page
  const productDetailContainer = document.getElementById('product-detail-container');
  if (productDetailContainer) {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    const product = products.find(p => p.id === parseInt(productId));

    if (product) {
      document.title = `${product.name} - Digital Heroes Store`;
      productDetailContainer.innerHTML = `
        <div class="detail-image">
          <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="detail-info">
          <p class="product-category">${product.category}</p>
          <h1>${product.name}</h1>
          <p class="detail-price">$${product.price.toFixed(2)}</p>
          <p class="detail-desc">${product.description}</p>
          
          <div class="quantity-control">
            <button class="qty-btn" onclick="decreaseDetailQty()">-</button>
            <input type="number" id="detail-qty" class="qty-input" value="1" min="1" readonly>
            <button class="qty-btn" onclick="increaseDetailQty()">+</button>
          </div>
          
          <button class="btn btn-large" onclick="addToCart(${product.id}, parseInt(document.getElementById('detail-qty').value))">Add to Cart</button>
        </div>
      `;
    } else {
      productDetailContainer.innerHTML = '<p>Product not found.</p>';
    }
  }

  // Cart Page
  if (window.location.pathname.includes('cart.html')) {
    renderCart();
  }
});

// Templates & renderers
function createProductCard(product) {
  return `
    <div class="product-card">
      <div class="product-image">
        <a href="product-details.html?id=${product.id}">
          <img src="${product.image}" alt="${product.name}">
        </a>
      </div>
      <div class="product-info">
        <p class="product-category">${product.category}</p>
        <h3 class="product-title"><a href="product-details.html?id=${product.id}">${product.name}</a></h3>
        <p class="product-price">$${product.price.toFixed(2)}</p>
        <button class="btn btn-outline" onclick="addToCart(${product.id})">Add to Cart</button>
      </div>
    </div>
  `;
}

function renderProducts(productsToRender) {
  const container = document.getElementById('all-products');
  if (!container) return;
  
  if (productsToRender.length === 0) {
    container.innerHTML = '<p>No products found.</p>';
    return;
  }
  
  container.innerHTML = productsToRender.map(p => createProductCard(p)).join('');
}

function renderCart() {
  const container = document.getElementById('cart-items');
  const totalElement = document.getElementById('cart-total');
  
  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = '<tr><td colspan="5" style="text-align:center;">Your cart is empty. <a href="products.html">Start Shopping</a></td></tr>';
    if (totalElement) totalElement.textContent = '$0.00';
    return;
  }

  let total = 0;
  container.innerHTML = cart.map(item => {
    const itemTotal = item.price * item.quantity;
    total += itemTotal;
    return `
      <tr>
        <td>
          <div class="cart-product-info">
            <img src="${item.image}" alt="${item.name}" class="cart-img">
            <div>
              <strong>${item.name}</strong><br>
              <small>${item.category}</small>
            </div>
          </div>
        </td>
        <td>$${item.price.toFixed(2)}</td>
        <td>
          <div class="quantity-control" style="margin-bottom:0">
            <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
            <input type="text" class="qty-input" value="${item.quantity}" readonly>
            <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
          </div>
        </td>
        <td>$${itemTotal.toFixed(2)}</td>
        <td><button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button></td>
      </tr>
    `;
  }).join('');

  if (totalElement) totalElement.textContent = `$${total.toFixed(2)}`;
}

// Global scope helpers for onclick events
window.increaseDetailQty = () => {
  const input = document.getElementById('detail-qty');
  if (input) input.value = parseInt(input.value) + 1;
};

window.decreaseDetailQty = () => {
  const input = document.getElementById('detail-qty');
  if (input && input.value > 1) input.value = parseInt(input.value) - 1;
};

// Checkout mock
window.checkout = () => {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }
  alert("Thank you for your purchase! This is a demo site.");
  cart = [];
  saveCart();
  renderCart();
};
