const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(l => l.addEventListener('click', () => navLinks.classList.remove('open')));

// menu tabs
document.querySelectorAll('.menu-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.menu-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.menu-panel').forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(tab.dataset.tab).classList.add('active');
  });
});

// reservation form validation (client-side demo only)
const form = document.getElementById('reserveForm');
const status = document.getElementById('resStatus');

function setValid(fieldEl, isValid){
  fieldEl.classList.toggle('invalid', !isValid);
}

form.addEventListener('submit', function(e){
  e.preventDefault();
  let valid = true;

  const name = document.getElementById('rName');
  const email = document.getElementById('rEmail');
  const date = document.getElementById('rDate');
  const time = document.getElementById('rTime');

  const nameField = name.closest('.field');
  const emailField = email.closest('.field');
  const dateField = date.closest('.field');
  const timeField = time.closest('.field');

  const nameOk = name.value.trim().length > 1;
  setValid(nameField, nameOk); if(!nameOk) valid = false;

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
  setValid(emailField, emailOk); if(!emailOk) valid = false;

  const todayStr = new Date().toISOString().split('T')[0];
  const dateOk = date.value && date.value >= todayStr;
  setValid(dateField, dateOk); if(!dateOk) valid = false;

  const timeOk = time.value !== '';
  setValid(timeField, timeOk); if(!timeOk) valid = false;

  if(!valid){
    status.textContent = 'Please fix the highlighted fields above.';
    status.className = 'res-status show';
    status.style.background = 'rgba(239,68,68,0.12)';
    status.style.color = '#fca5a5';
    return;
  }

  status.textContent = `Thanks, ${name.value.trim()}! Your table for ${document.getElementById('rGuests').value} on ${date.value} at ${time.value} is confirmed (demo only — no real booking was made).`;
  status.className = 'res-status show ok';
  form.reset();
});