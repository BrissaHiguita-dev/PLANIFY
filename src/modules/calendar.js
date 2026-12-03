
import { getEvents, saveEvent, updateEvent, deleteEvent, getTasks, updateTask, deleteTask } from '../services/storage.js';

const monthNames = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const weekdays = ['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'];

export function renderCalendar({ container }) {
  let shown = new Date();
  let selected = toISO(new Date());
  let editing = null;

  // Construir la interfaz del calendario
  container.innerHTML = `
    <div class="page-heading">
      <div>
        <h1>Calendario 📅</h1>
        <p>Visualiza tus tareas, vencimientos y eventos importantes.</p>
      </div>
    </div>
    <div class="calendar-panel">
      <div class="calendar-toolbar">
        <button class="icon-button" id="previous" type="button" aria-label="Mes anterior"><i class="fa-solid fa-chevron-left"></i></button>
        <h2 id="month-title"></h2>
        <button class="icon-button" id="next" type="button" aria-label="Mes siguiente"><i class="fa-solid fa-chevron-right"></i></button>
      </div>
      <div class="calendar-grid" id="calendar-grid"></div>
      <div class="calendar-legend">
        <span><i class="legend-dot event-dot"></i> Eventos</span>
        <span><i class="legend-dot task-dot"></i> Tareas</span>
      </div>
    </div>
    <div class="calendar-events panel">
      <div class="page-heading">
        <div>
          <h2 id="selected-title">Agenda</h2>
          <p>Selecciona una tarea o evento para ver y editar sus detalles.</p>
        </div>
      </div>
      <form id="event-form" class="form-row">
        <input class="form-control" id="event-title" placeholder="Nombre del evento" required maxlength="100" style="flex:1">
        <input class="form-control" id="event-time" type="time" aria-label="Hora">
        <button class="primary-button" type="submit"><i class="fa-solid fa-plus"></i> Agregar evento</button>
      </form>
      <div class="task-list" id="event-list"></div>
    </div>
    <div class="calendar-modal-overlay" id="calendar-modal">
      <div class="calendar-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div class="calendar-modal-header">
          <h2 id="modal-title">Detalles</h2>
          <button type="button" class="icon-button" id="close-modal" aria-label="Cerrar">×</button>
        </div>
        <form id="detail-form">
          <div class="form-group">
            <label for="detail-title">Nombre *</label>
            <input class="form-control" id="detail-title" required maxlength="100">
          </div>
          <div class="form-group" id="description-group">
            <label for="detail-description">Descripción</label>
            <textarea class="form-control" id="detail-description" rows="3" maxlength="500"></textarea>
          </div>
          <div class="form-group">
            <label for="detail-date">Fecha *</label>
            <input class="form-control" id="detail-date" type="date" required>
          </div>
          <div class="form-group" id="time-group">
            <label for="detail-time">Hora</label>
            <input class="form-control" id="detail-time" type="time">
          </div>
          <div class="form-group" id="status-group">
            <label class="calendar-check-label">
              <input id="detail-completed" type="checkbox">
              Marcar tarea como completada
            </label>
          </div>
          <div class="calendar-modal-actions">
            <button type="button" class="delete-button" id="delete-item">Eliminar</button>
            <button type="button" class="secondary-button" id="cancel-modal">Cancelar</button>
            <button type="submit" class="primary-button">Guardar cambios</button>
          </div>
        </form>
      </div>
    </div>
  `;

  const grid = container.querySelector('#calendar-grid');
  const title = container.querySelector('#month-title');
  const eventList = container.querySelector('#event-list');
  const modal = container.querySelector('#calendar-modal');
  const detailForm = container.querySelector('#detail-form');

  // Detectar los clics de los días desde la cuadrícula
  grid.addEventListener('click', (event) => {
    const dayButton = event.target.closest('.calendar-day[data-date]');
    if (!dayButton || !grid.contains(dayButton)) return;

    selected = dayButton.dataset.date;
    const date = new Date(`${selected}T12:00:00`);
    shown = new Date(date.getFullYear(), date.getMonth(), 1);
    draw();
  });

  // Cerrar la ventana de detalles
  function closeModal() {
    modal.classList.remove('visible');
    editing = null;
  }

  // Abrir los detalles de una tarea o evento
  function openModal(type, item) {
    editing = { type, id: item.id };
    const isTask = type === 'task';

    container.querySelector('#modal-title').textContent = isTask ? 'Detalles de la tarea' : 'Detalles del evento';
    container.querySelector('#detail-title').value = item.title || '';
    container.querySelector('#detail-date').value = item.date || '';
    container.querySelector('#detail-description').value = item.description || '';
    container.querySelector('#detail-time').value = item.time || '';
    container.querySelector('#detail-completed').checked = Boolean(item.completed);

    container.querySelector('#description-group').hidden = !isTask;
    container.querySelector('#status-group').hidden = !isTask;
    container.querySelector('#time-group').hidden = isTask;

    modal.classList.add('visible');
    container.querySelector('#detail-title').focus();
  }

  // Dibujar el calendario mensual
  function draw() {
    const year = shown.getFullYear();
    const month = shown.getMonth();

    title.textContent = `${monthNames[month]} ${year}`;
    grid.replaceChildren();

    weekdays.forEach(day => {
      const el = document.createElement('div');
      el.className = 'calendar-weekday';
      el.textContent = day;
      grid.append(el);
    });

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const previousMonthDays = new Date(year, month, 0).getDate();

    const events = getEvents();
    const tasks = getTasks();

    // Crear las 42 celdas del calendario
    for (let index = 0; index < 42; index++) {
      let day;
      let date;
      let inMonth = true;

      if (index < firstDay) {
        day = previousMonthDays - firstDay + index + 1;
        date = new Date(year, month - 1, day);
        inMonth = false;
      } else if (index >= firstDay + daysInMonth) {
        day = index - firstDay - daysInMonth + 1;
        date = new Date(year, month + 1, day);
        inMonth = false;
      } else {
        day = index - firstDay + 1;
        date = new Date(year, month, day);
      }

      const iso = toISO(date);
      const dayEvents = events.filter(item => item.date === iso);
      const dayTasks = tasks.filter(item => item.date === iso);

      const cell = document.createElement('button');
      cell.type = 'button';
      cell.className = 'calendar-day';
      cell.dataset.date = iso;

      if (!inMonth) cell.classList.add('muted');
      if (iso === toISO(new Date())) cell.classList.add('today');
      if (iso === selected) cell.classList.add('selected');

      const number = document.createElement('span');
      number.className = 'day-number';
      number.textContent = day;
      cell.append(number);

      // Mostrar indicadores de tareas y eventos
      if (dayEvents.length || dayTasks.length) {
        const dots = document.createElement('div');
        dots.className = 'day-dots';

        for (let i = 0; i < Math.min(dayEvents.length, 3); i++) {
          const dot = document.createElement('span');
          dot.className = 'day-dot event-dot';
          dots.append(dot);
        }

        for (let i = 0; i < Math.min(dayTasks.length, 3); i++) {
          const dot = document.createElement('span');
          dot.className = 'day-dot task-dot';
          dots.append(dot);
        }

        cell.append(dots);
      }

      // Mostrar vista previa al pasar el cursor
      if (dayEvents.length || dayTasks.length) {
        const preview = document.createElement('div');
        preview.className = 'calendar-day-preview';

        const previewTitle = document.createElement('strong');
        previewTitle.textContent = `Agenda del ${day}`;
        preview.append(previewTitle);

        dayTasks.forEach(task => {
          const line = document.createElement('p');
          line.textContent = `🟣 ${task.title}${task.completed ? ' ✓' : ''}`;
          preview.append(line);
        });

        dayEvents.forEach(item => {
          const line = document.createElement('p');
          line.textContent = `🟠 ${item.title}${item.time ? ` · ${item.time}` : ''}`;
          preview.append(line);
        });

        cell.append(preview);
        cell.setAttribute('aria-label', `${day}: ${dayTasks.length} tareas y ${dayEvents.length} eventos`);
      }

      grid.append(cell);
    }

    drawEvents();
  }

  // Mostrar las tareas y eventos de la fecha seleccionada
  function drawEvents() {
    const dateLabel = new Date(`${selected}T12:00:00`).toLocaleDateString('es-CO', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });

    container.querySelector('#selected-title').textContent = `Agenda del ${dateLabel}`;
    eventList.replaceChildren();

    const tasks = getTasks().filter(item => item.date === selected);
    const events = getEvents().filter(item => item.date === selected);

    if (!tasks.length && !events.length) {
      eventList.innerHTML = '<div class="empty-state">No hay tareas ni eventos para esta fecha.</div>';
      return;
    }

    // Mostrar las tareas del día
    tasks.forEach(task => {
      const row = document.createElement('button');
      row.type = 'button';
      row.className = 'task-item calendar-clickable-item calendar-task-item';

      const info = document.createElement('span');
      info.className = 'calendar-item-information';

      const name = document.createElement('strong');
      name.textContent = `🟣 ${task.title}`;

      const description = document.createElement('span');
      description.className = 'calendar-task-description';
      description.textContent = task.description || 'Sin descripción';

      const status = document.createElement('span');
      status.className = task.completed ? 'calendar-status completed' : 'calendar-status pending';
      status.textContent = task.completed ? 'Completada' : 'Pendiente';

      info.append(name, description, status);
      row.append(info);
      row.addEventListener('click', () => openModal('task', task));
      eventList.append(row);
    });

    // Mostrar los eventos del día
    events.forEach(item => {
      const row = document.createElement('div');
      row.className = 'task-item calendar-event-item';

      const open = document.createElement('button');
      open.type = 'button';
      open.className = 'calendar-clickable-item calendar-event-open';

      const name = document.createElement('strong');
      name.textContent = `🟠 ${item.title}`;

      const time = document.createElement('span');
      time.className = 'task-meta';
      time.textContent = item.time || 'Sin hora';

      open.append(name, time);
      open.addEventListener('click', () => openModal('event', item));

      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'delete-button';
      remove.innerHTML = '<i class="fa-solid fa-trash"></i>';
      remove.setAttribute('aria-label', 'Eliminar evento');

      remove.addEventListener('click', () => {
        if (confirm('¿Deseas eliminar este evento?')) {
          deleteEvent(item.id);
          draw();
        }
      });

      row.append(open, remove);
      eventList.append(row);
    });
  }

  // Guardar los cambios de una tarea o evento
  detailForm.addEventListener('submit', event => {
    event.preventDefault();
    if (!editing) return;

    const changes = {
      title: container.querySelector('#detail-title').value.trim(),
      date: container.querySelector('#detail-date').value
    };

    if (!changes.title || !changes.date) return;

    if (editing.type === 'task') {
      changes.description = container.querySelector('#detail-description').value.trim();
      changes.completed = container.querySelector('#detail-completed').checked;
      updateTask(editing.id, changes);
    } else {
      changes.time = container.querySelector('#detail-time').value;
      updateEvent(editing.id, changes);
    }

    selected = changes.date;
    shown = new Date(`${selected}T12:00:00`);
    shown = new Date(shown.getFullYear(), shown.getMonth(), 1);

    closeModal();
    draw();
  });

  // Eliminar una tarea o evento desde sus detalles
  container.querySelector('#delete-item').addEventListener('click', () => {
    if (!editing || !confirm('¿Deseas eliminar este elemento?')) return;

    if (editing.type === 'task') {
      deleteTask(editing.id);
    } else {
      deleteEvent(editing.id);
    }

    closeModal();
    draw();
  });

  // Controles de la ventana de detalles
  container.querySelector('#close-modal').addEventListener('click', closeModal);
  container.querySelector('#cancel-modal').addEventListener('click', closeModal);

  modal.addEventListener('click', event => {
    if (event.target === modal) closeModal();
  });

  // Navegar al mes anterior
  container.querySelector('#previous').addEventListener('click', () => {
    shown = new Date(shown.getFullYear(), shown.getMonth() - 1, 1);
    draw();
  });

  // Navegar al mes siguiente
  container.querySelector('#next').addEventListener('click', () => {
    shown = new Date(shown.getFullYear(), shown.getMonth() + 1, 1);
    draw();
  });

  // Registrar un evento en la fecha seleccionada
  container.querySelector('#event-form').addEventListener('submit', event => {
    event.preventDefault();

    const input = container.querySelector('#event-title');
    const time = container.querySelector('#event-time');
    const eventTitle = input.value.trim();

    if (!eventTitle) return;

    saveEvent({
      id: crypto.randomUUID(),
      title: eventTitle,
      date: selected,
      time: time.value
    });

    input.value = '';
    time.value = '';
    draw();
  });

  // Mostrar el calendario al ingresar al módulo
  draw();
}

// Convertir una fecha al formato YYYY-MM-DD
function toISO(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
