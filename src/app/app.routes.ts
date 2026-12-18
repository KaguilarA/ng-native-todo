import type { Routes } from '@angular/router';
import { todoRoutes } from './features/todo/todo.routes';

// Include the initial screen in Metro's first bundle, even in lazy development mode.
export const routes: Routes = todoRoutes;
