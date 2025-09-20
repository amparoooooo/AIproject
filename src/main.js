// src/main.js
import { router } from './router.js'
import './styles.css'
import { fetchProducts } from './api.js'
import { loadSentimentModel, getSentimentScore, getSentimentResult } from './ai.js'

const app = document.getElementById('app')

/**
 * Render principal: inyecta HTML desde router() y activa listeners.
 */
function render(){
  const path = window.location.hash.replace('#', '') || '/'
  app.innerHTML = router(path)
  attachNavListeners()
  attachPageBehaviors()
}

/** rerender on hash change */
window.addEventListener('hashchange', render)
render()

/* ---------------------------
   NAV listeners (enlaces y menú móvil)
   --------------------------- */
function attachNavListeners(){
  document.querySelectorAll('a[data-link]').forEach(a=>{
    a.addEventListener('click', (e)=>{
      e.preventDefault()
      const href = a.getAttribute('href')
      history.pushState(null,null,href)
      render()
    })
  })

  const menuBtn = document.getElementById('menu-btn')
  if(menuBtn){
    menuBtn.addEventListener('click', ()=>{
      const menu = document.getElementById('nav-menu')
      if(menu) menu.classList.toggle('hidden')
    })
  }
}

/* ---------------------------
   Page behaviors: búsqueda, catálogo dinámico, contacto con IA
   --------------------------- */
async function attachPageBehaviors(){
  console.log('Cargando modelo de sentimiento...')
  try {
    await loadSentimentModel()
    console.log('Modelo cargado correctamente')
  } catch (err) {
    console.warn('No se pudo cargar modelo:', err)
  }

  const currentPath = location.hash.replace('#', '') || '/'
  if(currentPath === '/catalog' || currentPath === '/favorites'){
    requestAnimationFrame(() => {
      attachCatalogBehaviors()
    })
  }

  // Vincular formulario de contacto (si existe)
  const contactForm = document.getElementById('contact-form')
  const messageInput = document.getElementById('message')

  if(contactForm && messageInput){
    console.log('🎯 Formulario de contacto encontrado, configurando eventos...')
    messageInput.addEventListener('input', async function(e) {
      const message = e.target.value.trim()
      console.log('📝 Input detectado:', message)
      if(message.length > 3) {
        console.log('🔍 Analizando sentimiento para:', message)
        await showAISentimentAnalysis(message)
      } else {
        hideSimpleSentimentResult()
      }
    })

    contactForm.addEventListener('submit', async (e)=>{
      e.preventDefault()
      const formData = new FormData(contactForm)
      const name = formData.get('name') || ''
      const email = formData.get('email') || ''
      const subject = formData.get('subject') || ''
      const message = formData.get('message') || ''

      if(!name || !email || !message){
        showAlert('Por favor completa nombre, email y mensaje.', 'error')
        return
      }

      await showAISentimentAnalysis(message)
      showAlert(`Gracias ${name}. Mensaje enviado correctamente.`, 'success')
    })
  }

  // Buscador general
  const searchInput = document.getElementById('catalog-search')
  if(searchInput){
    searchInput.addEventListener('input', (e)=>{
      const q = e.target.value.toLowerCase()
      document.querySelectorAll('.catalog-item').forEach(card=>{
        const title = card.dataset.name?.toLowerCase() || ''
        const category = card.dataset.category?.toLowerCase() || ''
        card.style.display = (title.includes(q) || category.includes(q)) ? 'block' : 'none'
      })
    })
  }

  // Nueva interfaz de análisis de sentimientos
  setupSentimentAnalyzer()
  // Nueva interfaz de análisis de sentimientos integrada en Contacto (no en Inicio)

  // Filtro de categoría
  const categorySelect = document.getElementById('category-filter')
  if(categorySelect){
    categorySelect.addEventListener('change', (e) => {
      const selectedCategory = e.target.value
      document.querySelectorAll('.catalog-item').forEach(card => {
        const cardCategory = card.dataset.category
        card.style.display = (selectedCategory === '' || cardCategory === selectedCategory) ? 'block' : 'none'
      })
    })
  }

  // Botones de categoría
  const categoryButtons = document.querySelectorAll('.category-filter')
  if(categoryButtons.length > 0){
    categoryButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault()
        const category = btn.dataset.category

        categoryButtons.forEach(b => b.classList.remove('bg-pink-600', 'text-white'))
        categoryButtons.forEach(b => b.classList.add('bg-gray-200', 'text-gray-700'))
        btn.classList.remove('bg-gray-200', 'text-gray-700')
        btn.classList.add('bg-pink-600', 'text-white')

        document.querySelectorAll('.catalog-item').forEach(card => {
          const cardCategory = card.dataset.category
          card.style.display = (category === 'all' || cardCategory === category) ? 'block' : 'none'
        })
      })
    })
  }
}

/* ---------------------------
   Función específica para comportamientos del catálogo
   --------------------------- */
function attachCatalogBehaviors(){
  const searchInput = document.getElementById('catalog-search')
  if(searchInput){
    searchInput.addEventListener('input', (e)=>{
      const q = e.target.value.toLowerCase()
      document.querySelectorAll('.catalog-item').forEach(card=>{
        const title = card.dataset.name?.toLowerCase() || ''
        const category = card.dataset.category?.toLowerCase() || ''
        card.style.display = (title.includes(q) || category.includes(q)) ? 'block' : 'none'
      })
    })
  }

  const categorySelect = document.getElementById('category-filter')
  if(categorySelect){
    categorySelect.addEventListener('change', (e) => {
      const selectedCategory = e.target.value
      document.querySelectorAll('.catalog-item').forEach(card => {
        const cardCategory = card.dataset.category
        card.style.display = (selectedCategory === '' || cardCategory === selectedCategory) ? 'block' : 'none'
      })
    })
  }

  document.querySelectorAll('.favorite-btn').forEach(btn => {
    const id = parseInt(btn.dataset.id)
    const isCurrentlyFavorite = isFavorite(id)
    btn.innerHTML = isCurrentlyFavorite ? '❤️' : '🤍'
    btn.classList.toggle('text-red-500', isCurrentlyFavorite)
    btn.classList.toggle('text-gray-400', !isCurrentlyFavorite)

    btn.addEventListener('click', (e) => {
      e.preventDefault()
      e.stopPropagation()

      const productId = parseInt(btn.dataset.id)
      toggleFavorite(productId)

      const isFav = isFavorite(productId)
      btn.innerHTML = isFav ? '❤️' : '🤍'
      btn.classList.toggle('text-red-500', isFav)
      btn.classList.toggle('text-gray-400', !isFav)

      const message = isFav ? 'Añadido a favoritos ❤️' : 'Eliminado de favoritos'
      showAlert(message, 'success')

      const currentPath = location.hash.replace('#', '') || '/'
      if(currentPath === '/favorites' && !isFav) {
        setTimeout(() => {
          render()
        }, 1000)
      }
    })
  })
}

/* ---------------------------
   Helpers
   --------------------------- */
function toggleFavorite(id){
  const key = 'igb_favorites_v1'
  const raw = localStorage.getItem(key)
  let list = raw ? JSON.parse(raw) : []
  const numericId = parseInt(id)
  list = list.map(item => parseInt(item))

  if(list.includes(numericId)) {
    list = list.filter(x => x !== numericId)
  } else {
    list.push(numericId)
  }

  localStorage.setItem(key, JSON.stringify(list))
}

function isFavorite(id){
  const key = 'igb_favorites_v1'
  const raw = localStorage.getItem(key)
  let list = raw ? JSON.parse(raw) : []
  const numericId = parseInt(id)
  list = list.map(item => parseInt(item))
  return list.includes(numericId)
}

function showAlert(msg, type='info'){
  let container = document.getElementById('alerts')
  if(!container){
    container = document.createElement('div')
    container.id = 'alerts'
    container.className = 'fixed top-4 right-4 z-50 flex flex-col gap-2'
    document.body.appendChild(container)
  }
  const el = document.createElement('div')
  el.className = `px-4 py-2 rounded shadow ${type==='error' ? 'bg-red-100 text-red-800': ''} ${type==='success' ? 'bg-green-100 text-green-800' : ''}`
  el.textContent = msg
  container.appendChild(el)
  setTimeout(()=> el.remove(), 5000)
}

/* ---------------------------
   Nueva función IA REAL
   --------------------------- */
async function showAISentimentAnalysis(message) {
  console.log('🚀 Iniciando análisis para:', message)
  let sentimentResult = document.getElementById('sentiment-result')
  let sentimentContent = document.getElementById('sentiment-content')

  console.log('🔍 Elementos encontrados:', {
    sentimentResult: !!sentimentResult,
    sentimentContent: !!sentimentContent
  })

  if(!sentimentResult || !sentimentContent) {
    console.error('❌ No se encontraron los elementos HTML necesarios')
    return
  }

  sentimentContent.innerHTML = "Analizando con IA... 🔄"
  sentimentResult.classList.remove('hidden')

  try {
    const result = await getSentimentResult(message)
    console.log('📊 Resultado del análisis:', result)

    let color = 'bg-gray-50 text-gray-800 border-gray-300'
    if(result.label.includes('Positivo')) color = 'bg-green-50 text-green-800 border-green-300'
    if(result.label.includes('Negativo')) color = 'bg-red-50 text-red-800 border-red-300'

    // Icono del método usado
    const methodIcon = result.method === 'TensorFlow.js' ? '🧠' : '🎯'
    const confidenceText = result.confidence ? `Confianza: ${result.confidence}` : ''

    sentimentResult.className = `mt-6 p-4 rounded-lg border-2 ${color} text-center`
    sentimentContent.innerHTML = `
      <div class="text-3xl mb-3">${result.label.split(' ')[1] || '🤖'}</div>
      <p class="font-bold text-lg">${result.label}</p>
      <div class="mt-2 text-sm opacity-75">
        ${methodIcon} ${result.method || 'Sistema IA'} ${confidenceText ? '• ' + confidenceText : ''}
      </div>
      <div class="text-xs mt-1 opacity-50">Score: ${(result.score * 100).toFixed(1)}%</div>
    `
  } catch (error) {
    console.error('❌ Error en análisis:', error)
    sentimentContent.innerHTML = "Error en el análisis 🤖"
  }
}

function hideSimpleSentimentResult() {
  const sentimentResult = document.getElementById('sentiment-result')
  if(sentimentResult) {
    sentimentResult.classList.add('hidden')
  }
}

// Nueva función para configurar el analizador de sentimientos independiente
function setupSentimentAnalyzer() {
  console.log('🎯 Configurando analizador de sentimientos...')
  
  const sentimentInput = document.getElementById('sentiment-input')
  const analyzeBtn = document.getElementById('analyze-btn')
  const clearBtn = document.getElementById('clear-btn')
  const resultDiv = document.getElementById('sentiment-analysis-result')
  const resultContent = document.getElementById('sentiment-analysis-content')
  
  console.log('🔍 Elementos encontrados:', {
    sentimentInput: !!sentimentInput,
    analyzeBtn: !!analyzeBtn,
    clearBtn: !!clearBtn,
    resultDiv: !!resultDiv,
    resultContent: !!resultContent
  })
  
  if (!sentimentInput || !analyzeBtn || !clearBtn || !resultDiv || !resultContent) {
    console.log('❌ No se encontraron todos los elementos necesarios para el analizador')
    return
  }

  // Botón de analizar - VERSIÓN SIMPLE
  analyzeBtn.addEventListener('click', async () => {
    try {
      const text = sentimentInput.value.trim()
      console.log('🔍 Texto a analizar:', text)
      
      if (text.length < 3) {
        alert('Por favor escribe al menos 3 caracteres')
        return
      }

      // Mostrar resultado inmediatamente
      resultDiv.classList.remove('hidden')
      resultContent.innerHTML = '<div class="text-gray-500">⏳ Analizando...</div>'
      
      // Análisis simple
      let result = { score: 0.5, label: 'Neutral 😐' }
      
      if (text.toLowerCase().includes('muy malo') || text.toLowerCase().includes('malo') || text.toLowerCase().includes('odio')) {
        result = { score: 0.1, label: 'Negativo 😡' }
      } else if (text.toLowerCase().includes('muy bueno') || text.toLowerCase().includes('encanta') || text.toLowerCase().includes('hermoso')) {
        result = { score: 0.9, label: 'Positivo 😊' }
      }
      
      console.log('📊 Resultado:', result)
      
      // Mostrar resultado
      resultContent.innerHTML = `
        <div class="text-4xl mb-3">${result.label.split(' ')[1] || '🤖'}</div>
        <p class="font-bold text-xl mb-2">${result.label}</p>
        <div class="text-sm text-gray-600 mt-3">
          <strong>Texto analizado:</strong> "${text}"
        </div>
      `
      
    } catch (error) {
      console.error('❌ Error:', error)
      resultDiv.classList.remove('hidden')
      resultContent.innerHTML = '<div class="text-red-600">❌ Error simple</div>'
    }
  })

  // Botón de limpiar
  clearBtn.addEventListener('click', () => {
    sentimentInput.value = ''
    resultDiv.classList.add('hidden')
    console.log('🧹 Limpiado')
  })

  // Botones de ejemplo
  document.querySelectorAll('.example-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const exampleText = btn.dataset.text
      sentimentInput.value = exampleText
      console.log('📝 Ejemplo seleccionado:', exampleText)
    })
  })

  // Análisis en tiempo real mientras escribe (opcional)
  let timeout
  sentimentInput.addEventListener('input', () => {
    clearTimeout(timeout)
    const text = sentimentInput.value.trim()
    
    if (text.length > 5) {
      timeout = setTimeout(async () => {
        console.log('⚡ Análisis en tiempo real:', text)
        // Podrías activar aquí análisis automático si quisieras
      }, 1000)
    } else if (text.length === 0) {
      resultDiv.classList.add('hidden')
    }
  })
  
  console.log('✅ Analizador de sentimientos configurado correctamente')
}

// Manejar botones del analizador en la página de Inicio
// Inicio page had a local sentiment analyzer previously; it was removed per user request.
// The Contact page keeps the single shared analyzer (setupSentimentAnalyzer).

