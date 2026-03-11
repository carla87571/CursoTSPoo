// ============================================================
// 04-servicio-http.ts
// ZOOM IN: El ServicioProductoHttp (llamadas a una API real)
// ============================================================
//
// ANALOGÍA: Si el servicio en memoria es una "pizarra local",
// el servicio HTTP es hacer una "llamada telefónica" a una
// empresa que guarda los datos por ti.
//
// La diferencia clave:
//
// Memoria:           Rápido     → resultado INMEDIATO (síncrono)
// HTTP/API:          Lento      → hay que ESPERAR (asíncrono)
//
// Por eso los métodos HTTP devuelven Promise<Producto>
// en lugar de Producto directamente.

// ============================================================
// ¿QUÉ ES UNA PROMESA (Promise)?
// ============================================================
//
//  Una Promesa es una "caja" que dice:
//  "Te prometo que en el futuro habrá un valor aquí.
//   Por ahora, sigue haciendo otras cosas mientras espero."
//
//  Estados de una Promesa:
//    ⏳ pending   → esperando...   (petición en vuelo)
//    ✅ resolved  → llegó el dato  (éxito)
//    ❌ rejected  → hubo un error  (fallo de red, 404, etc.)
//
//  Promise<Producto[]> → "prometo darte un array de productos"
//  Promise<Producto>   → "prometo darte un producto"
//
//  async/await es "azúcar sintáctica" para trabajar con promesas
//  de forma más legible:
//
//    // Sin async/await (difícil de leer):
//    axios.get(url).then(res => { const data = res.data; ... })
//
//    // Con async/await (fácil de leer):
//    const { data } = await axios.get(url);

// ============================================================
// SIMULACIÓN DEL SERVICIO HTTP (sin axios real para la demo)
// ============================================================

interface Producto {
  id: number;
  title: string;
  price: number;
  description: string;
  category: { id: number; name: string; image: string };
  images: string[];
}

// Simula el objeto que devuelve axios: { data: T }
async function httpGet<T>(url: string): Promise<T> {
  console.log(`  📡 GET ${url}`);
  // En producción real, esto sería: axios.get<T>(url)
  // Aquí simulamos la latencia de red con 100ms
  await new Promise(resolve => setTimeout(resolve, 100));

  // Respuesta simulada (como si viniera de la API)
  return { id: 1, title: 'Laptop', price: 999, description: 'Buena laptop',
    category: { id: 1, name: 'Electrónica', image: 'img.jpg' }, images: [] } as T;
}

async function httpPost<T>(url: string, body: unknown): Promise<T> {
  console.log(`  📡 POST ${url}`, body);
  await new Promise(resolve => setTimeout(resolve, 100));
  return { ...(body as object), id: Math.floor(Math.random() * 1000) } as T;
}

async function httpPut<T>(url: string, body: unknown): Promise<T> {
  console.log(`  📡 PUT ${url}`, body);
  await new Promise(resolve => setTimeout(resolve, 100));
  return body as T;
}

// ============================================================
// LA CLASE DEL SERVICIO HTTP
// ============================================================

export class ServicioHttpProducto {
  // URL base de la API
  private readonly url = 'https://api.escuelajs.co/api/v1/products';

  // ── MÉTODO: obtenerTodos ──────────────────────────────────
  // async → marca la función como asíncrona
  // Promise<Producto[]> → eventualmente devolverá un array de productos
  async obtenerTodos(): Promise<Producto[]> {
    //  axios.get<Producto[]>(this.url)
    //  ^                   ^^^^^^^^^
    //  función de axios    tipo genérico: "espero un array de productos"
    //
    //  { data } → destructuring del objeto de respuesta de axios
    //  axios devuelve { data, status, headers, ... }
    //  Solo nos interesa "data"
    const data = await httpGet<Producto[]>(this.url);
    return data;
  }

  // ── MÉTODO: crear ─────────────────────────────────────────
  async crear(dto: { title: string; price: number; description: string }): Promise<Producto> {
    const data = await httpPost<Producto>(this.url, dto);
    return data;
  }

  // ── MÉTODO: actualizar ────────────────────────────────────
  async actualizar(id: number, cambios: Partial<{ title: string; price: number }>): Promise<Producto> {
    //  PUT /products/123  ← el id va en la URL
    const data = await httpPut<Producto>(`${this.url}/${id}`, cambios);
    return data;
  }

  // ── MÉTODO: buscarUno ─────────────────────────────────────
  async buscarUno(id: number): Promise<Producto> {
    const data = await httpGet<Producto>(`${this.url}/${id}`);
    return data;
  }
}

// ============================================================
// DIFERENCIA CLAVE: asíncrono vs síncrono
// ============================================================
//
//  MEMORIA (síncrono):
//    const productos = servicio.obtenerTodos();   // directo
//    console.log(productos);                       // disponible YA
//
//  HTTP (asíncrono):
//    const productos = await servicio.obtenerTodos(); // espera la respuesta
//    console.log(productos);                           // disponible DESPUÉS
//
//  Por eso necesitas el IIFE async (() => { ... })()
//  o envolver en una función async para poder usar await.

// ============================================================
// DEMO
// ============================================================

(async () => {
  console.log('='.repeat(60));
  console.log('🌐  DEMO: ServicioHttpProducto (simulado)');
  console.log('='.repeat(60));

  const servicio = new ServicioHttpProducto();

  console.log('\n1️⃣  Obtener todos los productos:');
  const todos = await servicio.obtenerTodos();
  console.log('Recibidos:', todos);

  console.log('\n2️⃣  Crear un producto:');
  const nuevo = await servicio.crear({
    title: 'Auriculares',
    price: 149,
    description: 'Con cancelación de ruido',
  });
  console.log('Creado:', nuevo);

  console.log('\n3️⃣  Actualizar precio:');
  const actualizado = await servicio.actualizar(nuevo.id, { price: 129 });
  console.log('Actualizado:', actualizado);

  console.log('\n4️⃣  Buscar por id:');
  const encontrado = await servicio.buscarUno(1);
  console.log('Encontrado:', encontrado);

  console.log('\n✅ Todo completado');
})();

export {};
