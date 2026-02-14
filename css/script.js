// Menu mobile + pequenos extras (opcional)
const btn = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');

if (btn && nav) {
  btn.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    btn.setAttribute('aria-expanded', String(open));
  });

  // Fecha o menu ao clicar em um link (no mobile)
  nav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      nav.classList.remove('is-open');
      btn.setAttribute('aria-expanded', 'false');
    });
  });
}

// Ano no rodapé
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// "Envio" do formulário (não envia para servidor; só simula)
const form = document.getElementById('contactForm');
const statusEl = document.getElementById('formStatus');

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (statusEl) statusEl.textContent = 'Mensagem pronta! (Exemplo) Configure um backend ou serviço de formulário para enviar de verdade.';
    form.reset();
  });
}
