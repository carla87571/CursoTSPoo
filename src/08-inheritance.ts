export class Animal {
    //constructor
  constructor(public name: string) {}

  //Methods de movimiento
  move() {
    console.log('Moving along!');
  }
  //Method de saludo
  greeting() {
    return `Hello, I'm ${this.name}`;
  }
}

// Clase Dog que hereda de Animal
export class Dog extends Animal {

  constructor(
    name: string,
    public owner: string
  ) {
    super(name);
  }

  //Método de ladrido y argumento de cantidad de ladridos
  woof(times: number): void {
    for (let index = 0; index < times; index++) {
      console.log('woof!');
    }
  }
}

// Creación de instancias
const fifi = new Animal('fifi');
fifi.move();
console.log(fifi.name);
console.log(fifi.greeting());

// Creación de instancia de Dog
const cheis = new Dog('cheis', 'nico');
cheis.move();
console.log(cheis.greeting());
cheis.woof(5);
console.log(cheis.owner);