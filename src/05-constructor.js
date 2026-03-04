"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MyDate = void 0;
var MyDate = /** @class */ (function () {
    // En el constructor, podemos usar un atajo para declarar y asignar las propiedades de la clase
    // Al usar public o private en los parámetros del constructor, TypeScript automáticamente crea las propiedades correspondientes y les asigna los valores pasados al constructor
    function MyDate(year, month, day) {
        if (year === void 0) { year = 1993; }
        if (month === void 0) { month = 7; }
        if (day === void 0) { day = 9; }
        this.year = year;
        this.month = month;
        this.day = day;
    }
    MyDate.prototype.printFormat = function () {
        var day = this.addPadding(this.day);
        var month = this.addPadding(this.month);
        return "".concat(day, "/").concat(month, "/").concat(this.year);
    };
    MyDate.prototype.addPadding = function (value) {
        if (value < 10) {
            return "0".concat(value);
        }
        return "".concat(value);
    };
    MyDate.prototype.add = function (amount, type) {
        if (type === 'days') {
            this.day += amount;
        }
        if (type === 'months') {
            this.month += amount;
        }
        if (type === 'years') {
            this.year += amount;
        }
    };
    MyDate.prototype.getDay = function () {
        return this.day;
    };
    return MyDate;
}());
exports.MyDate = MyDate;
var myDate = new MyDate(1993, 7, 10);
console.log(myDate.printFormat());
console.log(myDate.getDay());
//Creamos una instancia de MyDate sin pasar ningún argumento, gracias a los valores por defecto en el constructor   
var myDate2 = new MyDate();
console.log('() =>', myDate2.printFormat()); // Debería mostrar la fecha por defecto "09/07/1993"
// Podemos crear instancias de MyDate con diferentes combinaciones de argumentos, gracias a los valores por defecto en el constructor
var myDate3 = new MyDate(2022);
console.log('(2022) =>', myDate3.printFormat());
// Si solo queremos pasar el año, pero no el mes ni el día, podemos usar undefined para los parámetros que queremos omitir
var myDate4 = new MyDate(2022, 3);
console.log('(2022, 3) =>', myDate4.printFormat());
