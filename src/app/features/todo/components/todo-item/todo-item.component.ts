import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { Pressable, Text, View } from '@ng-native/components';
import { MatCard } from '@angular/material/card';
import type { Todo } from '../../../../interfaces';

@Component({
  selector: 'app-todo-item',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Pressable, Text, View, MatCard],
  templateUrl: './todo-item.component.html',
  styleUrl: './todo-item.component.css',
})
export class TodoItemComponent {
  public readonly task = input.required<Todo>();
  public readonly changed = output<Todo['status']>();
  public readonly removed = output<void>();
}
