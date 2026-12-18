import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import type { TodoFilter } from '../../../../interfaces';
import { ScrollView, Text, View } from '@ng-native/components';
import { TodoProgressComponent, TodoFormComponent, TodoItemComponent } from '../../components';
import { TodoStore } from '../../services/todo.store';

@Component({
  selector: 'app-todo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ScrollView, Text, View, TodoProgressComponent, TodoFormComponent, TodoItemComponent],
  templateUrl: './todo.html',
  styleUrl: './todo.css',
})
export class TodoPage {
  protected readonly store = inject(TodoStore);
  public readonly filter = input.required<TodoFilter>();
  protected readonly visible = computed(() => this.store.filtered(this.filter()));
  protected readonly event = signal('inicio');

  protected add(title: string): void {
    if (this.store.add(title)) this.event.set('alta');
  }
}
