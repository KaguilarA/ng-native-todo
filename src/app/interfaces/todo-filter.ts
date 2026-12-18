import type { todoTabs } from '../features/todo/todo.tabs';

export type TodoFilter = (typeof todoTabs)[number]['title'];
