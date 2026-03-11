/**
 * ============================================================================
 * TIPADO DE PROMESAS EN TYPESCRIPT
 * ============================================================================
 * 
 * 📌 CONCEPTOS CLAVE:
 * 
 * 1. ¿QUÉ ES UNA PROMESA?
 *    Una promesa (Promise) representa el resultado FUTURO de una operación
 *    asíncrona. Es como un "vale" que te promete un valor más adelante.
 * 
 * 2. ¿CÓMO SE TIPA UNA PROMESA?
 *    Promise<TipoDelValor>
 *    - Promise<string>    → Promesa que retorna un texto
 *    - Promise<number>    → Promesa que retorna un número  
 *    - Promise<Product[]> → Promesa que retorna un array de productos
 * 
 * 3. ASYNC/AWAIT:
 *    - async: Marca una función como asíncrona (siempre retorna Promise)
 *    - await: Espera a que una promesa se resuelva para continuar
 * 
 * 4. AXIOS Y TIPADO:
 *    axios.get<Tipo>(url) → Le dice a TypeScript qué tipo de datos esperamos
 *    que retorne la API en el campo "data"
 * 
 * ============================================================================
 * ANALOGÍA DEL MUNDO REAL:
 * ============================================================================
 * 
 * Imagina que ordenas comida a domicilio:
 * 
 * 1. Haces el pedido por teléfono → Creas la promesa
 * 2. Te dan un número de seguimiento → La promesa (pedido pendiente)
 * 3. Mientras esperas puedes hacer otras cosas → Código asíncrono
 * 4. Llega tu comida → resolve() - La promesa se cumple
 * 5. O se cancela el pedido → reject() - La promesa falla
 * 
 * En código:
 * - function ordenarComida(): Promise<Pizza> { ... }
 * - const pizza = await ordenarComida(); // Espera a que llegue
 * 
 * ============================================================================
 */

import axios from 'axios';
import { type Product } from './models/product.model.js';

let anyVar: any = 12;
let boolVar: boolean = anyVar;

// ============================================================================
// IIFE (Immediately Invoked Function Expression)
// Se ejecuta automáticamente al cargar el archivo
// Usamos async para poder usar "await" dentro
// ============================================================================
(async () => {

  console.log('='.repeat(80));
  console.log('📚 TIPADO DE PROMESAS EN TYPESCRIPT - EJEMPLOS PRÁCTICOS');
  console.log('='.repeat(80));

  // ==========================================================================
  // FORMA 1: FUNCIÓN ASYNC CON TIPO EXPLÍCITO Promise<Product[]>
  // ==========================================================================
  console.log('\n1️⃣  FORMA 1: Tipo explícito en la función async');
  console.log('-'.repeat(80));
  console.log(`
  async function getProducts(): Promise<Product[]> {
    const { data } = await axios.get<Product[]>('url');
    return data;
  }
  
  EXPLICACIÓN:
  ✅ Promise<Product[]> - Declaramos explícitamente que retorna una promesa
     que cuando se resuelva contendrá un array de productos
  ✅ axios.get<Product[]>() - Le decimos a axios qué tipo esperamos en "data"
  ✅ Destructuring: const { data } - Extraemos solo la propiedad "data"
  ✅ TypeScript SABE que "data" es de tipo Product[]
  
  VENTAJAS:
  • Muy claro y explícito
  • Fácil de entender el tipo de retorno
  • Excelente para documentación
  `);

  async function getProductsExplicit(): Promise<Product[]> {
    const { data } = await axios.get<Product[]>('https://api.escuelajs.co/api/v1/products');
    return data; // TypeScript sabe que data es Product[]
  }

  // ==========================================================================
  // FORMA 2: FUNCIÓN ASYNC CON TYPE ASSERTION (as)
  // ==========================================================================
  console.log('\n2️⃣  FORMA 2: Type assertion con "as"');
  console.log('-'.repeat(80));
  console.log(`
  async function getProducts() {
    const rta = await axios.get('url');
    const data = rta.data as Product[];
    return data;
  }
  
  EXPLICACIÓN:
  ✅ Sin tipar axios.get() - No le decimos qué tipo esperar
  ✅ rta.data as Product[] - FORZAMOS el tipo con "as" (type assertion)
  ✅ TypeScript confiará en nosotros (no valida si es correcto)
  
  DESVENTAJA:
  ⚠️  No es tan seguro - Si la API cambia, TypeScript no nos avisará
  ⚠️  "as" es como decirle a TypeScript: "confía en mí, yo sé lo que hago"
  `);

  async function getProductsAssertion() {
    const rta = await axios.get('https://api.escuelajs.co/api/v1/products');
    const data = rta.data as Product[]; // Forzamos el tipo
    return data;
  }

  // ==========================================================================
  // FORMA 3: FUNCIÓN ASYNC CON INFERENCIA (la más corta y recomendada)
  // ==========================================================================
  console.log('\n3️⃣  FORMA 3: Inferencia de tipos (RECOMENDADA)');
  console.log('-'.repeat(80));
  console.log(`
  async function getProducts() {
    const { data } = await axios.get<Product[]>('url');
    return data;
  }
  
  EXPLICACIÓN:
  ✅ axios.get<Product[]>() - Tipamos lo que esperamos de la API
  ✅ TypeScript INFIERE automáticamente que la función retorna Promise<Product[]>
  ✅ Código más limpio y conciso
  
  VENTAJA:
  ✅ Mejor de ambos mundos: seguridad + brevedad
  ✅ TypeScript valida que la API retorne el tipo correcto
  `);

  async function getProducts() {
    const { data } = await axios.get<Product[]>('https://api.escuelajs.co/api/v1/products');
    return data; // TypeScript infiere que retorna Promise<Product[]>
  }

  // ==========================================================================
  // EJEMPLO PRÁCTICO: USO DE LA FUNCIÓN
  // ==========================================================================
  console.log('\n4️⃣  USO PRÁCTICO DE getProducts()');
  console.log('-'.repeat(80));
  
  try {
    const products = await getProducts();
    
    console.log(`✅ Se obtuvieron ${products.length} productos de la API\n`);
    console.log('Primeros 5 productos:');
    console.log(products.slice(0, 5).map(item => `  ${item.id} - ${item.title} ($${item.price})`).join('\n'));
    
    // Podemos acceder a las propiedades con autocompletado
    // porque TypeScript SABE que products es Product[]
    const productNames = products.map(p => p.title);
    const totalProducts = products.length;
    const firstProduct = products[0];
    
    console.log(`\n📊 Análisis de datos:`);
    console.log(`   Total de productos: ${totalProducts}`);
    console.log(`   Primer producto: ${firstProduct?.title || 'No disponible'}`);
    console.log(`   Categoría del primer producto: ${firstProduct?.category.name || 'N/A'}`);

  } catch (error) {
    console.error('❌ Error al obtener productos:', error);
  }

  // ==========================================================================
  // EJEMPLO DEL MUNDO REAL: API DE CLIMA (Simulación)
  // ==========================================================================
  console.log('\n\n5️⃣  EJEMPLO DEL MUNDO REAL: API de Clima');
  console.log('-'.repeat(80));
  
  // Primero definimos la interfaz (ya la tienes de quicktype)
  interface WeatherResponse {
    city: string;
    temperature: number;
    condition: string;
    humidity: number;
  }

  /**
   * Obtiene el clima de una ciudad
   * 
   * @param city - Nombre de la ciudad
   * @returns Promise que se resuelve con los datos del clima
   * 
   * NOTA: Esta función retorna Promise<WeatherResponse> automáticamente
   * porque TypeScript lo INFIERE del tipo que le pasamos a axios.get<>()
   */
  async function getWeather(city: string) {
    // En un caso real, llamarías a una API real como OpenWeatherMap
    // Para este ejemplo, simulamos la respuesta
    
    // Simulación de delay (como si hiciéramos una petición HTTP real)
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Datos simulados
    const conditions = ['Soleado', 'Nublado', 'Lluvioso', 'Tormentoso'];
    const mockData: WeatherResponse = {
      city: city,
      temperature: Math.round(Math.random() * 30) + 10,
      condition: conditions[Math.floor(Math.random() * conditions.length)]!,
      humidity: Math.round(Math.random() * 100)
    };
    
    return mockData;
  }

  console.log('Consultando clima de Madrid...');
  const weather = await getWeather('Madrid');
  
  console.log(`\n🌤️  Clima en ${weather.city}:`);
  console.log(`   Temperatura: ${weather.temperature}°C`);
  console.log(`   Condición: ${weather.condition}`);
  console.log(`   Humedad: ${weather.humidity}%`);

  // ==========================================================================
  // EJEMPLO DEL MUNDO REAL: VALIDACIÓN DE USUARIO (Simulación)
  // ==========================================================================
  console.log('\n\n6️⃣  EJEMPLO DEL MUNDO REAL: Validación de Usuario');
  console.log('-'.repeat(80));

  interface User {
    id: number;
    username: string;
    email: string;
    isActive: boolean;
  }

  /**
   * Valida las credenciales de un usuario
   * 
   * Esta función retorna Promise<User | null>
   * - User si las credenciales son correctas
   * - null si son incorrectas
   */
  async function validateUser(username: string, password: string): Promise<User | null> {
    // Simulación de consulta a base de datos
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Simulación: usuario válido si el username tiene más de 3 caracteres
    if (username.length > 3 && password === 'demo123') {
      return {
        id: 1,
        username: username,
        email: `${username}@example.com`,
        isActive: true
      };
    }
    
    return null; // Credenciales incorrectas
  }

  console.log('Validando usuario "admin" con contraseña "demo123"...');
  const user = await validateUser('admin', 'demo123');
  
  if (user) {
    console.log(`✅ Usuario autenticado:`);
    console.log(`   ID: ${user.id}`);
    console.log(`   Username: ${user.username}`);
    console.log(`   Email: ${user.email}`);
    console.log(`   Activo: ${user.isActive ? 'Sí' : 'No'}`);
  } else {
    console.log('❌ Credenciales incorrectas');
  }

  // ==========================================================================
  // MANEJO DE ERRORES EN PROMESAS
  // ==========================================================================
  console.log('\n\n7️⃣  MANEJO DE ERRORES (IMPORTANTE)');
  console.log('-'.repeat(80));

  async function getProductWithError(productId: number): Promise<Product> {
    try {
      const { data } = await axios.get<Product>(
        `https://api.escuelajs.co/api/v1/products/${productId}`
      );
      return data;
    } catch (error) {
      // Aquí manejas el error (ej: producto no encontrado, red caída, etc.)
      console.error(`❌ Error al obtener producto ${productId}:`, error);
      throw error; // Re-lanzamos el error para que quien llame la función lo maneje
    }
  }

  console.log('Intentando obtener producto con ID 1...');
  try {
    const product = await getProductWithError(1);
    console.log(`✅ Producto obtenido: ${product.title}`);
  } catch (error) {
    console.log('No se pudo obtener el producto');
  }

  // ==========================================================================
  // RESUMEN DE CONCEPTOS CLAVE
  // ==========================================================================
  console.log('\n\n' + '='.repeat(80));
  console.log('📚 RESUMEN DE CONCEPTOS CLAVE');
  console.log('='.repeat(80));
  console.log(`
┌────────────────────────────────────────────────────────────────────────────┐
│ 🎯 TIPADO DE PROMESAS                                                      │
├────────────────────────────────────────────────────────────────────────────┤
│                                                                            │
│ 1. SINTAXIS BÁSICA:                                                        │
│    Promise<Tipo> - Donde "Tipo" es lo que retornará cuando se resuelva    │
│                                                                            │
│ 2. FUNCIÓN ASYNC:                                                          │
│    async function nombre(): Promise<Tipo> { ... }                          │
│    • "async" hace que la función siempre retorne una Promise              │
│    • Promise<Tipo> indica qué contendrá la promesa al resolverse          │
│                                                                            │
│ 3. AXIOS CON TIPADO:                                                       │
│    axios.get<TipoEsperado>(url)                                            │
│    • Le dice a TypeScript qué tipo esperar en response.data               │
│    • Proporciona autocompletado y validación de tipos                     │
│                                                                            │
│ 4. MANEJO DE ERRORES:                                                      │
│    try {                                                                   │
│      const data = await fetchData();                                       │
│    } catch (error) {                                                       │
│      // Manejar error                                                      │
│    }                                                                       │
│                                                                            │
│ 5. TIPOS DE RETORNO COMUNES:                                               │
│    • Promise<Product[]>     - Array de productos                           │
│    • Promise<Product>       - Un solo producto                             │
│    • Promise<Product | null> - Producto o null si no existe               │
│    • Promise<void>          - No retorna valor (solo ejecuta acción)      │
│    • Promise<boolean>       - Retorna true/false (ej: validaciones)       │
│                                                                            │
└────────────────────────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────────────────────────┐
│ ✅ MEJORES PRÁCTICAS                                                        │
├────────────────────────────────────────────────────────────────────────────┤
│                                                                            │
│ ✓ USA async/await en lugar de .then().catch() (más legible)               │
│ ✓ TIPA axios.get<Tipo>() para tener autocompletado y validación           │
│ ✓ MANEJA errores con try/catch                                            │
│ ✓ USA interfaces generadas por quicktype para APIs externas               │
│ ✓ DECLARA el tipo de retorno Promise<Tipo> cuando no sea obvio            │
│                                                                            │
│ ✗ NO uses "any" - Pierdes las ventajas de TypeScript                      │
│ ✗ NO uses "as" innecesariamente - Prefiere tipar en axios.get<>()         │
│ ✗ NO ignores errores - Siempre usa try/catch                              │
│                                                                            │
└────────────────────────────────────────────────────────────────────────────┘
  `);

  console.log('\n✅ Ejecución completada\n');

})();