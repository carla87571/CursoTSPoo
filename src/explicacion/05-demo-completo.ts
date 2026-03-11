// ============================================================
// 05-demo-completo.ts
// TODO JUNTO: La magia del intercambio de servicios
// ============================================================
//
// Este archivo demuestra la idea más importante del curso:
//
//   ┌─────────────────────────────────────────────────────┐
//   │  Tu código de negocio NO debe depender de CÓMO      │
//   │  se guardan los datos, sino de un CONTRATO.         │
//   │                                                     │
//   │  Cambias la implementación sin tocar la lógica.     │
//   └─────────────────────────────────────────────────────┘
//
// ANALOGÍA DEL MUNDO REAL: PAGO EN UNA TIENDA
//
//   La tienda dice: "Acepto pagos que cumplan el contrato:
//     - metodo pagar(monto: number): boolean"
//
//   Implementaciones posibles:
//     - PagoConTarjeta  → llama a Visa
//     - PagoConCrypto   → llama a blockchain
//     - PagoConEfectivo → cuenta billetes
//
//   La tienda no sabe ni le importa cuál usas.
//   Solo llama a pagar(monto) y ya.

// ============================================================
// PASO 1: Definir los modelos y el contrato
// ============================================================

// El modelo es la "forma" del dato
interface Producto {
  id: number;
  nombre: string;
  precio: number;
}

// Los DTOs son los "formularios" para cada operación
interface CrearProductoDto {
  nombre: string;
  precio: number;
}

// Partial<> hace todos los campos opcionales
type ActualizarProductoDto = Partial<CrearProductoDto>;

// ┌─────────────────────────────────────────────────────────┐
// │  EL CONTRATO (Interfaz)                                 │
// │  Esto es LO QUE defines una vez y no cambias.          │
// │  Todos los servicios deben cumplirlo.                   │
// └─────────────────────────────────────────────────────────┘
interface IServicioProducto {
  obtenerTodos(): Producto[] | Promise<Producto[]>;
  crear(dto: CrearProductoDto): Producto | Promise<Producto>;
  actualizar(id: number, cambios: ActualizarProductoDto): Producto | Promise<Producto>;
  buscarUno(id: number): Producto | undefined | Promise<Producto | undefined>;
}

// ============================================================
// PASO 2: Implementar el contrato de dos formas distintas
// ============================================================

// ── Implementación A: EN MEMORIA ─────────────────────────
// Útil para: tests, demos, prototipado rápido, modo offline
class ServicioMemoria implements IServicioProducto {
  private datos: Producto[] = [];

  obtenerTodos(): Producto[] {
    return this.datos;
  }

  crear(dto: CrearProductoDto): Producto {
    const nuevo = { id: Date.now(), ...dto };
    this.datos.push(nuevo);
    return nuevo;
  }

  actualizar(id: number, cambios: ActualizarProductoDto): Producto {
    const i = this.datos.findIndex(p => p.id === id);
    if (i === -1) throw new Error(`No existe producto ${id}`);
    this.datos[i] = { ...(this.datos[i] as Producto), ...cambios };
    return this.datos[i] as Producto;
  }

  buscarUno(id: number): Producto | undefined {
    return this.datos.find(p => p.id === id);
  }
}

// ── Implementación B: HTTP (simulada) ────────────────────
// Útil para: producción, datos reales, persistencia
class ServicioHttp implements IServicioProducto {
  private readonly baseUrl = 'https://api.ejemplo.com/productos';
  private idSimulado = 100;

  async obtenerTodos(): Promise<Producto[]> {
    console.log(`  [HTTP] GET ${this.baseUrl}`);
    await simularRed();
    return [{ id: 1, nombre: 'Laptop', precio: 999 }]; // respuesta simulada
  }

  async crear(dto: CrearProductoDto): Promise<Producto> {
    console.log(`  [HTTP] POST ${this.baseUrl}`, dto);
    await simularRed();
    return { id: this.idSimulado++, ...dto };
  }

  async actualizar(id: number, cambios: ActualizarProductoDto): Promise<Producto> {
    console.log(`  [HTTP] PUT ${this.baseUrl}/${id}`, cambios);
    await simularRed();
    return { id, nombre: cambios.nombre ?? 'Sin nombre', precio: cambios.precio ?? 0 };
  }

  async buscarUno(id: number): Promise<Producto | undefined> {
    console.log(`  [HTTP] GET ${this.baseUrl}/${id}`);
    await simularRed();
    return { id, nombre: 'Laptop', precio: 999 };
  }
}

// ============================================================
// PASO 3: La lógica de negocio que usa el contrato
// ============================================================
//
// ⭐ CLAVE: Esta función recibe IServicioProducto (la INTERFAZ),
//    no ServicioMemoria ni ServicioHttp.
//    No sabe ni le importa cuál implementación recibe.

async function aplicarDescuento(
  servicio: IServicioProducto, // ← tipo de interfaz, no de clase concreta
  porcentaje: number
): Promise<void> {
  const productos = await servicio.obtenerTodos();
  console.log(`\n  Aplicando ${porcentaje}% de descuento a ${productos.length} productos...`);

  for (const producto of productos) {
    const nuevoPrecio = producto.precio * (1 - porcentaje / 100);
    await servicio.actualizar(producto.id, { precio: Math.round(nuevoPrecio) });
    console.log(`  ✓ ${producto.nombre}: $${producto.precio} → $${Math.round(nuevoPrecio)}`);
  }
}

// ============================================================
// PASO 4: DEMO - Intercambiar servicios sin cambiar la lógica
// ============================================================

async function main() {
  console.log('='.repeat(60));
  console.log('🎯  DEMO COMPLETA: Intercambio de servicios');
  console.log('='.repeat(60));

  // ── Caso A: Usar Memory Service ───────────────────────────
  console.log('\n📋  CASO A: Usando MEMORIA (para desarrollo/tests)');
  const memoriaService = new ServicioMemoria();
  memoriaService.crear({ nombre: 'Laptop', precio: 1000 });
  memoriaService.crear({ nombre: 'Tablet', precio: 500 });
  memoriaService.crear({ nombre: 'Mouse', precio: 50 });

  // ↓ La misma función de negocio con memoria
  await aplicarDescuento(memoriaService, 10);
  console.log('Estado final:', memoriaService.obtenerTodos());

  // ── Caso B: Usar HTTP Service ─────────────────────────────
  console.log('\n\n🌐  CASO B: Usando HTTP (para producción)');
  const httpService = new ServicioHttp();
  // Nota: crear productos vía HTTP también funcionaría igual

  // ↓ LA MISMA función de negocio, distinta implementación
  //   Solo cambié "memoriaService" por "httpService"
  await aplicarDescuento(httpService, 10);

  console.log('\n');
  console.log('='.repeat(60));
  console.log('💡  CONCLUSIÓN:');
  console.log('='.repeat(60));
  console.log(`
  La función "aplicarDescuento" es IDENTICAL en ambos casos.
  No sabe si los datos están en RAM o en internet.
  Solo habla con la INTERFAZ IServicioProducto.

  Esto se llama:
    • Principio de Inversión de Dependencias (DIP)
    • Inversión de Control (IoC)
    • "Program to an interface, not an implementation"

  En el proyecto del curso (ProductService):
    ProductMemoryService → para pruebas locales
    ProductHttpService   → para la API real de Platzi
    ProductService       → el contrato que ambos cumplen
  `);
}

// Utilidad para simular latencia de red
function simularRed(ms = 50): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

main().catch(console.error);

export {};
