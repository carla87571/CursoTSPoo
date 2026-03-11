/**
 * ============================================================================
 * PROMESAS EN TYPESCRIPT (Promises)
 * ============================================================================
 * 
 * ¿QUÉ ES UNA PROMESA?
 * Una promesa es un objeto que representa una operación ASÍNCRONA que puede:
 * - Completarse exitosamente (resolve) 
 * - Fallar (reject)
 * - Estar pendiente (pending)
 * 
 * ANALOGÍA DEL MUNDO REAL:
 * Imagina que vas a un restaurante y haces un pedido:
 * 
 * 1. Pides comida → Te dan un NÚMERO DE ORDEN (promesa)
 * 2. Esperas → La promesa está PENDING (pendiente)
 * 3. Dos posibles resultados:
 *    ✅ Te entregan tu comida → RESOLVE (éxito)
 *    ❌ Se acabó el ingrediente → REJECT (error)
 * 
 * Mientras esperas, PUEDES HACER OTRAS COSAS (asíncrono).
 * No te quedas parado mirando la cocina (sincrónico).
 * 
 * ¿POR QUÉ USAR PROMESAS?
 * - Operaciones que toman tiempo: llamadas API, leer archivos, consultas BD
 * - No bloquear el programa mientras esperamos
 * - Manejar éxito o error de operaciones asíncronas
 */

console.log('='.repeat(70));
console.log('📚 PROMESAS EN TYPESCRIPT - GUÍA COMPLETA');
console.log('='.repeat(70));

// ============================================================================
// PARTE 1: CÓDIGO SÍNCRONO vs ASÍNCRONO
// ============================================================================

console.log('\n1️⃣  CÓDIGO SÍNCRONO (Bloqueante) vs ASÍNCRONO (No bloqueante)');
console.log('-'.repeat(70));

console.log('\n❌ CÓDIGO SÍNCRONO - Bloqueante:');
console.log('Paso 1: Inicio');
console.log('Paso 2: Procesando...');
// Simulación de bloqueo (NO USAR EN PRODUCCIÓN)
// for (let i = 0; i < 1000000000; i++) {} // Esto bloquea TODO
console.log('Paso 3: Fin');
console.log('👆 Todo se ejecuta EN ORDEN, esperando que termine cada paso');

console.log('\n✅ CÓDIGO ASÍNCRONO - No bloqueante:');
console.log('Paso 1: Inicio');

setTimeout(() => {
  console.log('Paso 2: Esto se ejecuta DESPUÉS (2 segundos)');
}, 2000);

console.log('Paso 3: Esto NO espera al setTimeout');
console.log('👆 El programa continúa sin esperar. Paso 3 se ejecuta ANTES que Paso 2');

// ============================================================================
// PARTE 2: ANATOMÍA DE UNA PROMESA
// ============================================================================

console.log('\n\n2️⃣  ANATOMÍA DE UNA PROMESA');
console.log('-'.repeat(70));

/**
 * ESTRUCTURA DE UNA PROMESA:
 * 
 * new Promise<TipoRetorno>((resolve, reject) => {
 *   // Operación asíncrona
 *   if (éxito) {
 *     resolve(resultado); // ✅ Todo bien
 *   } else {
 *     reject(error);      // ❌ Algo salió mal
 *   }
 * })
 */

// Ejemplo 1: Promesa simple que siempre tiene éxito
function promesaSimple(): Promise<string> {
  return new Promise<string>((resolve, reject) => {
    console.log('📦 Promesa creada - Estado: PENDING (pendiente)');
    
    setTimeout(() => {
      // Después de 1 segundo, la promesa se resuelve
      resolve('✅ Promesa completada exitosamente!');
    }, 1000);
  });
}

console.log('\nEjemplo 1: Promesa simple con resolve');
console.log('Llamando a promesaSimple()...');
promesaSimple().then((resultado) => {
  console.log('Resultado:', resultado);
});

// ============================================================================
// PARTE 3: EXPLICACIÓN DEL CÓDIGO delay()
// ============================================================================

console.log('\n\n3️⃣  FUNCIÓN delay() - Explicación paso a paso');
console.log('-'.repeat(70));

/**
 * Esta función crea una promesa que espera X tiempo y luego resuelve
 * Es útil para simular operaciones que toman tiempo
 */
function delay(time: number): Promise<string> {
  console.log(`⏰ delay() llamado - Esperará ${time}ms`);
  
  // 1. Creamos una nueva promesa
  const promise = new Promise<string>((resolve, reject) => {
    console.log(`   📦 Promesa creada - Estado: PENDING`);
    
    // 2. setTimeout ejecuta código DESPUÉS de X milisegundos
    setTimeout(() => {
      console.log(`   ✅ ${time}ms transcurridos - Resolviendo promesa`);
      
      // 3. resolve() marca la promesa como exitosa
      resolve('Tiempo completado!');
    }, time);
  });
  
  // 4. Retornamos la promesa
  return promise;
}

console.log('\nEjemplo de uso de delay():');
console.log('ANTES de await delay(2000)');

// await PAUSA la ejecución hasta que la promesa se resuelva
// SOLO funciona dentro de funciones async
(async () => {
  const resultado = await delay(2000);
  console.log('Resultado:', resultado);
  console.log('DESPUÉS de await delay(2000)');
})();

// ============================================================================
// PARTE 4: PROMESAS CON ÉXITO Y ERROR (resolve y reject)
// ============================================================================

console.log('\n\n4️⃣  PROMESAS CON ÉXITO Y ERROR');
console.log('-'.repeat(70));

// Simulación de transferencia bancaria
function transferirDinero(monto: number, saldoDisponible: number): Promise<string> {
  return new Promise<string>((resolve, reject) => {
    console.log(`💳 Procesando transferencia de $${monto}...`);
    console.log(`   Saldo disponible: $${saldoDisponible}`);
    
    setTimeout(() => {
      if (monto <= saldoDisponible) {
        // ✅ ÉXITO - Hay suficiente saldo
        resolve(`✅ Transferencia exitosa de $${monto}`);
      } else {
        // ❌ ERROR - Saldo insuficiente
        reject(`❌ Error: Saldo insuficiente. Necesitas $${monto} pero solo tienes $${saldoDisponible}`);
      }
    }, 1500);
  });
}

console.log('\nEjemplo 1: Transferencia EXITOSA');
transferirDinero(500, 1000)
  .then((mensaje) => {
    console.log('ÉXITO:', mensaje);
  })
  .catch((error) => {
    console.log('ERROR:', error);
  });

setTimeout(() => {
  console.log('\nEjemplo 2: Transferencia FALLIDA');
  transferirDinero(1500, 1000)
    .then((mensaje) => {
      console.log('ÉXITO:', mensaje);
    })
    .catch((error) => {
      console.log('ERROR:', error);
    });
}, 2500);

// ============================================================================
// PARTE 5: ASYNC/AWAIT - Sintaxis moderna
// ============================================================================

console.log('\n\n5️⃣  ASYNC/AWAIT - Sintaxis moderna más legible');
console.log('-'.repeat(70));

/**
 * async/await es "azúcar sintáctico" sobre promesas
 * Hace que el código asíncrono se VEA como código síncrono
 * 
 * REGLAS:
 * 1. Solo puedes usar "await" dentro de funciones "async"
 * 2. "await" pausa la ejecución hasta que la promesa se resuelva
 * 3. Usa try/catch para manejar errores
 */

// ❌ FORMA ANTIGUA - con .then() y .catch()
function ejemploConThen() {
  console.log('\n❌ Forma antigua con .then()/.catch():');
  
  delay(1000)
    .then((resultado1) => {
      console.log('Paso 1:', resultado1);
      return delay(1000);
    })
    .then((resultado2) => {
      console.log('Paso 2:', resultado2);
      return delay(1000);
    })
    .then((resultado3) => {
      console.log('Paso 3:', resultado3);
    })
    .catch((error) => {
      console.log('Error:', error);
    });
}

// ✅ FORMA MODERNA - con async/await
async function ejemploConAsyncAwait() {
  console.log('\n✅ Forma moderna con async/await:');
  
  try {
    const resultado1 = await delay(1000);
    console.log('Paso 1:', resultado1);
    
    const resultado2 = await delay(1000);
    console.log('Paso 2:', resultado2);
    
    const resultado3 = await delay(1000);
    console.log('Paso 3:', resultado3);
    
  } catch (error) {
    console.log('Error:', error);
  }
}

// Ejecutar después de que terminen los ejemplos anteriores
setTimeout(() => {
  ejemploConThen();
}, 5000);

setTimeout(() => {
  ejemploConAsyncAwait();
}, 10000);

// ============================================================================
// PARTE 6: EXPLICACIÓN DEL CÓDIGO ORIGINAL CON AXIOS
// ============================================================================

console.log('\n\n6️⃣  EXPLICACIÓN DEL CÓDIGO ORIGINAL CON AXIOS');
console.log('-'.repeat(70));

import axios from 'axios';

/**
 * IIFE (Immediately Invoked Function Expression)
 * (async () => { ... })()
 * 
 * ¿Por qué?
 * - Para poder usar "await" en el nivel superior
 * - Se ejecuta inmediatamente al cargar el archivo
 */

(async () => {
  console.log('\n📖 EJECUTANDO CÓDIGO ORIGINAL - Paso a paso:\n');
  
  // -----------------------------------------------------------------------
  // FUNCIÓN 1: delay()
  // -----------------------------------------------------------------------
  console.log('1️⃣  FUNCIÓN delay(time):');
  console.log('   ¿Qué hace? Espera X milisegundos y devuelve un string');
  console.log('   Uso: Simular operaciones que toman tiempo');
  
  function delay(time: number): Promise<string> {
    const promise = new Promise<string>((resolve) => {
      setTimeout(() => {
        resolve('string'); // Resuelve con el texto 'string'
      }, time);
    });
    return promise;
  }
  
  // -----------------------------------------------------------------------
  // FUNCIÓN 2: getProducts()
  // -----------------------------------------------------------------------
  console.log('\n2️⃣  FUNCIÓN getProducts():');
  console.log('   ¿Qué hace? Hace una petición HTTP GET a una API');
  console.log('   Retorna: La promesa completa de axios (con toda la info HTTP)');
  
  function getProducts() {
    // axios.get() retorna una PROMESA
    const promise = axios.get('https://api.escuelajs.co/api/v1/products');
    return promise;
  }
  
  // -----------------------------------------------------------------------
  // FUNCIÓN 3: getProductsAsync()
  // -----------------------------------------------------------------------
  console.log('\n3️⃣  FUNCIÓN getProductsAsync():');
  console.log('   ¿Qué hace? Hace la misma petición pero usa async/await');
  console.log('   Retorna: Solo los DATOS (response.data), no toda la respuesta HTTP');
  
  async function getProductsAsync() {
    // await ESPERA a que la promesa se resuelva
    const rta = await axios.get('https://api.escuelajs.co/api/v1/products');
    return rta.data; // Solo retorna los datos
  }
  
  // -----------------------------------------------------------------------
  // EJECUCIÓN PASO A PASO
  // -----------------------------------------------------------------------
  
  try {
    console.log('\n' + '='.repeat(70));
    console.log('EJECUCIÓN:');
    console.log('='.repeat(70));
    
    // PASO 1: Esperar 3 segundos
    console.log('\n📍 PASO 1: Esperando 3 segundos...');
    console.log('---'.repeat(10));
    const rta = await delay(3000);
    console.log('✅ Resultado de delay:', rta);
    
    // PASO 2: Obtener productos (con toda la respuesta HTTP)
    console.log('\n📍 PASO 2: Obteniendo productos (método 1 - respuesta completa)...');
    console.log('---'.repeat(10));
    const products = await getProducts();
    console.log('✅ Status de la respuesta:', products.status);
    console.log('✅ Headers:', Object.keys(products.headers).length, 'headers');
    console.log('✅ Datos (primeros 3 productos):');
    console.log(products.data.slice(0, 3));
    
    // PASO 3: Obtener productos (solo los datos)
    console.log('\n📍 PASO 3: Obteniendo productos (método 2 - solo datos)...');
    const productsv2 = await getProductsAsync();
    console.log('✅ Datos directos (primeros 3 productos):');
    console.log(productsv2.slice(0, 3));
    
    console.log('\n' + '='.repeat(70));
    console.log('🎯 DIFERENCIA ENTRE getProducts() y getProductsAsync():');
    console.log('='.repeat(70));
    console.log('getProducts()      → Retorna: { data, status, headers, config, ... }');
    console.log('getProductsAsync() → Retorna: Solo el array de productos (data)');
    console.log('\nAmbos funcionan, solo cambia QUÉ retornan.');
    
  } catch (error) {
    console.log('❌ Error en la ejecución:', error);
  }
  
})();

// ============================================================================
// PARTE 7: EJEMPLOS PRÁCTICOS DEL MUNDO REAL - APP FINANCIERA
// ============================================================================

console.log('\n\n7️⃣  EJEMPLOS PRÁCTICOS - Aplicación Financiera');
console.log('-'.repeat(70));

// Ejemplo 1: Validar cuenta bancaria (puede fallar)
function validarCuenta(numeroCuenta: string): Promise<boolean> {
  return new Promise((resolve, reject) => {
    console.log(`🔍 Validando cuenta ${numeroCuenta}...`);
    
    setTimeout(() => {
      if (numeroCuenta.length === 10) {
        resolve(true);
      } else {
        reject(new Error('Número de cuenta inválido. Debe tener 10 dígitos'));
      }
    }, 1000);
  });
}

// Ejemplo 2: Obtener saldo (asíncrono)
function obtenerSaldo(numeroCuenta: string): Promise<number> {
  return new Promise((resolve) => {
    console.log(`💰 Consultando saldo de cuenta ${numeroCuenta}...`);
    
    setTimeout(() => {
      const saldo = Math.random() * 10000; // Simula saldo aleatorio
      resolve(saldo);
    }, 1500);
  });
}

// Ejemplo 3: Proceso completo con async/await
async function procesarTransaccion(numeroCuenta: string, monto: number) {
  console.log('\n💳 INICIANDO TRANSACCIÓN');
  console.log('-'.repeat(40));
  
  try {
    // Paso 1: Validar cuenta
    const cuentaValida = await validarCuenta(numeroCuenta);
    console.log('✅ Cuenta validada');
    
    // Paso 2: Obtener saldo
    const saldo = await obtenerSaldo(numeroCuenta);
    console.log(`✅ Saldo actual: $${saldo.toFixed(2)}`);
    
    // Paso 3: Verificar fondos
    if (saldo >= monto) {
      console.log(`✅ Transacción aprobada: $${monto}`);
      return true;
    } else {
      console.log(`❌ Fondos insuficientes`);
      return false;
    }
    
  } catch (error) {
    if (error instanceof Error) {
      console.log('❌ Error:', error.message);
    }
    return false;
  }
}

// Ejecutar después de los otros ejemplos
setTimeout(async () => {
  await procesarTransaccion('1234567890', 500);
  
  setTimeout(async () => {
    await procesarTransaccion('123', 500); // Esta fallará (cuenta inválida)
  }, 3000);
}, 15000);

// ============================================================================
// RESUMEN Y MEJORES PRÁCTICAS
// ============================================================================

console.log('\n\n' + '='.repeat(70));
console.log('📚 RESUMEN DE PROMESAS');
console.log('='.repeat(70));

console.log(`
┌─────────────────────────────────────────────────────────────────┐
│ 🎯 ¿QUÉ ES UNA PROMESA?                                          │
├─────────────────────────────────────────────────────────────────┤
│ Un objeto que representa una operación asíncrona que puede:    │
│ • Completarse (resolve)                                         │
│ • Fallar (reject)                                               │
│ • Estar pendiente (pending)                                     │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│ 📝 SINTAXIS BÁSICA                                               │
├─────────────────────────────────────────────────────────────────┤
│ // Crear promesa                                                │
│ new Promise<Tipo>((resolve, reject) => {                        │
│   if (éxito) resolve(valor);                                    │
│   else reject(error);                                           │
│ });                                                             │
│                                                                 │
│ // Consumir promesa - Opción 1: .then/.catch                    │
│ promesa                                                         │
│   .then(resultado => { ... })                                   │
│   .catch(error => { ... });                                     │
│                                                                 │
│ // Consumir promesa - Opción 2: async/await (preferida)         │
│ async function ejemplo() {                                      │
│   try {                                                         │
│     const resultado = await promesa;                            │
│   } catch (error) {                                             │
│     // manejar error                                            │
│   }                                                             │
│ }                                                               │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│ ✅ MEJORES PRÁCTICAS                                             │
├─────────────────────────────────────────────────────────────────┤
│ 1. Usa async/await en lugar de .then/.catch (más legible)      │
│ 2. SIEMPRE maneja errores con try/catch                        │
│ 3. Especifica tipos en TypeScript: Promise<string>             │
│ 4. No mezcles .then() con await (elige uno)                    │
│ 5. Usa Promise.all() para ejecutar promesas en paralelo        │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│ 🔍 COMPARACIÓN: getProducts() vs getProductsAsync()             │
├─────────────────────────────────────────────────────────────────┤
│ getProducts() {                                                 │
│   return axios.get(url);  // Retorna TODA la respuesta         │
│ }                                                               │
│ Uso: const { data, status } = await getProducts();             │
│                                                                 │
│ async getProductsAsync() {                                      │
│   const rta = await axios.get(url);                             │
│   return rta.data;  // Retorna SOLO los datos                  │
│ }                                                               │
│ Uso: const productos = await getProductsAsync();                │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│ 💡 CUÁNDO USAR PROMESAS                                          │
├─────────────────────────────────────────────────────────────────┤
│ ✅ Llamadas a APIs (fetch, axios)                               │
│ ✅ Leer/escribir archivos                                       │
│ ✅ Consultas a base de datos                                    │
│ ✅ Operaciones que toman tiempo                                 │
│ ✅ Cualquier operación asíncrona                                │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│ 🎓 ANALOGÍA FINAL                                                │
├─────────────────────────────────────────────────────────────────┤
│ Promesa = Ticket de orden en un banco                          │
│                                                                 │
│ 1. Pides un servicio → Te dan un TICKET (promesa)              │
│ 2. Esperas tu turno → PENDING (pendiente)                      │
│ 3. Te llaman:                                                   │
│    ✅ Servicio completado → RESOLVE (éxito)                     │
│    ❌ Sistema caído → REJECT (error)                            │
│                                                                 │
│ Mientras esperas, puedes hacer otras cosas (asíncrono).        │
│ No te quedas mirando el monitor todo el tiempo (bloqueante).   │
└─────────────────────────────────────────────────────────────────┘

🚀 PASO A PASO DEL CÓDIGO ORIGINAL:

1. delay(3000) → Espera 3 segundos y resuelve con 'string'
2. getProducts() → Hace GET a la API, retorna respuesta completa
3. getProductsAsync() → Hace GET a la API, retorna solo los datos

Todo envuelto en un IIFE async para poder usar await al nivel superior.
`);