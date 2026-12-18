# Mis tareas · Angular Native

Una lista de tareas para explorar cómo Angular 22 actualiza vistas de Android e iOS con @ng-native 0.34.1, Expo y Angular Material.

## Probar en el teléfono

Usa Node.js 24 y npm. Desde la carpeta del proyecto ejecuta

```sh
npm ci
npm start
```

Escanea el QR de Metro con Expo Go compatible con SDK 58 en la misma red. También puedes ejecutar `npm run android` con un emulador abierto o `npm run ios` en un Mac con Xcode.

1. Abre **¿Cómo funciona?** y escribe una tarea. El panel registra el evento nativo `changeText`.
2. Pulsa **+**. La tarea aparece arriba y el filtro vuelve a Todas. Se descartan las entradas en blanco.
3. Elige **Pendientes** y toca el texto de la tarea. Desaparece del filtro y aumenta el progreso global.
4. En **Hechas**, vuelve a tocarla para reabrirla o pulsa **×** para eliminarla.

El estado vive en memoria. Al reiniciar la app vuelven las tres tareas de ejemplo.

## Qué hace ng native

[El arranque](src/main.ts) registra la aplicación con Expo y llama a `mount`. Angular crea el componente y Angular Native envía el árbol a Fabric, el motor de renderizado de React Native. La pantalla se compone de vistas nativas sin WebView.

En [el componente](src/app/app.ts), sigue una pulsación desde la plantilla hasta la actualización de pantalla.

| Pieza | Función |
| --- | --- |
| SafeAreaView y ScrollView | Respetan los bordes del dispositivo y permiten desplazar una lista corta. |
| TextInput | Emite changeText y guarda el borrador en una señal. |
| Pressable | Emite press. Cada fila expone el rol checkbox y su estado marcado. |
| toggle(id) | Sustituye la tarea en la señal tasks sin mutar el objeto anterior. |
| computed y @for | Recalculan el progreso y el filtro. El identificador estable permite conservar las filas restantes. |
| MatCard | Agrupa el resumen y cada tarea. Los colores y radios se definen en los estilos del componente. |

**Experimento**. Cambia el valor inicial de `filter` a `'Pendientes'`. Verás dos filas y un progreso de 1 de 3 porque `done` lee la lista completa. Para calcularlo solo sobre el filtro, cambia tanto el numerador como el denominador para que lean `visible()`.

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
