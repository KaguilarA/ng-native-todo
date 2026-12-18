import { ChangeDetectionStrategy, Component, output, signal } from '@angular/core';
import { Pressable, Text, View, TextInput } from '@ng-native/components';

@Component({
  selector: 'app-todo-form',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Pressable, Text, View, TextInput],
  templateUrl: './todo-form.component.html',
  styleUrl: './todo-form.component.css',
})
export class TodoFormComponent {
  public readonly created = output<string>();
  public readonly typing = output<void>();
  protected readonly draft = signal('');

  protected submit(): void {
    this.created.emit(this.draft());
    this.draft.set('');
  }
}
