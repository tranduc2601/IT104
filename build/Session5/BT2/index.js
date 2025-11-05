"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Student {
    constructor(id, age, email) {
        this.id = id;
        this.age = age;
        this.email = email;
    }
    displayInfo() {
        console.log(`ID: ${this.id}, Age: ${this.age}, Email: ${this.email}`);
    }
}
let students = [];
let s1 = new Student(1, 20, "sv1@gmail.com");
let s2 = new Student(2, 19, "sv2@gmail.com");
let s3 = new Student(3, 19, "sv3@gmail.com");
students.push(s1, s2, s3);
students.forEach(student => {
    student.displayInfo();
});
//# sourceMappingURL=index.js.map