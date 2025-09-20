// Sistema de análisis de sentimientos personalizado - VERSIÓN SIMPLE
export async function getSentimentScore(text) {
  try {
    const cleanText = text.toLowerCase().trim();
    console.log('Analizando:', cleanText);
    
    // Muy simple: solo buscar palabras clave
    if (cleanText.includes('muy malo') || cleanText.includes('malo') || cleanText.includes('odio')) {
      return 0.1; // muy negativo
    }
    if (cleanText.includes('muy bueno') || cleanText.includes('encanta') || cleanText.includes('hermoso')) {
      return 0.9; // muy positivo
    }
    
    return 0.5; // neutral por defecto
  } catch (error) {
    console.error('Error:', error);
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
      label = 'Negativo �';
    } else if (score >= 0.7) {
      label = 'Positivo �';
    }
    
    const result = {
      score: score,
      label: label
    };
    
    console.log('Resultado:', result);
    return result;
  } catch (error) {
    console.error('Error en getSentimentResult:', error);
    return { score: 0.5, label: 'Error 🤖' };
  }
}

export async function loadSentimentModel() {
  return Promise.resolve({ ready: true });
}
