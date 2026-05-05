console.log("SmartServe JS loaded ✅");
// ===== SMARTSERVE — MAIN SCRIPT =====

// ===== 1. NAVBAR — SCROLL SHADOW =====
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.15)';
  } else {
    navbar.style.boxShadow = '0 2px 12px rgba(0,0,0,0.08)';
  }
});


// ===== 2. HAMBURGER MENU (MOBILE) =====
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close menu when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});


// ===== 3. SMOOTH SCROLL (for all nav links) =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});


// ===== 4. CART LOGIC =====
let cart  = [];
let total = 0;

function addToCart(name, price) {
  // Check if item already in cart
  const existing = cart.find(item => item.name === name);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ name, price, qty: 1 });
  }

  total += price;
  renderCart();
  showToast(`${name} added to cart!`);
}

function renderCart() {
  const cartList  = document.getElementById('cart-list');
  const cartTotal = document.getElementById('cart-total');

  cartList.innerHTML = '';

  if (cart.length === 0) {
    cartList.innerHTML = '<li style="color:#aaa;">Your cart is empty</li>';
  } else {
    cart.forEach(item => {
      const li = document.createElement('li');
      li.innerHTML = `
        <span>${item.name} × ${item.qty}</span>
        <span>₹${item.price * item.qty}</span>
      `;
      cartList.appendChild(li);
    });
  }

  cartTotal.textContent = `Total: ₹${total}`;
}

function placeOrder() {
  if (cart.length === 0) {
    showToast('Your cart is empty!', 'error');
    return;
  }
  showToast('🎉 Order placed successfully!', 'success');
  cart  = [];
  total = 0;
  renderCart();
}


// ===== 5. TOAST NOTIFICATION =====
function showToast(message, type = 'default') {
  // Remove existing toast if any
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;

  const colors = {
    default : '#e74c3c',
    success : '#27ae60',
    error   : '#c0392b',
  };

  toast.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    background: ${colors[type]};
    color: #fff;
    padding: 14px 24px;
    border-radius: 10px;
    font-family: 'Poppins', sans-serif;
    font-size: 0.95rem;
    font-weight: 500;
    box-shadow: 0 4px 16px rgba(0,0,0,0.15);
    z-index: 9999;
    opacity: 0;
    transform: translateY(20px);
    transition: all 0.3s ease;
  `;

  document.body.appendChild(toast);

  // Animate in
  requestAnimationFrame(() => {
    toast.style.opacity   = '1';
    toast.style.transform = 'translateY(0)';
  });

  // Auto remove after 3s
  setTimeout(() => {
    toast.style.opacity   = '0';
    toast.style.transform = 'translateY(20px)';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}


// ===== 6. CONTACT FORM =====
function sendMessage() {
  const name    = document.getElementById('contact-name').value.trim();
  const email   = document.getElementById('contact-email').value.trim();
  const message = document.getElementById('contact-message').value.trim();
  const status  = document.getElementById('form-status');

  if (!name || !email || !message) {
    status.textContent = '⚠️ Please fill in all fields.';
    status.style.color = '#e74c3c';
    return;
  }

  status.textContent = '✅ Message sent! We will get back to you soon.';
  status.style.color = '#27ae60';

  // Clear fields
  document.getElementById('contact-name').value    = '';
  document.getElementById('contact-email').value   = '';
  document.getElementById('contact-message').value = '';
}


// ===== 7. SCROLL REVEAL ANIMATION =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.menu-card, .about-card').forEach(el => {
  el.classList.add('reveal');
  observer.observe(el);
});