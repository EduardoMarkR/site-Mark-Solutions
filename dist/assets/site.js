document.documentElement.classList.add('js');

const menuToggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('#menu');
const mobile = window.matchMedia('(max-width: 670px)');

function closeMenu() {
  menu.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}

function syncMenu() {
  closeMenu();
  menuToggle.hidden = !mobile.matches;
}

syncMenu();
mobile.addEventListener('change', syncMenu);
menuToggle.addEventListener('click', () => {
  const isOpen = menu.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
menu.addEventListener('click', (event) => {
  if (event.target.closest('a[href^="#"]')) closeMenu();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    closeMenu();
    menuToggle.focus();
  }
});

const form = document.querySelector('#brief');
if (form) {
  // Número publicado no site comercial anterior da Mark Solutions.
  const whatsapp = '5511970207381';
  const result = document.querySelector('#brief-result');
  const output = document.querySelector('#brief-text');
  const send = document.querySelector('#send-brief');
  const feedback = document.querySelector('#feedback');

  function resetBrief() {
    result.hidden = true;
    output.value = '';
    send.removeAttribute('href');
    feedback.textContent = '';
  }

  document.querySelectorAll('[data-service]').forEach((link) => {
    link.addEventListener('click', () => {
      form.elements.tipo.value = link.dataset.service;
      resetBrief();
    });
  });

  form.addEventListener('input', (event) => {
    if (event.target.form !== form || !event.target.name) return;
    event.target.setCustomValidity('');
    resetBrief();
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const { nome, negocio, tipo, ideia } = form.elements;
    for (const field of [nome, ideia]) {
      field.setCustomValidity(field.value.trim() ? '' : 'Preencha este campo.');
    }
    if (!form.reportValidity()) return;

    const message = [
      'Olá, Mark Solutions! Gostaria de conversar sobre um projeto.',
      '',
      'Meu nome: ' + nome.value.trim(),
      ...(negocio.value.trim() ? ['Negócio: ' + negocio.value.trim()] : []),
      'Tipo de projeto: ' + tipo.value,
      '',
      'O que eu preciso:',
      ideia.value.trim(),
    ];

    output.value = message.join('\n');
    send.href = 'https://wa.me/' + whatsapp + '?text=' + encodeURIComponent(output.value);
    send.hidden = false;
    result.hidden = false;
    feedback.textContent = 'Briefing pronto. Revise a mensagem e continue pelo WhatsApp.';
    output.focus();
  });

  document.querySelector('#copy-brief').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(output.value);
      feedback.textContent = 'Briefing copiado.';
    } catch {
      output.focus();
      output.select();
      feedback.textContent = 'Texto selecionado. Use a opção de copiar do seu dispositivo.';
    }
  });

  document.querySelector('#download-brief').addEventListener('click', () => {
    const file = new Blob([output.value], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(file);
    const download = document.createElement('a');
    download.href = url;
    download.download = 'briefing-mark-solutions.txt';
    download.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
}
