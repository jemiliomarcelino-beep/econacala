// EcoNacala — interacções do protótipo
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? '×' : '☰';
    });
  }
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());

  // Os formulários guardam os registos localmente neste navegador.
  const forms = [
    ['reportForm', 'econacala_denuncias', 'Denúncia registada neste dispositivo. Obrigado por ajudares a proteger o ambiente!'],
    ['donationForm', 'econacala_doacoes', 'A tua intenção de contribuir foi registada neste dispositivo. Obrigado!'],
    ['volunteerForm', 'econacala_voluntarios', 'Inscrição registada neste dispositivo. Obrigado por te juntares à comunidade!'],
    ['contactForm', 'econacala_mensagens', 'Mensagem guardada neste dispositivo. Obrigado pelo contacto!']
  ];
  forms.forEach(([id, key, success]) => {
    const form = document.getElementById(id);
    if (!form) return;
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = Object.fromEntries(new FormData(form).entries());
      data.createdAt = new Date().toISOString();
      try {
        const entries = JSON.parse(localStorage.getItem(key) || '[]');
        entries.push(data);
        localStorage.setItem(key, JSON.stringify(entries));
        form.reset();
        form.querySelector('.form-message').textContent = success;
      } catch (error) {
        form.querySelector('.form-message').textContent = 'Não foi possível guardar os dados neste navegador.';
      }
    });
  });

  const checks = [...document.querySelectorAll('[data-commit]')];
  const count = document.querySelector('.commitment-count');
  if (checks.length && count) {
    const key = 'econacala_compromissos';
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(key) || '{}'); } catch (_) {}
    checks.forEach(check => {
      check.checked = Boolean(saved[check.dataset.commit]);
      check.addEventListener('change', () => {
        saved[check.dataset.commit] = check.checked;
        localStorage.setItem(key, JSON.stringify(saved));
        updateCount();
      });
    });
    function updateCount() {
      const total = checks.filter(c => c.checked).length;
      count.textContent = `${total} de ${checks.length} compromissos assumidos`;
    }
    updateCount();
  }
});
