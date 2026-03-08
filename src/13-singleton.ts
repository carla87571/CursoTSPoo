/**
 * ============================================================================
 * PATRÓN SINGLETON (Singleton Pattern)
 * ============================================================================
 * 
 * CONCEPTO:
 * El patrón Singleton garantiza que una clase tenga SOLAMENTE UNA instancia
 * en toda la aplicación y proporciona un punto de acceso global a ella.
 * 
 * ¿POR QUÉ USAR SINGLETON?
 * - Cuando necesitas exactamente UNA instancia compartida en toda la app
 * - Para gestionar recursos compartidos (BD, configuración, cache, logger)
 * - Para coordinar acciones en todo el sistema
 * - Para evitar duplicar objetos pesados o costosos
 * 
 * COMPONENTES CLAVE:
 * 1. Constructor PRIVADO → Impide crear instancias con "new"
 * 2. Variable estática PRIVADA → Almacena la única instancia
 * 3. Método estático público → Proporciona acceso a la instancia
 * 
 * RESULTADO:
 * No importa cuántas veces pidas la instancia, SIEMPRE obtienes la misma.
 */

console.log('='.repeat(70));
console.log('🎯 PATRÓN SINGLETON - Explicación del ejemplo del curso');
console.log('='.repeat(70));

export class MyService {
  // 1. Variable ESTÁTICA para almacenar la única instancia
  static instance: MyService | null = null;

  // 2. Constructor PRIVADO - Nadie puede hacer "new MyService()"
  private constructor(private name: string) {
    console.log(`🔧 Constructor ejecutado con nombre: "${name}"`);
  }

  getName() {
    return this.name;
  }

  // 3. Método ESTÁTICO público para obtener la instancia
  static create(name: string) {
    // Si NO existe instancia, créala
    if (MyService.instance === null) {
      console.log('✨ Primera vez - Creando la ÚNICA instancia');
      MyService.instance = new MyService(name);
    } else {
      console.log(`⚠️  Ya existe instancia - Ignorando nombre "${name}"`);
    }
    // Siempre devuelve la MISMA instancia
    return MyService.instance;
  }
}

console.log('\n📝 Intentando crear 3 "servicios":');
const myService1 = MyService.create('service 1');
console.log('1️⃣  myService1.getName():', myService1.getName());

const myService2 = MyService.create('service 2');
console.log('2️⃣  myService2.getName():', myService2.getName());

const myService3 = MyService.create('service 3');
console.log('3️⃣  myService3.getName():', myService3.getName());

console.log('\n🔍 Verificando que son la MISMA instancia:');
console.log('myService1 === myService2:', myService1 === myService2); // true
console.log('myService1 === myService3:', myService1 === myService3); // true
console.log('myService2 === myService3:', myService2 === myService3); // true

console.log('\n💡 Explicación:');
console.log('   Solo se creó UNA instancia con el nombre "service 1"');
console.log('   Las siguientes llamadas devolvieron LA MISMA instancia');
console.log('   Por eso todos tienen el mismo nombre y son idénticos (===)');

// ❌ Esto NO funcionaría (constructor es privado):
// const service = new MyService('test'); // Error de compilación

// ============================================================================
// EJEMPLOS DEL MUNDO REAL - APLICACIÓN FINANCIERA
// ============================================================================

console.log('\n\n' + '='.repeat(70));
console.log('💰 EJEMPLOS REALES DE SINGLETON EN APP FINANCIERA');
console.log('='.repeat(70));

// ----------------------------------------------------------------------------
// EJEMPLO 1: Gestor de Configuración
// ----------------------------------------------------------------------------

console.log('\n1️⃣  GESTOR DE CONFIGURACIÓN - Un solo punto de configuración');
console.log('-'.repeat(70));

class ConfiguracionApp {
  private static instancia: ConfiguracionApp;
  
  // Configuraciones de la aplicación
  private nombreBanco: string;
  private monedaBase: string;
  private tasaIVA: number;
  private limiteDiarioRetiros: number;
  private ambienteProd: boolean;

  // Constructor PRIVADO
  private constructor() {
    console.log('🔧 Cargando configuración desde archivo/BD...');
    // Simula cargar desde archivo de configuración
    this.nombreBanco = 'Banco Nacional';
    this.monedaBase = 'USD';
    this.tasaIVA = 0.16;
    this.limiteDiarioRetiros = 10000;
    this.ambienteProd = false;
  }

  // Método estático para obtener la instancia
  static obtenerInstancia(): ConfiguracionApp {
    if (!ConfiguracionApp.instancia) {
      ConfiguracionApp.instancia = new ConfiguracionApp();
    }
    return ConfiguracionApp.instancia;
  }

  // Getters
  obtenerNombreBanco(): string {
    return this.nombreBanco;
  }

  obtenerMoneda(): string {
    return this.monedaBase;
  }

  obtenerTasaIVA(): number {
    return this.tasaIVA;
  }

  obtenerLimiteDiario(): number {
    return this.limiteDiarioRetiros;
  }

  esProduccion(): boolean {
    return this.ambienteProd;
  }

  // Métodos para actualizar configuración
  cambiarAProduccion(): void {
    this.ambienteProd = true;
    console.log('✅ Ambiente cambiado a PRODUCCIÓN');
  }
}

// USO: Diferentes partes de la app acceden a la MISMA configuración
console.log('\n📍 Módulo de Retiros accede a configuración:');
const configRetiros = ConfiguracionApp.obtenerInstancia();
console.log(`   Límite diario: $${configRetiros.obtenerLimiteDiario()}`);
console.log(`   Moneda: ${configRetiros.obtenerMoneda()}`);

console.log('\n📍 Módulo de Facturación accede a configuración:');
const configFacturacion = ConfiguracionApp.obtenerInstancia();
console.log(`   Banco: ${configFacturacion.obtenerNombreBanco()}`);
console.log(`   IVA: ${configFacturacion.obtenerTasaIVA() * 100}%`);

console.log('\n🔍 Verificando que es la misma instancia:');
console.log(`   configRetiros === configFacturacion: ${configRetiros === configFacturacion}`);

// ----------------------------------------------------------------------------
// EJEMPLO 2: Logger/Sistema de Logs
// ----------------------------------------------------------------------------

console.log('\n\n2️⃣  SISTEMA DE LOGS - Registro centralizado de eventos');
console.log('-'.repeat(70));

class Logger {
  private static instancia: Logger;
  private logs: string[] = [];

  private constructor() {
    console.log('📝 Inicializando sistema de logs...');
    this.registrarInicio();
  }

  static obtenerInstancia(): Logger {
    if (!Logger.instancia) {
      Logger.instancia = new Logger();
    }
    return Logger.instancia;
  }

  private registrarInicio(): void {
    this.logs.push(`[${this.obtenerTimestamp()}] Sistema de logs iniciado`);
  }

  private obtenerTimestamp(): string {
    return new Date().toISOString();
  }

  info(mensaje: string, modulo: string = 'APP'): void {
    const log = `[${this.obtenerTimestamp()}] [INFO] [${modulo}] ${mensaje}`;
    this.logs.push(log);
    console.log(`ℹ️  ${log}`);
  }

  error(mensaje: string, modulo: string = 'APP'): void {
    const log = `[${this.obtenerTimestamp()}] [ERROR] [${modulo}] ${mensaje}`;
    this.logs.push(log);
    console.log(`❌ ${log}`);
  }

  advertencia(mensaje: string, modulo: string = 'APP'): void {
    const log = `[${this.obtenerTimestamp()}] [WARN] [${modulo}] ${mensaje}`;
    this.logs.push(log);
    console.log(`⚠️  ${log}`);
  }

  obtenerHistorial(): string[] {
    return this.logs;
  }

  obtenerTotalLogs(): number {
    return this.logs.length;
  }
}

// USO: Diferentes módulos usan el MISMO logger
console.log('\n📍 Módulo de Transacciones registra logs:');
const loggerTransacciones = Logger.obtenerInstancia();
loggerTransacciones.info('Transacción iniciada', 'TRANSACCIONES');
loggerTransacciones.info('Validando fondos', 'TRANSACCIONES');

console.log('\n📍 Módulo de Seguridad registra logs:');
const loggerSeguridad = Logger.obtenerInstancia();
loggerSeguridad.advertencia('Intento de acceso fallido', 'SEGURIDAD');
loggerSeguridad.error('Credenciales inválidas', 'SEGURIDAD');

console.log('\n📍 Módulo de Reportes consulta logs:');
const loggerReportes = Logger.obtenerInstancia();
loggerReportes.info('Generando reporte', 'REPORTES');
console.log(`\n📊 Total de logs en el sistema: ${loggerReportes.obtenerTotalLogs()}`);

// ----------------------------------------------------------------------------
// EJEMPLO 3: Conexión a Base de Datos
// ----------------------------------------------------------------------------

console.log('\n\n3️⃣  CONEXIÓN A BASE DE DATOS - Una sola conexión compartida');
console.log('-'.repeat(70));

class ConexionBaseDatos {
  private static instancia: ConexionBaseDatos;
  private conectado: boolean = false;
  private host: string;
  private puerto: number;
  private usuario: string;
  private totalConsultas: number = 0;

  private constructor() {
    this.host = 'localhost';
    this.puerto = 5432;
    this.usuario = 'admin';
    console.log('🔌 Creando conexión a base de datos...');
    this.conectar();
  }

  static obtenerInstancia(): ConexionBaseDatos {
    if (!ConexionBaseDatos.instancia) {
      ConexionBaseDatos.instancia = new ConexionBaseDatos();
    }
    return ConexionBaseDatos.instancia;
  }

  private conectar(): void {
    // Simula conexión a BD
    console.log(`   Conectando a ${this.host}:${this.puerto}...`);
    this.conectado = true;
    console.log('   ✅ Conexión establecida');
  }

  ejecutarConsulta(sql: string): void {
    if (!this.conectado) {
      throw new Error('No hay conexión a la base de datos');
    }
    this.totalConsultas++;
    console.log(`🔍 Ejecutando consulta #${this.totalConsultas}: ${sql}`);
  }

  obtenerEstadoConexion(): string {
    return this.conectado 
      ? `✅ Conectado a ${this.host}:${this.puerto} (${this.totalConsultas} consultas)`
      : '❌ Desconectado';
  }

  cerrarConexion(): void {
    this.conectado = false;
    console.log('🔌 Conexión cerrada');
  }
}

// USO: Todos usan la MISMA conexión (eficiente)
console.log('\n📍 Servicio de Cuentas usa la BD:');
const bdCuentas = ConexionBaseDatos.obtenerInstancia();
bdCuentas.ejecutarConsulta('SELECT * FROM cuentas WHERE saldo > 1000');

console.log('\n📍 Servicio de Transacciones usa la BD:');
const bdTransacciones = ConexionBaseDatos.obtenerInstancia();
bdTransacciones.ejecutarConsulta('INSERT INTO transacciones VALUES (...)');

console.log('\n📍 Servicio de Usuarios usa la BD:');
const bdUsuarios = ConexionBaseDatos.obtenerInstancia();
bdUsuarios.ejecutarConsulta('UPDATE usuarios SET ultimo_acceso = NOW()');

console.log('\n🔍 Estado de la conexión:');
console.log(`   ${bdUsuarios.obtenerEstadoConexion()}`);
console.log(`   Misma conexión: ${bdCuentas === bdTransacciones && bdTransacciones === bdUsuarios}`);

// ----------------------------------------------------------------------------
// EJEMPLO 4: Caché de Datos
// ----------------------------------------------------------------------------

console.log('\n\n4️⃣  SISTEMA DE CACHÉ - Almacenamiento temporal compartido');
console.log('-'.repeat(70));

class CacheManager {
  private static instancia: CacheManager;
  private cache: Map<string, any> = new Map();
  private tiemposExpiracion: Map<string, number> = new Map();

  private constructor() {
    console.log('💾 Inicializando sistema de caché...');
  }

  static obtenerInstancia(): CacheManager {
    if (!CacheManager.instancia) {
      CacheManager.instancia = new CacheManager();
    }
    return CacheManager.instancia;
  }

  guardar(clave: string, valor: any, duracionSegundos: number = 300): void {
    this.cache.set(clave, valor);
    const expiracion = Date.now() + (duracionSegundos * 1000);
    this.tiemposExpiracion.set(clave, expiracion);
    console.log(`💾 Guardado en caché: "${clave}" (expira en ${duracionSegundos}s)`);
  }

  obtener(clave: string): any {
    // Verificar si expiró
    const expiracion = this.tiemposExpiracion.get(clave);
    if (expiracion && Date.now() > expiracion) {
      this.eliminar(clave);
      console.log(`⏰ Caché expirado: "${clave}"`);
      return null;
    }

    if (this.cache.has(clave)) {
      console.log(`✅ Cache hit: "${clave}"`);
      return this.cache.get(clave);
    }
    
    console.log(`❌ Cache miss: "${clave}"`);
    return null;
  }

  eliminar(clave: string): void {
    this.cache.delete(clave);
    this.tiemposExpiracion.delete(clave);
  }

  limpiar(): void {
    const size = this.cache.size;
    this.cache.clear();
    this.tiemposExpiracion.clear();
    console.log(`🗑️  Caché limpiado (${size} elementos removidos)`);
  }

  obtenerEstadisticas(): string {
    return `Cache: ${this.cache.size} elementos almacenados`;
  }
}

// USO: Diferentes servicios comparten el mismo caché
console.log('\n📍 Servicio de Tasas de Cambio guarda en caché:');
const cacheTasas = CacheManager.obtenerInstancia();
cacheTasas.guardar('usd_eur', 0.85, 60);
cacheTasas.guardar('usd_mxn', 17.5, 60);

console.log('\n📍 Servicio de Cotizaciones consulta caché:');
const cacheCotizaciones = CacheManager.obtenerInstancia();
const tasaEUR = cacheCotizaciones.obtener('usd_eur');
console.log(`   Tasa USD->EUR: ${tasaEUR}`);

console.log('\n📍 Servicio de Reportes consulta caché:');
const cacheReportes = CacheManager.obtenerInstancia();
const tasaMXN = cacheReportes.obtener('usd_mxn');
console.log(`   Tasa USD->MXN: ${tasaMXN}`);
const tasaBRL = cacheReportes.obtener('usd_brl'); // No existe

console.log(`\n📊 ${cacheReportes.obtenerEstadisticas()}`);

// ============================================================================
// COMPARACIÓN: CON vs SIN SINGLETON
// ============================================================================

console.log('\n\n' + '='.repeat(70));
console.log('⚖️  COMPARACIÓN: CON vs SIN SINGLETON');
console.log('='.repeat(70));

// ❌ SIN SINGLETON (Problema)
console.log('\n❌ SIN SINGLETON - Problema:');

class ConfiguracionNormal {
  constructor(private urlAPI: string) {
    console.log(`  🔧 Nueva configuración creada: ${urlAPI}`);
  }

  getURL(): string {
    return this.urlAPI;
  }
}

const config1 = new ConfiguracionNormal('http://api.prod.com');
const config2 = new ConfiguracionNormal('http://api.dev.com');
const config3 = new ConfiguracionNormal('http://api.test.com');

console.log('  Problema: Múltiples instancias con diferentes valores');
console.log(`  config1: ${config1.getURL()}`);
console.log(`  config2: ${config2.getURL()}`);
console.log(`  config3: ${config3.getURL()}`);
console.log(`  ¿Son la misma? ${config1 === config2} ❌`);
console.log('  ⚠️  Inconsistencia: cada parte de la app usa configuración diferente');

// ✅ CON SINGLETON (Solución)
console.log('\n✅ CON SINGLETON - Solución:');

class ConfiguracionSingleton {
  private static instancia: ConfiguracionSingleton;
  private urlAPI: string;

  private constructor(url: string) {
    this.urlAPI = url;
    console.log(`  🔧 Configuración única creada: ${url}`);
  }

  static crear(url: string): ConfiguracionSingleton {
    if (!ConfiguracionSingleton.instancia) {
      ConfiguracionSingleton.instancia = new ConfiguracionSingleton(url);
    } else {
      console.log(`  ⚠️  Ya existe configuración, ignorando nuevo URL`);
    }
    return ConfiguracionSingleton.instancia;
  }

  getURL(): string {
    return this.urlAPI;
  }
}

const configS1 = ConfiguracionSingleton.crear('http://api.prod.com');
const configS2 = ConfiguracionSingleton.crear('http://api.dev.com');
const configS3 = ConfiguracionSingleton.crear('http://api.test.com');

console.log('  Solución: SIEMPRE la misma instancia con el mismo valor');
console.log(`  configS1: ${configS1.getURL()}`);
console.log(`  configS2: ${configS2.getURL()}`);
console.log(`  configS3: ${configS3.getURL()}`);
console.log(`  ¿Son la misma? ${configS1 === configS2} ✅`);
console.log('  ✅ Consistencia: toda la app usa la misma configuración');

// ============================================================================
// RESUMEN Y BUENAS PRÁCTICAS
// ============================================================================

console.log('\n\n' + '='.repeat(70));
console.log('📚 RESUMEN DEL PATRÓN SINGLETON');
console.log('='.repeat(70));

console.log(`
┌─────────────────────────────────────────────────────────────────┐
│ 🎯 CARACTERÍSTICAS CLAVE                                         │
├─────────────────────────────────────────────────────────────────┤
│ 1. Constructor PRIVADO                                          │
│    → Impide crear instancias con "new"                          │
│                                                                 │
│ 2. Variable estática PRIVADA                                    │
│    → Almacena la única instancia de la clase                    │
│                                                                 │
│ 3. Método estático público (getInstance/obtenerInstancia)       │
│    → Punto de acceso global a la instancia                      │
│    → Crea la instancia la PRIMERA vez                           │
│    → Devuelve la instancia existente las siguientes veces       │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│ ✅ CUÁNDO USAR SINGLETON                                         │
├─────────────────────────────────────────────────────────────────┤
│ • Configuración de la aplicación                                │
│ • Sistema de logs/logging                                       │
│ • Conexión a base de datos                                      │
│ • Sistema de caché                                              │
│ • Gestor de sesión de usuario                                   │
│ • Pool de conexiones                                            │
│ • Registro de eventos/analytics                                 │
│ • Gestor de estado global                                       │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│ ⚠️  CUÁNDO NO USAR SINGLETON                                     │
├─────────────────────────────────────────────────────────────────┤
│ • Cuando necesitas múltiples instancias independientes          │
│ • Objetos que representan datos diferentes (Usuario, Producto)  │
│ • Cuando complica el testing (difícil de mockear)               │
│ • Si no hay necesidad real de una única instancia               │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│ 💡 VENTAJAS                                                      │
├─────────────────────────────────────────────────────────────────┤
│ ✅ Control de acceso a recursos compartidos                      │
│ ✅ Reduce uso de memoria (solo una instancia)                    │
│ ✅ Punto de acceso global                                        │
│ ✅ Inicialización lazy (se crea cuando se necesita)             │
│ ✅ Garantiza consistencia en toda la aplicación                  │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│ ⚠️  DESVENTAJAS                                                  │
├─────────────────────────────────────────────────────────────────┤
│ ❌ Puede ser difícil de testear                                  │
│ ❌ Introduce acoplamiento global                                 │
│ ❌ Viola el principio de responsabilidad única                   │
│ ❌ Puede ocultar dependencias                                    │
└─────────────────────────────────────────────────────────────────┘

🎓 LECCIÓN CLAVE:
   El patrón Singleton es como tener UN SOLO gerente de banco.
   
   ❌ Sin Singleton: Cada empleado tiene su propio "gerente" (caos)
   ✅ Con Singleton: Todos reportan al MISMO gerente (orden)
   
   Resultado: Todos tienen acceso a la misma información y decisiones
              consistentes en toda la organización.

💻 ESTRUCTURA BÁSICA:

   class MiSingleton {
     private static instancia: MiSingleton;
     
     private constructor() {
       // Inicialización
     }
     
     static obtenerInstancia(): MiSingleton {
       if (!MiSingleton.instancia) {
         MiSingleton.instancia = new MiSingleton();
       }
       return MiSingleton.instancia;
     }
   }
   
   // Uso
   const obj1 = MiSingleton.obtenerInstancia();
   const obj2 = MiSingleton.obtenerInstancia();
   console.log(obj1 === obj2); // true ✅
`);