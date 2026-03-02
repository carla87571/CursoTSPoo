export class MyDate {
    year: number;
    month: number;
    day: number;

    // constructor es un método especial que se ejecuta al crear una instancia de la clase
    constructor(year: number, month: number, day: number) {
        this.year = year;
        this.month = month;
        this.day = day;
    }

    // printFormat es un método que devuelve la fecha en formato "YYYY/MM/DD"
    printFormat(): string {
        return `${this.year}/${this.month}/${this.day}`;
    }

    // add es un método que recibe una cantidad y un tipo (día, mes o año) 
    // y agrega esa cantidad a la fecha
    add(amount: number, type: 'day' | 'month' | 'year'): void {
        if (type === 'day') {
            this.day += amount;
        } else if (type === 'month') {
            this.month += amount;
        } else if (type === 'year') {
            this.year += amount;
        }
    }
}

// Creamos una instancia de MyDate y llamamos al método printFormat 
// para mostrar la fecha en formato "YYYY/MM/DD"
const myDate = new MyDate(2021, 3, 13);
console.log(myDate.printFormat());

// Llamamos al método add para agregar 2 días a la fecha
myDate.add(2, 'day');
console.log(myDate.printFormat()); // Debería mostrar "2021/3/15"   

myDate.add(1, 'month');
console.log(myDate.printFormat()); // Debería mostrar "2021/4/15"

myDate.add(1, 'year');
console.log(myDate.printFormat()); // Debería mostrar "2022/4/15"






// Ejemplo: Calcular la fecha de vencimiento de un préstamo
class Loan {
    startDate: Date;
    termMonths: number;

    constructor(startDate: Date, termMonths: number) {
        this.startDate = startDate;
        this.termMonths = termMonths;
    }

    // Calcula la fecha de vencimiento sumando meses a la fecha de inicio
    getDueDate(): Date {
        const dueDate = new Date(this.startDate);
        dueDate.setMonth(dueDate.getMonth() + this.termMonths);
        return dueDate;
    }

    // Devuelve la fecha en formato legible
   getDueDateString(): string {
    const dueDate = this.getDueDate();
    if (isNaN(dueDate.getTime())) {
        throw new Error('Fecha inválida');
    }
    const isoString = dueDate.toISOString();
    const datePart = isoString.split('T')[0];
    return datePart ? datePart : '';
}
/*
Qué hace este método?
Obtiene la fecha de vencimiento:
Llama a getDueDate() para calcular la fecha de vencimiento como un objeto Date.

Verifica si la fecha es válida:
Usa isNaN(dueDate.getTime()) para comprobar si la fecha es válida. Si no lo es, lanza un error.

Convierte la fecha a formato ISO:
Usa toISOString() para convertir la fecha a un string con formato estándar: "YYYY-MM-DDTHH:mm:ss.sssZ".

Extrae solo la parte de la fecha:
Usa split('T')[0] para quedarse solo con "YYYY-MM-DD" y descartar la hora.

Devuelve la fecha legible:
Retorna el string con la fecha en formato legible.


¿Por qué necesitas este método?
El método getDueDate() retorna un objeto Date, que no es legible directamente si lo imprimes (console.log(dueDate) muestra algo como "Mon Jun 30 2025 00:00:00 GMT+0000 (UTC)").
Si quieres mostrar la fecha en un formato estándar y fácil de leer (por ejemplo, "2025-06-30"), necesitas convertir el objeto Date a un string con formato.
Por eso se implementa getDueDateString(): para obtener la fecha en un formato claro y útil para mostrar al usuario, guardar en una base de datos, o enviar por una API.
Resumen:
getDueDate() calcula la fecha como objeto,
getDueDateString() la convierte en texto legible.
Esto es una práctica común en aplicaciones reales.

*/
}

// Uso realista
const loan = new Loan(new Date(2024, 5, 30), 12); // 30 de junio de 2024, plazo 12 meses
console.log('Fecha de vencimiento:', loan.getDueDateString()); // "2025-06-30"

/*
Explicación:

Se crea una clase Loan con la fecha de inicio y el plazo en meses.
El método getDueDate() suma los meses correctamente usando el objeto Date.
Así se calcula la fecha de vencimiento de manera precisa, útil en bancos, fintech, etc.
Este enfoque es mucho más robusto y útil en aplicaciones reales que manipulan fechas.
*/
