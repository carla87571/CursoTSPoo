/*¿Qué es static?
static permite que propiedades y métodos pertenezcan a la clase misma, no a las instancias individuales.

📊 Diferencia Visual
*/
// SIN STATIC (necesitas instanciar)
class Calculator {
  sum(a: number, b: number): number {
    return a + b;
  }
}

const calc1 = new Calculator(); // ← Necesitas crear instancia
const calc2 = new Calculator(); // ← Otra instancia
calc1.sum(2, 3); // 5
calc2.sum(5, 7); // 12


// CON STATIC (usas directo desde la clase)
class MathUtils {
  static sum(a: number, b: number): number {
    return a + b;
  }
}

// ✅ NO necesitas instanciar
MathUtils.sum(2, 3); // 5
MathUtils.sum(5, 7); // 12

// ❌ ERROR: No puedes crear instancia para usar static
// const math = new MathUtils();
// math.sum(2, 3); // No funciona con métodos static

/*
 ¿Cuándo usar static?
✅ USA static cuando:
1. Funciones Utilitarias (no dependen de estado de instancia)
*/
class MathUtils1 {
  // No necesita datos de la instancia, solo hace cálculos
  static max(...numbers: number[]): number {
    return numbers.reduce((max, item) => max >= item ? max : item, 0);
  }
  
  static min(...numbers: number[]): number {
    return numbers.reduce((min, item) => min <= item ? min : item, Infinity);
  }
  
  static average(...numbers: number[]): number {
    const sum = numbers.reduce((acc, n) => acc + n, 0);
    return sum / numbers.length;
  }
}

// Uso directo, sin instanciar
console.log(MathUtils1.max(1, 5, 3)); // 5
console.log(MathUtils1.min(1, 5, 3)); // 1
console.log(MathUtils1.average(10, 20, 30)); // 20


//Constantes Compartidas
class Config {
  static readonly API_URL = 'https://api.example.com';
  static readonly MAX_RETRIES = 3;
  static readonly TIMEOUT = 5000;
}

// Uso en toda la aplicación
fetch(Config.API_URL);

//3.- Factory Methods (Crear instancias de formas controladas)
class User {
  constructor(
    public name: string,
    public email: string,
    public role: string
  ) {}
  
  // Método estático para crear usuarios con valores predeterminados
  static createAdmin(name: string, email: string): User {
    return new User(name, email, 'ADMIN');
  }
  
  static createGuest(name: string): User {
    return new User(name, 'guest@example.com', 'GUEST');
  }
}

const admin = User.createAdmin('Carlos', 'carlos@admin.com');
const guest = User.createGuest('Visitante');

//4.-Contadores o estados Compartidos
class DatabaseConnection {
  static activeConnections = 0;
  static readonly MAX_CONNECTIONS = 10;
  
  constructor(public connectionString: string) {
    if (DatabaseConnection.activeConnections >= DatabaseConnection.MAX_CONNECTIONS) {
      throw new Error('Máximo de conexiones alcanzado');
    }
    DatabaseConnection.activeConnections++;
  }
  
  disconnect() {
    DatabaseConnection.activeConnections--;
  }
  
  static getActiveConnections(): number {
    return DatabaseConnection.activeConnections;
  }
}

const db1 = new DatabaseConnection('server1');
const db2 = new DatabaseConnection('server2');
console.log(DatabaseConnection.getActiveConnections()); // 2

//❌ NO uses static cuando:
//Necesites datos específicos de cada instancia
// ❌ MAL USO de static

class BankAccount1 {
  static balance = 0; // ← Todas las cuentas compartirían el mismo balance!
  
  static deposit(amount: number) {
    this.balance += amount;
  }
}

// ✅ CORRECTO sin static
class BankAccount {
  private balance = 0; // ← Cada cuenta tiene su propio balance
  
  deposit(amount: number) {
    this.balance += amount;
  }
}

const account1 = new BankAccount();
const account2 = new BankAccount();
account1.deposit(100); // account1 tiene 100
account2.deposit(50);  // account2 tiene 50 (independiente)



// 🎯Ejemplo comleto del Mundo real
class StringUtils {
  // Constantes
  // Define una cadena vacía como constante
  static readonly EMPTY = '';
  
  // Métodos utilitarios
  // Ejemplo: capitalize('hOLA muNDO')

// 1. text.charAt(0)
//    Obtiene el primer carácter: 'h'

// 2. .toUpperCase()
//    Convierte a mayúscula: 'H'

// 3. text.slice(1)
//    Obtiene el resto del texto desde posición 1: 'OLA muNDO'

// 4. .toLowerCase()
//    Convierte el resto a minúsculas: 'ola mundo'

// 5. Concatena ambas partes: 'H' + 'ola mundo'
//    Resultado: 'Hola mundo'
  static capitalize(text: string): string {
    return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
  }
  
  // Ejemplo: truncate('Este es un texto muy largo', 10)

// 1. Verifica: text.length > maxLength
//    27 > 10 → true

// 2. Si es true:
//    - text.slice(0, 10) → 'Este es un'
//    - Agrega '...' → 'Este es un...'

// 3. Si es false:
//    - Retorna el texto completo sin modificar

  static truncate(text: string, maxLength: number): string {
    return text.length > maxLength 
      ? text.slice(0, maxLength) + '...' 
      : text;
  }
  
  static isEmail(text: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text);
  }
}

/^[^\s@]+@[^\s@]+\.[^\s@]+$/

// ^                  → Inicio de la cadena
// [^\s@]+           → Uno o más caracteres que NO sean espacios ni @
// @                 → Debe tener un símbolo @
// [^\s@]+           → Uno o más caracteres que NO sean espacios ni @
// \.                → Debe tener un punto (el \ escapa el punto)
// [^\s@]+           → Uno o más caracteres que NO sean espacios ni @
// $                 → Fin de la cadena

// Ejemplos que PASAN:
// ✅ user@example.com
// ✅ test.user@mail.co

// Ejemplos que FALLAN:
// ❌ user@.com         (falta texto antes del punto)
// ❌ @example.com      (falta texto antes de @)
// ❌ user@example      (falta punto y extensión)
// ❌ user @example.com (tiene espacios)

// Uso sin instanciar
console.log(StringUtils.capitalize('hola mundo')); // "Hola mundo"
console.log(StringUtils.truncate('Texto muy largo', 10)); // "Texto muy ..."
console.log(StringUtils.isEmail('test@mail.com')); // true

/*
📌 Resumen
Característica	     Método Normal	          Método static
Necesita instancia	  ✅ Sí	                ❌ No
Acceso a this	      ✅ Sí	                ❌ No (se refiere a la clase)
Uso típico	     Comportamiento de objetos	  Utilidades y constantes
Ejemplo	         account.deposit()	          Math.max()
En resumen: Usa static para funcionalidad que no depende de 
los datos de una instancia 
específica, como utilidades, constantes o factory methods. 🚀
*/