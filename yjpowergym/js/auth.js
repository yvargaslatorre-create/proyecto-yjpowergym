// ═══════════════════════════════════════════
//  YJ POWER GYM – Auth Module
// ═══════════════════════════════════════════

const USERS = [
  { username: 'admin',       password: 'admin123',  role: 'Administrador', name: 'Carlos Admin' },
  { username: 'entrenador',  password: 'gym2024',   role: 'Entrenador',    name: 'Laura Gómez' },
  { username: 'cliente',     password: 'cliente1',  role: 'Cliente',       name: 'Juan Pérez' },
];

function login() {
  const user = document.getElementById('inputUser').value.trim();
  const pass = document.getElementById('inputPass').value.trim();
  const errEl = document.getElementById('loginError');
  const okEl  = document.getElementById('loginSuccess');

  errEl.classList.add('hidden');
  okEl.classList.add('hidden');

  const found = USERS.find(u => u.username === user && u.password === pass);
  if (!found) {
    errEl.classList.remove('hidden');
    return;
  }

  localStorage.setItem('gym_user', JSON.stringify(found));
  okEl.classList.remove('hidden');
  setTimeout(() => { window.location.href = 'pages/usuarios.html'; }, 1000);
}

function logout() {
  localStorage.removeItem('gym_user');
  window.location.href = '../index.html';
}

function getSession() {
  const raw = localStorage.getItem('gym_user');
  return raw ? JSON.parse(raw) : null;
}

function requireAuth() {
  const session = getSession();
  if (!session) {
    window.location.href = '../index.html';
    return null;
  }
  return session;
}

function updateHeaderRole() {
  const session = getSession();
  const label = document.getElementById('roleLabel');
  const btnOut = document.getElementById('btnLogout');
  if (session && label) {
    label.textContent = session.role + ' · ' + session.name;
    if (btnOut) btnOut.classList.remove('hidden');
  }
}

// Allow Enter key on login
document.addEventListener('DOMContentLoaded', () => {
  updateHeaderRole();
  document.addEventListener('keydown', e => {
    if (e.key === 'Enter' && document.getElementById('inputUser')) login();
  });
});
