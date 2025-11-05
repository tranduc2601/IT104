"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Student {
    constructor(id, name) {
        this.getId = () => this.id;
        this.getName = () => this.name;
        this.setName = (newName) => this.name = newName;
        this.id = id;
        this.name = name;
    }
}
let allStudents = [];
const addToAllStudents = (student) => {
    allStudents.push(student);
};
class Classroom {
    constructor() {
        this.showStudents = () => {
            console.log("Danh sach hoc sinh:");
            this.students.forEach(st => {
                console.log(`ID: ${st.getId()}-Name: ${st.getName()}`);
            });
        };
        this.addStudent = (student) => {
            this.students.push(student);
        };
        this.filterStudent = (id) => {
            return this.students.find(st => st.getId() === id);
        };
        this.addStudentInClass = (id) => {
            const index = allStudents.findIndex(st => st.getId() === id);
            if (index !== -1) {
                this.students.push(allStudents[index]);
                allStudents.splice(index, 1);
            }
        };
        this.removeStudent = (id) => {
            const index = this.students.findIndex(st => st.getId() === id);
            if (index !== -1) {
                const removed = this.students.splice(index, 1)[0];
                allStudents.push(removed);
                console.log(`Da xoa hoc sinh co id ${id} khoi lop`);
            }
            else {
                console.log(`Khong tim thay hoc sinh voi id=${id} trong lop`);
            }
        };
        this.editStudent = (id, newName) => {
            const student = this.students.find(st => st.getId() === id);
            if (student) {
                student.setName(newName);
                console.log(`Da doi ten hoc sinh co ID${id} thanh "${newName}"`);
            }
            else {
                console.log(`Khong tim thay hoc sinh co ID ${id} de sua`);
            }
        };
        this.students = [];
    }
}
for (let i = 1; i <= 6; i++) {
    addToAllStudents(new Student(i, `Student ${i}`));
}
let classA = new Classroom();
let classB = new Classroom();
classA.addStudentInClass(1);
classA.addStudentInClass(2);
classA.addStudentInClass(3);
classB.addStudentInClass(4);
classB.addStudentInClass(5);
classB.addStudentInClass(6);
console.log("=====Class A=====");
classA.showStudents();
console.log("=====Class B=====");
classB.showStudents();
classA.editStudent(2, "Nguyen Van B");
classB.removeStudent(5);
console.log("\nDanh sach sau khi chinh sua:");
console.log("=====Class A=====");
classA.showStudents();
console.log("=====Class B=====");
classB.showStudents();
console.log("===All Students Left ");
console.log(allStudents.map(s => `${s.getId()}-${s.getName()}`));
//# sourceMappingURL=index.js.map