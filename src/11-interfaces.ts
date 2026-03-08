interface Driver {
    database: string;
    password: string;
    port: number;

    connect(): void;
    disconnect(): void;
    isConnected(): boolean;
}

//const driver: Driver = {
//    database: '',
//    password: '',
//    port: 23
//}

class PostgresDriver implements Driver {
    constructor(
        public database: string,
        public password: string,
        public port: number
    ) {}

    connect(): void {
        console.log(`Connecting to Postgres database ${this.database}...`);
    }

    disconnect(): void {
        console.log(`Disconnecting from Postgres database ${this.database}...`);
    }

    isConnected(): boolean {
        console.log(`Checking connection status for Postgres database ${this.database}...`);
        return true;
    }
}

class OracleDriver implements Driver {
    constructor(
        public database: string,
        public password: string,
        public port: number
    ) {}

    connect(): void {
        console.log(`Connecting to Oracle database ${this.database}...`);
    }

    disconnect(): void {
        console.log(`Disconnecting from Oracle database ${this.database}...`);
    }

    isConnected(): boolean {
        console.log(`Checking connection status for Oracle database ${this.database}...`);
        return true;
    }
}

/*
🎯 Interfaces en TypeScript: Guía Completa
¿Qué es una Interfaz?
Una interfaz es un contrato que define la estructura que debe tener
 una clase. Especifica qué propiedades y métodos debe implementar, 
 pero no define cómo funcionan internamente.

📋 ¿Para qué sirven las Interfaces?
1️⃣ Garantizar Consistencia
Todas las clases que implementen la interfaz tendrán la misma estructura.

2️⃣ Polimorfismo
Puedes trabajar con diferentes clases a través de la misma interfaz.

3️⃣ Separación de Responsabilidades
Defines "qué" debe hacer (interfaz) separado de "cómo" lo hace (clase).

4️⃣ Facilita Testing y Mantenimiento
Puedes cambiar implementaciones sin afectar el código que las usa
*/

// ========================================
// 1. INTERFACES: Definen CONTRATOS
// ========================================

// Interfaz: Toda cuenta bancaria debe poder hacer esto
interface IBankAccount {
  accountNumber: string;
  balance: number;
  owner: string;
  
  deposit(amount: number): void;
  withdraw(amount: number): boolean;
  getBalance(): number;
  getStatement(): string;
}

// Interfaz: Para cuentas que pagan intereses
interface IInterestBearing {
  interestRate: number;
  applyInterest(): void;
}

// Interfaz: Para cuentas con límite de transacciones
interface ITransactionLimit {
  transactionLimit: number;
  transactionCount: number;
  canPerformTransaction(): boolean;
  resetTransactionCount(): void;
}

// Interfaz: Para procesadores de pagos
interface IPaymentProcessor {
  processPayment(amount: number, recipient: string): boolean;
  generateReceipt(transactionId: string): string;
}

// ========================================
// 2. CLASES BASE
// ========================================

abstract class BankAccount implements IBankAccount {
  protected transactions: Array<{
    type: string;
    amount: number;
    date: Date;
    balance: number;
  }> = [];

  constructor(
    public accountNumber: string,
    public owner: string,
    protected _balance: number = 0
  ) {}

  get balance(): number {
    return this._balance;
  }

  deposit(amount: number): void {
    if (amount <= 0) {
      throw new Error('El monto debe ser mayor a 0');
    }

    this._balance += amount;
    this.addTransaction('DEPÓSITO', amount);
    console.log(`✅ Depósito exitoso: $${amount}`);
  }

  withdraw(amount: number): boolean {
    if (amount <= 0) {
      console.log('❌ Monto inválido');
      return false;
    }

    if (amount > this._balance) {
      console.log('❌ Saldo insuficiente');
      return false;
    }

    this._balance -= amount;
    this.addTransaction('RETIRO', amount);
    console.log(`✅ Retiro exitoso: $${amount}`);
    return true;
  }

  getBalance(): number {
    return this._balance;
  }

  getStatement(): string {
    let statement = `\n📋 ESTADO DE CUENTA - ${this.accountNumber}\n`;
    statement += `Titular: ${this.owner}\n`;
    statement += `Saldo actual: $${this._balance.toFixed(2)}\n\n`;
    statement += `Últimas transacciones:\n`;
    
    this.transactions.slice(-5).forEach(t => {
      statement += `  ${t.type}: $${t.amount.toFixed(2)} - ${t.date.toLocaleDateString()}\n`;
    });

    return statement;
  }

  protected addTransaction(type: string, amount: number): void {
    this.transactions.push({
      type,
      amount,
      date: new Date(),
      balance: this._balance
    });
  }
}

// ========================================
// 3. IMPLEMENTACIONES ESPECÍFICAS
// ========================================

// Cuenta de Ahorros: Implementa IBankAccount + IInterestBearing + 
// ITransactionLimit
class SavingsAccount 
  extends BankAccount 
  implements IInterestBearing, ITransactionLimit 
{
  public transactionCount: number = 0;
  
  constructor(
    accountNumber: string,
    owner: string,
    initialBalance: number = 0,
    public interestRate: number = 0.05, // 5% anual
    public transactionLimit: number = 6  // Máximo 6 transacciones/mes
  ) {
    super(accountNumber, owner, initialBalance);
  }

  // Implementación de IInterestBearing
  applyInterest(): void {
    const interest = this._balance * this.interestRate;
    this._balance += interest;
    this.addTransaction('INTERÉS', interest);
    console.log(`💰 Interés aplicado: $${interest.toFixed(2)}`);
  }

  // Implementación de ITransactionLimit
  canPerformTransaction(): boolean {
    return this.transactionCount < this.transactionLimit;
  }

  resetTransactionCount(): void {
    this.transactionCount = 0;
    console.log('🔄 Contador de transacciones reiniciado');
  }

  // Sobrescritura con validación de límite
  override withdraw(amount: number): boolean {
    if (!this.canPerformTransaction()) {
      console.log('❌ Límite de transacciones alcanzado');
      return false;
    }

    const success = super.withdraw(amount);
    if (success) {
      this.transactionCount++;
    }
    return success;
  }
}

// Cuenta Corriente: Implementa IBankAccount + IPaymentProcessor
class CheckingAccount 
  extends BankAccount 
  implements IPaymentProcessor 
{
  private receiptCounter: number = 1000;

  constructor(
    accountNumber: string,
    owner: string,
    initialBalance: number = 0,
    public overdraftLimit: number = 500 // Permite sobregiro
  ) {
    super(accountNumber, owner, initialBalance);
  }

  // Permite sobregiro hasta el límite
  override withdraw(amount: number): boolean {
    if (amount <= 0) {
      console.log('❌ Monto inválido');
      return false;
    }

    const availableBalance = this._balance + this.overdraftLimit;
    
    if (amount > availableBalance) {
      console.log('❌ Excede límite de sobregiro');
      return false;
    }

    this._balance -= amount;
    this.addTransaction('RETIRO', amount);
    console.log(`✅ Retiro exitoso: $${amount}`);
    
    if (this._balance < 0) {
      console.log(`⚠️  Cuenta en sobregiro: $${this._balance}`);
    }
    
    return true;
  }

  // Implementación de IPaymentProcessor
  processPayment(amount: number, recipient: string): boolean {
    console.log(`\n💳 Procesando pago a ${recipient}...`);
    
    const success = this.withdraw(amount);
    
    if (success) {
      const receiptId = `REC-${this.receiptCounter++}`;
      console.log(this.generateReceipt(receiptId));
      return true;
    }
    
    return false;
  }

  generateReceipt(transactionId: string): string {
    return `
    ╔════════════════════════════════╗
    ║        RECIBO DE PAGO          ║
    ╠════════════════════════════════╣
    ║ ID: ${transactionId}                 
    ║ Fecha: ${new Date().toLocaleString()}
    ║ Cuenta: ${this.accountNumber}       
    ║ Saldo: $${this._balance.toFixed(2)}           
    ╚════════════════════════════════╝
    `;
  }

  applyMonthlyFee(fee: number = 10): void {
    this._balance -= fee;
    this.addTransaction('COMISIÓN', fee);
    console.log(`💸 Comisión mensual aplicada: $${fee}`);
  }
}

// Cuenta de Inversión: Implementa IBankAccount
class InvestmentAccount extends BankAccount {
  private portfolio: Map<string, number> = new Map();

  constructor(
    accountNumber: string,
    owner: string,
    initialBalance: number = 0
  ) {
    super(accountNumber, owner, initialBalance);
  }

  invest(asset: string, amount: number): boolean {
    if (amount > this._balance) {
      console.log('❌ Fondos insuficientes para invertir');
      return false;
    }

    this._balance -= amount;
    const currentAmount = this.portfolio.get(asset) || 0;
    this.portfolio.set(asset, currentAmount + amount);
    
    this.addTransaction(`INVERSIÓN EN ${asset}`, amount);
    console.log(`📈 Inversión exitosa en ${asset}: $${amount}`);
    return true;
  }

  liquidateInvestment(asset: string): boolean {
    const amount = this.portfolio.get(asset);
    
    if (!amount) {
      console.log('❌ No tienes inversiones en ese activo');
      return false;
    }

    // Simular ganancia del 10%
    const proceeds = amount * 1.1;
    this._balance += proceeds;
    this.portfolio.delete(asset);
    
    this.addTransaction(`LIQUIDACIÓN ${asset}`, proceeds);
    console.log(`💵 Inversión liquidada: $${proceeds.toFixed(2)}`);
    return true;
  }

  getPortfolio(): string {
    let portfolio = '\n📊 PORTAFOLIO DE INVERSIONES\n';
    this.portfolio.forEach((amount, asset) => {
      portfolio += `  ${asset}: $${amount.toFixed(2)}\n`;
    });
    return portfolio;
  }
}

// ========================================
// 4. SERVICIO QUE USA LAS INTERFACES
// ========================================

class BankingService {
  // Acepta cualquier cuenta que implemente IBankAccount
  processMonthlyInterest(accounts: IInterestBearing[]): void {
    console.log('\n🏦 Procesando intereses mensuales...\n');
    accounts.forEach(account => {
      account.applyInterest();
    });
  }

  // Acepta cualquier procesador de pagos
  processPayments(
    paymentProcessors: IPaymentProcessor[],
    amount: number,
    recipient: string
  ): void {
    console.log('\n💳 Procesando pagos masivos...\n');
    paymentProcessors.forEach(processor => {
      processor.processPayment(amount, recipient);
    });
  }

  // Genera reporte de todas las cuentas
  generateBankReport(accounts: IBankAccount[]): void {
    console.log('\n📊 REPORTE GENERAL DEL BANCO');
    console.log('═══════════════════════════════════\n');
    
    let totalBalance = 0;
    
    accounts.forEach(account => {
      console.log(account.getStatement());
      totalBalance += account.getBalance();
    });
    
    console.log(`\n💰 Balance total del banco: $${totalBalance.toFixed(2)}\n`);
  }
}

// ========================================
// 5. DEMO: Uso del Sistema
// ========================================

console.log('🏦 SISTEMA BANCARIO - DEMO\n');

// Crear cuentas
const savings = new SavingsAccount('SAV-001', 'María García', 5000, 0.05, 6);
const checking = new CheckingAccount('CHK-001', 'Juan Pérez', 2000, 500);
const investment = new InvestmentAccount('INV-001', 'Carlos López', 10000);

// Operaciones en cuenta de ahorros
console.log('\n--- CUENTA DE AHORROS ---');
savings.deposit(1000);
savings.withdraw(500);
savings.applyInterest();

// Operaciones en cuenta corriente
console.log('\n--- CUENTA CORRIENTE ---');
checking.deposit(500);
checking.processPayment(300, 'Tienda XYZ');
checking.applyMonthlyFee();

// Operaciones en cuenta de inversión
console.log('\n--- CUENTA DE INVERSIÓN ---');
investment.invest('ACCIONES-TECH', 3000);
investment.invest('BONOS', 2000);
console.log(investment.getPortfolio());
investment.liquidateInvestment('ACCIONES-TECH');

// Usar el servicio bancario
const bankService = new BankingService();

// Aplicar intereses a cuentas que los soporten
const interestAccounts: IInterestBearing[] = [savings];
bankService.processMonthlyInterest(interestAccounts);

// Procesar pagos masivos
const paymentProcessors: IPaymentProcessor[] = [checking];
bankService.processPayments(paymentProcessors, 100, 'Servicios Públicos');

// Generar reporte general
const allAccounts: IBankAccount[] = [savings, checking, investment];
bankService.generateBankReport(allAccounts);


//🎯 Ventajas de Usar Interfaces
//✅ Flexibilidad
// Puedes agregar nuevas implementaciones sin cambiar el código existente
class CreditCardAccount extends BankAccount implements IPaymentProcessor {
  private receiptCounter: number = 2000;

  processPayment(amount: number, recipient: string): boolean {
    console.log(`\n💳 Procesando pago con tarjeta de crédito a ${recipient}...`);
    
    const success = this.withdraw(amount);
    
    if (success) {
      const receiptId = `CC-REC-${this.receiptCounter++}`;
      console.log(this.generateReceipt(receiptId));
      return true;
    }
    
    return false;
  }

  generateReceipt(transactionId: string): string {
    return `
    ╔════════════════════════════════╗
    ║   RECIBO DE TARJETA CRÉDITO    ║
    ╠════════════════════════════════╣
    ║ ID: ${transactionId}                 
    ║ Fecha: ${new Date().toLocaleString()}
    ║ Cuenta: ${this.accountNumber}       
    ║ Saldo: $${this.balance.toFixed(2)}           
    ╚════════════════════════════════╝
    `;
  }
}

// El servicio sigue funcionando sin modificaciones
const creditCard = new CreditCardAccount('CC-001', 'Ana Martínez', 5000);


//Testing más fácil
// Puedes crear mocks que implementen la interfaz
class MockPaymentProcessor implements IPaymentProcessor {
  processPayment(amount: number, recipient: string): boolean {
    console.log('Mock payment processed');
    return true;
  }
  
  generateReceipt(transactionId: string): string {
    return 'Mock receipt';
  }
}