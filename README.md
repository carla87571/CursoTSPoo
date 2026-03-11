# 📘 Curso TypeScript — Programación Orientada a Objetos (POO)

Repositorio del curso de TypeScript centrado en Programación Orientada a Objetos.
Cada archivo en `src/` cubre un concepto con ejemplos prácticos y comentarios explicativos.

---

## 🗂️ Estructura del proyecto

```
src/
├── 01-class.ts                  → Clases básicas
├── 02-methods.ts                → Métodos
├── 03-AccesoPublico.ts          → Modificador public
├── 04-AccesoPrivate.ts          → Modificador private
├── 05-constructor.ts            → Constructores
├── 06-getters.ts                → Getters
├── 07-setters.ts                → Setters
├── 08-inheritance.ts            → Herencia
├── 09-protected.ts              → Modificador protected
├── 09-financial-app.ts          → App financiera práctica
├── 10-static.ts                 → Miembros estáticos
├── 11-interfaces.ts             → Interfaces
├── 11-interface-Implements.ts   → extends e implements
├── 12-clasesAbstractas.ts       → Clases abstractas
├── 13-singleton.ts              → Patrón Singleton
├── 14-promise.ts                → Promesas y async/await
├── 15-generics.ts               → Introducción a Generics
├── 16-generics-financiero.ts    → Generics en clases y métodos (app financiera)
├── 17-decoradores.ts            → Decoradores en clases, métodos y propiedades
├── app/                         → App modular con servicios y modelos
└── explicacion/                 → Migración funciones → clases con interfaces
```

---

## 📚 Contenido del curso

### 1️⃣ Clases — `01-class.ts`

Una **clase** es una plantilla para crear objetos. Agrupa datos (propiedades) y comportamiento (métodos).

```typescript
class Persona {
  nombre: string;
  constructor(nombre: string) {
    this.nombre = nombre;
  }
  saludar(): void {
    console.log(`Hola, soy ${this.nombre}`);
  }
}
```

---

### 2️⃣ Métodos — `02-methods.ts`

Los **métodos** son funciones que pertenecen a una clase y definen su comportamiento.

```typescript
class Calculadora {
  sumar(a: number, b: number): number {
    return a + b;
  }
}
```

---

### 3️⃣ Modificadores de acceso

Controlan desde dónde se puede acceder a propiedades y métodos.

| Modificador | Accesible desde |
|-------------|-----------------|
| `public`    | En cualquier lugar |
| `private`   | Solo dentro de la misma clase |
| `protected` | Dentro de la clase y sus subclases |

```typescript
class CuentaBancaria {
  public titular: string;       // accesible desde cualquier lugar
  private saldo: number;        // solo desde esta clase
  protected numeroCuenta: string; // esta clase y subclases

  constructor(titular: string, saldo: number, numeroCuenta: string) {
    this.titular = titular;
    this.saldo = saldo;
    this.numeroCuenta = numeroCuenta;
  }
}
```

---

### 4️⃣ Constructor — `05-constructor.ts`

El **constructor** es el método especial que se ejecuta al instanciar una clase.
TypeScript permite declarar propiedades directamente en los parámetros del constructor:

```typescript
class Producto {
  constructor(
    public nombre: string,
    private precio: number
  ) {}
}

const p = new Producto('Laptop', 999);
```

---

### 5️⃣ Getters y Setters — `06-getters.ts` / `07-setters.ts`

Permiten controlar el acceso y la asignación de propiedades privadas con lógica adicional.

```typescript
class Temperatura {
  private _celsius: number = 0;

  get fahrenheit(): number {
    return this._celsius * 9/5 + 32;
  }

  set celsius(valor: number) {
    if (valor < -273.15) throw new Error('Temperatura inválida');
    this._celsius = valor;
  }
}
```

---

### 6️⃣ Herencia — `08-inheritance.ts`

Una clase puede **heredar** propiedades y métodos de otra usando `extends`.

```typescript
class Animal {
  constructor(public nombre: string) {}
  hablar(): void { console.log(`${this.nombre} hace un sonido`); }
}

class Perro extends Animal {
  hablar(): void { console.log(`${this.nombre} ladra`); }
}
```

---

### 7️⃣ Protected — `09-protected.ts`

`protected` permite que las subclases accedan a miembros que están ocultos para el exterior.

```typescript
class Vehiculo {
  protected velocidadMaxima: number = 200;
}

class Auto extends Vehiculo {
  mostrarVelocidad(): void {
    console.log(this.velocidadMaxima); // ✅ Accesible desde subclase
  }
}
```

---

### 8️⃣ Miembros estáticos — `10-static.ts`

Los miembros `static` pertenecen a la **clase**, no a las instancias.
Se acceden directamente desde la clase sin crear objetos.

```typescript
class Banco {
  static tasaInteres: number = 4.5;

  static calcularInteres(monto: number): number {
    return monto * (Banco.tasaInteres / 100);
  }
}

console.log(Banco.calcularInteres(10000)); // 450
```

---

### 9️⃣ Interfaces — `11-interfaces.ts` / `11-interface-Implements.ts`

Una **interfaz** es un contrato: define qué propiedades y métodos debe tener un tipo.

```typescript
interface ServicioProducto {
  obtenerTodos(): Producto[];
  crear(dto: CrearProductoDto): Producto;
}

// extends entre interfaces: herencia de interfaz
interface ConexionSegura extends Conectable {
  enableSSL(): void;
}

// implements: la clase firma el contrato
class ServicioMemoria implements ServicioProducto {
  obtenerTodos(): Producto[] { return []; }
  crear(dto: CrearProductoDto): Producto { /* ... */ }
}
```

**Regla nemotécnica:**
- `Interface extends Interface` → "Soy una versión más completa de ti"
- `Class implements Interface` → "Prometo cumplir este contrato"
- `Class extends Class` → "Heredo tu comportamiento"

---

### 🔟 Clases Abstractas — `12-clasesAbstractas.ts`

Una **clase abstracta** no se puede instanciar directamente.
Define métodos que las subclases **deben** implementar obligatoriamente.

```typescript
abstract class FormaGeometrica {
  abstract calcularArea(): number; // Obliga a implementar

  mostrarArea(): void {
    console.log(`Área: ${this.calcularArea()}`);
  }
}

class Circulo extends FormaGeometrica {
  constructor(private radio: number) { super(); }

  calcularArea(): number {
    return Math.PI * this.radio ** 2;
  }
}
```

| | Interfaz | Clase Abstracta |
|---|---|---|
| Puede tener implementación | ❌ | ✅ |
| Se puede instanciar | ❌ | ❌ |
| Puede tener constructor | ❌ | ✅ |
| Una clase puede implementar/extender múltiples | ✅ | ❌ |

---

### 1️⃣1️⃣ Patrón Singleton — `13-singleton.ts`

El **Singleton** garantiza que una clase tenga **una sola instancia** en toda la aplicación.
Útil para conexiones a bases de datos, configuración global, etc.

```typescript
class ConexionDB {
  private static instancia: ConexionDB;

  private constructor() {} // constructor privado: nadie puede hacer "new"

  static getInstance(): ConexionDB {
    if (!ConexionDB.instancia) {
      ConexionDB.instancia = new ConexionDB();
    }
    return ConexionDB.instancia;
  }
}

const db1 = ConexionDB.getInstance();
const db2 = ConexionDB.getInstance();
console.log(db1 === db2); // true — misma instancia
```

---

### 1️⃣2️⃣ Promesas y Async/Await — `14-promise.ts`

Una **Promise** representa una operación asíncrona que puede resolverse o fallar.

```typescript
function obtenerSaldo(id: number): Promise<number> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id > 0) resolve(5000);
      else reject(new Error('ID inválido'));
    }, 1000);
  });
}

// async/await — sintaxis moderna (preferida)
async function procesarPago(id: number): Promise<boolean> {
  try {
    const saldo = await obtenerSaldo(id);
    return saldo > 0;
  } catch (error) {
    console.error(error);
    return false;
  }
}
```

| Estado | Descripción |
|--------|-------------|
| `pending` | La operación está en curso |
| `fulfilled` | La operación completó con éxito (`resolve`) |
| `rejected` | La operación falló (`reject`) |

---

### 1️⃣3️⃣ Generics — `15-generics.ts` / `16-generics-financiero.ts`

Los **generics** permiten escribir código reutilizable que funciona con distintos tipos,
manteniendo el tipado estricto de TypeScript.

**Sin generics:** código duplicado para cada tipo.
**Con generics:** una sola clase/función para todos los tipos.

```typescript
// Generic en función
function encontrarPorId<T extends { id: number }>(items: T[], id: number): T | undefined {
  return items.find(item => item.id === id);
}

// Generic en clase
class Repositorio<T extends { id: number }> {
  private items: T[] = [];

  agregar(item: T): void { this.items.push(item); }
  obtenerTodos(): T[] { return [...this.items]; }
  buscarPorId(id: number): T | undefined {
    return this.items.find(i => i.id === id);
  }

  // Generic en método (K es independiente de T)
  mapear<K>(transformar: (item: T) => K): K[] {
    return this.items.map(transformar);
  }
}

// Una clase, tres tipos distintos
const repoCuentas   = new Repositorio<Cuenta>();
const repoTransacc  = new Repositorio<Transaccion>();
const repoPrestamos = new Repositorio<Prestamo>();
```

| Sintaxis | Significado |
|----------|-------------|
| `<T>` | Parámetro de tipo genérico |
| `<T extends Tipo>` | Constraint: T debe tener al menos los campos de `Tipo` |
| `<T, K>` | Múltiples parámetros de tipo |
| `<T = string>` | Parámetro con valor por defecto |

---

### 1️⃣4️⃣ Decoradores — `17-decoradores.ts`

Los **decoradores** son funciones prefijadas con `@` que añaden comportamiento
a clases, métodos y propiedades **sin modificar su código original**.

Requieren `"experimentalDecorators": true` en `tsconfig.json`.

```typescript
// Decorador de método — añade logging automático
function auditar(target: object, clave: string, descriptor: PropertyDescriptor) {
  const original = descriptor.value;
  descriptor.value = function (...args: unknown[]) {
    console.log(`[AUDIT] ${clave}(${args})`);
    return original.apply(this, args);
  };
}

// Decorador de método con parámetros — valida argumentos
function validarMonto(min: number, max: number) {
  return function (target: object, clave: string, descriptor: PropertyDescriptor) {
    const original = descriptor.value;
    descriptor.value = function (monto: number) {
      if (monto < min || monto > max) throw new Error(`Monto fuera de rango`);
      return original.apply(this, [monto]);
    };
  };
}

// Decorador de clase — registra la clase en un contenedor
function entidadBancaria(constructor: new (...args: unknown[]) => unknown) {
  registroBancario.set(constructor.name, constructor);
}

// Uso
@entidadBancaria
class CuentaBancaria {
  @logPropiedad
  tipo: string = 'ahorro';

  @auditar
  @validarMonto(1, 100000)
  depositar(monto: number): number { /* ... */ }
}
```

| Tipo de Decorador | Se aplica a | Argumentos recibe |
|---|---|---|
| Clase | `class` | `constructor` |
| Método | método de clase | `target`, `nombreMetodo`, `descriptor` |
| Propiedad | propiedad de clase | `target`, `nombrePropiedad` |

**Equivalente en Java:** `@Entity`, `@Service`, `@Transactional` (anotaciones + AOP).

---

### 1️⃣5️⃣ DTOs (Data Transfer Objects)

Un **DTO** es un objeto que define exactamente qué datos se envían en una operación.
Separa los datos de entrada del usuario de la entidad completa del sistema.

```typescript
// Entidad completa (vive en la BD)
interface Producto {
  id: number;        // ← generado por el sistema
  nombre: string;
  precio: number;
}

// DTO (lo que envía el usuario al crear)
interface CrearProductoDto {
  nombre: string;
  precio: number;
  // ❌ sin 'id' — el usuario no elige su propio id
}
```

**Equivalente en Java (Spring Boot):** clases DTO / Records usados en `@RequestBody`.

---

### 1️⃣6️⃣ App modular — `src/app/`

Ejemplo de arquitectura real con separación de responsabilidades:

```
app/
├── models/
│   ├── product.model.ts           → Interfaz Product
│   ├── category.model.ts          → Interfaz Category
│   └── product-service.model.ts   → Interfaz del servicio (contrato)
├── dtos/
│   └── product.dto.ts             → DTOs de creación/actualización
└── services/
    ├── base-http.service.ts       → Servicio HTTP genérico con axios
    ├── product-http.service.ts    → Servicio HTTP específico de productos
    └── product-memory.service.ts  → Servicio en memoria (para tests)
```

---

### 1️⃣7️⃣ Principio de Inversión de Dependencias — `src/explicacion/`

Cómo evolucionar de código acoplado a código desacoplado usando interfaces:

| Archivo | Qué muestra |
|---------|-------------|
| `01-problema.ts` | Código sin interfaces: acoplado, difícil de cambiar |
| `02-solucion-interfaz.ts` | Interfaz como contrato: código desacoplado |
| `03-servicio-memoria.ts` | Implementación en memoria |
| `04-servicio-http.ts` | Implementación con API real (axios) |
| `05-demo-completo.ts` | Todo junto: intercambiando servicios sin cambiar la lógica |

---

## ⚙️ Configuración del proyecto

### Requisitos
- Node.js 18+
- TypeScript 5+

### Instalación

```bash
npm install
```

### Ejecutar un archivo

```bash
npx ts-node --esm src/01-class.ts
```

### `tsconfig.json` — opciones clave

| Opción | Valor | Descripción |
|--------|-------|-------------|
| `strict` | `true` | Activa todas las verificaciones estrictas |
| `exactOptionalPropertyTypes` | `true` | `?` no acepta `undefined` explícito |
| `experimentalDecorators` | `true` | Habilita el uso de `@decoradores` |
| `module` | `nodenext` | Módulos ES modernos |
| `target` | `esnext` | Compila a JS moderno |

---

## 🧠 Comparación TypeScript vs Java

| Concepto | TypeScript | Java |
|----------|-----------|------|
| Clase | `class` | `class` |
| Interfaz | `interface` | `interface` |
| Herencia | `extends` | `extends` |
| Contrato clase | `implements` | `implements` |
| Clase abstracta | `abstract class` | `abstract class` |
| Acceso privado | `private` | `private` |
| Acceso protegido | `protected` | `protected` |
| Solo lectura | `readonly` | `final` |
| Generics | `<T>` | `<T>` |
| Decoradores | `@decorador` | `@Anotacion` |
| DTO | `interface` o `class` | `class` o `record` |
| Singleton | constructor `private` + `static` | igual |
| Promesas | `Promise<T>` / `async/await` | `CompletableFuture<T>` |

---

## 📖 Recursos

- [Documentación oficial TypeScript](https://www.typescriptlang.org/docs/)
- [TypeScript Playground](https://www.typescriptlang.org/play)
- [Curso en Platzi](https://platzi.com/cursos/typescript-poo/)
