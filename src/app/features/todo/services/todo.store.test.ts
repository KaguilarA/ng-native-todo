import { expect, test } from 'vitest';
import { TodoStore } from './todo.store';

test('iniciar, pausar, completar y reabrir mantienen la identidad', () => {
  const store = new TodoStore();
  expect(store.add('  ')).toBe(false);
  store.add('  Leer  ');
  const task = store.tasks()[0];
  expect(task.title).toBe('Leer');
  for (const status of ['Pendientes', 'Por hacer', 'Completadas', 'Por hacer'] as const) {
    store.setStatus(task.id, status);
    expect(store.filtered(status)[0].id).toBe(task.id);
    expect(store.filtered('Todas')).toHaveLength(4);
    expect(store.percent()).toBe(status === 'Completadas' ? 50 : 25);
  }
});

test('una lista vacía muestra progreso cero', () => {
  const store = new TodoStore();
  store.tasks().forEach(task => store.remove(task.id));
  expect(store.percent()).toBe(0);
  expect(store.filtered('Todas')).toHaveLength(0);
});
