import { withComponentInputBinding } from '@angular/router';
import { SvgImages } from '@ng-native/icons';
import { provideNativeRouter, withSvgIcons } from '@ng-native/router';
import { provideWebCompat } from '@ng-native/web-compat';
import { routes } from './app.routes';

export function appProviders(): import('@angular/core').EnvironmentProviders[] {
  return [provideWebCompat(), provideNativeRouter(routes, withComponentInputBinding(), withSvgIcons(SvgImages))];
}
