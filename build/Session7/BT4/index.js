"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Person {
    constructor(name) {
        this.name = name;
    }
}
class Student extends Person {
    constructor(name, id) {
        super(name);
        this.id = id;
    }
    displayInfo() {
        console.log(`Student Info\nID: ${this.id}\nName: ${this.name}`);
    }
}
class Teacher extends Person {
    constructor(name, subject) {
        super(name);
        this.subject = subject;
    }
    displayInfo() {
        console.log(`Teacher Info\nName: ${this.name}\nSubject: ${this.subject}`);
    }
}
const student = new Student("Nguyen Van Cha", 1001);
const teacher = new Teacher("Nguyen Thi Me", "Mathematic");
student.displayInfo();
teacher.displayInfo();
//# sourceMappingURL=index.js.map