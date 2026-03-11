// ============================================================
// 03-servicio-memoria.ts
// ZOOM IN: El ServicioProductoMemoria en detalle
// ============================================================
//
// Este archivo explica con detalle cómo funciona el servicio
// que guarda productos en la RAM (memoria volátil).
//
// ANALOGÍA: Es como una pizarra en clase.
//   ✅ Muy rápida para escribir y leer
//   ✅ No necesita internet
//   ❌ Se borra cuando cierras el programa
//   ❌ No puedes compartir los datos con otro usuario

// ----- ¿QUÉ ES UN "DTO"? -----
//
// DTO = Data Transfer Object = "Formulario de datos"
//
// Es un objeto que define QUÉ datos necesitas para una operación.
// Por ejemplo, para CREAR un producto solo necesitas nombre y precio.
// El ID lo asigna el sistema automáticamente.
//
// SIN DTO (malo):
//   function crear(nombre: string, precio: number, desc: string, imgs: string[])
//   → Si añades un campo nuevo, rompes TODOS los llamadores
//
// CON DTO (bueno):
//   function crear(dto: CrearProductoDto)
//   → Añades el campo al DTO y ningún llamador se rompe

interface Producto {
  id: number;
  nombre: string;
  precio: number;
  descripcion: string;
}

interface CrearProductoDto {
  nombre: string;      // ← obligatorio
  precio: number;      // ← obligatorio
  descripcion: string; // ← obligatorio
  // id: NO está aquí → lo asigna el sistema
}

// Partial<T> = hace todos los campos opcionales
// Equivale a:  { nombre?: string; precio?: number; descripcion?: string }
type ActualizarProductoDto = Partial<CrearProductoDto>;

// ============================================================
// LA CLASE DEL SERVICIO EN MEMORIA
// ============================================================

export class ServicioMemoria {
  // "private" → nadie puede acceder a este array desde fuera
  // Solo los métodos de esta clase pueden tocarlo
  private productos: Producto[] = [];

  // ── MÉTODO: obtenerTodos ──────────────────────────────────
  // Devuelve todos los productos guardados.
  // Como es sincrónico (no necesita esperar), devuelve directo.
  obtenerTodos(): Producto[] {
    return this.productos;
  }

  // ── MÉTODO: crear ─────────────────────────────────────────
  // Recibe un DTO (solo nombre, precio, descripcion)
  // y genera automáticamente el ID.
  crear(dto: CrearProductoDto): Producto {
    const nuevo: Producto = {
      ...dto,        // copia nombre, precio, descripcion del DTO
      id: this.generarId(), // añade el id automático
    };
    this.productos.push(nuevo);
    console.log(`  ✅ Producto creado: #${nuevo.id} - ${nuevo.nombre}`);
    return nuevo;
  }

  // ── MÉTODO: actualizar ────────────────────────────────────
  // Busca el producto por id y aplica los cambios.
  // Solo cambia los campos que vengan en "cambios".
  // Los campos no mencionados se mantienen igual.
  actualizar(id: number, cambios: ActualizarProductoDto): Producto {
    const index = this.buscarIndice(id);

    //  El spread operator "..." combina objetos:
    //  { id:1, nombre:'Laptop', precio:999 }
    //    + { precio: 799 }
    //  = { id:1, nombre:'Laptop', precio:799 }  ← solo precio cambió
    const anterior = this.productos[index] as Producto;
    this.productos[index] = { ...anterior, ...cambios };

    console.log(`  ✏️  Producto #${id} actualizado:`, cambios);
    return this.productos[index] as Producto;
  }

  // ── MÉTODO: buscarUno ─────────────────────────────────────
  // Devuelve el producto con ese id, o undefined si no existe.
  // El tipo "Producto | undefined" obliga al llamador a chequear
  // si encontró algo antes de usarlo → más código seguro.
  buscarUno(id: number): Producto | undefined {
    return this.productos.find(p => p.id === id);
  }

  // ── MÉTODO: eliminar ──────────────────────────────────────
  // Elimina el producto del array por su id.
  eliminar(id: number): void {
    const index = this.buscarIndice(id);
    this.productos.splice(index, 1);
    console.log(`  🗑️  Producto #${id} eliminado`);
  }

  // ── MÉTODO PRIVADO: generarId ─────────────────────────────
  // Los métodos "private" son utilidades internas.
  // No forman parte de la API pública de la clase.
  private generarId(): number {
    // Toma el id más alto y suma 1
    // Si no hay productos, empieza desde 1
    const ids = this.productos.map(p => p.id);
    return ids.length > 0 ? Math.max(...ids) + 1 : 1;
  }

  private buscarIndice(id: number): number {
    const index = this.productos.findIndex(p => p.id === id);
    if (index === -1) throw new Error(`❌ Producto #${id} no encontrado`);
    return index;
  }
}

// ============================================================
// DEMO: Ver cómo funciona el servicio
// ============================================================

console.log('='.repeat(60));
console.log('📦  DEMO: ServicioMemoria');
console.log('='.repeat(60));

const servicio = new ServicioMemoria();

// CREAR productos
console.log('\n1️⃣  CREAR productos:');
const laptop = servicio.crear({ nombre: 'Laptop', precio: 999, descripcion: 'Potente' });
const mouse  = servicio.crear({ nombre: 'Mouse', precio: 25, descripcion: 'Inalámbrico' });
const teclado = servicio.crear({ nombre: 'Teclado', precio: 60, descripcion: 'Mecánico' });

// VER TODOS
console.log('\n2️⃣  LISTAR todos:');
console.log(servicio.obtenerTodos());

// ACTUALIZAR
console.log('\n3️⃣  ACTUALIZAR precio de Laptop (descuento 20%):');
servicio.actualizar(laptop.id, { precio: 799 });
console.log('Laptop ahora:', servicio.buscarUno(laptop.id));

// BUSCAR UNO
console.log('\n4️⃣  BUSCAR mouse por id:', mouse.id);
const encontrado = servicio.buscarUno(mouse.id);
if (encontrado) {
  console.log('Encontrado:', encontrado);
} else {
  console.log('No encontrado');
}

// ELIMINAR
console.log('\n5️⃣  ELIMINAR teclado:');
servicio.eliminar(teclado.id);
console.log('Lista final:', servicio.obtenerTodos());

export {};
