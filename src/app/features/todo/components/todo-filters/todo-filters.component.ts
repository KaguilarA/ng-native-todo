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

  // Android forwards these label options to react-native-screens through standardAppearance.
  protected readonly appearance = {
    tabBarBackgroundColor: '#ffffff',
    tabBarItemLabelVisibilityMode: 'labeled',
    tabBarItemTitleSmallLabelFontSize: 11,
    tabBarItemTitleLargeLabelFontSize: 11,
    stacked: {
      normal: { tabBarItemIconColor: '#625b71', tabBarItemTitleFontColor: '#625b71' },
      selected: { tabBarItemIconColor: '#5334a5', tabBarItemTitleFontColor: '#5334a5' },
    },
  } as const;
}
