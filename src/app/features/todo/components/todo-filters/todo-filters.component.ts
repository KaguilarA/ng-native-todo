import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NativeTab, NativeTabsOutlet } from '@ng-native/router';
import { todoTabs } from '../../todo.tabs';

@Component({
  selector: 'app-todo-filters',
  imports: [NativeTab, NativeTabsOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './todo-filters.component.html',
  styleUrl: './todo-filters.component.css',
})
export class TodoFiltersComponent {
  protected readonly tabs = todoTabs;
}
