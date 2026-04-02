# Clicker Game

Juego de clicks contrarreloj desarrollado con React + Vite + Material UI.

## Descripcion

Al abrir la aplicacion el usuario ve:
- **Cronometro** inactivo mostrando `05:00` en la parte superior.
- **Boton** central con el texto *Click me*.
- **Record** actual guardado en la parte inferior.

Al presionar el boton:
1. Se muestra una **cuenta regresiva de 3 segundos** con los mensajes **Preparados -> Listos -> Ya**.
2. Al desaparecer *Ya*, el boton se convierte en un **clicker** que muestra la cantidad de clicks realizados y el cronometro empieza a contar desde `05:00`.
3. Al finalizar el tiempo, si se supero el record anterior se muestra un **cartel de felicitaciones** y el record se actualiza. El record persiste entre sesiones usando `localStorage`.

## Estructura del proyecto

```
challenge-clicker/
+-- public/
+-- src/
¦   +-- components/
¦   ¦   +-- ClickerButton.jsx        # Boton principal (idle / countdown / playing)
¦   ¦   +-- CongratulationsModal.jsx # Modal de nuevo record
¦   ¦   +-- CountdownOverlay.jsx     # Overlay con Preparados / Listos / Ya
¦   ¦   +-- RecordDisplay.jsx        # Muestra el record actual
¦   ¦   +-- Timer.jsx                # Cronometro 05:00
¦   +-- hooks/
¦   ¦   +-- useGameLogic.js          # Toda la logica del juego (hook personalizado)
¦   +-- App.jsx                      # Layout principal con MUI
¦   +-- App.css
¦   +-- index.css
¦   +-- main.jsx
+-- index.html
+-- package.json
+-- vite.config.js
+-- README.md
```

## Requisitos

- Node.js >= 18
- npm >= 9

## Instalacion y ejecucion

```bash
# Navegar al directorio del proyecto
cd challenge-clicker

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

La aplicacion estara disponible en `http://localhost:5173`.

## Construir para produccion

```bash
npm run build
# Los archivos estaticos se generan en /dist
```

## Dependencias principales

| Paquete                | Version | Proposito                   |
|------------------------|---------|------------------------------|
| react                  | ^19     | Libreria de UI               |
| vite                   | ^8      | Bundler / dev server         |
| @mui/material          | ^7      | Componentes de UI (MUI)      |
| @mui/icons-material    | ^7      | Iconos de MUI                |
| @emotion/react         | ^11     | Motor de estilos de MUI      |
| @emotion/styled        | ^11     | Motor de estilos de MUI      |

## Prompts utilizados para la generacion del proyecto

### Prompt del usuario
> Crea un proyecto utilizando React con JavaScript. El programa debe mostrar al iniciar un boton con "Click me" en el centro, arriba un cronometro inactivo de 5 min y abajo el record actual. Al presionar el boton empezara una cuenta regresiva de 3 segundos con los mensajes: Preparados, Listos, Ya. Al desaparecer el "Ya", el boton pasara a ser un clicker con la cantidad de clicks. Se activara el cronometro de 5 min. Si al finalizar se rompe el record mostrar un cartel de felicitaciones y actualizar el record. Usar MUI, estructura profesional y documentar.

### Decisiones de diseño

- **`useGameLogic` hook**: centraliza todo el estado y los timers para mantener los componentes puramente presentacionales.
- **`localStorage`**: el record persiste con la clave `clicker-record` entre recargas de pagina.
- **`CountdownOverlay`**: usa `position: fixed` con `pointer-events: none` para superponerse sin bloquear el DOM.
- **`ThemeProvider` de MUI**: definido en `App.jsx` para que todos los componentes hereden el tema de colores.
