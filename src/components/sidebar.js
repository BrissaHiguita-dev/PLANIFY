const navigation = [
  ['dashboard', 'Inicio', 'fa-house'],
  ['tasks', 'Mis tareas', 'fa-list-check'],
  ['calendar', 'Calendario', 'fa-calendar-days'],
  ['habits', 'Hábitos', 'fa-seedling'],
  ['notes', 'Notas y objetivos', 'fa-note-sticky'],
  ['reminders', 'Recordatorios', 'fa-bell'],
  ['statistics', 'Estadísticas', 'fa-chart-pie'],
  ['finances', 'Finanzas', 'fa-wallet']
];

export function createSidebar() {
  const aside = document.createElement('aside');
  aside.className = 'sidebar';
  aside.innerHTML = `
    <div class="brand">
      <div class="brand-mark"><i class="fa-solid fa-feather-pointed"></i></div>
      <span class="brand-name">PLANIFY</span>
    </div>
    <div class="nav-label">MENÚ PRINCIPAL</div>
    <nav class="nav-list" aria-label="Navegación principal">
      ${navigation.map(([id, label, icon]) => `
        <button class="nav-link ${id === 'dashboard' ? 'active' : ''}" data-section="${id}" type="button">
          <i class="fa-solid ${icon}"></i><span>${label}</span>
        </button>
      `).join('')}
    </nav>
    <div class="sidebar-bottom">
      <strong>✨ Un día a la vez</strong><br>
      Pequeños pasos también te acercan a tus grandes metas.
    </div>
  `;
  return aside;
}
