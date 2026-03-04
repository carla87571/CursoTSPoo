export class MyDate {

  constructor(
    public year: number = 1993,
    public month: number = 7,
    private _day: number = 9
  ) {}

  printFormat(): string {
    const day = this.addPadding(this._day);
    const month = this.addPadding(this.month);
    return `${day}/${month}/${this.year}`;
  }

  private addPadding(value: number) {
    if (value < 10) {
      return `0${value}`;
    }
    return `${value}`;
  }

  add(amount: number, type: 'days' | 'months' | 'years') {
    if (type === 'days') {
      this._day += amount;
    }
    if (type === 'months') {
      this.month += amount;
    }
    if (type === 'years') {
      this.year += amount;
    }
  }

  get day() {
    // code
    return this._day;
  }

  // Método getter para calcular si el año es bisiesto
  get isLeapYear(): boolean {
    if (this.year % 400 === 0) return true;
    if (this.year % 100 === 0) return false;
    return this.year % 4 === 0;
  }
}

const myDate = new MyDate(1993, 7, 10);
console.log(myDate.printFormat());
// console.log(myDate.getDay());
console.log(myDate.day);
console.log('1993', myDate.isLeapYear);

const myDate2 = new MyDate(2000, 7, 10);
console.log('2000', myDate2.isLeapYear);

const myDate3 = new MyDate(2001, 7, 10);
console.log('2001', myDate3.isLeapYear);

const myDate4 = new MyDate(2004, 7, 10);
console.log('2004', myDate4.isLeapYear);



// Ejemplo: Cuenta bancaria con saldo formateado

class Account {
  private _balance: number;

  constructor(initialBalance: number) {
    this._balance = initialBalance;
  }

  // Getter para mostrar el saldo formateado
  /*
  Saldo formateado significa mostrar el saldo de una cuenta en un 
  formato claro y estándar, normalmente con el símbolo de moneda y dos decimales.
Por ejemplo: $1500.50 en vez de 1500.5 o 1500.500000.

Toma el saldo interno (_balance).
Lo convierte a string con dos decimales usando .toFixed(2).
Le agrega el símbolo $ delante.
Devuelve el saldo listo para mostrar al usuario.

Se convierte en un string porque el saldo formateado incluye el 
símbolo de moneda ($) y debe mostrar siempre dos decimales, como se espera en la interfaz de usuario o en reportes financieros.

Un número (number) no puede tener el símbolo $ ni 
ceros a la derecha si no son necesarios.
Por ejemplo, el número 1500.5 es solo un valor numérico, 
pero el string "$1500.50" es un texto listo para mostrar al usuario,
 con el formato correcto.
  */
  get formattedBalance(): string {
    return `$${this._balance.toFixed(2)}`;
  }

  // Método para depositar dinero
  deposit(amount: number) {
    this._balance += amount;
  }

  // Método para retirar dinero
  withdraw(amount: number) {
    this._balance -= amount;
  }
}

// Uso
const account = new Account(1500.5);
account.deposit(200);
console.log(account.formattedBalance); // $1700.50
account.withdraw(100);
console.log(account.formattedBalance); // $1600.50

/*
¿Por qué usar un getter?
Permite mostrar el saldo siempre formateado, sin exponer el valor interno directamente, y sin tener que llamar a una función cada vez.
Esto mejora la legibilidad y el encapsulamiento en la app financiera.
*/
