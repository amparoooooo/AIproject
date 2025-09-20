// Sistema de análisis de sentimientos con soporte opcional para TensorFlow.js
// Se intenta cargar @tensorflow/tfjs dinámicamente (si está instalado) y, si no,
// se hace fallback a una carga desde CDN. Si el modelo TF no está disponible,
// mantenemos el analizador por palabras clave como respaldo.

let tf = null;
let tfModel = null;
let metadata = null;
let modelReady = false;
let modelLoadInProgress = false; // guard to prevent parallel loads
let lastTfError = null; // store last TF-related error for diagnostics

function loadScript(url) {
  return new Promise((resolve, reject) => {
    if (typeof document === 'undefined') return reject(new Error('No document to inject script'));
    const s = document.createElement('script');
    s.src = url;
    s.async = true;
    s.onload = () => resolve();
    s.onerror = (e) => reject(e);
    document.head.appendChild(s);
  });
}

export async function loadSentimentModel() {
  if (modelReady) return { ready: true, usingTF: !!tfModel };

  // If a load is already running, wait for it to finish
  if (modelLoadInProgress) {
    // Poll until modelReady is set (simple but effective for this small app)
    while (modelLoadInProgress) {
      // eslint-disable-next-line no-await-in-loop
      await new Promise(r => setTimeout(r, 150));
    }
    return { ready: true, usingTF: !!tfModel };
  }

  modelLoadInProgress = true;
  try {
    // Prefer an existing global TF (if the page already loaded it elsewhere)
    if (typeof window !== 'undefined' && window.tf) {
      tf = window.tf;
      console.log('Usando TensorFlow.js ya presente en window.tf');
    } else {
      // Try dynamic import only as a fallback (may be bundled by some toolchains).
      try {
        // Try a runtime import without a literal string so bundlers don't statically analyze it
        // Using new Function to call dynamic import at runtime avoids Vite trying to resolve the module
        try {
          const modulePath = '@tensorflow/tfjs';
          // Create a runtime import function — bundlers won't statically analyze the string inside.
          const runtimeImport = new Function('path', 'return import(path)')
          const imported = await runtimeImport(modulePath)
          tf = imported && imported.default ? imported.default : imported
          console.log('TensorFlow.js importado vía import() (runtime)')
        } catch (runtimeErr) {
          throw runtimeErr
        }
      } catch (impErr) {
        // If import failed (not installed), try CDN injection in the browser
        if (typeof window !== 'undefined') {
          try {
            console.log('Cargando TensorFlow.js desde CDN (jsdelivr)');
            await loadScript('https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@3.21.0/dist/tf.min.js');
            // eslint-disable-next-line no-undef
            tf = window.tf;
          } catch (cdnErr) {
            console.warn('No se pudo cargar TensorFlow.js desde CDN:', cdnErr);
            lastTfError = cdnErr;
            tf = null;
          }
        }
      }
    }

    if (!tf) {
      console.warn('TensorFlow.js no disponible — se usará el analizador por palabras clave. Razón:', lastTfError);
      modelReady = true;
      modelLoadInProgress = false;
      return { ready: true, usingTF: false };
    }

    // URLs del modelo y metadatos (modelo preentrenado alojado por TFJS)
    const modelUrl = 'https://storage.googleapis.com/tfjs-models/tfjs/sentiment_cnn_v1/model.json';
    const metadataUrl = 'https://storage.googleapis.com/tfjs-models/tfjs/sentiment_cnn_v1/metadata.json';

    try {
      // Cargar el modelo de sentimientos (LayersModel)
      tfModel = await tf.loadLayersModel(modelUrl);
      const res = await fetch(metadataUrl);
      metadata = await res.json();
      modelReady = true;
      console.log('Modelo de sentimiento cargado (TFJS).');
      modelLoadInProgress = false;
      return { ready: true, usingTF: true };
    } catch (err) {
      console.error('No pudo cargarse el modelo TFJS:', err);
      lastTfError = err;
      modelReady = true;
      modelLoadInProgress = false;
      return { ready: true, usingTF: false };
    }
  } catch (err) {
    console.error('Error en loadSentimentModel:', err);
    lastTfError = err;
    modelReady = true;
    modelLoadInProgress = false;
    return { ready: true, usingTF: false };
  }
}

// Helper que permite desde la consola inspeccionar por qué TF no está disponible
export function isTensorFlowAvailable() {
  return {
    tfLoaded: !!tf,
    modelLoaded: !!tfModel,
    modelReady,
    lastTfError
  }
}

function padSequences(sequences, maxLen, padding = 'pre', truncating = 'pre', value = 0) {
  return sequences.map(seq => {
    if (seq.length > maxLen) {
      if (truncating === 'pre') seq = seq.slice(seq.length - maxLen);
      else seq = seq.slice(0, maxLen);
    }
    if (seq.length < maxLen) {
      const pad = new Array(maxLen - seq.length).fill(value);
      seq = (padding === 'pre') ? pad.concat(seq) : seq.concat(pad);
    }
    return seq;
  });
}

export async function getSentimentScore(text) {
  try {
    const cleanText = (text || '').toString().toLowerCase().trim();
    console.log('Analizando:', cleanText);
    // Si el modelo TF no está listo aún, intentamos cargarlo de forma perezosa
    if (!modelReady && !modelLoadInProgress) {
      // try to start loading but don't block too long — we'll wait for the loader to finish
      loadSentimentModel().catch(() => {});
    }

    // Si el modelo TF está cargado, usarlo (tokenización basada en metadata)
    if (tfModel && metadata) {
      const { word_index: wordIndex = {}, index_from = 3, max_len = 100 } = metadata;
      // Normalizar texto: eliminar caracteres no alfanum (permitir acentos)
      const cleaned = cleanText.replace(/[^a-z0-9áéíóúñü\s]/g, '');
      const words = cleaned.split(/\s+/).filter(Boolean);
      const sequence = words.map(w => {
        const idx = wordIndex[w];
        return typeof idx !== 'undefined' ? idx + index_from : 0;
      });
      const padded = padSequences([sequence], max_len)[0];
      // Preparar tensor
      const input = tf.tensor2d([padded], [1, padded.length]);
      const prediction = tfModel.predict(input);
      const data = await prediction.data();
      // Liberar tensor
      try { prediction.dispose(); } catch (e) {}
      try { input.dispose(); } catch (e) {}
      const score = data && data.length ? data[0] : 0.5;
      return Number(score);
    }

    // If TF model is still unavailable, continue to fallback

    // Fallback sencillo por palabras clave (útil sin TF)
    if (cleanText.includes('muy malo') || cleanText.includes('muy mala') || cleanText.includes('malo') || cleanText.includes('mala') || cleanText.includes('odio')) {
      return 0.1; // muy negativo
    }
    if (cleanText.includes('muy bueno') || cleanText.includes('me encanta') || cleanText.includes('encanta') || cleanText.includes('hermoso') || cleanText.includes('hermosa') || cleanText.includes('me gusta')) {
      return 0.9; // muy positivo
    }
    // neutral por defecto
    return 0.5;
  } catch (error) {
    console.error('Error en getSentimentScore:', error);
    return 0.5;
  }
}

export async function getSentimentResult(text) {
  try {
    console.log('getSentimentResult:', text);
    const score = await getSentimentScore(text);
    console.log('Score:', score);

    let label = 'Neutral 😐';
    if (score <= 0.3) {
      label = 'Negativo 😞';
    } else if (score >= 0.7) {
      label = 'Positivo 😊';
    }

    const result = { score, label };
    console.log('Resultado:', result);
    return result;
  } catch (error) {
    console.error('Error en getSentimentResult:', error);
    return { score: 0.5, label: 'Error 🤖' };
  }
}
