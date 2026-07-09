const CONTACT_EMAIL = 'immenscreative@gmail.com';

// Footer year
document.getElementById('footerYear').textContent = `© ${new Date().getFullYear()} Immens Creative`;

// Scroll reveal
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && revealEls.length) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
  revealEls.forEach(el => revealObserver.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('in-view'));
}

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Copy email button
const copyBtn = document.getElementById('copyEmailBtn');

function fallbackCopy(text) {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch (e) {
    ok = false;
  }
  document.body.removeChild(textarea);
  return ok;
}

function showCopied() {
  const original = copyBtn.textContent;
  copyBtn.textContent = 'Copiado';
  copyBtn.classList.add('copied');
  setTimeout(() => {
    copyBtn.textContent = original;
    copyBtn.classList.remove('copied');
  }, 2000);
}

copyBtn.addEventListener('click', () => {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(CONTACT_EMAIL).then(showCopied, () => {
      if (fallbackCopy(CONTACT_EMAIL)) showCopied();
    });
  } else if (fallbackCopy(CONTACT_EMAIL)) {
    showCopied();
  }
});

// Service card CTAs -> preselect service in the form and scroll to contact
document.querySelectorAll('.svc-cta').forEach(btn => {
  btn.addEventListener('click', () => {
    const service = btn.dataset.service;
    const select = document.getElementById('fServicio');
    if (select) select.value = service;
    document.getElementById('contacto').scrollIntoView({ behavior: 'smooth' });
    document.getElementById('fNombre').focus({ preventScroll: true });
  });
});

// Contact form -> build a mailto link with the entered details
const form = document.getElementById('contactForm');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const nombre = document.getElementById('fNombre').value.trim();
  const email = document.getElementById('fEmail').value.trim();
  const servicio = document.getElementById('fServicio').value;
  const mensaje = document.getElementById('fMensaje').value.trim();

  const subject = `Consulta — ${servicio}`;
  const body =
    `Nombre: ${nombre}\n` +
    `Email: ${email}\n` +
    `Servicio: ${servicio}\n\n` +
    `Mensaje:\n${mensaje}`;

  const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.location.href = mailtoUrl;
});
