# React DOM Surgeon – Ítem 4

Proyecto desarrollado para la asignatura de Plataformas Web (CIB302).  
Consiste en migrar la lógica del Ítem 1 (agregar elementos a una lista con color aleatorio) a un componente funcional de React 18+, utilizando el hook `useState` y explicando el concepto de Virtual DOM.

## Descripción

El usuario escribe texto en un campo y, al hacer clic en el botón “Agregar”, se añade un nuevo elemento a una lista (`<ul>`). Cada nuevo elemento (`<li>`) tiene un **color de fondo aleatorio** generado en el momento.  
La interfaz se actualiza de forma inmediata sin recargar la página, gracias al manejo de estado de React.

## Tecnologías utilizadas

- React 18+
- JavaScript (ES6+)
- Vite (entorno de desarrollo)
- HTML5 / CSS3

## Instalación y ejecución

1. Clona o descarga la carpeta del proyecto `item_4_react`.
2. Abre una terminal en esa ubicación.
3. Ejecuta el siguiente comando para instalar las dependencias:
   ```bash
   npm install
   ```
4. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```
5. Abre el navegador en `http://localhost:5173`.

## Virtual DOM

React utiliza una técnica llamada **Virtual DOM** para mejorar el rendimiento. En lugar de manipular directamente el DOM real del navegador (que es una operación lenta), React mantiene una representación virtual de la interfaz en memoria. Cuando el estado cambia, React calcula las diferencias entre el Virtual DOM anterior y el nuevo, y aplica únicamente los cambios mínimos necesarios al DOM real.

---
**Asignatura:** Plataformas Web (CIB302)  
**Desarrollado por:** [Tu Nombre]
