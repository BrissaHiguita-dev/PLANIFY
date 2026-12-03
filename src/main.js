
import './styles/global.css';
import './styles/layout.css';
import './styles/components.css';
import { createSidebar } from './components/sidebar.js';
import { createHeader } from './components/header.js';

// Configuración de las secciones de PLANIFY
const sections = {
  dashboard: { title: 'Inicio', load: () => import('./modules/dashboard.js'), fn: 'renderDashboard' },
  tasks: { title: 'Mis tareas', load: () => import('./modules/tasks.js'), fn: 'renderTasks' },
  calendar: { title: 'Calendario', load: () => import('./modules/calendar.js'), fn: 'renderCalendar' },
  habits: { title: 'Hábitos' },
  notes: { title: 'Notas y objetivos' },
  reminders: { title: 'Recordatorios' },
  statistics: { title: 'Estadísticas' },
  finances: { title: 'Finanzas personales' }
};

// Inicializar la aplicación
function initApp() {
  const app = document.querySelector('#app');
  if (!app) throw new Error('No se encontró #app');

  const layout = document.createElement('div');
  layout.className = 'app-layout';

  const sidebar = createSidebar();
  const main = document.createElement('main');
  main.className = 'main-content';

  const content = document.createElement('section');
  content.id = 'page-content';
  content.className = 'page-content';

  // Crear el pie de página
  const footer = document.createElement('footer');
  footer.className = 'app-footer';
  footer.textContent = '© 2026 PLANIFY | Desarrollado por Brissa Higuita Patiño. Todos los derechos reservados.';

  // Agregar encabezado, contenido y pie de página
  main.append(createHeader(), content, footer);
  layout.append(sidebar, main);
  app.replaceChildren(layout);

  // Detectar la selección del menú lateral
  sidebar.addEventListener('click', event => {
    const button = event.target.closest('[data-section]');
    if (!button) return;
    navigateTo(button.dataset.section);
  });

  navigateTo('dashboard');
}

// Navegar entre las secciones
async function navigateTo(name) {
  const content = document.querySelector('#page-content');
  const section = sections[name];
  if (!content || !section) return;

  // Actualizar el menú activo
  document.querySelectorAll('[data-section]').forEach(button => {
    const active = button.dataset.section === name;
    button.classList.toggle('active', active);
    if (active) button.setAttribute('aria-current', 'page');
    else button.removeAttribute('aria-current');
  });

  document.querySelector('.topbar-title').textContent = section.title;

  // Mostrar secciones pendientes de desarrollo
  if (!section.load) {
    content.innerHTML = `<div class="panel"><h2>${section.title}</h2><p>Esta sección se desarrollará en la siguiente etapa.</p></div>`;
    return;
  }

  content.innerHTML = '<div class="loading-container">Cargando...</div>';

  try {
    const module = await section.load();
    content.replaceChildren();
    await module[section.fn]({ container: content, navigateTo });
  } catch (error) {
    console.error(error);
    content.innerHTML = `<div class="error-container"><h2>No se pudo cargar la sección</h2><p>${section.title}</p><button class="primary-button" id="retry">Intentar de nuevo</button></div>`;
    content.querySelector('#retry').addEventListener('click', () => navigateTo(name));
  }
}

// Ejecutar la aplicación cuando cargue el documento
document.addEventListener('DOMContentLoaded', initApp);
