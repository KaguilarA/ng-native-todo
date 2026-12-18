import { computed, Injectable, signal } from '@angular/core';
import type { Todo, TodoFilter } from '../../../interfaces';

@Injectable()
export class TodoStore {
  private readonly rows = signal<readonly Todo[]>([
    {id: 1, title: 'Abrir la demo', status: 'Completadas'},
    {id: 2, title: 'Crear mi primera tarea', status: 'Por hacer'},
    {id: 3, title: 'Probar los filtros', status: 'Pendientes'}
  ]);
  private next = 4;

  public readonly tasks = this.rows.asReadonly();
  public readonly done = computed(() => this.tasks().filter(task => task.status === 'Completadas').length);
  public readonly percent = computed(() => 100 * this.done() / (this.tasks().length || 1));
  public filtered(filter: TodoFilter): readonly Todo[] {
    return filter === 'Todas' ? this.tasks() : this.tasks().filter(task => task.status === filter);
  }

  public add(value: string): boolean {
    const title = value.trim();
    if (!title) return false;
    this.rows.update(rows => [{ id: this.next++, title, status: 'Por hacer' }, ...rows]);
    return true;
  }

  public setStatus(id: number, status: Todo['status']): void {
    this.rows.update(rows => rows.map(task => task.id === id ? { ...task, status } : task));
  }

  public remove(id: number): void {
    this.rows.update(rows => rows.filter(task => task.id !== id));
  }
}
