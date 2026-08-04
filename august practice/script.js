const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');
const portfolioButtons = document.querySelectorAll('.filter-btn');
const portfolioCards = document.querySelectorAll('.portfolio-card');
const bookPackageButtons = document.querySelectorAll('.book-package');
const bookingForm = document.getElementById('bookingForm');
const formMessage = document.getElementById('formMessage');
const year = document.getElementById('year');

if (year) {
  year.textContent = new Date().getFullYear();
}

if (menuToggle && siteNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('show');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  siteNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      siteNav.classList.remove('show');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

portfolioButtons.forEach((button) => {
  button.addEventListener('click', () => {
    portfolioButtons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');

    const filter = button.dataset.filter;
    portfolioCards.forEach((card) => {
      const matches = filter === 'all' || card.dataset.category === filter;
      card.style.display = matches ? 'block' : 'none';
    });
  });
});

bookPackageButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const serviceSelect = document.getElementById('service');
    if (serviceSelect) {
      serviceSelect.value = button.dataset.package;
      serviceSelect.focus();
    }
  });
});

if (bookingForm) {
  bookingForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const fields = [
      { id: 'name', message: 'Please enter your full name.' },
      { id: 'email', message: 'Please enter a valid email address.' },
      { id: 'phone', message: 'Please enter your phone number.' },
      { id: 'service', message: 'Please select a package.' },
      { id: 'date', message: 'Please choose an event date.' },
      { id: 'location', message: 'Please tell us your preferred location.' }
    ];

    let isValid = true;

    fields.forEach(({ id, message }) => {
      const field = document.getElementById(id);
      if (!field) return;

      const value = field.value.trim();
      const isEmailField = field.type === 'email';
      const hasValue = value.length > 0;
      const isEmailValid = !isEmailField || /.+@.+\..+/.test(value);

      if (!hasValue || (isEmailField && !isEmailValid)) {
        field.classList.add('invalid');
        isValid = false;
        formMessage.textContent = message;
      } else {
        field.classList.remove('invalid');
      }
    });

    if (!isValid) {
      return;
    }

    const formData = new FormData(bookingForm);
    const message = [
      'New booking request from Binkam Photography website.',
      `Full Name: ${formData.get('name')}`,
      `Email: ${formData.get('email')}`,
      `Phone: ${formData.get('phone')}`,
      `Service: ${formData.get('service')}`,
      `Event Date: ${formData.get('date')}`,
      `Location: ${formData.get('location')}`,
      `Notes: ${formData.get('message') || 'No additional notes.'}`
    ].join('\n');

    const whatsappUrl = `https://wa.me/2347033833709?text=${encodeURIComponent(message)}`;
    formMessage.textContent = 'Opening WhatsApp with your booking details...';
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  });
}
