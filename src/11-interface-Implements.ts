/*
📚 Conceptos Clave
1️⃣ extends - Herencia entre interfaces
Se usa cuando una interfaz hereda de otra interfaz
*/
// Interfaz base
interface Vehicle {
    brand: string;
    model: string;
    start(): void;
}

// Interfaz que EXTIENDE otra interfaz
interface Car extends Vehicle {
    numberOfDoors: number;
    openTrunk(): void;
}

// Esta interfaz hereda: brand, model, start() 
// Y añade: numberOfDoors, openTrunk()

/*
2️⃣ implements - Contrato clase-interfaz
Se usa cuando una clase implementa una interfaz:
*/
// La clase IMPLEMENTA la interfaz (cumple el contrato)
class Tesla implements Car {
    constructor(
        public brand: string,
        public model: string,
        public numberOfDoors: number
    ) {}

    start(): void {
        console.log("Tesla starting silently...");
    }

    openTrunk(): void {
        console.log("Opening electric trunk...");
    }
}

/*
🎯 Cuándo usar cada uno
Uso	Palabra            clave	         Contexto
Interfaz → Interfaz	  extends	         Crear interfaces más específicas
Clase → Interfaz	  implements	     Obligar a la clase a cumplir un contrato
Clase → Clase	      extends	         Herencia de clase (POO tradicional)
*/


// ========================================
// INTERFACES CON EXTENDS
// ========================================

// Interfaz base: características básicas de conexión
interface Connectable {
    host: string;
    port: number;
    connect(): void;
    disconnect(): void;
}

// Interfaz que EXTIENDE: añade autenticación
interface AuthenticatedConnection extends Connectable {
    username: string;
    password: string;
    authenticate(): boolean;
}

// Interfaz que EXTIENDE aún más: añade encriptación
interface SecureConnection extends AuthenticatedConnection {
    encryptionType: string;
    enableSSL(): void;
}

// ========================================
// CLASES CON IMPLEMENTS
// ========================================

// Clase simple que implementa la interfaz básica
class SimpleConnection implements Connectable {
    constructor(
        public host: string,
        public port: number
    ) {}

    connect(): void {
        console.log(`Connecting to ${this.host}:${this.port}`);
    }

    disconnect(): void {
        console.log("Disconnected");
    }
}


// Clase que implementa la interfaz con autenticación
class DatabaseConnection implements AuthenticatedConnection {
    constructor(
        public host: string,
        public port: number,
        public username: string,
        public password: string
    ) {}

    // Debe implementar TODOS los métodos (de Connectable + AuthenticatedConnection)
    connect(): void {
        console.log(`Connecting to ${this.host}:${this.port}`);
    }

    disconnect(): void {
        console.log("Disconnected from database");
    }

    authenticate(): boolean {
        console.log(`Authenticating as ${this.username}...`);
        return true;
    }
}

// Clase que implementa la interfaz más completa
class SecureDatabaseConnection implements SecureConnection {
    constructor(
        public host: string,
        public port: number,
        public username: string,
        public password: string,
        public encryptionType: string
    ) {}

    // Debe implementar TODO (Connectable + AuthenticatedConnection + SecureConnection)
    connect(): void {
        this.enableSSL();
        console.log(`Secure connection to ${this.host}:${this.port}`);
    }

    disconnect(): void {
        console.log("Secure disconnection");
    }

    authenticate(): boolean {
        console.log(`Secure authentication for ${this.username}`);
        return true;
    }

    enableSSL(): void {
        console.log(`SSL enabled with ${this.encryptionType}`);
    }
}


/*
🔥 Múltiples interfaces con implements
Una clase puede implementar múltiples interfaces (esto es muy útil):
*/
interface Printable {
    print(): void;
}

interface Saveable {
    save(): void;
}

interface Deletable {
    delete(): void;
}

// Clase que implementa TRES interfaces a la vez
class Document implements Printable, Saveable, Deletable {
    constructor(public content: string) {}

    print(): void {
        console.log(`Printing: ${this.content}`);
    }

    save(): void {
        console.log(`Saving document...`);
    }

    delete(): void {
        console.log(`Deleting document...`);
    }
}

/*
🎓 Regla Nemotécnica
Interface extends Interface = "Soy una versión más completa de ti"
Class implements Interface = "Prometo cumplir este contrato"
Class extends Class = "Heredo tu comportamiento"
*/