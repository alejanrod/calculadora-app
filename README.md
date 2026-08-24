# Calculadora Ionic

Aplicacion movil de calculadora creada con Ionic 9 y Angular 22.

## Funciones

- Suma, resta, multiplicacion y division.
- Numeros decimales, porcentaje y cambio de signo.
- Validacion de division por cero.
- Interfaz adaptable a pantallas de celular y con etiquetas de accesibilidad.

## Requisitos

- Node.js 24.15 o superior.
- Ionic CLI: `npm install -g @ionic/cli`.

## Ejecutar el proyecto

```bash
npm install
ionic serve
```

Abre `http://localhost:8100` en el navegador.

## Generar Android

```bash
ionic build
ionic cap add android
ionic cap sync android
ionic cap open android
```

En Android Studio, selecciona un emulador o un celular conectado y pulsa Run.

## Pruebas

```bash
npm test
```
