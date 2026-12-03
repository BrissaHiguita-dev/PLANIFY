
export function createTaskCard(task, onToggle, onDelete) {
  // Crear el contenedor de la tarjeta
  const item = document.createElement('article');
  item.className = `task-item task-card ${task.completed ? 'done' : ''}`;

  // Convertir la fecha al formato colombiano
  const formattedDate = task.date
    ? new Date(`${task.date}T12:00:00`).toLocaleDateString('es-CO', {
        day: 'numeric', month: 'long', year: 'numeric'
      })
    : 'Sin fecha';

  // Comprobar si la tarea ya superó su fecha de vencimiento
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const isOverdue = task.date && new Date(`${task.date}T00:00:00`) < today && !task.completed;

  // Construir la estructura HTML de la tarjeta
  item.innerHTML = `
    <input type="checkbox" class="task-checkbox" aria-label="Marcar tarea como completada" ${task.completed ? 'checked' : ''}>
    <div class="task-information">
      <h3 class="task-title"></h3>
      <p class="task-description"></p>
      <div class="task-details">
        <span class="task-meta"><i class="fa-regular fa-calendar"></i> <span class="task-date"></span></span>
        <span class="task-status"></span>
      </div>
    </div>
    <button class="delete-button" type="button" aria-label="Eliminar tarea"><i class="fa-solid fa-trash"></i></button>
  `;

  // Insertar la información de la tarea
  item.querySelector('.task-title').textContent = task.title;
  item.querySelector('.task-description').textContent = task.description || 'Sin descripción';
  item.querySelector('.task-date').textContent = formattedDate;

  // Mostrar el estado correspondiente de la tarea
  const status = item.querySelector('.task-status');

  if (task.completed) {
    status.textContent = 'Completada';
    status.className = 'task-status status-completed';
  } else if (isOverdue) {
    status.textContent = 'Vencida';
    status.className = 'task-status status-overdue';
  } else {
    status.textContent = 'Pendiente';
    status.className = 'task-status status-pending';
  }

  // Escuchar cambios en la casilla de finalización
  item.querySelector('.task-checkbox').addEventListener('change', () => onToggle(task.id));

  // Escuchar el botón para eliminar la tarea
  item.querySelector('.delete-button').addEventListener('click', () => onDelete(task.id));

  return item;
}
