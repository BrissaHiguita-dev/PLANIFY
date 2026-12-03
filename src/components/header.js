export function createHeader() {
  const header = document.createElement('header');
  header.className = 'topbar';
  const date = new Date().toLocaleDateString('es-CO', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  });
  header.innerHTML = `
    <div>
      <h1 class="topbar-title">Mi espacio</h1>
      <div class="topbar-date">${date}</div>
    </div>
    <div class="topbar-actions">
      <button class="icon-button" type="button" aria-label="Notificaciones"><i class="fa-regular fa-bell"></i></button>
      <div class="avatar" title="Mi perfil">P</div>
    </div>
  `;
  return header;
}
