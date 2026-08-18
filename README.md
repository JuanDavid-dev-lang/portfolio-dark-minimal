# Portafolio — Minimalista Oscuro

Portafolio web estático hecho con HTML, CSS y JavaScript vanilla (sin frameworks ni dependencias externas).

## Estructura

```
index.html    # Estructura: Home, About, Projects
styles.css    # Estilos (mobile-first, dark, acento cian)
script.js     # Render de proyectos, scroll suave, animación al hacer scroll
```

## Cómo añadir un nuevo proyecto

1. Abre `script.js`.
2. Busca el array `projects` al inicio del archivo.
3. Agrega un nuevo objeto con este formato:

```js
{
  title: "Nombre del proyecto",
  description: "Descripción corta del proyecto.",
  link: "https://enlace-al-proyecto.com"
}
```

4. Guarda el archivo. El grid en la sección "Projects" se genera automáticamente
   a partir de este array, así que no necesitas tocar `index.html`.

## Cómo verlo localmente

Abre `index.html` directamente en el navegador, o usa un servidor local simple:

```bash
python -m http.server 8000
```

y visita `http://localhost:8000`.
