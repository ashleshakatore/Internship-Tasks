// Select the hamburger button and the menu
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');

// Open or close the menu on click
toggle.addEventListener('click', () => {
  const isOpen = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', isOpen);
  toggle.innerHTML = `<i class="fa-solid ${isOpen ? 'fa-xmark' : 'fa-bars'}"></i>`;
});

// ----- Contact form validation -----
const form = document.getElementById('contact-form');

if (form) {
  const rules = {
    name: v => v.trim().length >= 2 || 'Please enter your name (at least 2 characters).',
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Please enter a valid email address.',
    phone: v => /^[0-9+\-\s]{10,15}$/.test(v) || 'Please enter a valid phone number (10 to 15 digits).',
    message: v => v.trim().length >= 10 || 'Your message must be at least 10 characters.'
  };

  function validateField(input) {
    const result = rules[input.name](input.value);
    const field = input.closest('.field');
    const error = field.querySelector('.error');
    if (result === true) {
      field.classList.remove('invalid');
      error.textContent = '';
      return true;
    }
    field.classList.add('invalid');
    error.textContent = result;
    return false;
  }

  const inputs = form.querySelectorAll('input, textarea');

  // Check each field when the user leaves it
  inputs.forEach(input => input.addEventListener('blur', () => validateField(input)));

  form.addEventListener('submit', e => {
    e.preventDefault();
    let allValid = true;
    inputs.forEach(input => {
      if (!validateField(input)) allValid = false;
    });
    const success = document.getElementById('success');
    success.hidden = !allValid;
    if (allValid) form.reset();
  });
}