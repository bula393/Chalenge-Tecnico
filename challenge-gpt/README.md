# challenge-gpt

Juego de clicks contrarreloj desarrollado con React, JavaScript, Vite y Material UI.

## Objetivo

La aplicación muestra al iniciar:

- Un cronómetro inactivo en `05:00` en la parte superior.
- Un botón central con el texto `Click me`.
- El récord actual en la parte inferior.

Al presionar el botón:

1. Se ejecuta una cuenta regresiva visual de 3 segundos con los mensajes `Preparados`, `Listos` y `Ya`.
2. Al desaparecer `Ya`, el botón pasa a modo clicker y muestra la cantidad de clicks acumulados.
3. En simultáneo se activa un cronómetro de 5 minutos.
4. Cuando termina el tiempo, si el resultado supera el récord guardado, se muestra un modal de felicitaciones y el nuevo valor queda persistido.

## Tecnologías

- React 19
- Vite 5
- Material UI 7
- ESLint 9

## Estructura

```text
challenge-gpt/
├─ public/
├─ src/
│  ├─ components/
│  │  ├─ ClickerButton.jsx
│  │  ├─ CongratulationsModal.jsx
│  │  ├─ CountdownOverlay.jsx
│  │  ├─ RecordDisplay.jsx
│  │  └─ Timer.jsx
│  ├─ hooks/
│  │  └─ useGameLogic.js
│  ├─ App.jsx
│  ├─ App.css
│  ├─ index.css
│  └─ main.jsx
├─ index.html
├─ package.json
└─ vite.config.js
```

## Decisiones de implementación

- `useGameLogic` concentra el estado de la partida, el temporizador, la cuenta regresiva y la persistencia del récord.
- El récord se guarda en `localStorage` con la clave `challenge-gpt-record`.
- La UI está desacoplada en componentes presentacionales para mantener la lógica fuera de la vista principal.
- El tema de MUI define tipografías, colores y superficies para mantener un estilo coherente y responsive.

## Instalación

```bash
npm install
```

## Desarrollo

```bash
npm run dev
```

## Build de producción

```bash
npm run build
```

## Comportamiento esperado

- El botón se deshabilita durante la cuenta regresiva.
- Solo se cuentan clicks mientras la fase está en `playing`.
- Al finalizar la partida, el usuario puede iniciar una nueva ronda desde el mismo botón central.
- Si no se supera el récord, la partida termina sin modal y el récord anterior se conserva.
