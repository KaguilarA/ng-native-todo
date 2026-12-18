import { render, screen, userEvent } from '@ng-native/testing';
import { provideWebCompat } from '@ng-native/web-compat';
import { expect, test } from 'vitest';
import { App } from './app.ts';

test('crear, completar, filtrar y eliminar', async () => {
  await render(App, { providers: [provideWebCompat()] });
  const user = userEvent.setup();
  const press = (name: string) => user.press(screen.getByRole('button', { name }));
  await press('Agregar');
  expect(screen.getByText('Progreso · 1 de 3')).toBeTruthy();
  await user.type(screen.getByTestId('draft'), 'Leer');
  await press('Agregar');
  await user.press(screen.getByRole('checkbox', {name: 'Leer'}));
  expect(screen.getByText('Progreso · 2 de 4')).toBeTruthy();
  await press('Pendientes');
  expect(screen.queryByText('Leer')).toBeNull();
  await press('Hechas');
  await press('Eliminar Leer');
  expect(screen.getByText('Progreso · 1 de 3')).toBeTruthy();
});

