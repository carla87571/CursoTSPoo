// ============================================================
// 02-solucion-interfaz.ts
// LA SOLUCIÓN: Usar una INTERFAZ como contrato
// ============================================================
//
// ANALOGÍA: Como un enchufe eléctrico.
// Tu lámpara no sabe si la electricidad viene de una central
// nuclear, solar o eólica. Solo sabe que el enchufe tiene
// dos agujeros y corriente. Ese contrato = INTERFAZ.
//
// La interfaz dice: "no me importa CÓMO lo haces,
// pero tienes que hacer ESTO".

// ----- MODELOS -----

export interface Producto {
  id: number;
  nombre: string;
  precio: number;
}

export interface CrearProductoDto {
  // DTO = Data Transfer Object
  // Es el "formulario" con los datos para crear un producto
  // No incluye 'id' porque eso lo asigna el sistema
  nombre: string;
  precio: number;
}

export interface ActualizarProductoDto {
  // Partial<> hace que todos los campos sean opcionales
  // Así puedes actualizar solo el precio sin tocar el nombre
  nombre?: string;
  precio?: number;
}

// ============================================================
// ⭐ LA INTERFAZ COMO CONTRATO ⭐
// ============================================================
//
// Esta interfaz es el "enchufe" del que hablamos.
// Cualquier clase que la implemente DEBE tener estos métodos.
// No importa si guarda en memoria, en una DB o en una API.

export interface ServicioProducto {
  obtenerTodos(): Producto[];                                      // lista todos
  crear(dto: CrearProductoDto): Producto;                          // crea uno nuevo
  actualizar(id: number, cambios: ActualizarProductoDto): Producto; // modifica uno
  buscarUno(id: number): Producto | undefined;                     // busca por id
}

// ============================================================
// IMPLEMENTACIÓN 1: Servicio en MEMORIA
// (Como una pizarra: rápido pero se borra)
// ============================================================

export class ServicioProductoMemoria implements ServicioProducto {
  //                                       ^^^^^^^^^^^^^^^^^^^^^^^^^
  //   "implements ServicioProducto" = "firmo el contrato del enchufe"
  //   TypeScript verifica que cumplas TODOS los métodos de la interfaz.
  //   Si te falta uno, ¡error de compilación!

  private productos: Producto[] = []; // almacén interno

  obtenerTodos(): Producto[] {
    return this.productos;
  }

  crear(dto: CrearProductoDto): Producto {
    const nuevo: Producto = {
      id: Math.floor(Math.random() * 10000), // ID aleatorio (no recomendado en producción)
      nombre: dto.nombre, // mapeo directo del DTO
      precio: dto.precio, // mapeo directo del DTO
    };
    this.productos.push(nuevo);
    return nuevo;
  }

  actualizar(id: number, cambios: ActualizarProductoDto): Producto {
    const index = this.productos.findIndex(p => p.id === id);
    if (index === -1) throw new Error(`Producto ${id} no encontrado`);
    const anterior = this.productos[index] as Producto;
    this.productos[index] = { ...anterior, ...cambios };
    return this.productos[index] as Producto;
  }

  buscarUno(id: number): Producto | undefined {
    return this.productos.find(p => p.id === id);
  }
}

// ============================================================
// IMPLEMENTACIÓN 2: Servicio SIMULADO (imita una API)
// ============================================================

export class ServicioProductoSimuladoApi implements ServicioProducto {
  // Esta clase también firma el mismo contrato
  // pero imagina que guarda en una base de datos

  private db: Map<number, Producto> = new Map(); // simula DB con Map
  private contadorId = 1;

  obtenerTodos(): Producto[] {
    return Array.from(this.db.values());
  }

  crear(dto: CrearProductoDto): Producto {
    const nuevo: Producto = {
      id: this.contadorId++,
      nombre: dto.nombre,
      precio: dto.precio,
    };
    this.db.set(nuevo.id, nuevo); // guardado en "DB"
    console.log(`  [DB] INSERT producto id=${nuevo.id}`);
    return nuevo;
  }

  actualizar(id: number, cambios: ActualizarProductoDto): Producto {
    const existente = this.db.get(id);
    if (!existente) throw new Error(`Producto ${id} no encontrado en DB`);
    const actualizado = { ...existente, ...cambios };
    this.db.set(id, actualizado);
    console.log(`  [DB] UPDATE producto id=${id}`);
    return actualizado;
  }

  buscarUno(id: number): Producto | undefined {
    return this.db.get(id);
  }
}

// ============================================================
// ⭐ AQUÍ ESTÁ LA MAGIA ⭐
// ============================================================
//
// Esta función recibe un ServicioProducto (la interfaz, no la clase).
// No sabe si es memoria, DB, o API. Solo usa el "enchufe".

function ejecutarOperaciones(servicio: ServicioProducto, nombre: string) {
  console.log(`\n=== Usando: ${nombre} ===`);

  const laptop = servicio.crear({ nombre: 'Laptop', precio: 999 });
  const mouse  = servicio.crear({ nombre: 'Mouse', precio: 25 });

  console.log('Productos creados:', servicio.obtenerTodos());

  servicio.actualizar(laptop.id, { precio: 899 }); // descuento!
  console.log('Laptop actualizada:', servicio.buscarUno(laptop.id));
}

// ¡La misma función, dos implementaciones diferentes!
ejecutarOperaciones(new ServicioProductoMemoria(),    '💾 Memoria RAM');
ejecutarOperaciones(new ServicioProductoSimuladoApi(), '🗄️  Base de Datos (simulada)');

// ✅ Para cambiar de almacenamiento, solo cambias UNA línea:
//    new ServicioProductoMemoria()  →  new ServicioProductoSimuladoApi()
//    El resto del código no cambia. ¡Eso es desacoplamiento!

export {};
