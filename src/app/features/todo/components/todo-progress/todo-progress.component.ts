import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { Pressable, Text, View } from '@ng-native/components';
import { MatCard } from '@angular/material/card';

@Component({
  selector: 'app-todo-progress',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Pressable, Text, View, MatCard],
  templateUrl: './todo-progress.component.html',
  styleUrl: './todo-progress.component.css',
})
export class TodoProgressComponent {
  public readonly done = input.required<number>();
  public readonly total = input.required<number>();
  public readonly percent = input.required<number>();
  public readonly event = input.required<string>();
  protected readonly inspect = signal(false);
}
