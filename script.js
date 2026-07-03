// Mobile Hamburger Toggle
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  hamburger.classList.toggle('active');
});

// Close mobile menu on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
    hamburger.classList.remove('active');
  });
});

// Cart counter
let cartCount = 0;
const cartDisplay = document.querySelector('.cart-count');
const addBtns = document.querySelectorAll('.btn-add');

addBtns.forEach(btn => {
  btn.addEventListener('click', function () {
    cartCount++;
    cartDisplay.textContent = cartCount;

    // Visual feedback
    const original = this.textContent;
    this.textContent = 'Added!';
    this.style.background = '#22c55e';
    setTimeout(() => {
      this.textContent = original;
      this.style.background = '';
    }, 1000);
  });
});

// Quick View buttons
const quickViewBtns = document.querySelectorAll('.quick-view');
quickViewBtns.forEach(btn => {
  btn.addEventListener('click', function (e) {
    e.stopPropagation();
    const card = this.closest('.product-card');
    const name = card.querySelector('h3').textContent;
    alert(`Quick View: ${name}\nThis feature opens the product details modal.`);
  });
});

// Scroll reveal animations
const revealElements = document.querySelectorAll('.product-card, .feature-card, .testimonial-card');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

revealElements.forEach(el => {
  el.classList.add('reveal');
  revealObserver.observe(el);
});

// Newsletter form
const ctaForm = document.getElementById('ctaForm');
ctaForm.addEventListener('submit', function (e) {
  e.preventDefault();
  const email = this.querySelector('input').value;
  alert(`Thanks for subscribing with ${email}! You'll get 15% off your first order.`);
  this.querySelector('input').value = '';
});

// Navbar shadow on scroll
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.06)';
  } else {
    navbar.style.boxShadow = 'none';
  }
});
