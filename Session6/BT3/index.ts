export {};
abstract class Animal{
  abstract makeSound():void;
  move(): void {
    console.log("Animal is moving...");
  }
}
class Dog extends Animal{
  makeSound(): void {
    console.log("Woof! Woof!");
  };
}

class Cat extends Animal{
  makeSound=():void => {
    console.log("Meow! Meow!");
  };
}

const dog: Animal=new Dog();
dog.makeSound();
dog.move();

const cat: Animal=new Cat();
cat.makeSound();
cat.move();