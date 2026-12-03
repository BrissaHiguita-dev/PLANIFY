
import { getTasks, saveTask, updateTask, deleteTask } from '../services/storage.js';
import { createTaskCard } from '../components/task-card.js';

export function renderTasks({ container }) {
  // Construir la interfaz del módulo de tareas
  container.innerHTML = `
    <div class="page-heading">
      <div>
        <h1>Mis tareas 📝</h1>
        <p>Organiza tus actividades y cumple tus objetivos.</p>
      </div>
    </div>
    <div class="panel">
      <h3>Agregar nueva tarea</h3>
      <form id="task-form">
        <div class="form-group">
          <label for="task-title">Nombre de la tarea *</label>
          <input class="form-control" id="task-title" type="text" placeholder="Ej. Entregar proyecto" required maxlength="100">
        </div>
        <div class="form-group">
          <label for="task-description">Descripción de la tarea</label>
          <textarea class="form-control" id="task-description" placeholder="Describe los detalles de tu actividad..." rows="3" maxlength="500"></textarea>
        </div>
        <div class="form-group">
          <label for="task-date">Fecha de vencimiento *</label>
          <input class="form-control" id="task-date" type="date" required>
        </div>
        <button class="primary-button" type="submit"><i class="fa-solid fa-plus"></i> Agregar tarea</button>
      </form>
    </div>
    <div class="section-heading">
      <h2>Mis actividades</h2>
      <p>Consulta y administra tus tareas.</p>
    </div>
    <div class="task-list" id="task-list"></div>
  `;

  // Obtener referencias al formulario y al listado
  const list = container.querySelector('#task-list');
  const form = container.querySelector('#task-form');

  // Consultar y mostrar las tareas guardadas
  function refreshTasks() {
    const tasks = getTasks().sort((a, b) => {
      if (a.completed !== b.completed) return Number(a.completed) - Number(b.completed);
      return (a.date || '').localeCompare(b.date || '');
    });

    list.replaceChildren();

    // Mostrar mensaje cuando no existen tareas
    if (tasks.length === 0) {
      list.innerHTML = `<div class="empty-state"><i class="fa-regular fa-clipboard" style="font-size:35px"></i><p>Aún no tienes tareas registradas.</p><p>¡Agrega tu primera actividad!</p></div>`;
      return;
    }

    // Crear una tarjeta para cada tarea
    tasks.forEach(task => {
      const taskCard = createTaskCard(
        task,
        // Cambiar el estado de la tarea
        (id) => {
          const currentTask = getTasks().find(item => item.id === id);
          if (!currentTask) return;
          updateTask(id, { completed: !currentTask.completed });
          refreshTasks();
        },
        // Eliminar una tarea con confirmación
        (id) => {
          if (confirm('¿Deseas eliminar esta tarea?')) {
            deleteTask(id);
            refreshTasks();
          }
        }
      );
      list.appendChild(taskCard);
    });
  }

  // Registrar una nueva tarea
  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const title = container.querySelector('#task-title').value.trim();
    const description = container.querySelector('#task-description').value.trim();
    const date = container.querySelector('#task-date').value;

    // Validar los campos obligatorios
    if (!title || !date) {
      alert('Completa el nombre y la fecha de vencimiento.');
      return;
    }

    // Crear el objeto con los datos de la tarea
    const newTask = {
      id: crypto.randomUUID(),
      title,
      description,
      date,
      completed: false,
      createdAt: new Date().toISOString()
    };

    // Guardar, limpiar el formulario y actualizar el listado
    saveTask(newTask);
    form.reset();
    refreshTasks();
  });

  // Mostrar las tareas al ingresar al módulo
  refreshTasks();
}
