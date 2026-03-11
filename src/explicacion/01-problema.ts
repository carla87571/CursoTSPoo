// ============================================================
// 01-problema.ts
// EL PROBLEMA: Código acoplado a una implementación concreta
// ============================================================
//
// ANALOGÍA: Imagina que tienes un control remoto que solo
// funciona con TV Samsung. Si cambias de TV, tienes que
// cambiar todo el código del control remoto.
// ¡Eso es "acoplamiento"!

// ----- MODELOS (los datos que manejamos) -----

interface Producto {
  id: number;
  nombre: string;
  precio: number;
}

// ----- EL PROBLEMA: Función directamente atada a un array -----
//
//  ⚠️  PROBLEMA 1: Esta función SIEMPRE usa un array en memoria.
//      Si mañana quieres usar una base de datos, tienes que
//      reescribir TODA la función.
//
//  ⚠️  PROBLEMA 2: No puedes reutilizar la lógica de negocio
//      (descuentos, validaciones, etc.) con otra fuente de datos.

let productosEnMemoria: Producto[] = []; // <-- atado a un array

function crearProducto_MALO(nombre: string, precio: number): Producto {
  //  ⚠️  Esta función SABE que los datos están en un array.
  //      Si cambias a una DB, tienes que cambiar esta función.
  const nuevo: Producto = {
    id: Math.floor(Math.random() * 1000),
    nombre,
    precio,
  };
  productosEnMemoria.push(nuevo); // <-- uso directo del array
  return nuevo;
}

function obtenerProductos_MALO(): Producto[] {
  return productosEnMemoria; // <-- dependencia directa
}

// ----- USO DEL CÓDIGO ACOPLADO -----
const p1 = crearProducto_MALO('Laptop', 999);
const p2 = crearProducto_MALO('Mouse', 25);

console.log('=== CÓDIGO ACOPLADO (MALO) ===');
console.log('Productos:', obtenerProductos_MALO());

// 🔴 El problema aparece cuando quieres cambiar de almacenamiento:
//    Si quieres usar una API, tienes que modificar las funciones
//    crearProducto_MALO y obtenerProductos_MALO. Eso rompe el
//    resto del sistema.

export {};
