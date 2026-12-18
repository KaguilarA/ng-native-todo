import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SafeAreaProvider, SafeAreaView } from '@ng-native/components';
import { TodoFiltersComponent } from './features/todo/components';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SafeAreaProvider, SafeAreaView, TodoFiltersComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
