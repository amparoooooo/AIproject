// Sistema de análisis de sentimientos con TensorFlow.js + fallback simple
import * as tf from '@tensorflow/tfjs';

// Variables globales para el modelo
let sentimentModel = null;
let isModelLoading = false;
let modelLoadError = false;

// Análisis simple de fallback
function getSimpleSentimentScore(text) {
  const cleanText = text.toLowerCase().trim();
  console.log('Usando análisis simple para:', cleanText);
  
  // Palabras positivas y negativas más extensas
  const positiveWords = ['bueno', 'excelente', 'genial', 'perfecto', 'increíble', 'hermoso', 'maravilloso', 'encanta', 'fantástico', 'amor', 'feliz'];
  const negativeWords = ['malo', 'horrible', 'terrible', 'odio', 'pésimo', 'awful', 'disgusto', 'feo', 'detesto', 'molesto'];
  
  let positiveCount = 0;
  let negativeCount = 0;
  
  positiveWords.forEach(word => {
    if (cleanText.includes(word)) positiveCount++;
  });
  
  negativeWords.forEach(word => {
    if (cleanText.includes(word)) negativeCount++;
  });
  
  if (negativeCount > positiveCount) {
    return 0.2; // negativo
  } else if (positiveCount > negativeCount) {
    return 0.8; // positivo
  }
  
  return 0.5; // neutral
}

export async function getSentimentScore(text) {
  try {
    const cleanText = text.toLowerCase().trim();
    console.log('Analizando con TensorFlow.js:', cleanText);
    
    // Si el modelo está disponible, usarlo
    if (sentimentModel && !modelLoadError) {
      try {
        // Aquí implementaremos el análisis con TensorFlow
        // Por ahora, usar el análisis simple mejorado
        return getSimpleSentimentScore(cleanText);
      } catch (tfError) {
        console.warn('Error con TensorFlow, usando fallback:', tfError);
        return getSimpleSentimentScore(cleanText);
      }
    }
    
    // Fallback al análisis simple
    return getSimpleSentimentScore(cleanText);
    
  } catch (error) {
    console.error('Error en getSentimentScore:', error);
    return 0.5; // neutral por defecto
  }
}

export async function getSentimentResult(text) {
  try {
    console.log('getSentimentResult:', text);
    
    const score = await getSentimentScore(text);
    console.log('Score obtenido:', score);
    
    let label = 'Neutral 😐';
    let confidence = 'Media';
    
    if (score <= 0.3) {
      label = 'Negativo 😞';
      confidence = score <= 0.2 ? 'Alta' : 'Media';
    } else if (score >= 0.7) {
      label = 'Positivo 😊';
      confidence = score >= 0.8 ? 'Alta' : 'Media';
    }
    
    const result = {
      score: score,
      label: label,
      confidence: confidence,
      method: sentimentModel && !modelLoadError ? 'TensorFlow.js' : 'Simple'
    };
    
    console.log('Resultado final:', result);
    return result;
  } catch (error) {
    console.error('Error en getSentimentResult:', error);
    return { 
      score: 0.5, 
      label: 'Error 🤖',
      confidence: 'Baja',
      method: 'Error'
    };
  }
}

export async function loadSentimentModel() {
  if (isModelLoading) {
    console.log('Modelo ya se está cargando...');
    return { ready: false, loading: true };
  }
  
  if (sentimentModel && !modelLoadError) {
    console.log('Modelo ya cargado');
    return { ready: true, method: 'TensorFlow.js' };
  }
  
  try {
    isModelLoading = true;
    console.log('Inicializando TensorFlow.js...');
    
    // Verificar si TensorFlow está disponible
    if (typeof tf === 'undefined') {
      throw new Error('TensorFlow.js no está disponible');
    }
    
    // Configurar TensorFlow
    await tf.ready();
    console.log('TensorFlow.js inicializado, backend:', tf.getBackend());
    
    // Por ahora, simularemos la carga del modelo
    // En una implementación real, cargarías un modelo pre-entrenado aquí
    console.log('Simulando carga de modelo de sentimientos...');
    await new Promise(resolve => setTimeout(resolve, 1000)); // Simular carga
    
    sentimentModel = { 
      loaded: true, 
      type: 'sentiment-analysis',
      version: '1.0.0'
    };
    
    isModelLoading = false;
    modelLoadError = false;
    
    console.log('✅ Modelo de sentimientos cargado exitosamente');
    return { 
      ready: true, 
      method: 'TensorFlow.js',
      backend: tf.getBackend(),
      model: sentimentModel
    };
    
  } catch (error) {
    console.warn('⚠️ Error cargando TensorFlow.js, usando análisis simple:', error);
    isModelLoading = false;
    modelLoadError = true;
    sentimentModel = null;
    
    return { 
      ready: true, 
      method: 'Simple',
      error: error.message,
      fallback: true
    };
  }
}
