const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#nav');
const mobile = window.matchMedia('(max-width: 850px)');

function syncMenu() {
  menu.hidden = !mobile.matches;
  nav.hidden = mobile.matches && menu.getAttribute('aria-expanded') === 'false';
}

function closeMenu() {
  menu.setAttribute('aria-expanded', 'false');
  syncMenu();
}

menu.addEventListener('click', () => {
  const expanded = menu.getAttribute('aria-expanded') === 'true';
  menu.setAttribute('aria-expanded', String(!expanded));
  syncMenu();
});

nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menu.focus();
  }
});
mobile.addEventListener('change', closeMenu);
syncMenu();

const form = document.querySelector('#consultant-form');
const phone = form.elements.whatsapp;
form.hidden = false;

phone.addEventListener('input', () => phone.setCustomValidity(''));
form.addEventListener('submit', event => {
  event.preventDefault();
  const digits = phone.value.replace(/\D/g, '');
  const local = digits.length >= 12 && digits.startsWith('55') ? digits.slice(2) : digits;
  if (!/^\d{10,11}$/.test(local)) {
    phone.setCustomValidity('Informe um número de WhatsApp com DDD.');
    phone.reportValidity();
    return;
  }

  const data = new FormData(form);
  const lines = [
    'Olá, quero me candidatar a consultor da PP Proteção Veicular.',
    'Nome: ' + data.get('nome').trim(),
    'WhatsApp: ' + phone.value.trim(),
    'Cidade / UF: ' + data.get('cidade').trim(),
    'Experiência em vendas: ' + data.get('experiencia'),
  ];
  const url = 'https://wa.me/5511988946967?text=' + encodeURIComponent(lines.join('\n'));
  window.location.assign(url);
});

