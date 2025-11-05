export{};
abstract class Person {
    constructor(public name: string){}
    abstract displayInfo():void;
}

class Student extends Person{
    constructor(name: string,public id:number){
        super(name);
    }
    displayInfo(): void {
        console.log(`Student Info\nID: ${this.id}\nName: ${this.name}`);
    }
}
class Teacher extends Person{
    constructor(name:string, public subject:string){
        super(name);
    }
    displayInfo(): void {
        console.log(`Teacher Info\nName: ${this.name}\nSubject: ${this.subject}`);
    }
}
const student = new Student("Nguyen Van Cha",1001);
const teacher= new Teacher("Nguyen Thi Me", "Mathematic");

student.displayInfo();
teacher.displayInfo();