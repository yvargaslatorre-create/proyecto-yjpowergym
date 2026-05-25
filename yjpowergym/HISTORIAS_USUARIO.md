# Historias de Usuario – YJ POWER GYM

## HU-001: Registro y gestión de usuarios
**Como** administrador del gimnasio  
**Quiero** registrar, editar y consultar los datos de los miembros  
**Para** mantener un control organizado de los clientes, entrenadores y staff

**Criterios de aceptación:**
- El sistema valida campos obligatorios (nombre y email)
- Se puede filtrar por tipo de usuario y buscar por nombre
- El administrador puede cambiar el estado (Activo/Inactivo)
- Se muestra el conteo de usuarios por tipo en tiempo real

---

## HU-002: Gestión de rutinas de entrenamiento
**Como** entrenador  
**Quiero** registrar y consultar las rutinas asignadas a cada usuario  
**Para** hacer seguimiento personalizado del progreso de entrenamiento

**Criterios de aceptación:**
- Se puede asignar tipo de rutina, días, duración y nivel
- El entrenador puede editar o eliminar una rutina existente
- Se muestra el número de usuarios con rutina activa

---

## HU-003: Catálogo de productos y pedidos
**Como** cliente registrado  
**Quiero** consultar el catálogo de productos y generar pedidos de domicilio  
**Para** comprar suplementos y accesorios desde la plataforma

**Criterios de aceptación:**
- El catálogo muestra nombre, precio, stock y estado del producto
- El cliente puede generar un pedido eligiendo producto y cantidad
- El sistema calcula el total automáticamente
- El administrador puede cambiar el estado del pedido

---

## HU-004: Evaluación de entrenadores
**Como** usuario del gimnasio  
**Quiero** calificar con estrellas y dejar un comentario sobre mi entrenador  
**Para** brindar retroalimentación sobre la calidad del servicio

**Criterios de aceptación:**
- El usuario selecciona el número de estrellas (1–5) de forma interactiva
- El comentario es obligatorio para enviar la evaluación
- El administrador puede ver el historial completo y el promedio general
- Las evaluaciones se muestran como tarjetas visuales

---

## HU-005: Reportes y alertas de mantenimiento
**Como** operario o administrador  
**Quiero** reportar fallas en máquinas y ver el estado general del sistema  
**Para** gestionar el mantenimiento y tomar decisiones operativas

**Criterios de aceptación:**
- Se puede registrar un reporte indicando máquina, descripción y prioridad
- El estado del reporte puede avanzar: Pendiente → En revisión → Resuelto
- El dashboard muestra KPIs globales: usuarios, rutinas, productos, evaluaciones
- Los reportes de alta prioridad se destacan visualmente en rojo
