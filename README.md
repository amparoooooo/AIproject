# 🌸 IA Beauty Girl Studio

Landing page moderna diseñada con **Vite** y **TailwindCSS**, enfocada en un estilo minimalista y atractivo.

---

## 🚀 Tecnologías utilizadas

- [Vite](https://vitejs.dev/) → Bundler y servidor de desarrollo.
- [TailwindCSS](https://tailwindcss.com/) → Framework CSS para estilos rápidos y responsivos.
- **HTML5** → Estructura semántica de la página.
- **JavaScript (ESM)** → Lógica principal (`src/main.js`).

---

## 📂 Estructura del proyecto

IAbeauty-girl/
├── index.html # Página principal
├── src/
│ └── main.js # Punto de entrada JS
├── package.json # Configuración del proyecto y scripts
├── favicon.ico # Ícono de la página
└── README.md # Documentación


---

## ⚡ Scripts disponibles

En el directorio del proyecto puedes ejecutar:

### `npm install`
Instala todas las dependencias necesarias.

### `npm run dev`
Inicia el servidor de desarrollo con Vite.

### `npm run build`
Genera la build optimizada para producción.

### `npm run preview`
Sirve la build generada localmente para pruebas.

---

## 🌐 Vista previa

La landing incluye:
- Diseño responsivo con **TailwindCSS**.  
- Paleta de colores suaves (rosados y grises).  
- Preparada para desplegarse fácilmente en **Vercel**, **Netlify** o cualquier hosting estático.  

---

## 📸 Capturas (opcional)

_Añade aquí screenshots o un GIF de la página en acción._


💅 Proyecto creado con amor para **IA Beauty Girl Studio** ✨

---

## 🧠 Uso de TensorFlow.js (análisis de sentimientos)

- Este proyecto utiliza TensorFlow.js (`@tensorflow/tfjs`) para cargar un modelo preentrenado de análisis de sentimientos (modelo `sentiment_cnn_v1`) cuando está disponible.
- Comportamiento en tiempo de ejecución:
	- Se intenta usar `window.tf` si ya está presente.
	- Si la dependencia local está instalada (`@tensorflow/tfjs`), el código intentará importarla en tiempo de ejecución.
	- Si no está instalada o el import falla, se intenta cargar TensorFlow.js desde CDN (jsDelivr) como fallback.
	- Si la biblioteca o el modelo no están disponibles, la página usa un analizador por palabras clave en español como respaldo para no dejar la funcionalidad rota.

### URLs relevantes

- Modelo (TFJS LayersModel): https://storage.googleapis.com/tfjs-models/tfjs/sentiment_cnn_v1/model.json
- Metadata: https://storage.googleapis.com/tfjs-models/tfjs/sentiment_cnn_v1/metadata.json

### Cómo probar localmente

1. Instala dependencias: `npm install`
2. Inicia el servidor de desarrollo: `npm run dev`
3. Abre la app en el navegador (por ejemplo `http://localhost:5173/#/ai`) y abre la consola del navegador.
4. La consola mostrará si TensorFlow.js y el modelo se cargaron correctamente. Si quieres ver el estado desde la consola de la página, el módulo expone una función diagnóstica `isTensorFlowAvailable()` (si está importada por el bundle) que devuelve información sobre la carga de TF y errores recientes.

Si necesitas, puedo arrancar el servidor por ti y comprobar que el modelo se descarga y que las predicciones se generan en el navegador.

