const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();

document.getElementById('enquiry-form').addEventListener('submit', function(event) {
  event.preventDefault();
  const data = new FormData(this);
  const message = [
    'Hello Madurai Hot Tea, I am interested in a franchise.',
    `Name: ${data.get('name')}`,
    `Phone: ${data.get('phone')}`,
    `Preferred location: ${data.get('location')}`,
    `Message: ${data.get('message') || 'Please share franchise details.'}`
  ].join('\n');
  const url = `https://wa.me/919789760909?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank', 'noopener');
});
