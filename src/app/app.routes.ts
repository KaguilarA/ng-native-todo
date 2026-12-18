import type { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadChildren: () => import('./features/todo/todo.routes').then(m => m.todoRoutes) },
];
