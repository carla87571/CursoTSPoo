export class MyDate {
  year: number;
  month: number;
  private day: number;

  constructor(year: number, month: number, day: number) {
    this.year = year;
    this.month = month;
    this.day = day;
  }

  printFormat(): string {
    const day = this.addPadding(this.day);
    const month = this.addPadding(this.month);
    return `${day}/${month}/${this.year}`;
  }

  /*
  ¿Qué hace private?
Recibe un número (value).
Si el número es menor que 10, le agrega un cero delante (por ejemplo, 7 → "07").
Si es 10 o mayor, lo convierte a string sin modificarlo (por ejemplo, 12 → "12").
¿Por qué es private?
Es un método de uso interno de la clase.
Solo se usa dentro de la clase para dar formato a los números (día y mes).
No debe ser accesible desde fuera de la clase porque no tiene sentido que otros objetos lo usen directamente.
¿Cuál es su función en la clase?
Se utiliza en el método printFormat() para mostrar la fecha con dos dígitos en día y mes, por ejemplo: "07/10/1993" en vez de "7/10/1993".
Ayuda a mantener el formato estándar de fechas.
Resumen:
addPadding es privado porque solo sirve para dar formato interno a los números de la fecha, y no debe ser accesible desde fuera de la clase.
  */

  private addPadding(value: number) {
    if (value < 10) {
      return `0${value}`;
    }
    return `${value}`;
  }

  add(amount: number, type: 'days' | 'months' | 'years') {
    if (type === 'days') {
      this.day += amount;
    }
    if (type === 'months') {
      this.month += amount;
    }
    if (type === 'years') {
      this.year += amount;
    }
  }

  getDay() {
    return this.day;
  }
}

const myDate = new MyDate(1993, 7, 10);
console.log(myDate.printFormat());
console.log(myDate.getDay());



// Ejemplo: Tarjeta de crédito con número enmascarado
class CreditCard {
  private number: string;

  constructor(number: string) {
    this.number = number;
  }

  // Método público para mostrar el número enmascarado
  getMaskedNumber(): string {
    return this.maskNumber(this.number);
  }

  // Método privado para enmascarar el número
  private maskNumber(cardNumber: string): string {
    // Solo muestra los últimos 4 dígitos, el resto como '*'
    return cardNumber.slice(0, -4).replace(/\d/g, '*') + cardNumber.slice(-4);
  }
}

// Uso
const card = new CreditCard('1234567812345678');
console.log(card.getMaskedNumber()); // ************5678

/*
¿Por qué maskNumber es privado?
Solo debe usarse internamente para proteger el número de la tarjeta.
No tiene sentido que otros objetos accedan directamente a este método.
*/



// Ejemplo: Tarjeta virtual con número temporal enmascarado
/*
Aunque el número de tarjeta es generado de forma aleatoria y temporal, igual se recomienda usar private para proteger ese dato dentro de la clase.

Esto evita que otras partes del código accedan directamente al número, manteniendo la seguridad y el encapsulamiento, incluso si el número solo existe por unos minutos.
*/

class VirtualCard {
  private tempNumber: string;

  constructor() {
    this.tempNumber = this.generateRandomNumber();
  }

  // Método público para obtener el número temporal enmascarado
  getMaskedNumber(): string {
    return this.maskNumber(this.tempNumber);
  }

  // Método privado para generar el número aleatorio
  private generateRandomNumber(): string {
    // Simulación: genera un número de 16 dígitos
    return Array.from({ length: 16 }, () => Math.floor(Math.random() * 10)).join('');
  }

  // Método privado para enmascarar el número
  private maskNumber(cardNumber: string): string {
    return cardNumber.slice(0, -4).replace(/\d/g, '*') + cardNumber.slice(-4);
  }
}

// Uso
const vCard = new VirtualCard();
console.log(vCard.getMaskedNumber()); // ************1234 (ejemplo)