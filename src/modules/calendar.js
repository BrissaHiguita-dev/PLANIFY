import { getEvents, saveEvent, deleteEvent } from '../services/storage.js';

const monthNames = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const weekdays = ['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'];

export function renderCalendar({ container }) {
  let shown = new Date();
  let selected = toISO(new Date());

  container.innerHTML = `
    <div class="page-heading"><div><h1>Calendario 📅</h1><p>Visualiza tus fechas y guarda tus eventos importantes.</p></div></div>
    <div class="calendar-panel">
      <div class="calendar-toolbar">
        <button class="icon-button" id="previous" aria-label="Mes anterior"><i class="fa-solid fa-chevron-left"></i></button>
        <h2 id="month-title"></h2>
        <button class="icon-button" id="next" aria-label="Mes siguiente"><i class="fa-solid fa-chevron-right"></i></button>
      </div>
      <div class="calendar-grid" id="calendar-grid"></div>
    </div>
    <div class="calendar-events panel">
      <div class="page-heading"><div><h2 id="selected-title">Eventos</h2><p>Agrega una actividad para la fecha seleccionada.</p></div></div>
      <form id="event-form" class="form-row">
        <input class="form-control" id="event-title" placeholder="Nombre del evento" required style="flex:1">
        <input class="form-control" id="event-time" type="time" aria-label="Hora">
        <button class="primary-button" type="submit"><i class="fa-solid fa-plus"></i> Agregar</button>
      </form>
      <div class="task-list" id="event-list"></div>
    </div>`;

  const grid = container.querySelector('#calendar-grid');
  const title = container.querySelector('#month-title');
  const eventList = container.querySelector('#event-list');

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

    for (let index = 0; index < 42; index++) {
      let day, date, inMonth = true;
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
      const cell = document.createElement('button');
      cell.type = 'button';
      cell.className = 'calendar-day';
      if (!inMonth) cell.classList.add('muted');
      if (iso === toISO(new Date())) cell.classList.add('today');
      if (iso === selected) cell.classList.add('selected');
      const count = events.filter(event => event.date === iso).length;
      cell.innerHTML = `<span class="day-number">${day}</span>${count ? `<div class="day-dots">${'<span class="day-dot"></span>'.repeat(Math.min(count,4))}</div>` : ''}`;
      cell.addEventListener('click', () => {
        selected = iso;
        shown = new Date(date.getFullYear(), date.getMonth(), 1);
        draw();
      });
      grid.append(cell);
    }
    drawEvents();
  }

  function drawEvents() {
    const dateLabel = new Date(`${selected}T12:00:00`).toLocaleDateString('es-CO', { day:'numeric', month:'long', year:'numeric' });
    container.querySelector('#selected-title').textContent = `Eventos del ${dateLabel}`;
    eventList.replaceChildren();
    const matches = getEvents().filter(event => event.date === selected);
    if (!matches.length) {
      eventList.innerHTML = '<div class="empty-state">No hay eventos para esta fecha.</div>';
      return;
    }
    matches.forEach(event => {
      const row = document.createElement('div');
      row.className = 'task-item';
      const name = document.createElement('span');
      name.className = 'task-title';
      name.textContent = event.title;
      const time = document.createElement('span');
      time.className = 'task-meta';
      time.textContent = event.time || 'Sin hora';
      const remove = document.createElement('button');
      remove.className = 'delete-button';
      remove.type = 'button';
      remove.innerHTML = '<i class="fa-solid fa-trash"></i>';
      remove.setAttribute('aria-label', 'Eliminar evento');
      remove.addEventListener('click', () => { deleteEvent(event.id); draw(); });
      row.append(name, time, remove);
      eventList.append(row);
    });
  }

  container.querySelector('#previous').addEventListener('click', () => {
    shown = new Date(shown.getFullYear(), shown.getMonth() - 1, 1);
    draw();
  });
  container.querySelector('#next').addEventListener('click', () => {
    shown = new Date(shown.getFullYear(), shown.getMonth() + 1, 1);
    draw();
  });
  container.querySelector('#event-form').addEventListener('submit', event => {
    event.preventDefault();
    const input = container.querySelector('#event-title');
    const time = container.querySelector('#event-time');
    const eventTitle = input.value.trim();
    if (!eventTitle) return;
    saveEvent({ id: crypto.randomUUID(), title: eventTitle, date: selected, time: time.value });
    input.value = '';
    time.value = '';
    draw();
  });

  draw();
}

function toISO(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
