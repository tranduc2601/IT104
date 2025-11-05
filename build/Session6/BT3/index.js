"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Animal {
    move() {
        console.log("Animal is moving...");
    }
}
class Dog extends Animal {
    makeSound() {
        console.log("Woof! Woof!");
    }
    ;
}
class Cat extends Animal {
    constructor() {
        super(...arguments);
        this.makeSound = () => {
            console.log("Meow! Meow!");
        };
    }
}
const dog = new Dog();
dog.makeSound();
dog.move();
const cat = new Cat();
cat.makeSound();
cat.move();
//# sourceMappingURL=index.js.map