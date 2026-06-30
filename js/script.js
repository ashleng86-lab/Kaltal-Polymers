// Mobile nav toggle
const navToggle = document.getElementById('nav-toggle');
const siteNav = document.getElementById('site-nav');

navToggle && navToggle.addEventListener('click', () => {
  siteNav.classList.toggle('open');
});

// Smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e){
    const href = this.getAttribute('href');
    if(href === '#') return;
    const targetId = href.substring(1);
    const target = document.getElementById(targetId);
    if(target){
      e.preventDefault();
      siteNav.classList.remove('open');
      target.scrollIntoView({behavior:'smooth', block:'start'});
    }
  });
});

// Contact form: mailto handling
const form = document.getElementById('contact-form');
const statusEl = document.getElementById('form-status');
const recipient = 'Kaltalenterprises@gmail.com';

if(form){
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = encodeURIComponent(form.name.value || '');
    const company = encodeURIComponent(form.company.value || '');
    const email = encodeURIComponent(form.email.value || '');
    const phone = encodeURIComponent(form.phone.value || '');
    const product = encodeURIComponent(form.product.value || '');
    const quantity = encodeURIComponent(form.quantity.value || '');
    const message = encodeURIComponent(form.message.value || '');

    const subject = encodeURIComponent(`Kaltal Polymers Quote Request - ${form.name.value || 'No name'}`);

    const bodyLines = [
      `Name: ${decodeURIComponent(name)}`,
      `Company: ${decodeURIComponent(company)}`,
      `Email: ${decodeURIComponent(email)}`,
      `Phone: ${decodeURIComponent(phone)}`,
      `Product Required: ${decodeURIComponent(product)}`,
      `Quantity: ${decodeURIComponent(quantity)}`,
      '',
      `Message:\n${decodeURIComponent(message)}`
    ];

    const body = encodeURIComponent(bodyLines.join('\n'));

    // Build mailto URL
    const mailto = `mailto:${recipient}?subject=${subject}&body=${body}`;

    // Try to open user's mail client
    window.location.href = mailto;

    // Show a status message (in case mail client doesn't open automatically)
    statusEl.textContent = 'If your email client did not open, please send your enquiry to ' + recipient;
  });
}

// Set current year in footer
const yearEl = document.querySelector('.site-footer time');
if(!yearEl){
  const y = document.querySelector('#year');
  if(y) y.textContent = new Date().getFullYear();
}
