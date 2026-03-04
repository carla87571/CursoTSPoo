export class MyDate {

    // En el constructor, podemos usar un atajo para declarar y asignar las propiedades de la clase
    // Al usar public o private en los parámetros del constructor, TypeScript automáticamente crea las propiedades correspondientes y les asigna los valores pasados al constructor
  constructor(
    public year: number = 1993,
    public month: number = 7,
    private day: number = 9
  ) {}

  printFormat(): string {
    const day = this.addPadding(this.day);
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

//Creamos una instancia de MyDate sin pasar ningún argumento, gracias a los valores por defecto en el constructor   
const myDate2 = new MyDate();
console.log('() =>',myDate2.printFormat()); // Debería mostrar la fecha por defecto "09/07/1993"

// Podemos crear instancias de MyDate con diferentes combinaciones de argumentos, gracias a los valores por defecto en el constructor
const myDate3 = new MyDate(2022);
console.log('(2022) =>', myDate3.printFormat());

// Si solo queremos pasar el año, pero no el mes ni el día, podemos usar undefined para los parámetros que queremos omitir
const myDate4 = new MyDate(2022, 3);
console.log('(2022, 3) =>', myDate4.printFormat());