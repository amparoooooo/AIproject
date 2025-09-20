export function router(){
  const route = location.hash.replace('#','') || '/'
  switch(route){
    case '/catalog': return catalogPage()
  case '/ai': return aiPage()
    case '/contact': return contactPage()
    default: return homePage()
  }
}

function nav(){
  return `
  <header class="bg-white shadow-sm">
    <div class="max-w-5xl mx-auto flex items-center justify-between p-4">
      <a href="/" data-link class="text-2xl font-bold text-pink-600">IA Beauty Girl Studio</a>
      <nav class="hidden md:flex gap-4 items-center" id="nav-menu">
        <a href="/" data-link class="hover:underline">Inicio</a>
        <a href="#/catalog" data-link class="hover:underline">Catálogo</a>
  <a href="#/ai" data-link class="hover:underline">Analizador IA</a>
        <a href="#/contact" data-link class="hover:underline">Contacto</a>
      </nav>
      <button id="menu-btn" class="md:hidden">☰</button>
    </div>
  </header>
  `
}

function aiPage(){
  return `
  ${nav()}
  <main class="min-h-screen bg-gray-50">
    <div class="max-w-4xl mx-auto px-4 py-12">
      <div class="text-center mb-8">
        <h1 class="text-4xl font-bold text-gray-800 mb-2">🧠 Analizador de Sentimientos IA</h1>
        <p class="text-gray-600">Prueba nuestra IA para analizar el sentimiento de mensajes y opiniones.</p>
      </div>

      <div class="bg-white p-6 rounded-xl shadow-lg">
        <div class="mb-4">
          <label for="sentiment-input" class="block text-sm font-medium text-gray-700 mb-2">Escribe tu opinión o comentario:</label>
          <textarea id="sentiment-input" rows="4" class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 resize-none" placeholder="Ejemplo: Me encanta este labial, es hermoso y duradero..."></textarea>
        </div>

        <div class="flex gap-3 mb-6">
          <button id="analyze-btn" class="flex-1 bg-purple-600 text-white py-3 px-4 rounded-lg hover:bg-purple-700 font-semibold transition-colors">🔍 Analizar Sentimiento</button>
          <button id="clear-btn" class="bg-gray-500 text-white py-3 px-4 rounded-lg hover:bg-gray-600 font-semibold transition-colors">🗑️ Limpiar</button>
        </div>

        <div id="sentiment-analysis-result" class="mt-4 p-4 rounded-lg border border-gray-200 hidden">
          <div id="sentiment-analysis-content"></div>
        </div>
        
        <!-- Ejemplos rápidos -->
        <div class="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-100">
          <h4 class="font-semibold text-gray-800 mb-3">💡 Ejemplos para probar</h4>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <button class="example-btn p-2 text-left rounded bg-green-50 hover:bg-green-100 text-green-800" data-text="Me encanta este producto, es fantástico">Me encanta este producto, es fantástico</button>
            <button class="example-btn p-2 text-left rounded bg-red-50 hover:bg-red-100 text-red-800" data-text="Odio este producto, es terrible">Odio este producto, es terrible</button>
            <button class="example-btn p-2 text-left rounded bg-yellow-50 hover:bg-yellow-100 text-yellow-800" data-text="El producto está bien, nada especial">El producto está bien, nada especial</button>
            <button class="example-btn p-2 text-left rounded bg-blue-50 hover:bg-blue-100 text-blue-800" data-text="Hermoso labial, muy duradero y natural">Hermoso labial, muy duradero y natural</button>
          </div>
        </div>
      </div>
    </div>
  </main>
  `
}

function homePage(){
  return `
  ${nav()}
  <main class="max-w-5xl mx-auto p-6">
    <!-- Hero Section -->
    <section class="grid md:grid-cols-2 gap-8 items-center mb-16">
      <div>
        <h1 class="text-5xl font-extrabold text-pink-600 mb-6">IA Beauty Girl Studio</h1>
        <p class="text-xl text-gray-700 mb-4">Descubre tu belleza natural con la ayuda de inteligencia artificial. Productos premium de skincare y maquillaje seleccionados especialmente para ti.</p>
        <p class="text-lg text-gray-600 mb-8">Tecnología avanzada + Belleza natural = Tu mejor versión</p>
        <div class="flex gap-4">
          <a href="#/ai" data-link class="px-6 py-3 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition-colors">✨ Probar IA</a>
          <a href="#/catalog" data-link class="px-6 py-3 border-2 border-pink-600 text-pink-600 rounded-lg hover:bg-pink-50 transition-colors">🛍️ Ver catálogo</a>
        </div>
      </div>
      <div>
        <img src="https://images.unsplash.com/photo-1612817288484-6f916006741a?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3" alt="skincare products" class="rounded-xl shadow-lg"/>
      </div>
    </section>

    <!-- Características principales -->
    <section class="mb-16">
      <h2 class="text-3xl font-bold text-center mb-10">¿Por qué elegirnos?</h2>
      <div class="grid md:grid-cols-3 gap-8">
        <div class="text-center p-6 bg-white rounded-xl shadow-lg">
          <div class="text-4xl mb-4">🧠</div>
          <h3 class="text-xl font-semibold mb-3">IA Inteligente</h3>
          <p class="text-gray-600">Análisis de sentimiento en tiempo real para conocer tu experiencia con nuestros productos.</p>
        </div>
        <div class="text-center p-6 bg-white rounded-xl shadow-lg">
          <div class="text-4xl mb-4">🌸</div>
          <h3 class="text-xl font-semibold mb-3">Productos Premium</h3>
          <p class="text-gray-600">Selección cuidadosa de productos de belleza y skincare de la más alta calidad.</p>
        </div>
        <div class="text-center p-6 bg-white rounded-xl shadow-lg">
          <div class="text-4xl mb-4">📱</div>
          <h3 class="text-xl font-semibold mb-3">Experiencia Digital</h3>
          <p class="text-gray-600">Plataforma responsive y moderna para una experiencia de compra única.</p>
        </div>
      </div>
    </section>

    <!-- Productos destacados -->
    <section class="mb-16">
      <h2 class="text-3xl font-bold text-center mb-10">Productos Destacados</h2>
      <div class="grid md:grid-cols-3 gap-6">
        <div class="bg-white rounded-xl shadow-lg overflow-hidden">
          <img src="https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=400&auto=format&fit=crop" alt="Lipstick Rose" class="w-full h-48 object-cover"/>
          <div class="p-4">
            <h3 class="font-semibold text-lg">Lipstick Rose</h3>
            <p class="text-gray-600 text-sm">Color vibrante y duradero</p>
            <div class="mt-2 flex justify-between items-center">
              <span class="text-pink-600 font-bold">$12</span>
              <a href="#/catalog" data-link class="text-pink-600 hover:underline">Ver más →</a>
            </div>
          </div>
        </div>
        <div class="bg-white rounded-xl shadow-lg overflow-hidden">
          <img src="https://images.unsplash.com/photo-1612817288484-6f916006741a?q=80&w=400&auto=format&fit=crop" alt="Skincare Set" class="w-full h-48 object-cover"/>
          <div class="p-4">
            <h3 class="font-semibold text-lg">Skincare Set</h3>
            <p class="text-gray-600 text-sm">Rutina completa para tu piel</p>
            <div class="mt-2 flex justify-between items-center">
              <span class="text-pink-600 font-bold">$25</span>
              <a href="#/catalog" data-link class="text-pink-600 hover:underline">Ver más →</a>
            </div>
          </div>
        </div>
        <div class="bg-white rounded-xl shadow-lg overflow-hidden">
          <img src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=400&auto=format&fit=crop" alt="Glow Highlighter" class="w-full h-48 object-cover"/>
          <div class="p-4">
            <h3 class="font-semibold text-lg">Glow Highlighter</h3>
            <p class="text-gray-600 text-sm">Iluminador para un brillo natural</p>
            <div class="mt-2 flex justify-between items-center">
              <span class="text-pink-600 font-bold">$18</span>
              <a href="#/catalog" data-link class="text-pink-600 hover:underline">Ver más →</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonios -->
    <section class="mb-16">
      <h2 class="text-3xl font-bold text-center mb-10">Lo que dicen nuestras clientas</h2>
      <div class="grid md:grid-cols-2 gap-8">
        <div class="bg-white border-2 border-pink-100 p-6 rounded-xl shadow-lg">
          <div class="flex items-center mb-4">
            <div class="flex gap-1 mr-4">
              <span class="text-2xl bg-yellow-100 p-1 rounded">⭐</span>
              <span class="text-2xl bg-yellow-100 p-1 rounded">⭐</span>
              <span class="text-2xl bg-yellow-100 p-1 rounded">⭐</span>
              <span class="text-2xl bg-yellow-100 p-1 rounded">⭐</span>
              <span class="text-2xl bg-yellow-100 p-1 rounded">⭐</span>
            </div>
            <span class="font-semibold text-gray-800">María González</span>
          </div>
          <p class="text-gray-700 italic">"Me encanta la calidad de los productos. El lipstick es increíble y dura todo el día. ¡Súper recomendado!"</p>
          <div class="mt-4 text-sm text-gray-500">
            ⭐ Calificación: 5/5 estrellas
          </div>
        </div>
        <div class="bg-white border-2 border-pink-100 p-6 rounded-xl shadow-lg">
          <div class="flex items-center mb-4">
            <div class="flex gap-1 mr-4">
              <span class="text-2xl bg-yellow-100 p-1 rounded">⭐</span>
              <span class="text-2xl bg-yellow-100 p-1 rounded">⭐</span>
              <span class="text-2xl bg-yellow-100 p-1 rounded">⭐</span>
              <span class="text-2xl bg-yellow-100 p-1 rounded">⭐</span>
              <span class="text-2xl bg-yellow-100 p-1 rounded">⭐</span>
            </div>
            <span class="font-semibold text-gray-800">Ana Rodríguez</span>
          </div>
          <p class="text-gray-700 italic">"El skincare set es perfecto para mi rutina diaria. Mi piel se ve radiante y saludable."</p>
          <div class="mt-4 text-sm text-gray-500">
            ⭐ Calificación: 5/5 estrellas
          </div>
        </div>
      </div>
    </section>

    <!-- Call to Action -->
    <section class="text-center bg-gradient-to-r from-pink-500 to-pink-600 text-white p-12 rounded-xl">
      <h2 class="text-3xl font-bold mb-4">¡Prueba nuestra IA ahora!</h2>
      <p class="text-xl mb-8">Descubre qué piensan nuestras clientas sobre nuestros productos con nuestro analizador de sentimientos inteligente.</p>
      <div class="flex gap-4 justify-center">
  <a href="#/ai" data-link class="px-8 py-4 bg-white text-pink-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors">🚀 Probar IA Gratis</a>
        <a href="#/contact" data-link class="px-8 py-4 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-pink-600 transition-colors">📞 Contáctanos</a>
      </div>
    </section>
  </main>
  `
}

function catalogPage(){
  const items = [
    {"id": 1, "name": "Lipstick Rose", "price": "$12", "description": "Labial de larga duración en tono rosa", "category": "maquillaje", "img": "https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3"},
    {"id": 2, "name": "Glow Highlighter", "price": "$18", "description": "Iluminador para un brillo natural", "category": "maquillaje", "img": "https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3"},
    {"id": 3, "name": "Velvet Blush", "price": "$10", "description": "Rubor aterciopelado para mejillas", "category": "maquillaje", "img": "https://images.unsplash.com/photo-1522338242992-e1a54906a8da?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3"},
    {"id": 4, "name": "Corrector", "price": "$15", "description": "Corrector de alta cobertura", "category": "maquillaje", "img": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3"},
    {"id": 5, "name": "Eyeliner Precision", "price": "$9", "description": "Delineador de ojos de precisión", "category": "maquillaje", "img": "https://images.unsplash.com/photo-1615397349754-cfa2066a298e?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3"},
    {"id": 6, "name": "Skincare Set", "price": "$25", "description": "Set completo para cuidado facial", "category": "skincare", "img": "https://images.unsplash.com/photo-1612817288484-6f916006741a?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3"},
    {"id": 7, "name": "Desmaquillante", "price": "$22", "description": "Desmaquillante suave para todo tipo de piel", "category": "skincare", "img": "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3"},
    {"id": 8, "name": "Sombras de Ojos", "price": "$16", "description": "Paleta de sombras en tonos neutros", "category": "maquillaje", "img": "https://images.unsplash.com/photo-1515688594390-b649af70d282?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3"},
    {"id": 9, "name": "Serum Facial", "price": "$28", "description": "Serum hidratante con vitamina C", "category": "skincare", "img": "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3"},
    {"id": 10, "name": "Crema Hidratante", "price": "$20", "description": "Crema facial para todo tipo de piel", "category": "skincare", "img": "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3"},
    {"id": 11, "name": "Protector Solar", "price": "$19", "description": "Protector solar facial SPF 50", "category": "skincare", "img": "https://images.unsplash.com/photo-1556228578-8c89e6adf883?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3"},
    {"id": 12, "name": "Tónico Facial", "price": "$14", "description": "Tónico refrescante para limpiar", "category": "skincare", "img": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3"}
  ]
  
  const getFavorites = () => JSON.parse(localStorage.getItem('favorites') || '[]')
  
  const cards = items.map(it => {
    const isFavorite = getFavorites().includes(it.id)
    return `
    <div class="catalog-item bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden" data-name="${it.name}" data-id="${it.id}" data-category="${it.category}">
      <div class="relative">
        <img src="${it.img}" alt="${it.name}" class="w-full h-48 object-cover"/>
        <button class="favorite-btn absolute top-3 right-3 w-10 h-10 rounded-full bg-white/90 shadow-md flex items-center justify-center text-xl hover:bg-white transition-colors ${isFavorite ? 'text-red-500' : 'text-gray-400'}" data-id="${it.id}">
          ${isFavorite ? '❤️' : '🤍'}
        </button>
      </div>
      <div class="p-4">
        <div class="mb-3">
          <span class="inline-block px-3 py-1 text-xs font-semibold rounded-full ${it.category === 'maquillaje' ? 'bg-pink-100 text-pink-600' : 'bg-green-100 text-green-600'}">
            ${it.category === 'maquillaje' ? '💄 Maquillaje' : '🌿 Skincare'}
          </span>
        </div>
        <h3 class="font-semibold text-lg text-gray-800 mb-2">${it.name}</h3>
        <p class="text-gray-600 text-sm mb-4 line-clamp-2">${it.description}</p>
        <div class="flex justify-between items-center">
          <span class="text-pink-600 font-bold text-xl">${it.price}</span>
          <button class="px-4 py-2 bg-pink-600 text-white text-sm rounded-lg hover:bg-pink-700 transition-colors">Ver detalles</button>
        </div>
      </div>
    </div>
  `}).join('')

  return `
  ${nav()}
  <main class="min-h-screen bg-gray-50">
    <div class="max-w-7xl mx-auto px-4 py-8">
      <div class="flex flex-col md:flex-row md:justify-between md:items-center mb-8 gap-4">
        <h2 class="text-3xl font-bold text-gray-800">Catálogo de Productos</h2>
        <button id="show-favorites" class="px-6 py-3 bg-pink-100 text-pink-600 rounded-lg hover:bg-pink-200 transition-colors">
          ❤️ Ver Favoritos (<span id="favorites-count">0</span>)
        </button>
      </div>
      
      <div class="mb-8 flex flex-col md:flex-row gap-4">
        <input id="catalog-search" placeholder="🔍 Buscar productos..." class="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500" />
        <select id="category-filter" class="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 md:w-48">
          <option value="">Todas las categorías</option>
          <option value="maquillaje">💄 Maquillaje</option>
          <option value="skincare">🌿 Skincare</option>
        </select>
      </div>

      <section id="catalog-list" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
        ${cards}
      </section>

      <div id="favorites-section" class="hidden">
        <h3 class="text-2xl font-bold mb-6 text-gray-800">💕 Tus Productos Favoritos</h3>
        <div id="favorites-grid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <!-- Los favoritos se cargarán aquí -->
        </div>
        <div id="no-favorites" class="text-center py-12 text-gray-500">
          <div class="text-6xl mb-4">💔</div>
          <p class="text-xl">No tienes productos favoritos aún</p>
          <p>¡Agrega algunos productos a tus favoritos!</p>
        </div>
      </div>
    </div>

    <!-- Modal mejorado -->
    <div id="demo-modal" class="hidden fixed inset-0 bg-black/40 flex items-center justify-center">
      <div class="bg-white p-8 rounded-xl max-w-md w-full mx-4">
        <h3 class="text-2xl font-semibold mb-4">✨ Producto Agregado</h3>
        <p class="text-gray-600 mb-6">¡Gracias por tu interés! Este producto ha sido agregado a tu lista de vistos recientemente.</p>
        <button id="close-demo" class="w-full px-4 py-3 bg-pink-600 text-white rounded-lg hover:bg-pink-700">Cerrar</button>
      </div>
    </div>
  </main>
  `
}

// studioPage removed: moved to aiPage

function contactPage(){
  return `
  ${nav()}
  <main class="min-h-screen bg-gray-50">
    <div class="max-w-6xl mx-auto px-4 py-8">
      <div class="text-center mb-12">
        <h1 class="text-4xl font-bold text-gray-800 mb-4">📞 Contáctanos</h1>
        <p class="text-xl text-gray-600">¿Tienes alguna pregunta? ¡Nos encantaría ayudarte!</p>
      </div>

      <div class="grid md:grid-cols-2 gap-12">
        <div class="space-y-6">
          <div class="bg-white p-6 rounded-xl shadow-lg">
            <h2 class="text-2xl font-semibold mb-6 text-gray-800">📋 Información de Contacto</h2>
            <div class="space-y-4">
              <div class="flex items-start space-x-3">
                <span class="text-pink-600 text-xl">📍</span>
                <div>
                  <h3 class="font-semibold">Dirección</h3>
                  <p class="text-gray-600">Av. Belleza 123, Centro Comercial Beauty Plaza</p>
                </div>
              </div>
              <div class="flex items-start space-x-3">
                <span class="text-pink-600 text-xl">📞</span>
                <div>
                  <h3 class="font-semibold">Teléfono</h3>
                  <p class="text-gray-600">+1 (555) 123-4567</p>
                </div>
              </div>
              <div class="flex items-start space-x-3">
                <span class="text-pink-600 text-xl">✉️</span>
                <div>
                  <h3 class="font-semibold">Email</h3>
                  <p class="text-gray-600">hola@iabeauty.com</p>
                </div>
              </div>
              <div class="flex items-start space-x-3">
                <span class="text-pink-600 text-xl">⏰</span>
                <div>
                  <h3 class="font-semibold">Horarios</h3>
                  <p class="text-gray-600">Lun - Vie: 9:00 AM - 6:00 PM</p>
                  <p class="text-gray-600">Sáb: 9:00 AM - 4:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          <div class="bg-white p-6 rounded-xl shadow-lg">
            <h2 class="text-2xl font-semibold mb-6 text-gray-800">🌐 Síguenos</h2>
            <div class="flex space-x-4">
              <a href="#" class="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center text-pink-600 hover:bg-pink-200 transition-colors">📘</a>
              <a href="#" class="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center text-pink-600 hover:bg-pink-200 transition-colors">📷</a>
              <a href="#" class="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center text-pink-600 hover:bg-pink-200 transition-colors">🐦</a>
            </div>
          </div>
        </div>

        <div class="bg-white p-6 rounded-xl shadow-lg">
          <h2 class="text-2xl font-semibold mb-6 text-gray-800">💌 Envíanos un Mensaje</h2>
          <form id="contact-form" class="space-y-4">
            <div>
              <label for="name" class="block text-sm font-medium text-gray-700 mb-1">Nombre completo</label>
              <input type="text" id="name" name="name" required class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500" />
            </div>
            <div>
              <label for="email" class="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input type="email" id="email" name="email" required class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500" />
            </div>
            <div>
              <label for="subject" class="block text-sm font-medium text-gray-700 mb-1">Asunto</label>
              <select id="subject" name="subject" required class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500">
                <option value="">Selecciona un asunto</option>
                <option value="general">Consulta general</option>
                <option value="productos">Información de productos</option>
                <option value="soporte">Soporte técnico</option>
                <option value="colaboraciones">Colaboraciones</option>
              </select>
            </div>
            <div>
              <label for="message" class="block text-sm font-medium text-gray-700 mb-1">Mensaje</label>
              <textarea id="message" name="message" rows="5" required class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500" placeholder="Cuéntanos cómo podemos ayudarte..."></textarea>
            </div>
            <button type="submit" class="w-full bg-pink-600 text-white py-3 px-4 rounded-lg hover:bg-pink-700 font-semibold transition-colors">
              💌 Enviar Mensaje
            </button>
          </form>
          
          <div class="mt-6 p-4 bg-blue-50 rounded-lg">
            <p class="text-sm text-blue-700">
              <strong>🤖 IA Beauty Analytics:</strong> Utilizamos análisis de sentimientos con IA para entender mejor tus mensajes y brindarte una respuesta más personalizada.
            </p>
          </div>
        </div>
      </div>
    </div>
  </main>
  `
}