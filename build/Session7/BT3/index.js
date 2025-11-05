"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Animal {
    constructor(name) {
        this.printName = () => {
            console.log(`Ten dong vat: ${this.name}`);
        };
        this.name = name;
    }
}
class Cat extends Animal {
    constructor(name) {
        super(name);
        this.makeNoise = () => {
            console.log(`Meow Meow`);
        };
    }
}
class Dog extends Animal {
    constructor(name) {
        super(name);
        this.makeNoise = () => {
            console.log("Woof Woof");
        };
    }
}
const main = () => {
    const cat = new Cat("British Shorthair");
    const dog = new Dog("Pitpull");
    cat.printName();
    cat.makeNoise();
    dog.printName();
    dog.makeNoise();
};
main();
//# sourceMappingURL=index.js.map