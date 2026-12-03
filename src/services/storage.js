const STORAGE_KEY = 'planify_data_v1';

function readAll() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || { tasks: [], events: [] };
  } catch {
    return { tasks: [], events: [] };
  }
}

function writeAll(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

// Función obtener tarea
export function getTasks() {
  return readAll().tasks || [];
}

// Función Guardar tarea
export function saveTask(task) {
  const data = readAll();
  data.tasks = [...(data.tasks || []), task];
  writeAll(data);
  return task;
}

// Función Actualizar tarea
export function updateTask(id, changes) {
  const data = readAll();
  data.tasks = (data.tasks || []).map(task => task.id === id ? { ...task, ...changes } : task);
  writeAll(data);
}

// Función eliminar tarea
export function deleteTask(id) {
  const data = readAll();
  data.tasks = (data.tasks || []).filter(task => task.id !== id);
  writeAll(data);
}

// Función obtener eventos
export function getEvents() {
  return readAll().events || [];
}

// Función: Guardar un evento
export function saveEvent(event) {
  const data = readAll();
  data.events = [...(data.events || []), event];
  writeAll(data);
  return event;
}


// Función Actualizar la información de un evento existente
export function updateEvent(id, changes) {
  const data = readAll();
  data.events = (data.events || []).map(event =>
    event.id === id ? { ...event, ...changes } : event
  );
  writeAll(data);
}

// Función Eliminar un evento
export function deleteEvent(id) {
  const data = readAll();
  data.events = (data.events || []).filter(event => event.id !== id);
  writeAll(data);
}
