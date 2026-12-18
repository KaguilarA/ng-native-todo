import { Component, computed, signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { Pressable, SafeAreaProvider, SafeAreaView, ScrollView, Text, TextInput, View } from '@ng-native/components';

@Component({
  selector: 'app-root',
  imports: [MatCardModule, Pressable, SafeAreaProvider, SafeAreaView, ScrollView, Text, TextInput, View],
  host: { style: 'flex: 1' },
  template: `
    <safe-area-provider>
      <safe-area-view class="page">
        <scroll-view style="flex: 1">
          <view class="body">
            <text class="brand">NG NATIVE   /   LAB 01</text>
            <text class="title">Mis tareas</text>
            <mat-card appearance="filled" class="hero">
              <text class="white">Progreso · {{ done() }} de {{ tasks().length }}</text>
              <view class="track"><view class="bar" [style.width]="percent() + '%'"/></view>
              <pressable accessibilityRole="button" (press)="inspect.set(!inspect())">
                <text class="info">{{ inspect() ? 'Ocultar detalles  −' : '¿Cómo funciona?  +' }}</text>
              </pressable>
              @if (inspect()) {
                <text class="info">MatCard de Angular Material agrupa el progreso. TextInput recibe el texto y Pressable emite press. Angular recalcula el progreso con computed() y Fabric actualiza las vistas nativas.</text>
                <text class="info">Último evento · {{ event() }}</text>
              }
            </mat-card>
            <view class="row">
              <text-input testID="draft" class="field" accessibilityLabel="Nueva tarea" placeholder="Nueva tarea" [value]="draft()" (changeText)="draft.set($event); event.set('changeText')" (submitEditing)="add()" />
              <pressable class="add" accessibilityRole="button" accessibilityLabel="Agregar" (press)="add()"><text class="white">+</text></pressable>
            </view>
            <view class="row">
              @for (f of filters; track f) {
                <pressable class="chip" [class.active]="filter() === f" accessibilityRole="button" [accessibilityState]="{selected: filter() === f}" (press)="filter.set(f); event.set('press · filtro')">
                  <text class="label">{{ f }}</text>
                </pressable>
              }
            </view>
            @for (task of visible(); track task.id) {
              <mat-card appearance="filled" class="task">
                <view class="row">
                  <pressable class="toggle" accessibilityRole="checkbox" [accessibilityLabel]="task.title" [accessibilityState]="{checked: task.done}" (press)="toggle(task.id)">
                    <text class="check">{{ task.done ? '✓' : '○' }}</text>
                    <text class="name" [class.finished]="task.done">{{ task.title }}</text>
                  </pressable>
                  <pressable class="remove" accessibilityRole="button" [accessibilityLabel]="'Eliminar ' + task.title" (press)="remove(task.id)"><text class="cross">×</text></pressable>
                </view>
              </mat-card>
            } @empty {
              <text class="label">No hay tareas en esta vista.</text>
            }
          </view>
        </scroll-view>
      </safe-area-view>
    </safe-area-provider>
  `,
  styles: `
    .page { flex: 1; background-color: #f6f5fc; }
    .body {
      --mat-card-elevated-container-color: transparent;
      --mat-card-elevated-container-elevation: none;
      --mat-card-filled-container-elevation: none;
      --mat-card-elevated-container-shape: 18px;
      padding: 22px; gap: 12px; }
    .brand { color: #6344bb; font-weight: 700; letter-spacing: 2px; font-size: 12px; }
    .title { font-size: 36px; font-weight: 800; color: #211a36; }
    mat-card.hero { background-color: #5334a5; border-radius: 24px; padding: 20px; }
    .white { color: white; font-size: 21px; font-weight: 700; }
    .track { background-color: #8066c8; margin-top: 16px; }
    .track, .bar { height: 8px; border-radius: 4px; }
    .bar { background-color: #96f3d1; }
    .info { color: #f2ecff; padding-top: 14px; line-height: 21px; }
    .row, .toggle { flex-direction: row; align-items: center; gap: 8px; }
    .field { flex: 1; background-color: #ebe7f5; border-radius: 16px; height: 52px; padding: 12px; font-size: 16px; color: #211a36; }
    .add, .remove, .chip { justify-content: center; align-items: center; }
    .add { width: 52px; height: 52px; background-color: #5334a5; border-radius: 16px; }
    .chip { flex: 1; min-height: 44px; border-radius: 22px; }
    .active { background-color: #dfd5ff; }
    .label { color: #402778; font-size: 13px; font-weight: 600; }
    mat-card.task { background-color: white; border-radius: 18px; padding: 8px; }
    .toggle { flex: 1; min-height: 48px; padding-left: 8px; }
    .check, .cross { color: #6041ac; font-size: 24px; }
    .name { flex: 1; font-size: 16px; color: #211a36; }
    .finished { text-decoration-line: line-through; color: #746d84; }
    .remove { width: 44px; height: 44px; }
    pressable:active { opacity: 0.6; }
  `
})
export class App {
  readonly tasks = signal([
    {id: 1, title: 'Abrir la demo', done: true},
    {id: 2, title: 'Crear mi primera tarea', done: false},
    {id: 3, title: 'Probar los filtros', done: false}
  ]);
  private next = 4;
  readonly draft = signal('');
  readonly inspect = signal(false);
  readonly event = signal('inicio');
  readonly filters = ['Todas', 'Pendientes', 'Hechas'];
  readonly filter = signal('Todas');
  readonly done = computed(() => this.tasks().filter(t => t.done).length);
  readonly percent = computed(() => 100 * this.done() / (this.tasks().length || 1));
  readonly visible = computed(() => this.tasks().filter(t =>
    this.filter() === 'Todas' || t.done === (this.filter() === 'Hechas')));

  add() {
    const title = this.draft().trim();
    if (!title) return;
    this.tasks.update(rows => [{id: this.next++, title, done: false}, ...rows]);
    this.draft.set('');
    this.filter.set('Todas');
    this.event.set('alta');
  }
  toggle(id: number) {
    this.tasks.update(rows => rows.map(t => t.id === id ? {...t, done: !t.done} : t));
    this.event.set('press · cambiar estado');
  }
  remove(id: number) {
    this.tasks.update(rows => rows.filter(t => t.id !== id));
    this.event.set('press · eliminar');
  }
}

