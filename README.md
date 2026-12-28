# Portafolio 2026

[Ver el portafolio](https://angelmonzter.github.io/portafolio2026/)

React, Vite y Sass. Usa Node.js 22 y ejecuta `npm ci` y `npm run dev` para trabajar en local.

Con `npm run build` se generan las ocho páginas en `dist`. Usa `npm run preview` para revisar el resultado.

GitHub Actions publica cada push a `portafolio-react` en GitHub Pages y sincroniza `gh-pages` con el contenido de `dist`. El flujo configura `PAGES_BASE` con la ruta del repositorio.

## Publicar cambios

Desde la rama `portafolio-react`, confirma tus cambios con `git commit` y ejecuta `git push`.
Revisa el resultado en [GitHub Actions](https://github.com/angelMonzter/portafolio2026/actions/workflows/pages.yml).
Los cambios manuales en `gh-pages` se reemplazan en la siguiente publicación.
