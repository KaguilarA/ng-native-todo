import { withComponentInputBinding } from '@angular/router';
import { provideNativeRouter } from '@ng-native/router';
import { provideWebCompat } from '@ng-native/web-compat';
import { routes } from './app.routes';

export function appProviders(): import('@angular/core').EnvironmentProviders[] {
  return [provideWebCompat(), provideNativeRouter(routes, withComponentInputBinding())];
}
