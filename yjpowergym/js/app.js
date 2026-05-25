// ═══════════════════════════════════════════
//  YJ POWER GYM – App Utilities & Data Store
// ═══════════════════════════════════════════

// ── Seed data ──────────────────────────────
const DEFAULT_USERS = [
  { id: 1, nombre: 'Juan Pérez',      email: 'juan@email.com',  telefono: '3001234567', tipo: 'Cliente',     estado: 'Activo',   membresia: 'Mensual',   fecha: '2025-01-10' },
  { id: 2, nombre: 'María López',     email: 'maria@email.com', telefono: '3109876543', tipo: 'Cliente',     estado: 'Activo',   membresia: 'Trimestral', fecha: '2025-02-05' },
  { id: 3, nombre: 'Laura Gómez',     email: 'laura@gym.com',   telefono: '3201112233', tipo: 'Entrenador',  estado: 'Activo',   membresia: '—',          fecha: '2024-08-01' },
  { id: 4, nombre: 'Pedro Ruiz',      email: 'pedro@email.com', telefono: '3154445566', tipo: 'Cliente',     estado: 'Inactivo', membresia: 'Mensual',   fecha: '2024-12-20' },
  { id: 5, nombre: 'Carlos Admin',    email: 'admin@gym.com',   telefono: '3007778899', tipo: 'Admin',       estado: 'Activo',   membresia: '—',          fecha: '2024-01-01' },
];

const DEFAULT_RUTINAS = [
  { id: 1, usuario: 'Juan Pérez',   entrenador: 'Laura Gómez', tipo: 'Fuerza',      dias: 'Lun-Mié-Vie', duracion: '60 min', nivel: 'Intermedio', fecha: '2025-03-01' },
  { id: 2, usuario: 'María López',  entrenador: 'Laura Gómez', tipo: 'Cardio',      dias: 'Mar-Jue',     duracion: '45 min', nivel: 'Básico',      fecha: '2025-03-10' },
  { id: 3, usuario: 'Pedro Ruiz',   entrenador: 'Laura Gómez', tipo: 'Funcional',   dias: 'Lun-Vie',     duracion: '50 min', nivel: 'Avanzado',    fecha: '2025-02-15' },
];

const DEFAULT_PRODUCTOS = [
  { id: 1, nombre: 'Proteína Whey 1kg',   categoria: 'Suplemento',  precio: 85000,  stock: 12, estado: 'Disponible' },
  { id: 2, nombre: 'Creatina 300g',        categoria: 'Suplemento',  precio: 45000,  stock: 8,  estado: 'Disponible' },
  { id: 3, nombre: 'Botella Termo',        categoria: 'Accesorio',   precio: 32000,  stock: 0,  estado: 'Agotado'    },
  { id: 4, nombre: 'Guantes Entrenamiento', categoria: 'Accesorio', precio: 28000,  stock: 15, estado: 'Disponible' },
  { id: 5, nombre: 'BCAA 250g',            categoria: 'Suplemento',  precio: 55000,  stock: 5,  estado: 'Disponible' },
];

const DEFAULT_EVALUACIONES = [
  { id: 1, cliente: 'Juan Pérez',  entrenador: 'Laura Gómez', calificacion: 5, comentario: 'Excelente atención y seguimiento detallado.', fecha: '2025-04-10' },
  { id: 2, cliente: 'María López', entrenador: 'Laura Gómez', calificacion: 4, comentario: 'Muy buena metodología, recomendada.', fecha: '2025-04-15' },
  { id: 3, cliente: 'Pedro Ruiz',  entrenador: 'Laura Gómez', calificacion: 3, comentario: 'Buena, pero falta más personalización.', fecha: '2025-04-20' },
];

const DEFAULT_PEDIDOS = [
  { id: 1, cliente: 'Juan Pérez',  producto: 'Proteína Whey 1kg', cantidad: 1, total: 85000, estado: 'Entregado', fecha: '2025-04-05' },
  { id: 2, cliente: 'María López', producto: 'BCAA 250g',         cantidad: 2, total: 110000, estado: 'En camino', fecha: '2025-04-18' },
  { id: 3, cliente: 'Pedro Ruiz',  producto: 'Creatina 300g',     cantidad: 1, total: 45000,  estado: 'Pendiente', fecha: '2025-04-22' },
];

// ── Storage helpers ─────────────────────────
function getData(key, defaults) {
  const raw = localStorage.getItem(key);
  if (!raw) { localStorage.setItem(key, JSON.stringify(defaults)); return defaults; }
  return JSON.parse(raw);
}
function saveData(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}
function nextId(arr) {
  return arr.length ? Math.max(...arr.map(i => i.id)) + 1 : 1;
}

// ── Format helpers ──────────────────────────
function fmtPesos(n) {
  return '$ ' + Number(n).toLocaleString('es-CO');
}
function fmtStars(n) {
  return '★'.repeat(n) + '☆'.repeat(5 - n);
}

// ── Modal helpers ───────────────────────────
function openModal(id) { document.getElementById(id).classList.remove('hidden'); }
function closeModal(id) { document.getElementById(id).classList.add('hidden'); }

// ── Toast ───────────────────────────────────
function toast(msg, type = 'success') {
  const t = document.createElement('div');
  t.className = `alert alert-${type}`;
  t.style.cssText = 'position:fixed;bottom:1.5rem;right:1.5rem;z-index:9999;min-width:220px;animation:fadeUp .25s ease';
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3000);
}
