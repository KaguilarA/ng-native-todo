import type { Routes } from '@angular/router';
import { TodoPage } from './pages/todo';
import { TodoStore } from './services/todo.store';
import { todoTabs } from './todo.tabs';

export const todoRoutes: Routes = [{
  path: '',
  providers: [TodoStore],
  children: [
    { path: '', pathMatch: 'full', redirectTo: 'todas' },
    ...todoTabs.map(tab => ({
      path: tab.path,
      data: { filter: tab.title },
      component: TodoPage,
    })),
    { path: '**', redirectTo: 'todas' },
  ],
}];
