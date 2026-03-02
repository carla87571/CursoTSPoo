const date = new Date();
date.getDate();
date.getTime();
date.toISOString();

const date2 = new Date(1993, 1, 12); // 0 es Enero, 1 es Febrero, 2 es Marzo, etc.
date2.getDate();
date2.getTime();
date2.toISOString();

console.log(date);
console.log(date2);

class MyDate {
    year: number;
    month: number;
    day: number;

    constructor(year: number, month: number, day: number) {
        this.year = year;
        this.month = month;
        this.day = day;
    }
}

const myDate = new MyDate(2021, 3, 13);
console.log(myDate);