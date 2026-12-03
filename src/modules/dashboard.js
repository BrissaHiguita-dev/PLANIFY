import { getTasks, getEvents } from '../services/storage.js';

export function renderDashboard({ container, navigateTo }) {
  const tasks = getTasks();
  const events = getEvents();
  const pending = tasks.filter(task => !task.completed).length;
  const completed = tasks.filter(task => task.completed).length;
  const today = new Date();
  const dateText = today.toLocaleDateString('es-CO', { weekday:'long', day:'numeric', month:'long', year:'numeric' });
  const hour = today.getHours();
  const greeting = hour < 12 ? '¡Buenos días!' : hour < 18 ? '¡Buenas tardes!' : '¡Buenas noches!';
  container.innerHTML = `
    <section class="welcome-card">
      <div><span class="welcome-date">${dateText}</span><h1>${greeting}</h1>
      <h2>Bienvenida a PLANIFY 💜</h2>
      <p>Tu espacio personal para organizar tus días, cumplir tus metas y llevar el control de tu vida.</p></div>
      <div class="welcome-decoration"><span>✨</span><span>📅</span><span>💜</span></div>
    </section>
    <div class="section-heading"><h2>Resumen de tu organización</h2><p>Un vistazo rápido a tu progreso.</p></div>
    <div class="stats-grid">
      <article class="stat-card"><small><i class="fa-regular fa-hourglass-half"></i> Tareas pendientes</small><strong>${pending}</strong></article>
      <article class="stat-card"><small><i class="fa-regular fa-circle-check"></i> Tareas completadas</small><strong>${completed}</strong></article>
      <article class="stat-card"><small><i class="fa-regular fa-calendar"></i> Eventos guardados</small><strong>${events.length}</strong></article>
    </div>
    <div class="section-heading"><h2>Accesos rápidos</h2><p>Selecciona una sección para comenzar.</p></div>
    <div class="quick-access-grid">
      <button class="quick-card" data-go="tasks"><span>📝</span><h3>Mis tareas</h3><p>Organiza tus pendientes.</p></button>
      <button class="quick-card" data-go="calendar"><span>📅</span><h3>Calendario</h3><p>Planifica tus fechas.</p></button>
      <button class="quick-card" data-go="habits"><span>🌱</span><h3>Mis hábitos</h3><p>Construye nuevas rutinas.</p></button>
    </div>`;
  container.querySelectorAll('[data-go]').forEach(button => button.addEventListener('click', () => navigateTo(button.dataset.go)));
}
