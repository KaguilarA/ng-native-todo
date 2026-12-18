import type { TodoFilter } from './todo-filter';

export interface Todo {
  readonly id: number;
  readonly title: string;
  readonly status: Exclude<TodoFilter, 'Todas'>;
}
