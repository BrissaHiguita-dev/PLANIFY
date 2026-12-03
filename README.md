# PLANIFY -- Planeador digital

PLANIFY es un planeador digital personal desarrollado para organizar tareas, fechas y actividades desde una interfaz sencilla, moderna y adaptable.

## Estado actual del proyecto

Esta versión incluye tres módulos funcionales:

- **Inicio (Dashboard):** muestra un resumen de tareas pendientes, tareas completadas y eventos registrados.
- **Mis tareas:** permite crear tareas con nombre, descripción y fecha de vencimiento; marcarlas como completadas y eliminarlas. También identifica las tareas vencidas.
- **Calendario:** permite visualizar y administrar tareas y eventos mediante una vista mensual interactiva. Incluye navegación entre meses, selección de fechas, consulta de agenda diaria, indicadores visuales de actividades y vistas previas al pasar el cursor sobre los días que contienen registros. También permite registrar eventos con hora, consultar y editar los detalles de tareas y eventos, cambiar fechas, actualizar estados de las tareas y eliminar registros.

Los módulos de **Hábitos**, **Notas y objetivos**, **Recordatorios**, **Estadísticas** y **Finanzas personales** están previstos en la navegación, pero su funcionalidad está pendiente de desarrollo.

## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript con módulos ES
- Vite como servidor de desarrollo y herramienta de compilación
- LocalStorage para almacenar tareas y eventos en el navegador
- Font Awesome 6.5.2 para iconografía

## Requisitos previos

- Node.js y npm instalados.
- Git, si deseas clonar y administrar el repositorio.
- Un navegador web moderno.

## Instalación y ejecución local

1. Clona el repositorio:

   ```bash
   git clone https://github.com/TU_USUARIO/planify-planeador-digital.git
   ```

2. Ingresa a la carpeta del proyecto:

   ```bash
   cd planify-planeador-digital
   ```

3. Instala las dependencias:

   ```bash
   npm install
   ```

4. Inicia el servidor de desarrollo:

   ```bash
   npm run dev
   ```

5. Abre en el navegador la dirección que muestra Vite, normalmente `http://localhost:5173/`.

Si descargaste el proyecto como ZIP, descomprímelo y abre en Visual Studio Code la carpeta que contiene `package.json`.

> Reemplaza `TU_USUARIO` en la dirección de clonación por tu usuario de GitHub.

## Compilar para producción

Genera los archivos optimizados con:

```bash
npm run build
```

El resultado se guarda en la carpeta `dist/`.

Para previsualizar la compilación localmente:

```bash
npm run preview
```

## Estructura del proyecto

```text
PLANIFY/
├── index.html
├── package.json
├── package-lock.json
├── .gitignore
├── public/
│   └── manifest.json
└── src/
    ├── main.js
    ├── components/
    │   ├── header.js
    │   ├── sidebar.js
    │   └── task-card.js
    ├── modules/
    │   ├── dashboard.js
    │   ├── tasks.js
    │   └── calendar.js
    ├── services/
    │   └── storage.js
    └── styles/
        ├── components.css
        ├── global.css
        └── layout.css
```

## Gestión y almacenamiento de datos

Las tareas y los eventos se almacenan en LocalStorage del navegador. Los datos permanecen disponibles en el mismo navegador y dispositivo, pero no se sincronizan automáticamente entre dispositivos o usuarios.

Las tareas incluyen los siguientes datos:

- Nombre de la tarea.
- Descripción.
- Fecha de vencimiento.
- Estado de finalización.
- Fecha de creación.

Los eventos incluyen:

- Nombre del evento.
- Fecha programada.
- Hora (opcional).

Desde el módulo de calendario es posible consultar, editar y eliminar los registros correspondientes a una fecha seleccionada.

Si se borran los datos del navegador, también se pueden perder los datos guardados por PLANIFY.

## Paleta de colores

| Uso | Código |
|---|---|
| Morado principal | `#A78BFA` |
| Rosa | `#FF9EB5` |
| Azul | `#8CCBFA` |
| Verde | `#91DCC0` |
| Amarillo | `#FFD76A` |
| Coral | `#FFA88F` |
| Fondo | `#F8F7FC` |
| Texto | `#353247` |

## Próximas mejoras y funcionalidades pendientes

Para continuar con la evolución de **PLANIFY**, se han definido las siguientes tareas y mejoras:

### 1. Nuevos módulos

- Desarrollar el módulo de seguimiento de hábitos.
- Incorporar un espacio para la gestión de notas y objetivos personales.
- Implementar un sistema de recordatorios y notificaciones.
- Crear un módulo de estadísticas para visualizar la productividad y el cumplimiento de tareas.
- Añadir un módulo de control de finanzas personales para registrar y hacer seguimiento de ingresos y gastos.

### 2. Mejoras funcionales

- Incorporar filtros para consultar tareas y eventos por categoría, estado o fecha.
- Mejorar la gestión de tareas y eventos mediante opciones adicionales de organización.
- Desarrollar el módulo de gestión de usuarios, incluyendo registro, inicio de sesión, autenticación y administración de perfiles.
- Integrar una base de datos para garantizar el almacenamiento persistente, organizado y seguro de la información de cada usuario.

### 3. Optimización y publicación

- Mejorar la experiencia de usuario en dispositivos móviles y optimizar el diseño responsive.
- Realizar pruebas funcionales, de navegación y compatibilidad en diferentes dispositivos y navegadores.
- Corregir errores y optimizar el rendimiento general de la aplicación.
- Preparar la publicación y despliegue del sitio web para permitir el acceso a PLANIFY desde internet.

**Estado del proyecto:** estas funcionalidades se encuentran pendientes de desarrollo y forman parte de la hoja de ruta para las próximas versiones de PLANIFY.

## Autoría y derechos de autor

**PLANIFY** es un proyecto desarrollado por **Brissa Higuita Patiño**, Ingeniera de Sistemas.

© 2026 Brissa Higuita Patiño. Todos los derechos reservados.

El diseño, desarrollo, estructura y código fuente de este proyecto son de autoría de su desarrolladora. Queda prohibida su reproducción, distribución o modificación con fines comerciales sin autorización previa de la autora, salvo los usos permitidos por la legislación aplicable.

**Desarrolladora:** Brissa Higuita Patiño  
**Profesión:** Ingeniera de Sistemas  
**Proyecto:** PLANIFY  
**Año:** 2026