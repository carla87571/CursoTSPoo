// ============================================
// EJEMPLO: Sistema de Cuentas Bancarias
// Aplicación Web Financiera
// ============================================

// Clase base para todas las cuentas bancarias
export class BankAccount {
  protected balance: number;
  protected transactions: Transaction[];
  
  constructor(
    public accountNumber: string,
    public ownerName: string,
    public ownerEmail: string,
    initialBalance: number = 0
  ) {
    this.balance = initialBalance;
    this.transactions = [];
    this.addTransaction('APERTURA', initialBalance, 'Apertura de cuenta');
  }

  // Método para obtener el balance (público)
  getBalance(): number {
    return this.balance;
  }

  // Método protegido para agregar transacciones
  protected addTransaction(type: string, amount: number, description: string): void {
    this.transactions.push({
      type,
      amount,
      date: new Date(),
      description,
      balanceAfter: this.balance
    });
  }

  // Obtener historial de transacciones
  getTransactionHistory(): Transaction[] {
    return [...this.transactions]; // Retorna una copia
  }

  // Método de depósito (común para todas las cuentas)
  deposit(amount: number): void {
    if (amount <= 0) {
      throw new Error('El monto a depositar debe ser mayor a 0');
    }
    this.balance += amount;
    this.addTransaction('DEPOSITO', amount, 'Depósito en cuenta');
    console.log(`✅ Depósito exitoso: $${amount}. Nuevo balance: $${this.balance}`);
  }

  // Método de retiro (será sobrescrito por las clases hijas)
  withdraw(amount: number): void {
    if (amount <= 0) {
      throw new Error('El monto a retirar debe ser mayor a 0');
    }
    if (amount > this.balance) {
      throw new Error('Fondos insuficientes');
    }
    this.balance -= amount;
    this.addTransaction('RETIRO', amount, 'Retiro de cuenta');
    console.log(`✅ Retiro exitoso: $${amount}. Nuevo balance: $${this.balance}`);
  }

  // Método para obtener información de la cuenta
  getAccountInfo(): string {
    return `
    ═══════════════════════════════════════
    Cuenta: ${this.accountNumber}
    Titular: ${this.ownerName}
    Email: ${this.ownerEmail}
    Balance: $${this.balance.toFixed(2)}
    ═══════════════════════════════════════
    `;
  }
}

// ============================================
// CUENTA DE AHORROS
// ============================================
export class SavingsAccount extends BankAccount {
  private interestRate: number;
  private minimumBalance: number;

  constructor(
    accountNumber: string,
    ownerName: string,
    ownerEmail: string,
    initialBalance: number = 0,
    interestRate: number = 0.03 // 3% anual por defecto
  ) {
    super(accountNumber, ownerName, ownerEmail, initialBalance);
    this.interestRate = interestRate;
    this.minimumBalance = 100; // Saldo mínimo de $100
  }

  // Sobrescribir el método de retiro con validaciones específicas
  withdraw(amount: number): void {
    if (amount <= 0) {
      throw new Error('El monto a retirar debe ser mayor a 0');
    }
    
    const balanceAfterWithdraw = this.balance - amount;
    
    if (balanceAfterWithdraw < this.minimumBalance) {
      throw new Error(`⚠️  No se puede retirar. La cuenta de ahorros debe mantener un saldo mínimo de $${this.minimumBalance}`);
    }
    
    this.balance -= amount;
    this.addTransaction('RETIRO', amount, 'Retiro de cuenta de ahorros');
    console.log(`✅ Retiro exitoso: $${amount}. Nuevo balance: $${this.balance}`);
  }

  // Método específico: Calcular y aplicar intereses
  applyInterest(): void {
    const interest = this.balance * this.interestRate;
    this.balance += interest;
    this.addTransaction('INTERES', interest, `Aplicación de interés ${(this.interestRate * 100).toFixed(2)}%`);
    console.log(`💰 Interés aplicado: $${interest.toFixed(2)}. Nuevo balance: $${this.balance.toFixed(2)}`);
  }

  getAccountInfo(): string {
    return `
    ═══════════════════════════════════════
    CUENTA DE AHORROS
    Cuenta: ${this.accountNumber}
    Titular: ${this.ownerName}
    Email: ${this.ownerEmail}
    Balance: $${this.balance.toFixed(2)}
    Tasa de Interés: ${(this.interestRate * 100).toFixed(2)}%
    Saldo Mínimo: $${this.minimumBalance}
    ═══════════════════════════════════════
    `;
  }
}

// ============================================
// CUENTA CORRIENTE
// ============================================
export class CheckingAccount extends BankAccount {
  private overdraftLimit: number;
  private monthlyFee: number;

  constructor(
    accountNumber: string,
    ownerName: string,
    ownerEmail: string,
    initialBalance: number = 0,
    overdraftLimit: number = 500 // Límite de sobregiro
  ) {
    super(accountNumber, ownerName, ownerEmail, initialBalance);
    this.overdraftLimit = overdraftLimit;
    this.monthlyFee = 10; // Cargo mensual de $10
  }

  // Sobrescribir método de retiro con sobregiro permitido
  withdraw(amount: number): void {
    if (amount <= 0) {
      throw new Error('El monto a retirar debe ser mayor a 0');
    }
    
    const balanceAfterWithdraw = this.balance - amount;
    
    // Permite sobregiro hasta el límite
    if (balanceAfterWithdraw < -this.overdraftLimit) {
      throw new Error(`⚠️  No se puede retirar. Excede el límite de sobregiro de $${this.overdraftLimit}`);
    }
    
    this.balance -= amount;
    this.addTransaction('RETIRO', amount, 'Retiro de cuenta corriente');
    
    if (this.balance < 0) {
      console.log(`⚠️  Retiro exitoso: $${amount}. Balance: $${this.balance} (En sobregiro)`);
    } else {
      console.log(`✅ Retiro exitoso: $${amount}. Nuevo balance: $${this.balance}`);
    }
  }

  // Método específico: Aplicar cargo mensual
  applyMonthlyFee(): void {
    this.balance -= this.monthlyFee;
    this.addTransaction('CARGO', this.monthlyFee, 'Cargo mensual de mantenimiento');
    console.log(`💳 Cargo mensual aplicado: $${this.monthlyFee}. Nuevo balance: $${this.balance}`);
  }

  // Método específico: Emitir cheque
  issueCheck(amount: number, recipient: string): void {
    this.withdraw(amount); // Usa el método withdraw que permite sobregiro
    console.log(`📝 Cheque emitido a favor de: ${recipient}`);
  }

  getAccountInfo(): string {
    return `
    ═══════════════════════════════════════
    CUENTA CORRIENTE
    Cuenta: ${this.accountNumber}
    Titular: ${this.ownerName}
    Email: ${this.ownerEmail}
    Balance: $${this.balance.toFixed(2)}
    Límite de Sobregiro: $${this.overdraftLimit}
    Cargo Mensual: $${this.monthlyFee}
    ═══════════════════════════════════════
    `;
  }
}

// ============================================
// CUENTA DE INVERSIÓN
// ============================================
export class InvestmentAccount extends BankAccount {
  private investments: Investment[];
  private riskLevel: 'LOW' | 'MEDIUM' | 'HIGH';

  constructor(
    accountNumber: string,
    ownerName: string,
    ownerEmail: string,
    initialBalance: number = 0,
    riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' = 'MEDIUM'
  ) {
    super(accountNumber, ownerName, ownerEmail, initialBalance);
    this.investments = [];
    this.riskLevel = riskLevel;
  }

  // Método específico: Invertir en un instrumento financiero
  invest(instrumentName: string, amount: number, expectedReturn: number): void {
    if (amount > this.balance) {
      throw new Error('⚠️  Fondos insuficientes para realizar la inversión');
    }

    this.balance -= amount;
    this.investments.push({
      instrumentName,
      amount,
      expectedReturn,
      purchaseDate: new Date(),
      status: 'ACTIVE'
    });

    this.addTransaction('INVERSION', amount, `Inversión en ${instrumentName}`);
    console.log(`📈 Inversión realizada: $${amount} en ${instrumentName}`);
    console.log(`   Retorno esperado: ${(expectedReturn * 100).toFixed(2)}%`);
  }

  // Método específico: Liquidar inversión
  liquidateInvestment(index: number): void {
    if (index < 0 || index >= this.investments.length) {
      throw new Error('⚠️  Inversión no encontrada');
    }

    const investment = this.investments[index];
    
    if (!investment) {
      throw new Error('⚠️  Inversión no encontrada');
    }
    
    if (investment.status !== 'ACTIVE') {
      throw new Error('⚠️  Esta inversión ya fue liquidada');
    }

    const returns = investment.amount * (1 + investment.expectedReturn);
    this.balance += returns;
    investment.status = 'LIQUIDATED';

    this.addTransaction('LIQUIDACION', returns, `Liquidación de ${investment.instrumentName}`);
    console.log(`💵 Inversión liquidada: ${investment.instrumentName}`);
    console.log(`   Monto invertido: $${investment.amount}`);
    console.log(`   Retorno: $${returns.toFixed(2)}`);
    console.log(`   Ganancia: $${(returns - investment.amount).toFixed(2)}`);
  }

  // Obtener portafolio de inversiones
  getPortfolio(): Investment[] {
    return [...this.investments];
  }

  // Obtener valor total del portafolio
  getTotalPortfolioValue(): number {
    return this.investments
      .filter(inv => inv.status === 'ACTIVE')
      .reduce((total, inv) => total + inv.amount * (1 + inv.expectedReturn), 0);
  }

  getAccountInfo(): string {
    const activeInvestments = this.investments.filter(inv => inv.status === 'ACTIVE').length;
    const portfolioValue = this.getTotalPortfolioValue();
    
    return `
    ═══════════════════════════════════════
    CUENTA DE INVERSIÓN
    Cuenta: ${this.accountNumber}
    Titular: ${this.ownerName}
    Email: ${this.ownerEmail}
    Balance Disponible: $${this.balance.toFixed(2)}
    Inversiones Activas: ${activeInvestments}
    Valor del Portafolio: $${portfolioValue.toFixed(2)}
    Valor Total: $${(this.balance + portfolioValue).toFixed(2)}
    Nivel de Riesgo: ${this.riskLevel}
    ═══════════════════════════════════════
    `;
  }
}

// ============================================
// TIPOS E INTERFACES
// ============================================
interface Transaction {
  type: string;
  amount: number;
  date: Date;
  description: string;
  balanceAfter: number;
}

interface Investment {
  instrumentName: string;
  amount: number;
  expectedReturn: number;
  purchaseDate: Date;
  status: 'ACTIVE' | 'LIQUIDATED';
}

// ============================================
// SIMULACIÓN DE LA APLICACIÓN
// ============================================

console.log('\n🏦 SISTEMA BANCARIO - DEMO DE HERENCIA\n');

// 1. Crear cuenta de ahorros
console.log('📌 1. CUENTA DE AHORROS');
const savingsAccount = new SavingsAccount(
  'SAV-001',
  'María García',
  'maria.garcia@email.com',
  1000,
  0.05 // 5% de interés anual
);

console.log(savingsAccount.getAccountInfo());
savingsAccount.deposit(500);
savingsAccount.applyInterest();

try {
  savingsAccount.withdraw(1500); // Intentar retirar más del saldo mínimo
} catch (error) {
  console.log(`❌ Error: ${(error as Error).message}`);
}

savingsAccount.withdraw(200);

// 2. Crear cuenta corriente
console.log('\n📌 2. CUENTA CORRIENTE');
const checkingAccount = new CheckingAccount(
  'CHK-001',
  'Juan Pérez',
  'juan.perez@email.com',
  800,
  1000 // Límite de sobregiro
);

console.log(checkingAccount.getAccountInfo());
checkingAccount.deposit(200);
checkingAccount.withdraw(500);
checkingAccount.issueCheck(400, 'Servicios ABC S.A.');
checkingAccount.applyMonthlyFee();
console.log(`Balance final: $${checkingAccount.getBalance()}`);

// 3. Crear cuenta de inversión
console.log('\n📌 3. CUENTA DE INVERSIÓN');
const investmentAccount = new InvestmentAccount(
  'INV-001',
  'Carlos Rodríguez',
  'carlos.rodriguez@email.com',
  5000,
  'HIGH'
);

console.log(investmentAccount.getAccountInfo());
investmentAccount.invest('Bonos del Tesoro', 2000, 0.08);
investmentAccount.invest('Acciones Tech', 1500, 0.15);
investmentAccount.invest('Fondo de Inversión', 1000, 0.12);

console.log('\n📊 Portafolio de inversiones:');
investmentAccount.getPortfolio().forEach((inv, index) => {
  console.log(`${index}. ${inv.instrumentName} - $${inv.amount} - Estado: ${inv.status}`);
});

console.log(investmentAccount.getAccountInfo());

// Liquidar una inversión
investmentAccount.liquidateInvestment(0);
console.log(investmentAccount.getAccountInfo());

// 4. Demostración de polimorfismo
console.log('\n📌 4. POLIMORFISMO - Operaciones con diferentes tipos de cuenta');
const accounts: BankAccount[] = [savingsAccount, checkingAccount, investmentAccount];

accounts.forEach((account, index) => {
  console.log(`\nCuenta ${index + 1}:`);
  console.log(account.getAccountInfo());
});

console.log('\n✅ Demo completada - Sistema bancario con herencia');
