const yearEl = document.getElementById('year');
const menuToggle = document.getElementById('menuToggle');
const siteNav = document.getElementById('siteNav');
const themeToggle = document.getElementById('themeToggle');
const messageBtn = document.getElementById('messageBtn');
const dynamicMessage = document.getElementById('dynamicMessage');
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

yearEl.textContent = new Date().getFullYear();

// Mobile menu
menuToggle.addEventListener('click', () => {
  const isOpen = siteNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

// Theme toggle with localStorage
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
  document.body.classList.add('dark');
  themeToggle.textContent = '☀️';
}

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  const darkMode = document.body.classList.contains('dark');
  themeToggle.textContent = darkMode ? '☀️' : '🌙';
  localStorage.setItem('theme', darkMode ? 'dark' : 'light');
});

// Dynamic message
messageBtn.addEventListener('click', () => {
  dynamicMessage.textContent = 'Thanks for visiting my portfolio. This message was added with JavaScript!';
});

// Project filter buttons
filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;

    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');

    projectCards.forEach(card => {
      const category = card.dataset.category;
      card.style.display = (filter === 'all' || filter === category) ? 'block' : 'none';
    });
  });
});

// Simple form validation
contactForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !message) {
    formStatus.textContent = 'Please fill in all fields.';
    return;
  }

  formStatus.textContent = `Thank you, ${name}! Your message has been validated successfully.`;
  contactForm.reset();
});
