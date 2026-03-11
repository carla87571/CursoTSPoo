// ============================================================
// 17-decoradores.ts
// DECORADORES @ — App Financiera Real
// Usa "experimentalDecorators": true (modo Angular / NestJS / TypeORM)
// ============================================================
//
// ¿QUÉ ES UN DECORADOR?
//   Es una función especial que "envuelve" una clase, un método
//   o una propiedad para añadirle comportamiento extra sin
//   modificar el código original.
//
// ANALOGÍA: Como el sello de un notario en un contrato bancario.
//   El sello no cambia el contenido del contrato, pero añade
//   autoridad, fecha, registro... igual que un decorador añade
//   logging, validación, auditoría, etc.
//
// SINTAXIS:
//   @decorador          → sobre una clase o método o propiedad
//   @factory(opciones)  → decorator factory (decorador con parámetros)

// ============================================================
// DECORADOR 1 — EN MÉTODO: @auditar
// ============================================================
//
// Registra cada llamada a un método con timestamp.
// Imprescindible en apps financieras para cumplir regulaciones.
//
// Con experimentalDecorators, un decorador de MÉTODO recibe TRES argumentos:
//   _target    → el prototipo de la clase
//   clave      → nombre del método como string
//   descriptor → contiene la función original en descriptor.value
//
// Devuelve el descriptor modificado.

function auditar(
  _target: object,
  clave: string,
  descriptor: PropertyDescriptor
): PropertyDescriptor {

  // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
  const metodoOriginal = descriptor.value as (...args: unknown[]) => unknown;
  // ↑ guardamos referencia al método ORIGINAL antes de reemplazarlo

  descriptor.value = function (this: unknown, ...args: unknown[]): unknown {
    // ↑ esta función REEMPLAZA al método original en el prototipo
    const timestamp = new Date().toISOString();
    console.log(`  [AUDIT ${timestamp}] → ${clave}(${args.map(a => JSON.stringify(a)).join(', ')})`);

    const resultado = metodoOriginal.apply(this, args); // llamamos al original

    console.log(`  [AUDIT] ← ${clave} completado`);
    return resultado;
  };

  return descriptor;
}

// ============================================================
// DECORADOR 2 — FACTORY CON PARÁMETROS: @validarMonto(min, max)
// ============================================================
//
// Una "Decorator Factory" es una función que DEVUELVE el decorador.
// Así puedes configurar el decorador con parámetros:
//
//   @validarMonto(1, 10000)
//   ↑ TypeScript llama a validarMonto(1, 10000) primero,
//     y el resultado ES el decorador real que se aplica al método.

function validarMonto(min: number, max: number) {
  //  ↑ FACTORY: recibe la configuración y devuelve el decorador

  return function (
    //  ↑ DECORADOR REAL: misma firma que @auditar
    _target: object,
    clave: string,
    descriptor: PropertyDescriptor
  ): PropertyDescriptor {

    const metodoOriginal = descriptor.value as (monto: number, ...rest: unknown[]) => unknown;

    descriptor.value = function (this: unknown, monto: number, ...rest: unknown[]): unknown {
      if (typeof monto !== 'number' || monto < min || monto > max) {
        throw new RangeError(
          `[${clave}] Monto inválido: $${String(monto)}. ` +
          `Rango permitido: $${min} – $${max}`
        );
      }
      return metodoOriginal.apply(this, [monto, ...rest]);
    };

    return descriptor;
  };
}

// ============================================================
// DECORADOR 3 — EN PROPIEDAD: @logPropiedad
// ============================================================
//
// Con experimentalDecorators, un decorador de PROPIEDAD recibe DOS argumentos:
//   _target → el prototipo de la clase
//   clave   → nombre de la propiedad
//
// No puede leer el valor inicial (eso sí puede hacerlo Stage 3).
// Su uso típico es REGISTRAR METADATOS, exactamente como hace
// TypeORM con @Column() o class-validator con @IsString().

function logPropiedad(_target: object, clave: string): void {
  // En frameworks reales, aquí se guarda en un registro global:
  //   Reflect.defineMetadata('tipo', 'columna-db', _target, clave)
  // Nosotros simplemente lo imprimimos en consola.
  console.log(`  [META] Propiedad registrada en metadatos: '${clave}'`);
}

// ============================================================
// DECORADOR 4 — EN CLASE: @entidadBancaria
// ============================================================
//
// Un decorador de clase recibe el constructor como único argumento.
// Se ejecuta UNA vez cuando la clase se define, no al instanciarla.
//
// Uso típico: registrar la clase en un contenedor (IoC),
// añadir métodos al prototipo, marcarla como entidad de BD.

// Registro global — simula un contenedor de inyección de dependencias
// eslint-disable-next-line @typescript-eslint/ban-types
const registroBancario = new Map<string, Function>();

// eslint-disable-next-line @typescript-eslint/ban-types
function entidadBancaria(constructor: Function): void {
  //                      ^^^^^^^^^^^
  //  Con experimentalDecorators, el constructor llega como Function.
  //  Esta es la firma estándar que usan Angular y NestJS internamente.
  registroBancario.set(constructor.name, constructor);
  console.log(`[REGISTRO] Entidad bancaria registrada: ${constructor.name}`);
}

// ============================================================
// USANDO LOS DECORADORES — Clases reales de una app bancaria
// ============================================================
//
// Cuando apilamos decoradores, el orden importa:
//
//   @auditar              ← se aplica SEGUNDO (envuelve el paso anterior)
//   @validarMonto(1, 10k) ← se aplica PRIMERO (envuelve el método original)
//   depositar(monto) { }
//
//   Orden de EJECUCIÓN al llamar depositar():
//   auditar → validarMonto → depositar (lógica real)

@entidadBancaria
//  ↑ decorador de clase — corre al definir la clase, no al instanciar
class CuentaBancaria {

  @logPropiedad
  //  ↑ decorador de propiedad — registra metadatos al definir la clase
  tipo: string = 'ahorro';

  @logPropiedad
  moneda: string = 'USD';

  private saldo: number;
  titular: string;

  constructor(titular: string, saldoInicial: number) {
    this.titular = titular;
    this.saldo = saldoInicial;
  }

  @auditar
  @validarMonto(1, 100000)
  depositar(monto: number): number {
    // Lógica pura: solo suma. Validación y logging = responsabilidad de los decoradores.
    this.saldo += monto;
    return this.saldo;
  }

  @auditar
  @validarMonto(1, 10000)
  retirar(monto: number): number {
    if (monto > this.saldo) throw new Error('Saldo insuficiente');
    this.saldo -= monto;
    return this.saldo;
  }

  @auditar
  obtenerSaldo(): number {
    return this.saldo;
  }
}

@entidadBancaria
class PrestamoBancario {

  @logPropiedad
  estado: string = 'activo';

  readonly prestamoId: number;
  readonly montoTotal: number;
  private pagos: number[] = [];

  constructor(prestamoId: number, montoTotal: number) {
    this.prestamoId = prestamoId;
    this.montoTotal = montoTotal;
  }

  @auditar
  @validarMonto(10, 50000)
  registrarPago(cantidad: number): void {
    this.pagos.push(cantidad);
    const totalPagado = this.pagos.reduce((a, b) => a + b, 0);
    if (totalPagado >= this.montoTotal) this.estado = 'cancelado';
    console.log(`    Acumulado: $${totalPagado} / $${this.montoTotal} [${this.estado}]`);
  }
}

// ============================================================
// DEMOSTRACIÓN
// ============================================================

console.log('\n=== Definiendo clases (decoradores de propiedad y clase corren aquí) ===');
// ↑ Los decoradores @logPropiedad y @entidadBancaria ya corrieron arriba

console.log('\n=== Creando instancia ===');
const cuenta = new CuentaBancaria('Carla López', 5000);

console.log('\n=== Depósito válido ===');
const nuevoSaldo = cuenta.depositar(1500);
console.log(`  Saldo resultante: $${nuevoSaldo}`);

console.log('\n=== Retiro válido ===');
cuenta.retirar(200);

console.log('\n=== Retiro inválido — fuera de rango ===');
try {
  cuenta.retirar(50000); // excede el máximo de $10.000
} catch (e) {
  console.log('  Error capturado:', (e as Error).message);
}

console.log('\n=== Préstamo ===');
const prestamo = new PrestamoBancario(99, 1000);
prestamo.registrarPago(300);
prestamo.registrarPago(700); // totalPagado = 1000 → estado = 'cancelado'

console.log('\n=== Entidades registradas en el sistema ===');
console.log(' ', [...registroBancario.keys()]);

// ============================================================
// ⭐ RESUMEN DE CONCEPTOS
// ============================================================
//
//  @decorador                → decorador simple (sin parámetros)
//  @factory(opciones)        → decorator factory (con parámetros)
//
//  Decorador de CLASE         → (constructor: Function) => void
//  Decorador de MÉTODO        → (target, clave, descriptor) => descriptor
//  Decorador de PROPIEDAD     → (target, clave) => void
//
//  Orden cuando hay varios decoradores apilados sobre un método:
//    @a          — se aplica SEGUNDO / ejecuta PRIMERO
//    @b          — se aplica PRIMERO / ejecuta SEGUNDO
//    metodo()
//
//  Cuándo corre cada uno:
//    @logPropiedad, @logClase  → al DEFINIR la clase (antes de new)
//    @auditar, @validarMonto   → al LLAMAR al método (en tiempo de ejecución)
//
// ============================================================
// ¿EN JAVA EXISTE ALGO PARECIDO? → SÍ: las ANOTACIONES @
// ============================================================
//
//  TypeScript (experimentalDecorators)   Java (Spring Boot)
//  ────────────────────────────────      ─────────────────────────────────
//  @entidadBancaria                      @Entity / @Service / @Component
//  @auditar                              @Transactional + AOP @Around
//  @validarMonto(1, 10000)               @Min(1) @Max(10000) (Bean Validation)
//  @logPropiedad                         @Column / @NotNull  (JPA / Hibernate)
//
//  Diferencia clave:
//  ─ En Java, las anotaciones son "marcadores pasivos" — los frameworks
//    las leen por reflexión (Reflection API) en tiempo de ejecución.
//  ─ En TypeScript, los decoradores son funciones activas que se
//    ejecutan cuando la clase se DEFINE, modificando el prototipo.
//
//  Similitud:
//  ─ Ambos añaden comportamiento sin modificar el código original.
//  ─ Ambos aplican el patrón AOP (Programación Orientada a Aspectos).

export {};
