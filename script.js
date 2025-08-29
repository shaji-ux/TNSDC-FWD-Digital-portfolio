// Smooth Scroll Navigation

document.querySelectorAll('nav a').forEach(anchor => {

  anchor.addEventListener('click', function(e) {

    e.preventDefault();

    const target = document.querySelector(this.getAttribute('href'));

    if (target) {

      target.scrollIntoView({

        behavior: 'smooth'

      });

    }

  });

});

// Form Validation

document.querySelector('form').addEventListener('submit', function(e) {

  e.preventDefault(); // Stop form from submitting

  const nameInput = this.querySelector('input[type="text"]');

  const emailInput = this.querySelector('input[type="email"]');

  const name = nameInput.value.trim();

  const email = emailInput.value.trim();

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (name === '') {

    alert('Please enter your full name.');

    nameInput.focus();

    return;

  }

  if (!emailRegex.test(email)) {

    alert('Please enter a valid email address.');

    emailInput.focus();

    return;

  }

  // Success

  alert(`Thank you, ${name}! Your message has been received.`);

  // Optional: Clear form fields after submission

  this.reset();

});