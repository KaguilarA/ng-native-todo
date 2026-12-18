import { inject, provideAppInitializer } from '@angular/core';
import { Router } from '@angular/router';
import { render, screen, userEvent, settle } from '@ng-native/testing';
import { SvgImages } from '@ng-native/icons';
import { expect, test, vi } from 'vitest';
import { App } from './app';
import { appProviders } from './app.config';

test('conserva tareas al navegar por los cuatro filtros', async () => {
  let router!: Router;
  await render(App, { providers: [
    ...appProviders(),
    provideAppInitializer(() => { router = inject(Router); }),
  ] });
  const user = userEvent.setup();
  const press = (name: string) => user.press(screen.getByRole('button', { name }));
  const go = async (url: string) => {
    await router.navigateByUrl(url);
    await settle();
    expect(router.url).toBe(url);
  };
  await screen.findByText('Todas · 3');
  await press('Agregar');
  await user.type(screen.getByTestId('draft'), 'Leer');
  await press('Agregar');
  await go('/por-hacer');
  expect(screen.getByText('Por hacer · 2')).toBeTruthy();
  await user.press(screen.getAllByRole('button', {name: 'Iniciar'})[0]);
  expect(screen.queryByText('Leer')).toBeNull();
  await go('/pendientes');
  await user.press(screen.getByRole('checkbox', {name: 'Leer'}));
  await go('/completadas');
  expect(screen.getByText('Progreso · 2 de 4')).toBeTruthy();
  await press('Eliminar Leer');
  await go('/todas');
  expect(screen.getByText('Progreso · 1 de 3')).toBeTruthy();
});

test.each(['android', 'ios'] as const)('envía cuatro títulos e iconos a Fabric en %s', async os => {
  const draw = vi.spyOn(SvgImages.prototype, 'render').mockResolvedValue({ uri: 'test://tab' });
  try {
    const { fabric } = await render(App, { os, providers: appProviders() });
    await screen.findByText('Todas · 3');
    await settle();
    const nodes = [...fabric.committed];
    for (const node of nodes) nodes.push(...node.children);
    const tabs = nodes.filter(node => node.viewName.startsWith('RNSTabsScreen'));
    expect(tabs.map(tab => tab.props.title)).toEqual(['Todas', 'Por hacer', 'Pendientes', 'Completadas']);
    expect(new Set(draw.mock.calls.map(([svg]) => svg)).size).toBe(4);
    for (const { props } of tabs) {
      if (os === 'android') {
        expect(props.standardAppearance).toMatchObject({ tabBarItemLabelVisibilityMode: 'labeled' });
        expect(props.imageIconResource).toBeTruthy();
      } else {
        expect(props.iconImageSource).toBeTruthy();
      }
    }
  } finally {
    draw.mockRestore();
  }
});
