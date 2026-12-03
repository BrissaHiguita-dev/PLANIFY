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

export function getTasks() {
  return readAll().tasks || [];
}

export function saveTask(task) {
  const data = readAll();
  data.tasks = [...(data.tasks || []), task];
  writeAll(data);
  return task;
}

export function updateTask(id, changes) {
  const data = readAll();
  data.tasks = (data.tasks || []).map(task => task.id === id ? { ...task, ...changes } : task);
  writeAll(data);
}

export function deleteTask(id) {
  const data = readAll();
  data.tasks = (data.tasks || []).filter(task => task.id !== id);
  writeAll(data);
}

export function getEvents() {
  return readAll().events || [];
}

export function saveEvent(event) {
  const data = readAll();
  data.events = [...(data.events || []), event];
  writeAll(data);
  return event;
}

export function deleteEvent(id) {
  const data = readAll();
  data.events = (data.events || []).filter(event => event.id !== id);
  writeAll(data);
}
