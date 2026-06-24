// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
const iconMenu = document.getElementById('iconMenu');
const iconClose = document.getElementById('iconClose');

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen);
  iconMenu.style.display = isOpen ? 'none' : 'block';
  iconClose.style.display = isOpen ? 'block' : 'none';
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', false);
    iconMenu.style.display = 'block';
    iconClose.style.display = 'none';
  });
});

// Contact form submission (Formspree via fetch, with inline success/error state)
const form = document.getElementById('contactForm');
const statusBox = document.getElementById('formStatus');
const submitBtn = document.getElementById('submitBtn');

form.addEventListener('submit', async function (e) {
  e.preventDefault();

  if (form.action.includes('YOUR_FORM_ID')) {
    statusBox.textContent = "Form isn't connected yet — replace YOUR_FORM_ID in the code with your real Formspree endpoint (see setup notes).";
    statusBox.className = 'form-status show err';
    return;
  }

  submitBtn.textContent = 'Sending...';
  submitBtn.disabled = true;

  try {
    const response = await fetch(form.action, {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: new FormData(form)
    });

    if (response.ok) {
      statusBox.textContent = "Thanks! Your message has been sent — I'll get back to you soon.";
      statusBox.className = 'form-status show ok';
      form.reset();
    } else {
      statusBox.textContent = 'Something went wrong sending your message. Please try emailing me directly instead.';
      statusBox.className = 'form-status show err';
    }
  } catch (err) {
    statusBox.textContent = 'Network error — please try again or email me directly.';
    statusBox.className = 'form-status show err';
  } finally {
    submitBtn.textContent = 'Send Message';
    submitBtn.disabled = false;
  }
});