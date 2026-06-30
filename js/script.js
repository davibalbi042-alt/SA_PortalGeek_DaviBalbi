const page = document.getElementById('page');
const themeToggle = document.getElementById('theme-toggle');
const joinButton = document.getElementById('join-btn');
const countDisplay = document.querySelector('#count-display strong');
const form = document.getElementById('interest-form');
const messageBox = document.getElementById('form-message');

function setTheme(theme) {
  page.setAttribute('data-theme', theme);
  themeToggle.textContent = theme === 'dark' ? 'Modo Claro' : 'Modo Escuro';
  localStorage.setItem('geekup-theme', theme);
}

function loadTheme() {
  const saved = localStorage.getItem('geekup-theme');
  if (saved === 'dark' || saved === 'light') {
    setTheme(saved);
  }
}

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const current = page.getAttribute('data-theme');
    setTheme(current === 'dark' ? 'light' : 'dark');
  });
}

if (joinButton && countDisplay) {
  joinButton.addEventListener('click', () => {
    let count = parseInt(countDisplay.textContent, 10) || 0;
    count += 1;
    countDisplay.textContent = count;
  });
}

document.addEventListener('click', (event) => {
  if (!event.target.classList.contains('toggle-info')) {
    return;
  }
  const card = event.target.closest('.attraction-card');
  if (!card) {
    return;
  }

  const extra = card.querySelector('.more-info');
  if (!extra) {
    return;
  }

  extra.classList.toggle('active');
  event.target.textContent = extra.classList.contains('active') ? 'Ocultar' : 'Ver mais';
});

if (form) {
  form.addEventListener('submit', (event) => {
    if (!form.checkValidity()) {
      messageBox.textContent = 'Preencha todos os campos obrigatórios corretamente.';
      messageBox.className = 'form-message form-error';
      return;
    }
    event.preventDefault();
    messageBox.textContent = 'Pré-cadastro enviado com sucesso! Obrigado pelo interesse.';
    messageBox.className = 'form-message form-success';
    form.reset();
  });

  form.addEventListener('input', () => {
    if (messageBox) {
      messageBox.textContent = '';
      messageBox.className = 'form-message';
    }
  });
}

loadTheme();
