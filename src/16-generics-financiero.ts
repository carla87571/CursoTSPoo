// ============================================================
// 16-generics-financiero.ts
// GENERICS EN CLASES Y MÉTODOS — App Financiera Real
// ============================================================
//
// PROBLEMA SIN GENERICS:
//   Imagina que tienes un banco con cuentas, transacciones y
//   préstamos. Sin generics, necesitas una clase repositorio
//   distinta para cada tipo:
//
//     class RepositorioCuentas   { private items: Cuenta[]       }
//     class RepositorioTransacc  { private items: Transaccion[]  }
//     class RepositorioPrestamos { private items: Prestamo[]     }
//
//   Código duplicado al 100%. Si cambias un método, hay que
//   cambiarlo en los tres sitios. ❌
//
// SOLUCIÓN CON GENERICS:
//   Una sola clase que funciona con CUALQUIER tipo:
//
//     class Repositorio<T> { private items: T[] }
//
//   <T> es un "marcador de posición" que TypeScript reemplaza
//   por el tipo real cuando instancias la clase.

// ============================================================
// PASO 1 — Los modelos (entidades de negocio)
// ============================================================

// Interfaz base que comparten todos nuestros modelos
// La usaremos como RESTRICCIÓN (constraint) más adelante
interface EntidadConId {
  id: number;
}

interface Cuenta extends EntidadConId {
  titular: string;
  saldo: number;
  tipo: 'corriente' | 'ahorro';
}

interface Transaccion extends EntidadConId {
  cuentaId: number;
  monto: number;
  tipo: 'deposito' | 'retiro' | 'transferencia';
  fecha: Date;
}

interface Prestamo extends EntidadConId {
  clienteId: number;
  monto: number;
  tasaInteres: number; // porcentaje anual
  cuotasMensuales: number;
}

// ============================================================
// PASO 2 — Generic en FUNCIÓN
// ============================================================
//
// La <T> entre el nombre y el paréntesis es el "parámetro de tipo".
// TypeScript lo INFIERE automáticamente o tú lo indicas explícito.

function encontrarPorId<T extends EntidadConId>(items: T[], id: number): T | undefined {
  //                    ^^^^^^^^^^^^^^^^^^^^^^^^^^^
  //  "T extends EntidadConId" = RESTRICCIÓN (constraint)
  //  Significa: T puede ser cualquier tipo, PERO debe tener 'id: number'
  //  Así TypeScript sabe que p.id existe y no da error.

  return items.find(item => item.id === id);
}

// TypeScript infiere <Cuenta> automáticamente por los argumentos:
const cuentas: Cuenta[] = [
  { id: 1, titular: 'Carla López',  saldo: 5000,  tipo: 'ahorro'    },
  { id: 2, titular: 'Juan Martín',  saldo: 12000, tipo: 'corriente' },
];

const cuenta = encontrarPorId(cuentas, 1);       // TypeScript infiere T = Cuenta
console.log('Cuenta encontrada:', cuenta?.titular);

const prestamos: Prestamo[] = [
  { id: 10, clienteId: 1, monto: 20000, tasaInteres: 4.5, cuotasMensuales: 24 },
];

const prestamo = encontrarPorId(prestamos, 10);  // TypeScript infiere T = Prestamo
console.log('Préstamo encontrado:', prestamo?.monto);

// ============================================================
// PASO 3 — Generic en CLASE
// ============================================================
//
// <T extends EntidadConId> en la clase = todos los métodos
// pueden usar T y TypeScript sabe que siempre tendrá 'id'.

class Repositorio<T extends EntidadConId> {
  //              ^^^^^^^^^^^^^^^^^^^^^^^^
  //  T se define aquí, a nivel de clase.
  //  Cada método puede usar T como si fuera un tipo real.

  private items: T[] = [];

  agregar(item: T): void {
    this.items.push(item);
    console.log(`  [REPO] Guardado id=${item.id}`);
  }

  obtenerTodos(): T[] {
    return [...this.items]; // devuelve copia para no exponer el array interno
  }

  buscarPorId(id: number): T | undefined {
    return this.items.find(item => item.id === id);
  }

  eliminar(id: number): boolean {
    const index = this.items.findIndex(item => item.id === id);
    if (index === -1) return false;
    this.items.splice(index, 1);
    return true;
  }

  // ---- Generic en MÉTODO dentro de clase ----
  //
  // Este método tiene su PROPIO parámetro genérico <K>.
  // Es distinto del <T> de la clase — es local a este método.
  // Permite transformar T en cualquier otra forma.

  mapear<K>(transformar: (item: T) => K): K[] {
    //   ^^^
    //  <K> es el tipo de SALIDA. T es el tipo de entrada (el de la clase).
    //  TypeScript infiere K automáticamente según lo que devuelva la función.
    return this.items.map(transformar);
  }

  // Otro método con generic propio: filtra por una condición genérica
  filtrar(condicion: (item: T) => boolean): T[] {
    return this.items.filter(condicion);
  }
}

// ============================================================
// PASO 4 — Usando la clase: una clase, tres tipos distintos
// ============================================================

console.log('\n=== Repositorio de Cuentas ===');
const repoCuentas = new Repositorio<Cuenta>();
//                                  ^^^^^^
//  Aquí TypeScript reemplaza T por Cuenta en todos los métodos.
//  repoCuentas.agregar() solo acepta objetos Cuenta.
//  repoCuentas.obtenerTodos() devuelve Cuenta[].

repoCuentas.agregar({ id: 1, titular: 'Carla López',  saldo: 5000,  tipo: 'ahorro'    });
repoCuentas.agregar({ id: 2, titular: 'Juan Martín',  saldo: 12000, tipo: 'corriente' });
repoCuentas.agregar({ id: 3, titular: 'Ana Ruiz',     saldo: 800,   tipo: 'ahorro'    });

// filtrar() con generic de método — T ya es Cuenta
const cuentasDeAhorro = repoCuentas.filtrar(c => c.tipo === 'ahorro');
console.log('Cuentas de ahorro:', cuentasDeAhorro.map(c => c.titular));

// mapear() — convierte Cuenta[] en string[] (K se infiere como string)
const titulares = repoCuentas.mapear(c => `${c.titular} — saldo: $${c.saldo}`);
console.log('Resumen:', titulares);

// ----

console.log('\n=== Repositorio de Transacciones ===');
const repoTransacc = new Repositorio<Transaccion>();
//   ¡Misma clase, tipo completamente diferente!

repoTransacc.agregar({ id: 101, cuentaId: 1, monto: 1500, tipo: 'deposito',     fecha: new Date() });
repoTransacc.agregar({ id: 102, cuentaId: 1, monto: 200,  tipo: 'retiro',       fecha: new Date() });
repoTransacc.agregar({ id: 103, cuentaId: 2, monto: 3000, tipo: 'transferencia', fecha: new Date() });

const soloDepositos = repoTransacc.filtrar(t => t.tipo === 'deposito');
console.log('Depósitos:', soloDepositos.length);

// mapear Transaccion[] → number[] (K se infiere como number)
const montos = repoTransacc.mapear(t => t.monto);
const totalMovido = montos.reduce((acc, m) => acc + m, 0);
console.log('Total movido:', totalMovido);

// ----

console.log('\n=== Repositorio de Préstamos ===');
const repoPrestamos = new Repositorio<Prestamo>();

repoPrestamos.agregar({ id: 10, clienteId: 1, monto: 20000, tasaInteres: 4.5,  cuotasMensuales: 24 });
repoPrestamos.agregar({ id: 11, clienteId: 2, monto: 50000, tasaInteres: 3.9,  cuotasMensuales: 48 });
repoPrestamos.agregar({ id: 12, clienteId: 3, monto: 8000,  tasaInteres: 6.0,  cuotasMensuales: 12 });

// filtrar préstamos de alto riesgo (tasa > 5%)
const altasTasas = repoPrestamos.filtrar(p => p.tasaInteres > 5);
console.log('Préstamos de alta tasa:', altasTasas.map(p => `id=${p.id} tasa=${p.tasaInteres}%`));

// calcular cuota mensual de cada préstamo (mapear T → número)
const cuotas = repoPrestamos.mapear(p => ({
  id: p.id,
  cuotaMensual: (p.monto / p.cuotasMensuales).toFixed(2),
}));
console.log('Cuotas mensuales:', cuotas);

// ============================================================
// PASO 5 — Clase genérica con MÚLTIPLES parámetros de tipo
// ============================================================
//
// Una clase puede tener más de un generic.
// Ejemplo: un resultado de operación bancaria que incluye
// el dato devuelto y metadatos de auditoría.

class ResultadoOperacion<TDato, TError = string> {
  //                     ^^^^^^  ^^^^^^^^^^^^^^
  //  TDato: el tipo del resultado exitoso
  //  TError: el tipo del error (tiene valor por defecto: string)

  readonly exito: boolean;
  readonly dato: TDato | undefined;   // explícito: puede ser TDato o undefined
  readonly error: TError | undefined; // explícito: puede ser TError o undefined
  //
  // Con exactOptionalPropertyTypes:true, "dato?: TDato" significa
  // "la propiedad puede no existir" pero NO acepta undefined como valor.
  // Declarar "TDato | undefined" es la forma correcta cuando sí queremos
  // permitir undefined explícito.

  constructor(exito: boolean, dato?: TDato, error?: TError) {
    this.exito = exito;
    this.dato  = dato;
    this.error = error;
  }

  static ok<TDato>(dato: TDato): ResultadoOperacion<TDato> {
    return new ResultadoOperacion<TDato>(true, dato);
  }

  static fallo<TError = string>(error: TError): ResultadoOperacion<never, TError> {
    return new ResultadoOperacion<never, TError>(false, undefined, error);
  }
}

// Uso — TypeScript infiere los tipos automáticamente:
const res1 = ResultadoOperacion.ok(repoCuentas.buscarPorId(1)); // TDato = Cuenta | undefined
const res2 = ResultadoOperacion.fallo('Saldo insuficiente');    // TError = string

console.log('\n=== Resultado de operación ===');
console.log('Éxito:', res1.exito, '— Titular:', res1.dato?.titular);
console.log('Fallo:', res2.exito, '— Error:', res2.error);

// ============================================================
// ⭐ RESUMEN DE CONCEPTOS
// ============================================================
//
//  función<T>(...)        → generic en función
//  class Repo<T>          → generic en clase (T disponible en todos los métodos)
//  metodo<K>(...)         → generic en método (K solo existe en ese método)
//  T extends EntidadConId → CONSTRAINT: T debe tener al menos esos campos
//  <T, K>                 → múltiples generics
//  <TError = string>      → generic con valor por defecto
//
//  REGLA: Si copias y pegas el mismo código cambiando solo el tipo,
//         los generics son la solución.

export {};
