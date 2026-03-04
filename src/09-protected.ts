export class Animal {
  // PROTECTED: Solo accesible en Animal y clases hijas (Dog)
  constructor(protected name: string) {}
  
  // PUBLIC (por defecto): Accesible desde cualquier lugar
  move() {
    console.log('Moving along!');
  }

  // PUBLIC: Puede usar this.name porque está dentro de la clase
  greeting() {
    return `Hello, I'm ${this.name}`; // ✅ Funciona
  }

  // PROTECTED: Solo accesible en Animal y clases hijas
  protected doSomething() {
    console.log('dooo');
  }
}

export class Dog extends Animal {
  constructor(
    name: string,
    public owner: string
  ) {
    super(name);
  }

  woof(times: number): void {
    // ✅ Puede acceder a this.name (protected, pero Dog hereda de Animal)
    console.log(`woof! ${this.name}`);
    
    // ✅ Puede llamar a doSomething (protected, pero Dog hereda de Animal)
    this.doSomething();
  }
}

const cheis = new Dog('cheis', 'nico');

// ❌ ERROR: name es protected, no accesible desde fuera
// cheis.name = 'otro nombre';

// ✅ Funciona: woof es public
cheis.woof(1);

// ❌ ERROR: doSomething es protected, no accesible desde fuera
// cheis.doSomething();

// ✅ Funciona: move es public
cheis.move();
/*
 Resumen Visual
Modificador	Dentro de la clase	Clases hijas	Fuera (instancias)
public	✅	✅	✅
protected	✅	✅	❌
private	✅	❌	❌
💡 ¿Cuándo usar protected?
Usa protected cuando quieres que:

Las clases hijas puedan acceder a propiedades/métodos del padre
Pero NO quieres que usuarios externos accedan directamente
*/




class BankAccount {
  protected balance: number; // ← Solo accesible en esta clase y clases hijas
  
  constructor(initialBalance: number) {
    this.balance = initialBalance;
  }

  // Método público para LEER el balance (solo consulta)
  getBalance(): number {
    return this.balance;
  }

  // Método público para MODIFICAR el balance de forma controlada
  deposit(amount: number): void {
    if (amount <= 0) {
      throw new Error('El monto debe ser mayor a 0');
    }
    this.balance += amount; // ✅ Puede modificar balance
  }
}

class SavingsAccount extends BankAccount {
  applyInterest(): void {
    const interest = this.balance * 0.05; // ✅ Puede leer balance
    this.balance += interest; // ✅ Puede modificar balance
  }
}

// Uso desde fuera:
const account = new SavingsAccount(1000);

// ✅ CORRECTO: Usar métodos públicos
console.log(account.getBalance()); // 1000
account.deposit(500);
console.log(account.getBalance()); // 1500

// ❌ ERROR: No se puede acceder directamente
// account.balance = 999999; // TypeScript no lo permite
// console.log(account.balance); // TypeScript no lo permite

/*
Ventajas de protected balance:
Control de validaciones: Solo se modifica con reglas de negocio
Auditoría: Registras cada cambio
Encapsulamiento: La lógica interna está protegida
Flexibilidad: Las clases hijas todavía pueden acceder cuando sea 
necesario
En resumen: protected te permite mantener el control total sobre 
cómo y cuándo se modifica el balance, mientras 
que las clases hijas pueden trabajar con él internamente. 💪
*/