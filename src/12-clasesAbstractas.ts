/**
 * CLASES ABSTRACTAS EN TYPESCRIPT
 * 
 * Concepto:
 * Una clase abstracta es una clase que NO puede ser instanciada directamente.
 * Sirve como plantilla o molde para otras clases que heredan de ella.
 * 
 * ¿Por qué no puedo crear un objeto de una clase abstracta?
 * - Las clases abstractas son "incompletas" por diseño
 * - Pueden contener métodos abstractos (sin implementación)
 * - Son demasiado genéricas para tener sentido por sí solas
 * - Su propósito es definir un contrato que las clases hijas deben cumplir
 * 
 * Ejemplo real de app financiera:
 * Una "Cuenta Bancaria" es un concepto abstracto. No existe una "cuenta genérica",
 * siempre es un tipo específico: Cuenta de Ahorro, Cuenta Corriente, Cuenta Nómina, etc.
 */

// Clase ABSTRACTA - No se puede instanciar directamente
abstract class CuentaBancaria {
  // Propiedades comunes a todas las cuentas
  protected numeroCuenta: string;
  protected titular: string;
  protected saldo: number;
  protected fechaApertura: Date;

  constructor(numeroCuenta: string, titular: string, saldoInicial: number = 0) {
    this.numeroCuenta = numeroCuenta;
    this.titular = titular;
    this.saldo = saldoInicial;
    this.fechaApertura = new Date();
  }

  // Método concreto (implementado) - todas las cuentas lo heredan
  depositar(cantidad: number): void {
    if (cantidad <= 0) {
      throw new Error('La cantidad debe ser mayor a 0');
    }
    this.saldo += cantidad;
    console.log(`✅ Depósito exitoso: $${cantidad}. Nuevo saldo: $${this.saldo}`);
  }

  // Método concreto para consultar saldo
  consultarSaldo(): number {
    return this.saldo;
  }

  // Método concreto para obtener información
  obtenerInfo(): string {
    return `Cuenta: ${this.numeroCuenta} | Titular: ${this.titular} | Saldo: $${this.saldo}`;
  }

  // Método ABSTRACTO - cada tipo de cuenta debe implementarlo a su manera
  abstract retirar(cantidad: number): void;

  // Método ABSTRACTO - cada cuenta calcula intereses diferente
  abstract calcularIntereses(): number;

  // Método ABSTRACTO - cada cuenta tiene comisiones diferentes
  abstract aplicarComisionMensual(): void;
}

// ====================================================================
// CLASES HIJAS (CONCRETAS) - Heredan de CuentaBancaria
// ====================================================================

// 1. Cuenta de Ahorros
class CuentaAhorro extends CuentaBancaria {
  private tasaInteres: number = 0.03; // 3% anual
  private limiteRetirosMensuales: number = 6;
  private retirosRealizados: number = 0;

  // Implementación específica del método abstracto retirar
  retirar(cantidad: number): void {
    if (cantidad <= 0) {
      throw new Error('La cantidad debe ser mayor a 0');
    }

    if (this.retirosRealizados >= this.limiteRetirosMensuales) {
      throw new Error('Has excedido el límite de retiros mensuales para cuenta de ahorro');
    }

    if (cantidad > this.saldo) {
      throw new Error('Saldo insuficiente');
    }

    this.saldo -= cantidad;
    this.retirosRealizados++;
    console.log(`💰 Retiro exitoso: $${cantidad}. Saldo restante: $${this.saldo}`);
    console.log(`   Retiros restantes este mes: ${this.limiteRetirosMensuales - this.retirosRealizados}`);
  }

  // Implementación específica para calcular intereses
  calcularIntereses(): number {
    const interesMensual = (this.saldo * this.tasaInteres) / 12;
    console.log(`📈 Interés generado: $${interesMensual.toFixed(2)}`);
    return interesMensual;
  }

  // Implementación específica de comisiones
  aplicarComisionMensual(): void {
    // Las cuentas de ahorro no tienen comisión si mantienen saldo mínimo
    const saldoMinimo = 1000;
    if (this.saldo < saldoMinimo) {
      const comision = 10;
      this.saldo -= comision;
      console.log(`⚠️  Comisión aplicada por saldo bajo: $${comision}. Nuevo saldo: $${this.saldo}`);
    } else {
      console.log('✅ Sin comisión - Saldo mínimo mantenido');
    }
    // Resetear contador de retiros
    this.retirosRealizados = 0;
  }
}

// 2. Cuenta Corriente
class CuentaCorriente extends CuentaBancaria {
  private limiteCredito: number; // Sobregiro permitido
  private comisionMensual: number = 15;

  constructor(numeroCuenta: string, titular: string, saldoInicial: number = 0, limiteCredito: number = 500) {
    super(numeroCuenta, titular, saldoInicial);
    this.limiteCredito = limiteCredito;
  }

  // Implementación específica - permite sobregiro
  retirar(cantidad: number): void {
    if (cantidad <= 0) {
      throw new Error('La cantidad debe ser mayor a 0');
    }

    const saldoDisponible = this.saldo + this.limiteCredito;

    if (cantidad > saldoDisponible) {
      throw new Error(`Fondos insuficientes. Disponible: $${saldoDisponible} (incluye sobregiro)`);
    }

    this.saldo -= cantidad;
    console.log(`💳 Retiro exitoso: $${cantidad}. Saldo: $${this.saldo}`);
    
    if (this.saldo < 0) {
      console.log(`   ⚠️  Estás usando sobregiro: $${Math.abs(this.saldo)}`);
    }
  }

  // Las cuentas corrientes no generan intereses
  calcularIntereses(): number {
    console.log('ℹ️  Las cuentas corrientes no generan intereses');
    return 0;
  }

  // Comisión fija mensual
  aplicarComisionMensual(): void {
    this.saldo -= this.comisionMensual;
    console.log(`💰 Comisión mensual aplicada: $${this.comisionMensual}. Nuevo saldo: $${this.saldo}`);
  }
}

// 3. Cuenta Nómina (para recibir salarios)
class CuentaNomina extends CuentaBancaria {
  private empresaEmpleadora: string;
  private depositoMinimo: number = 5000; // Depósito mensual mínimo
  private tieneDepositoMensual: boolean = false;

  constructor(numeroCuenta: string, titular: string, empresaEmpleadora: string, saldoInicial: number = 0) {
    super(numeroCuenta, titular, saldoInicial);
    this.empresaEmpleadora = empresaEmpleadora;
  }

  // Método especial para depósito de nómina
  depositarNomina(cantidad: number): void {
    this.depositar(cantidad);
    if (cantidad >= this.depositoMinimo) {
      this.tieneDepositoMensual = true;
      console.log(`✅ Depósito de nómina registrado: ${this.empresaEmpleadora}`);
    }
  }

  // Retiros ilimitados y sin restricciones
  retirar(cantidad: number): void {
    if (cantidad <= 0) {
      throw new Error('La cantidad debe ser mayor a 0');
    }

    if (cantidad > this.saldo) {
      throw new Error('Saldo insuficiente');
    }

    this.saldo -= cantidad;
    console.log(`💵 Retiro exitoso: $${cantidad}. Saldo restante: $${this.saldo}`);
  }

  // Interés bajo
  calcularIntereses(): number {
    const tasaInteres = 0.01; // 1% anual
    const interesMensual = (this.saldo * tasaInteres) / 12;
    console.log(`📊 Interés generado: $${interesMensual.toFixed(2)}`);
    return interesMensual;
  }

  // Sin comisión si hay depósito de nómina mensual
  aplicarComisionMensual(): void {
    if (this.tieneDepositoMensual) {
      console.log('✅ Sin comisión - Depósito de nómina activo');
    } else {
      const comision = 20;
      this.saldo -= comision;
      console.log(`⚠️  Comisión aplicada (sin depósito de nómina): $${comision}. Nuevo saldo: $${this.saldo}`);
    }
    // Reset para el próximo mes
    this.tieneDepositoMensual = false;
  }
}

// 4. Cuenta de Inversión
class CuentaInversion extends CuentaBancaria {
  private porcentajeRiesgo: number; // Alto, Medio, Bajo
  private tasaRendimiento: number;

  constructor(numeroCuenta: string, titular: string, saldoInicial: number, riesgo: 'bajo' | 'medio' | 'alto') {
    super(numeroCuenta, titular, saldoInicial);
    
    // Asignar tasa según el riesgo
    switch (riesgo) {
      case 'bajo':
        this.tasaRendimiento = 0.05; // 5%
        this.porcentajeRiesgo = 10;
        break;
      case 'medio':
        this.tasaRendimiento = 0.10; // 10%
        this.porcentajeRiesgo = 30;
        break;
      case 'alto':
        this.tasaRendimiento = 0.18; // 18%
        this.porcentajeRiesgo = 50;
        break;
    }
  }

  // Retiros con penalización por liquidación anticipada
  retirar(cantidad: number): void {
    if (cantidad <= 0) {
      throw new Error('La cantidad debe ser mayor a 0');
    }

    if (cantidad > this.saldo) {
      throw new Error('Saldo insuficiente');
    }

    const penalizacion = cantidad * 0.05; // 5% de penalización
    const totalARetirar = cantidad + penalizacion;

    if (totalARetirar > this.saldo) {
      throw new Error('Saldo insuficiente para cubrir penalización');
    }

    this.saldo -= totalARetirar;
    console.log(`📉 Retiro con penalización:`);
    console.log(`   Cantidad solicitada: $${cantidad}`);
    console.log(`   Penalización (5%): $${penalizacion.toFixed(2)}`);
    console.log(`   Saldo restante: $${this.saldo}`);
  }

  // Rendimiento variable según el riesgo
  calcularIntereses(): number {
    const rendimientoBase = (this.saldo * this.tasaRendimiento) / 12;
    // Simular variación del mercado
    const variacion = (Math.random() - 0.5) * (this.porcentajeRiesgo / 100);
    const rendimientoFinal = rendimientoBase * (1 + variacion);
    
    console.log(`📊 Rendimiento de inversión: $${rendimientoFinal.toFixed(2)}`);
    console.log(`   Tasa: ${(this.tasaRendimiento * 100).toFixed(0)}% | Riesgo: ${this.porcentajeRiesgo}%`);
    
    return rendimientoFinal;
  }

  // Sin comisión de mantenimiento
  aplicarComisionMensual(): void {
    console.log('✅ Las cuentas de inversión no tienen comisión de mantenimiento');
  }
}

// ====================================================================
// EJEMPLO DE USO
// ====================================================================

console.log('='.repeat(70));
console.log('SISTEMA BANCARIO - CLASES ABSTRACTAS');
console.log('='.repeat(70));

// ❌ ESTO NO SE PUEDE HACER - dará error de compilación
// const cuenta = new CuentaBancaria('12345', 'Juan Pérez', 1000);
// Error: Cannot create an instance of an abstract class

console.log('\n1️⃣  CUENTA DE AHORROS');
console.log('-'.repeat(70));
const cuentaAhorro = new CuentaAhorro('AH-001', 'María González', 5000);
console.log(cuentaAhorro.obtenerInfo());
cuentaAhorro.depositar(1500);
cuentaAhorro.retirar(500);
cuentaAhorro.calcularIntereses();
cuentaAhorro.aplicarComisionMensual();

console.log('\n2️⃣  CUENTA CORRIENTE');
console.log('-'.repeat(70));
const cuentaCorriente = new CuentaCorriente('CC-002', 'Carlos Rodríguez', 2000, 1000);
console.log(cuentaCorriente.obtenerInfo());
cuentaCorriente.retirar(2500); // Usará sobregiro
cuentaCorriente.calcularIntereses();
cuentaCorriente.aplicarComisionMensual();

console.log('\n3️⃣  CUENTA NÓMINA');
console.log('-'.repeat(70));
const cuentaNomina = new CuentaNomina('CN-003', 'Ana Martínez', 'Tech Corp SA', 3000);
console.log(cuentaNomina.obtenerInfo());
cuentaNomina.depositarNomina(8000); // Depósito de salario
cuentaNomina.retirar(2000);
cuentaNomina.calcularIntereses();
cuentaNomina.aplicarComisionMensual();

console.log('\n4️⃣  CUENTA DE INVERSIÓN');
console.log('-'.repeat(70));
const cuentaInversion = new CuentaInversion('INV-004', 'Roberto Sánchez', 50000, 'alto');
console.log(cuentaInversion.obtenerInfo());
cuentaInversion.depositar(10000);
cuentaInversion.calcularIntereses();
cuentaInversion.retirar(5000); // Con penalización
cuentaInversion.aplicarComisionMensual();

console.log('\n' + '='.repeat(70));
console.log('POLIMORFISMO - Todas las cuentas en un array');
console.log('='.repeat(70));

// Gracias a la herencia, podemos tratar todas las cuentas como CuentaBancaria
const todasLasCuentas: CuentaBancaria[] = [
  cuentaAhorro,
  cuentaCorriente,
  cuentaNomina,
  cuentaInversion
];

console.log('\nAplicando intereses a todas las cuentas:');
todasLasCuentas.forEach((cuenta, index) => {
  console.log(`\nCuenta ${index + 1}:`);
  cuenta.calcularIntereses();
});

/**
 * RESUMEN - ¿Por qué usar clases abstractas?
 * 
 * 1. REUTILIZACIÓN DE CÓDIGO:
 *    - Propiedades comunes (numeroCuenta, titular, saldo) se definen una sola vez
 *    - Métodos comunes (depositar, consultarSaldo) se heredan automáticamente
 * 
 * 2. CONTRATO/INTERFAZ:
 *    - Garantiza que todas las cuentas implementen métodos clave
 *    - Obliga a cada tipo de cuenta a definir su propia lógica de retiro, intereses, etc.
 * 
 * 3. POLIMORFISMO:
 *    - Podemos tratar todos los tipos de cuentas como CuentaBancaria
 *    - Facilita operaciones en lote (como en el ejemplo del array)
 * 
 * 4. DISEÑO CONCEPTUAL:
 *    - Refleja la realidad: no existe una "cuenta genérica"
 *    - Obliga a ser específico sobre el tipo de cuenta
 * 
 * 5. MANTENIBILIDAD:
 *    - Si agregamos un nuevo método abstracto, el compilador nos obliga a implementarlo
 *    - Cambios en la clase base se propagan automáticamente
 */

// ====================================================================
// PREGUNTAS FRECUENTES SOBRE HERENCIA DE CLASES ABSTRACTAS
// ====================================================================

console.log('\n\n' + '='.repeat(70));
console.log('❓ PREGUNTA: ¿Debo implementar TODOS los métodos al heredar?');
console.log('='.repeat(70));

/**
 * REGLAS DE HERENCIA DE CLASES ABSTRACTAS:
 * 
 * 1. MÉTODOS ABSTRACTOS (marcados con "abstract"):
 *    ✅ SON OBLIGATORIOS - DEBES implementarlos SÍ o SÍ
 *    ❌ Si no los implementas, TypeScript dará ERROR de compilación
 * 
 * 2. MÉTODOS CONCRETOS (ya implementados en la clase abstracta):
 *    ✅ SON OPCIONALES - Se heredan automáticamente
 *    ✅ Los puedes usar tal cual están
 *    ✅ Los puedes sobrescribir (override) si necesitas cambiar su comportamiento
 *    ✅ Los puedes ignorar completamente
 * 
 * 3. PROPIEDADES:
 *    ✅ Todas se heredan automáticamente
 *    ✅ Puedes agregar propiedades adicionales en las clases hijas
 */

// Ejemplo demostrativo:
abstract class Vehiculo {
  protected marca: string;
  protected modelo: string;
  protected año: number;

  constructor(marca: string, modelo: string, año: number) {
    this.marca = marca;
    this.modelo = modelo;
    this.año = año;
  }

  // ✅ MÉTODO CONCRETO - Heredado automáticamente, NO es obligatorio sobrescribirlo
  obtenerInfo(): string {
    return `${this.marca} ${this.modelo} (${this.año})`;
  }

  // ✅ MÉTODO CONCRETO - Las hijas pueden usarlo directamente
  encender(): void {
    console.log(`${this.marca} ${this.modelo} encendido`);
  }

  // ✅ MÉTODO CONCRETO - Otro método heredado
  apagar(): void {
    console.log(`${this.marca} ${this.modelo} apagado`);
  }

  // ❌ MÉTODO ABSTRACTO - OBLIGATORIO implementarlo en las clases hijas
  abstract acelerar(): void;

  // ❌ MÉTODO ABSTRACTO - OBLIGATORIO implementarlo en las clases hijas
  abstract frenar(): void;

  // ❌ MÉTODO ABSTRACTO - OBLIGATORIO implementarlo en las clases hijas
  abstract obtenerTipoVehiculo(): string;
}


// Clase hija #1: Implementa SOLO lo obligatorio
class Auto extends Vehiculo {
  // ✅ IMPLEMENTA los 3 métodos abstractos (OBLIGATORIOS)
  acelerar(): void {
    console.log(`${this.marca} ${this.modelo} acelerando en carretera 🚗💨`);
  }

  frenar(): void {
    console.log(`${this.marca} ${this.modelo} frenando suavemente 🚗🛑`);
  }

  obtenerTipoVehiculo(): string {
    return 'Automóvil';
  }

  // ✅ USA los métodos concretos heredados: obtenerInfo(), encender(), apagar()
  // NO los sobrescribe, los usa tal cual están en la clase abstracta
}

// Clase hija #2: Implementa lo obligatorio Y sobrescribe algunos métodos concretos
class Motocicleta extends Vehiculo {
  private cilindrada: number;

  constructor(marca: string, modelo: string, año: number, cilindrada: number) {
    super(marca, modelo, año);
    this.cilindrada = cilindrada;
  }

  // ✅ IMPLEMENTA los métodos abstractos (OBLIGATORIOS)
  acelerar(): void {
    console.log(`${this.marca} ${this.modelo} acelerando rápidamente 🏍️💨`);
  }

  frenar(): void {
    console.log(`${this.marca} ${this.modelo} frenando con ambos frenos 🏍️🛑`);
  }

  obtenerTipoVehiculo(): string {
    return 'Motocicleta';
  }

  // ✅ SOBRESCRIBE un método concreto (OPCIONAL)
  // Cambia el comportamiento de obtenerInfo() para agregar la cilindrada
  obtenerInfo(): string {
    return `${this.marca} ${this.modelo} (${this.año}) - ${this.cilindrada}cc`;
  }

  // ✅ USA los métodos heredados: encender() y apagar() sin sobrescribirlos
}

// Clase hija #3: Implementa todo lo obligatorio, sobrescribe algunos concretos y agrega nuevos
class Camion extends Vehiculo {
  private capacidadCarga: number; // en toneladas
  private ejes: number;

  constructor(marca: string, modelo: string, año: number, capacidadCarga: number, ejes: number) {
    super(marca, modelo, año);
    this.capacidadCarga = capacidadCarga;
    this.ejes = ejes;
  }

  // ✅ IMPLEMENTA los métodos abstractos (OBLIGATORIOS)
  acelerar(): void {
    console.log(`${this.marca} ${this.modelo} acelerando lentamente (vehículo pesado) 🚛💨`);
  }

  frenar(): void {
    console.log(`${this.marca} ${this.modelo} frenando gradualmente (requiere distancia) 🚛🛑`);
  }

  obtenerTipoVehiculo(): string {
    return 'Camión de Carga';
  }

  // ✅ SOBRESCRIBE obtenerInfo() (OPCIONAL)
  obtenerInfo(): string {
    return `${this.marca} ${this.modelo} (${this.año}) - Carga: ${this.capacidadCarga}t - Ejes: ${this.ejes}`;
  }

  // ✅ SOBRESCRIBE encender() (OPCIONAL) - Le da comportamiento específico
  encender(): void {
    console.log(`🚛 Precalentando motor diésel...`);
    console.log(`${this.marca} ${this.modelo} encendido y listo para carga`);
  }

  // ✅ AGREGA un nuevo método que NO existe en la clase abstracta
  cargar(toneladas: number): void {
    if (toneladas <= this.capacidadCarga) {
      console.log(`✅ Cargando ${toneladas} toneladas (capacidad: ${this.capacidadCarga}t)`);
    } else {
      console.log(`❌ Sobrecarga: ${toneladas}t excede capacidad de ${this.capacidadCarga}t`);
    }
  }

  // ✅ USA apagar() heredado sin sobrescribirlo
}

// ====================================================================
// DEMOSTRACIÓN
// ====================================================================

console.log('\n🚗 AUTO - Usa todo heredado excepto métodos abstractos');
console.log('-'.repeat(70));
const miAuto = new Auto('Toyota', 'Corolla', 2024);
console.log(miAuto.obtenerInfo()); // Usa el heredado
miAuto.encender(); // Usa el heredado
miAuto.acelerar(); // Implementación propia (era abstracto)
miAuto.frenar(); // Implementación propia (era abstracto)
console.log('Tipo:', miAuto.obtenerTipoVehiculo()); // Implementación propia (era abstracto)
miAuto.apagar(); // Usa el heredado

console.log('\n🏍️  MOTOCICLETA - Sobrescribe obtenerInfo()');
console.log('-'.repeat(70));
const miMoto = new Motocicleta('Yamaha', 'R1', 2023, 1000);
console.log(miMoto.obtenerInfo()); // SOBRESCRITO - muestra cilindrada
miMoto.encender(); // Usa el heredado
miMoto.acelerar(); // Implementación propia (era abstracto)
miMoto.frenar(); // Implementación propia (era abstracto)
console.log('Tipo:', miMoto.obtenerTipoVehiculo()); // Implementación propia (era abstracto)
miMoto.apagar(); // Usa el heredado

console.log('\n🚛 CAMIÓN - Sobrescribe obtenerInfo() y encender(), agrega cargar()');
console.log('-'.repeat(70));
const miCamion = new Camion('Volvo', 'FH16', 2022, 25, 5);
console.log(miCamion.obtenerInfo()); // SOBRESCRITO - muestra carga y ejes
miCamion.encender(); // SOBRESCRITO - precalienta motor
miCamion.acelerar(); // Implementación propia (era abstracto)
miCamion.cargar(20); // NUEVO MÉTODO - no existe en la clase abstracta
miCamion.cargar(30); // Prueba sobrecarga
miCamion.frenar(); // Implementación propia (era abstracto)
miCamion.apagar(); // Usa el heredado

console.log('\n' + '='.repeat(70));
console.log('📋 RESUMEN DE LA RESPUESTA');
console.log('='.repeat(70));
console.log(`
┌─────────────────────────────────────────────────────────────────┐
│ MÉTODOS ABSTRACTOS (abstract):                                 │
│   ✅ OBLIGATORIOS - Debes implementarlos en TODAS las clases    │
│      hijas concretas                                            │
│   ❌ Si no los implementas: ERROR de compilación                │
├─────────────────────────────────────────────────────────────────┤
│ MÉTODOS CONCRETOS (ya implementados):                           │
│   ✅ OPCIONALES - Se heredan automáticamente                     │
│   ✅ Puedes usarlos tal cual                                     │
│   ✅ Puedes sobrescribirlos (override) si lo necesitas           │
│   ✅ No estás obligado a hacer nada con ellos                    │
├─────────────────────────────────────────────────────────────────┤
│ PROPIEDADES:                                                    │
│   ✅ Todas se heredan automáticamente                            │
│   ✅ Puedes agregar nuevas propiedades                           │
└─────────────────────────────────────────────────────────────────┘

🎯 RESPUESTA DIRECTA A TU PREGUNTA:
   NO estás obligado a usar todos los métodos.
   SOLO debes implementar los métodos marcados como "abstract".
   Los métodos concretos los heredas automáticamente y puedes:
   - Usarlos sin modificar
   - Sobrescribirlos
   - Ignorarlos completamente (seguirán disponibles)
   
🔍 EN EL EJEMPLO DE ARRIBA:
   - Auto: No sobrescribe ningún método concreto
   - Motocicleta: Sobrescribe solo obtenerInfo()
   - Camión: Sobrescribe obtenerInfo() y encender(), agrega cargar()
   
   Todos son válidos porque implementan los 3 métodos abstractos.
`);

// ====================================================================
// ❓ INTERFACES vs CLASES ABSTRACTAS vs COMBINACIÓN
// ====================================================================

console.log('\n\n' + '='.repeat(70));
console.log('❓ ¿CUÁNDO USAR INTERFACES vs CLASES ABSTRACTAS?');
console.log('='.repeat(70));

/**
 * REGLA DE ORO PARA DECIDIR:
 * 
 * 🔹 USA INTERFACES cuando:
 *    - Solo necesitas definir un CONTRATO (qué métodos debe tener)
 *    - NO necesitas compartir código entre clases
 *    - Múltiples clases NO relacionadas deben cumplir el mismo contrato
 *    - Quieres que una clase implemente MÚLTIPLES contratos
 * 
 * 🔹 USA CLASES ABSTRACTAS cuando:
 *    - Necesitas compartir CÓDIGO COMÚN (propiedades y métodos implementados)
 *    - Tienes una relación "ES UN" (Auto ES UN Vehículo)
 *    - Quieres proporcionar una implementación BASE que las hijas puedan usar/modificar
 *    - Solo puedes heredar de UNA clase (limitación de herencia simple)
 * 
 * 🔹 USA AMBOS (Interface + Abstract Class) cuando:
 *    - Necesitas compartir código PERO también quieres garantizar contratos adicionales
 *    - Quieres que tu clase abstracta implemente múltiples interfaces
 *    - Tienes funcionalidades que cruzan jerarquías (ej: Auditable, Serializable)
 */

// ====================================================================
// EJEMPLO 1: SOLO INTERFACE (No necesito compartir código)
// ====================================================================

console.log('\n📋 EJEMPLO 1: SOLO INTERFACES - Diferentes clases, mismo contrato');
console.log('-'.repeat(70));

// Interface = Contrato puro (sin implementación)
interface Notificable {
  enviarNotificacion(mensaje: string, destinatario: string): void;
  validarDestinatario(destinatario: string): boolean;
}

// Clases TOTALMENTE DIFERENTES que cumplen el mismo contrato
class ServicioEmail implements Notificable {
  private servidor: string = 'smtp.gmail.com';

  enviarNotificacion(mensaje: string, destinatario: string): void {
    if (this.validarDestinatario(destinatario)) {
      console.log(`📧 Email enviado a ${destinatario}: "${mensaje}"`);
      console.log(`   Servidor: ${this.servidor}`);
    }
  }

  validarDestinatario(destinatario: string): boolean {
    return destinatario.includes('@');
  }
}

class ServicioSMS implements Notificable {
  private proveedor: string = 'Twilio';

  enviarNotificacion(mensaje: string, destinatario: string): void {
    if (this.validarDestinatario(destinatario)) {
      console.log(`📱 SMS enviado al ${destinatario}: "${mensaje}"`);
      console.log(`   Proveedor: ${this.proveedor}`);
    }
  }

  validarDestinatario(destinatario: string): boolean {
    return /^\d{10}$/.test(destinatario); // 10 dígitos
  }
}

class ServicioPushNotification implements Notificable {
  private plataforma: string = 'Firebase Cloud Messaging';

  enviarNotificacion(mensaje: string, destinatario: string): void {
    if (this.validarDestinatario(destinatario)) {
      console.log(`🔔 Push enviado al dispositivo ${destinatario}: "${mensaje}"`);
      console.log(`   Plataforma: ${this.plataforma}`);
    }
  }

  validarDestinatario(destinatario: string): boolean {
    return destinatario.length > 20; // Token de dispositivo
  }
}

// DEMOSTRACIÓN: Polimorfismo con interface
const notificaciones: Notificable[] = [
  new ServicioEmail(),
  new ServicioSMS(),
  new ServicioPushNotification()
];

console.log('\nEnviando notificaciones por diferentes canales:');
// Opción 1: Usando variables individuales (más seguro)
const emailService = notificaciones[0];
const smsService = notificaciones[1];
const pushService = notificaciones[2];

if (emailService) emailService.enviarNotificacion('Bienvenido!', 'user@example.com');
if (smsService) smsService.enviarNotificacion('Código: 1234', '5551234567');
if (pushService) pushService.enviarNotificacion('Nueva oferta', 'abc123def456ghi789jkl012');

// Opción 2: Usando forEach (mejor práctica)
console.log('\nUsando forEach (mejor práctica):');
const mensajes = [
  { mensaje: 'Bienvenido!', destinatario: 'user@example.com' },
  { mensaje: 'Código: 1234', destinatario: '5551234567' },
  { mensaje: 'Nueva oferta', destinatario: 'abc123def456ghi789jkl012' }
];

notificaciones.forEach((servicio, index) => {
  servicio.enviarNotificacion(mensajes[index]!.mensaje, mensajes[index]!.destinatario);
});

console.log('\n💡 ¿Por qué solo interface aquí?');
console.log('   - Email, SMS y Push son servicios TOTALMENTE DIFERENTES');
console.log('   - NO comparten código común');
console.log('   - Solo necesitan cumplir el mismo contrato');

// ====================================================================
// EJEMPLO 2: SOLO CLASE ABSTRACTA (Necesito compartir código)
// ====================================================================

console.log('\n\n🏛️  EJEMPLO 2: SOLO CLASE ABSTRACTA - Compartir código común');
console.log('-'.repeat(70));

abstract class Empleado {
  protected nombre: string;
  protected salarioBase: number;
  protected horasTrabajadas: number = 0;

  constructor(nombre: string, salarioBase: number) {
    this.nombre = nombre;
    this.salarioBase = salarioBase;
  }

  // Método CONCRETO compartido por todos
  registrarHoras(horas: number): void {
    this.horasTrabajadas += horas;
    console.log(`⏰ ${this.nombre}: ${horas} horas registradas (Total: ${this.horasTrabajadas})`);
  }

  // Método CONCRETO compartido
  obtenerDatos(): string {
    return `${this.nombre} - Salario base: $${this.salarioBase}`;
  }

  // Método ABSTRACTO - cada tipo de empleado calcula diferente
  abstract calcularSalario(): number;

  // Método ABSTRACTO - cada tipo tiene diferentes beneficios
  abstract obtenerBeneficios(): string[];
}

class EmpleadoTiempoCompleto extends Empleado {
  private bonoAnual: number = 2000;

  calcularSalario(): number {
    return this.salarioBase + (this.bonoAnual / 12);
  }

  obtenerBeneficios(): string[] {
    return ['Seguro médico', 'Vacaciones pagadas', 'Fondo de pensiones'];
  }
}

class EmpleadoPorHoras extends Empleado {
  private tarifaPorHora: number;

  constructor(nombre: string, tarifaPorHora: number) {
    super(nombre, 0); // No tiene salario base
    this.tarifaPorHora = tarifaPorHora;
  }

  calcularSalario(): number {
    return this.horasTrabajadas * this.tarifaPorHora;
  }

  obtenerBeneficios(): string[] {
    return ['Seguro básico'];
  }
}

// DEMOSTRACIÓN
const emp1 = new EmpleadoTiempoCompleto('Carlos Gómez', 5000);
const emp2 = new EmpleadoPorHoras('Ana López', 25);

console.log(emp1.obtenerDatos()); // Usa método heredado
emp1.registrarHoras(40); // Usa método heredado
console.log('Salario:', emp1.calcularSalario()); // Implementación propia
console.log('Beneficios:', emp1.obtenerBeneficios().join(', '));

console.log('');
console.log(emp2.obtenerDatos()); // Usa método heredado
emp2.registrarHoras(30); // Usa método heredado
console.log('Salario:', emp2.calcularSalario()); // Implementación propia
console.log('Beneficios:', emp2.obtenerBeneficios().join(', '));

console.log('\n💡 ¿Por qué clase abstracta aquí?');
console.log('   - Todos SON empleados (relación ES UN)');
console.log('   - Comparten código: registrarHoras(), obtenerDatos(), propiedades');
console.log('   - Solo cambiar cálculo de salario y beneficios');

// ====================================================================
// EJEMPLO 3: COMBINACIÓN (Interface + Abstract Class)
// ====================================================================

console.log('\n\n🎯 EJEMPLO 3: COMBINACIÓN - Interface + Clase Abstracta');
console.log('-'.repeat(70));

// INTERFACES = Capacidades/Contratos adicionales
interface Auditable {
  registrarAuditoria(accion: string): void;
  obtenerHistorialAuditoria(): string[];
}

interface Exportable {
  exportarAJSON(): string;
  exportarACSV(): string;
}

interface Encriptable {
  encriptar(): void;
  desencriptar(): void;
}

// CLASE ABSTRACTA = Funcionalidad base compartida
abstract class DocumentoFinanciero {
  protected id: string;
  protected fecha: Date;
  protected monto: number;
  protected estado: 'pendiente' | 'aprobado' | 'rechazado';

  constructor(id: string, monto: number) {
    this.id = id;
    this.monto = monto;
    this.fecha = new Date();
    this.estado = 'pendiente';
  }

  // Método CONCRETO compartido
  aprobar(): void {
    this.estado = 'aprobado';
    console.log(`✅ Documento ${this.id} aprobado`);
  }

  // Método CONCRETO compartido
  rechazar(): void {
    this.estado = 'rechazado';
    console.log(`❌ Documento ${this.id} rechazado`);
  }

  // Método ABSTRACTO - cada documento se procesa diferente
  abstract procesar(): void;

  // Método ABSTRACTO - cada documento valida diferente
  abstract validar(): boolean;
}

// Clase que HEREDA de abstracta E IMPLEMENTA múltiples interfaces
class Factura extends DocumentoFinanciero implements Auditable, Exportable {
  private cliente: string;
  private historial: string[] = [];

  constructor(id: string, monto: number, cliente: string) {
    super(id, monto);
    this.cliente = cliente;
    this.registrarAuditoria('Factura creada');
  }

  // Implementa método abstracto de DocumentoFinanciero
  procesar(): void {
    if (this.validar()) {
      this.aprobar(); // Usa método heredado
      this.registrarAuditoria('Factura procesada');
      console.log(`💰 Factura ${this.id} procesada: $${this.monto}`);
    }
  }

  // Implementa método abstracto de DocumentoFinanciero
  validar(): boolean {
    const valida = this.monto > 0 && this.cliente.length > 0;
    this.registrarAuditoria(`Validación: ${valida ? 'exitosa' : 'fallida'}`);
    return valida;
  }

  // Implementa interface Auditable
  registrarAuditoria(accion: string): void {
    this.historial.push(`[${new Date().toISOString()}] ${accion}`);
  }

  obtenerHistorialAuditoria(): string[] {
    return this.historial;
  }

  // Implementa interface Exportable
  exportarAJSON(): string {
    return JSON.stringify({
      id: this.id,
      cliente: this.cliente,
      monto: this.monto,
      estado: this.estado,
      fecha: this.fecha
    });
  }

  exportarACSV(): string {
    return `${this.id},${this.cliente},${this.monto},${this.estado},${this.fecha.toISOString()}`;
  }
}

// Otra clase con DIFERENTES interfaces
class OrdenPago extends DocumentoFinanciero implements Auditable, Encriptable {
  private beneficiario: string;
  private historial: string[] = [];
  private encriptada: boolean = false;

  constructor(id: string, monto: number, beneficiario: string) {
    super(id, monto);
    this.beneficiario = beneficiario;
    this.registrarAuditoria('Orden de pago creada');
  }

  // Implementa métodos abstractos
  procesar(): void {
    if (this.validar()) {
      this.encriptar(); // Usa interface Encriptable
      this.aprobar(); // Usa método heredado
      this.registrarAuditoria('Orden procesada y encriptada');
      console.log(`💳 Orden de pago ${this.id} procesada: $${this.monto}`);
    }
  }

  validar(): boolean {
    const valida = this.monto > 0 && this.beneficiario.length > 0;
    this.registrarAuditoria(`Validación: ${valida ? 'exitosa' : 'fallida'}`);
    return valida;
  }

  // Implementa Auditable
  registrarAuditoria(accion: string): void {
    this.historial.push(`[${new Date().toISOString()}] ${accion}`);
  }

  obtenerHistorialAuditoria(): string[] {
    return this.historial;
  }

  // Implementa Encriptable
  encriptar(): void {
    this.encriptada = true;
    console.log(`🔒 Orden ${this.id} encriptada`);
  }

  desencriptar(): void {
    this.encriptada = false;
    console.log(`🔓 Orden ${this.id} desencriptada`);
  }
}

// DEMOSTRACIÓN
console.log('\nFactura (DocumentoFinanciero + Auditable + Exportable):');
const factura = new Factura('F-001', 15000, 'Empresa XYZ');
factura.procesar();
console.log('JSON:', factura.exportarAJSON());
console.log('CSV:', factura.exportarACSV());
console.log('Auditoría:', factura.obtenerHistorialAuditoria());

console.log('\nOrden de Pago (DocumentoFinanciero + Auditable + Encriptable):');
const orden = new OrdenPago('OP-001', 25000, 'Proveedor ABC');
orden.procesar();
orden.desencriptar();
console.log('Auditoría:', orden.obtenerHistorialAuditoria());

console.log('\n💡 ¿Por qué combinar aquí?');
console.log('   CLASE ABSTRACTA proporciona:');
console.log('   - Código compartido: id, fecha, monto, aprobar(), rechazar()');
console.log('   - Estructura base de todos los documentos');
console.log('');
console.log('   INTERFACES proporcionan:');
console.log('   - Capacidades opcionales y cruzadas');
console.log('   - Factura puede ser Auditable + Exportable');
console.log('   - Orden puede ser Auditable + Encriptable');
console.log('   - Flexibilidad: cada clase elige qué interfaces implementar');

// ====================================================================
// 📊 TABLA COMPARATIVA FINAL
// ====================================================================

console.log('\n\n' + '='.repeat(70));
console.log('📊 TABLA COMPARATIVA Y DECISIÓN');
console.log('='.repeat(70));
console.log(`
┌─────────────────────────────────────────────────────────────────┐
│                    INTERFACE                                    │
├─────────────────────────────────────────────────────────────────┤
│ ✅ Úsala cuando:                                                 │
│   • Solo necesitas DEFINIR un contrato (qué debe tener)         │
│   • NO necesitas compartir implementación de código             │
│   • Múltiples clases sin relación deben cumplir el contrato     │
│   • Una clase debe implementar MÚLTIPLES contratos              │
│                                                                 │
│ 🔧 Características:                                              │
│   • Solo DECLARACIÓN de métodos (sin cuerpo)                    │
│   • No puede tener propiedades con valores                      │
│   • Puede implementar MÚLTIPLES interfaces                      │
│   • Más flexible, menos acoplamiento                            │
│                                                                 │
│ 📝 Ejemplo:                                                      │
│   interface Volable { volar(): void; }                          │
│   class Avion implements Volable { ... }                        │
│   class Pajaro implements Volable { ... }                       │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                  CLASE ABSTRACTA                                │
├─────────────────────────────────────────────────────────────────┤
│ ✅ Úsala cuando:                                                 │
│   • Necesitas COMPARTIR código común (propiedades y métodos)    │
│   • Hay relación "ES UN" (Auto ES UN Vehiculo)                  │
│   • Quieres dar implementación BASE que se pueda reutilizar     │
│   • Las clases hijas son variaciones del mismo concepto         │
│                                                                 │
│ 🔧 Características:                                              │
│   • Puede tener métodos CONCRETOS (con implementación)          │
│   • Puede tener métodos ABSTRACTOS (sin implementación)         │
│   • Puede tener propiedades con valores                         │
│   • Solo puedes heredar de UNA clase (herencia simple)          │
│   • No se puede instanciar directamente                         │
│                                                                 │
│ 📝 Ejemplo:                                                      │
│   abstract class Animal {                                       │
│     protected edad: number;                                     │
│     comer() { ... }  // Concreto                                │
│     abstract hacerSonido(): void;  // Abstracto                 │
│   }                                                             │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│            COMBINACIÓN (Abstract + Interface)                   │
├─────────────────────────────────────────────────────────────────┤
│ ✅ Úsala cuando:                                                 │
│   • Necesitas herencia (código compartido) Y múltiples contratos│
│   • Tienes capacidades que cruzan jerarquías                    │
│   • Quieres máxima flexibilidad                                 │
│                                                                 │
│ 📝 Ejemplo:                                                      │
│   class ClaseHija extends ClaseAbstracta                        │
│                    implements Interface1, Interface2 {          │
│     // Hereda código de ClaseAbstracta                          │
│     // Cumple contratos de Interface1 e Interface2              │
│   }                                                             │
└─────────────────────────────────────────────────────────────────┘

🎯 REGLA SIMPLE PARA DECIDIR:

1. ¿Necesito compartir CÓDIGO entre clases relacionadas?
   SÍ  → Usa CLASE ABSTRACTA
   NO  → Sigue a la pregunta 2

2. ¿Solo necesito definir un CONTRATO que múltiples clases cumplan?
   SÍ  → Usa INTERFACE
   
3. ¿Necesito AMBAS cosas (compartir código Y múltiples contratos)?
   SÍ  → Usa CLASE ABSTRACTA + INTERFACES

💡 EJEMPLO DEL MUNDO REAL - App Financiera:

   // Herencia de clase abstracta (comparten código)
   CuentaAhorro extends CuentaBancaria
   CuentaCorriente extends CuentaBancaria
   
   // Pero además implementan interfaces según capacidades
   class CuentaPremium extends CuentaBancaria 
                        implements Auditable, Exportable, Notificable {
     // Hereda: saldo, depositar(), retirar()
     // Implementa: registrarAuditoria(), exportarAJSON(), enviarNotificacion()
   }

🚀 VENTAJA DE COMBINAR:
   - La clase abstracta da la ESTRUCTURA y CÓDIGO BASE
   - Las interfaces dan CAPACIDADES ADICIONALES opcionales
   - Máxima flexibilidad sin duplicar código
`);

console.log('\n' + '='.repeat(70));
console.log('✨ FIN DE LA EXPLICACIÓN');
console.log('='.repeat(70));
