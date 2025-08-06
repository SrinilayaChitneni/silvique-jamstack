// Cart Counter Logic
let cartCount = 0;
const cartCounter = document.getElementById('cart-count');

document.querySelectorAll('.add-to-cart').forEach(button => {
  button.addEventListener('click', () => {
    cartCount++;
    cartCounter.textContent = cartCount;
    alert('✨ Item added to cart!');
  });
});

// Wishlist Toggle Logic
document.querySelectorAll('.wishlist-btn').forEach(btn => {
  btn.addEventListener('click', function () {
    if (this.classList.contains('active')) {
      this.classList.remove('active');
      this.innerHTML = '🤍 Wishlist';
    } else {
      this.classList.add('active');
      this.innerHTML = '❤️ Wishlisted';
    }
  });
});

// Smooth Scroll for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});

// Chat Widget Toggle
const chatHeader = document.getElementById('chat-header');
const chatBody = document.getElementById('chat-body');

if (chatHeader && chatBody) {
  chatHeader.addEventListener('click', () => {
    chatBody.classList.toggle('hidden');
  });
}

// Theme Toggle Light/Dark
const toggleTheme = document.getElementById('theme-toggle');
if (toggleTheme) {
  toggleTheme.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    toggleTheme.textContent = document.body.classList.contains('dark-theme')
      ? '☀️ Light Mode'
      : '🌙 Dark Mode';
  });
}


