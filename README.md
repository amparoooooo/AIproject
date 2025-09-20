# IA Beauty Girl Studio — Landing (Proyecto Final)

**Tema:** Landing promocional / SPA para un producto ficticio enfocado en chicas.

## Tecnologías y versiones recomendadas (ligeras)
- Vite: ^7.0.0 (dev server y bundler ligero)
- Tailwind CSS: CDN (v4+, using the CDN script) — rápido para demos
- ml5.js: 1.0.0 (IA client-side, que usa TensorFlow.js internamente pero ofrece una API más amigable)
  - ml5 permite usar modelos preentrenados como `sentiment` sin configuración compleja.

> Nota: Se usaron CDNs para Tailwind y ml5 en `index.html` para mantener el proyecto ligero y fácil de ejecutar sin builds largos.

## Estructura
```
/ (root)
  package.json
  index.html
  src/
    main.js
    router.js
    styles.css
  README.md
```

## Requisitos del curso cubiertos
1. **Arquitectura y SPA**
   - Implementado con Vite (script `dev`) y enrutado por hash (3+ rutas): Inicio, Catálogo, Studio IA, Contacto.
2. **Diseño y Estilos**
   - HTML5 semántico y Tailwind CSS (responsive).
3. **Funcionalidad JS**
   - Buscador en catálogo, modal, menú móvil, formulario de contacto.
   - Fetch API puede integrarse fácilmente (ejemplos comentados).
4. **Integración de IA Client-Side**
   - Se integra `ml5.sentiment('movie_reviews')` para análisis de sentimiento en el navegador.
5. **Buenas prácticas**
   - Código modular (src/), comentado y simple.

## Cómo ejecutar (local)
1. Instalar dependencias (sólo Vite como dev dependency):
```bash
npm install
```
2. Correr servidor de desarrollo:
```bash
npm run dev
```
3. Construir:
```bash
npm run build
npm run preview
```

## Comandos para GitHub (subir al repo)
```bash
git init
git add .
git commit -m "Initial: IA Beauty Girl Studio landing"
# crea un repo en GitHub (reemplaza <USER> y <REPO>)
git remote add origin https://github.com/<USER>/<REPO>.git
git branch -M main
git push -u origin main
```

## Notas finales
- El demo usa modelos en el navegador (ml5) para mantener privacidad y cumplir la parte de IA client-side.
- Si prefieres instalar Tailwind por NPM y usar su pipeline con Vite, puedo proveer el `tailwind.config.cjs` y pasos de instalación.
