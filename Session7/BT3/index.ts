export {};
abstract class Animal{
  public name: string;
  constructor(name:string){
    this.name=name;
  }
  abstract makeNoise():void;
  printName=():void=>{
    console.log(`Ten dong vat: ${this.name}`);
  }
}
class Cat extends Animal{
  constructor(name:string){
    super(name);
  }
  makeNoise=():void=> {
    console.log(`Meow Meow`);
  }
}

class Dog extends Animal{
  constructor(name:string){
    super(name);
  }
  makeNoise=(): void=> {
    console.log("Woof Woof");
  }
}
const main =():void=>{
  const cat: Animal=new Cat ("British Shorthair");
  const dog: Animal=new Dog ("Pitpull");

  cat.printName();
  cat.makeNoise();
  dog.printName();
  dog.makeNoise();
}
main();