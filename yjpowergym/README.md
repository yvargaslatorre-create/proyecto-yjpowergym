# 🏋️ YJ POWER GYM – Sistema de Gestión Web

Sistema de gestión integral para el centro de entrenamiento **YJ POWER GYM**, desarrollado como proyecto académico.

## 📋 Descripción

Aplicación web que permite gestionar los procesos principales del gimnasio: usuarios, rutinas de entrenamiento, catálogo de productos, pedidos, evaluaciones de entrenadores y reportes de mantenimiento.

## 🚀 Módulos del sistema

| Módulo | Archivo | Descripción |
|---|---|---|
| Inicio / Login | `index.html` | Página principal y autenticación |
| Usuarios | `pages/usuarios.html` | CRUD de miembros del gimnasio |
| Rutinas | `pages/rutinas.html` | Planes de entrenamiento por usuario |
| Productos | `pages/productos.html` | Catálogo, stock y pedidos/domicilios |
| Evaluaciones | `pages/evaluaciones.html` | Calificaciones de entrenadores |
| Reportes | `pages/reportes.html` | Dashboard general y alertas de mantenimiento |

## 👤 Usuarios de prueba

| Usuario | Contraseña | Rol |
|---|---|---|
| admin | admin123 | Administrador |
| entrenador | gym2024 | Entrenador |
| cliente | cliente1 | Cliente |

## 🛠️ Tecnologías usadas

- HTML5
- CSS3 (variables, grid, flexbox, animaciones)
- JavaScript Vanilla (ES6+)
- LocalStorage (persistencia de datos)
- Google Fonts (Bebas Neue + Barlow)

## 📁 Estructura del proyecto

```
yjpowergym/
├── index.html              # Página principal / login
├── README.md               # Este archivo
├── .gitignore              # Archivos excluidos de git
├── HISTORIAS_USUARIO.md    # Las 5 historias de usuario
├── css/
│   └── styles.css          # Estilos globales
├── js/
│   ├── auth.js             # Módulo de autenticación
│   └── app.js              # Utilidades y datos semilla
└── pages/
    ├── usuarios.html       # Gestión de usuarios
    ├── rutinas.html        # Gestión de rutinas
    ├── productos.html      # Catálogo y pedidos
    ├── evaluaciones.html   # Evaluaciones de entrenadores
    └── reportes.html       # Reportes y mantenimiento
```

## ▶️ Cómo ejecutar

1. Clona el repositorio:
```bash
git clone https://github.com/tu-usuario/proyecto-yjpowergym.git
```
2. Entra a la carpeta:
```bash
cd proyecto-yjpowergym
```
3. Abre `index.html` en tu navegador (doble clic o con Live Server en VS Code)

> No requiere instalación de dependencias ni servidor backend. Funciona 100% en el navegador.

## 📝 Historias de usuario

Ver archivo [`HISTORIAS_USUARIO.md`](./HISTORIAS_USUARIO.md)

## 👥 Integrantes del equipo

- Integrante 1 – [Nombre]
- Integrante 2 – [Nombre]
- Integrante 3 – [Nombre]

## 📍 Empresa

**YJ POWER GYM** · Bogotá, Sector Bosa · 2025
