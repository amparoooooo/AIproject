// src/api.js
// Funciones para consumir APIs externas (Fetch API)
// Usamos https://fakestoreapi.com para ejemplo de catálogo (productos)

export async function fetchProducts() {
  try {
    const res = await fetch('https://fakestoreapi.com/products');
    if (!res.ok) throw new Error(`API error ${res.status}`);
    const data = await res.json();
    // devuelve array de productos
    return data;
  } catch (err) {
    console.error('fetchProducts error:', err);
    return []; // devuelve array vacío en caso de fallo
  }
}
