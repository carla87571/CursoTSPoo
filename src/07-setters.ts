/*
¿Por qué usar getters/setters con propiedades privadas?
Propiedades públicas:

Se pueden leer y modificar directamente
No hay validación ni control
Cualquier código puede asignar valores incorrectos

class MyDate {  public month: number;  // Pública    constructor(month: number) {    this.month = month;  }}const date = new MyDate(7);date.month = 999;  // ❌ Nadie lo valida, acepta cualquier valor

Propiedades privadas + getter/setter:

La propiedad interna (_month) está protegida
El setter valida los datos antes de asignarlos
Controlas exactamente qué valores se permiten

Resumen:
Los getters/setters se usan con propiedades privadas para agregar
validación y control. Si usas propiedades públicas, no hay forma 
de validar los datos antes de 
asignarlos, lo que puede causar errores en tu aplicación

*/



export class MyDate {

  constructor(
    public year: number = 1993,
    private _month: number = 7,
    private _day: number = 9
  ) {}

  printFormat(): string {
    const day = this.addPadding(this._day);
    const month = this.addPadding(this._month);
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
      this._month += amount;
    }
    if (type === 'years') {
      this.year += amount;
    }
  }

  get day() {
    // code
    return this._day;
  }

  get isLeapYear(): boolean {
    if (this.year % 400 === 0) return true;
    if (this.year % 100 === 0) return false;
    return this.year % 4 === 0;
  }

  get month() {
    return this._month;
  }

  set month(newValue: number) {
    if (newValue >= 1 && newValue <= 12) {
      this._month = newValue;
    } else {
      throw new Error('month out of range');
    }
  }
}

const myDate = new MyDate(1993, 7, 10);
console.log(myDate.printFormat());
myDate.month = 4;
console.log('run', myDate.month);
myDate.month = 78;
console.log('esto no debe aparecer', myDate.month);