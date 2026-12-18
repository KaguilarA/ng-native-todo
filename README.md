# Mis tareas · Angular Native

Una lista de tareas para explorar cómo Angular 22 actualiza vistas de Android e iOS con @ng-native 0.34.1, Expo y Angular Material.

## Probar en el teléfono

Usa Node.js 24 y npm. Desde la carpeta del proyecto ejecuta

```sh
npm ci
npm start
```

Escanea el QR de Metro con Expo Go compatible con SDK 58 en la misma red. También puedes ejecutar `npm run android` con un emulador abierto o `npm run ios` en un Mac con Xcode.

## Navegación y filtros

Cada pestaña abre una ruta real de Angular Router. Angular Native dibuja la barra nativa con `NativeTabsOutlet` y `NativeTab`. La aplicación define los filtros y su significado.

| Ruta | Vista | Qué probar |
| --- | --- | --- |
| `/todas` | Todas | Ver el conjunto completo y añadir una tarea. |
| `/por-hacer` | Por hacer | Crear tareas o pulsar Iniciar para moverlas a Pendientes. |
| `/pendientes` | Pendientes | Ver tareas iniciadas. Pausar las devuelve a Por hacer. |
| `/completadas` | Completadas | Tocar el título de una tarea terminada para reabrirla en Por hacer. |

La raíz y las rutas desconocidas redirigen a `/todas`. El número del título corresponde a la pestaña y el progreso siempre cuenta la lista completa.

1. En **Por hacer**, abre **¿Cómo funciona?** y escribe «Leer». El panel muestra el evento nativo `changeText`. Pulsa **+**.
2. Pulsa **Iniciar** en «Leer». La fila sale del filtro actual. Abre **Pendientes** y pulsa **Pausar**. Vuelve a **Por hacer**.
3. Toca el título «Leer» para completarla. Abre **Completadas** y comprueba el progreso. Pulsa **×** para eliminarla.
4. Vuelve a **Todas**. Al reiniciar la aplicación se recuperan las tres tareas iniciales porque el estado vive en memoria.

## Arquitectura por features

[El arranque](src/main.ts) registra la app con Expo y monta Angular sobre Fabric. [app.config.ts](src/app/app.config.ts) configura el router nativo y la vinculación de datos de ruta a entradas del componente. [app.routes.ts](src/app/app.routes.ts) incluye la feature en el paquete inicial para que Expo Go pueda abrir la primera pantalla sin solicitar paquetes adicionales a Metro.

- [todo.tabs.ts](src/app/features/todo/todo.tabs.ts) define las rutas y etiquetas que usan tanto la barra como [todo.routes.ts](src/app/features/todo/todo.routes.ts).
- [TodoPage](src/app/features/todo/pages/todo/todo.ts) recibe el filtro como `input.required`. Su señal calculada deriva las filas visibles. Las cuatro rutas comparten la misma página y reciben distintos filtros.
- [TodoStore](src/app/features/todo/services/todo.store.ts) se proporciona en la ruta padre. Las pestañas comparten los datos y cada una conserva su filtro. Solo el servicio modifica la señal de tareas.
- [Componentes](src/app/features/todo/components/index.ts) agrupa la navegación, el formulario, el progreso y la fila. Cada componente usa OnPush, una plantilla HTML externa y estilos propios.
- [Interfaces](src/app/interfaces/index.ts) define las tareas y los filtros. El tipo de estado excluye Todas porque es una vista agregada.

Para seguir una interacción, abre [la fila](src/app/features/todo/components/todo-item/todo-item.component.html). Al pulsar **Iniciar**, Pressable emite `press`. La fila comunica el estado por `changed`, [la página](src/app/features/todo/pages/todo/todo.html) llama a `setStatus` y Angular recalcula las filas visibles. Fabric actualiza la pantalla.

Más información en la [guía de navegación de Angular Native](https://ng-native.com/packages/router).

## Angular Material y compatibilidad

[Metro](metro.config.js) procesa los estilos del CDK y Material con `withWebCompat`. En ejecución, `provideWebCompat()` implementa parte de las API del navegador sobre los nodos nativos. [Vitest](vitest.config.mts) usa la misma lista de bibliotecas. Esta compatibilidad es experimental. Comprueba cada componente nuevo en los dispositivos de destino.

## Verificación

- `npm run typecheck` comprueba TypeScript y las plantillas Angular.
- `npm test` ejecuta [la prueba de interacción](src/app/app.test.ts) con Fabric simulado en Node. No comprueba el aspecto visual ni el teclado físico.
- `npx expo export --platform android` genera el paquete de distribución de JavaScript y recursos. No genera un APK.

## Referencias

[Angular Native](https://github.com/coralogix/ng-native) · [Compatibilidad con bibliotecas web](https://ng-native.com/packages/web-compat) · [Angular Material Card](https://material.angular.dev/components/card/overview)

Basado en la plantilla oficial @ng-native/template, con su [licencia MIT](LICENSE).

### Ajuste de Metro en 0.34.1

Al instalar, npm ejecuta [fix-metro.cjs](fix-metro.cjs). El archivo publicado de web-compat envuelve el nombre de expo-document-picker en una función de TypeScript que Metro no puede analizar. El ajuste deja ese nombre como literal dentro de import() y conserva el manejo opcional original. Si desactivaste los scripts de npm, ejecuta `node fix-metro.cjs` antes de iniciar Metro.
