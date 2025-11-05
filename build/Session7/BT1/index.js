"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Employee {
    constructor(name, company, phone) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
    printInfo() {
        console.log(`Name: ${this.name}`);
        console.log(`Company: ${this.company}`);
        console.log(`Phone: ${this.phone}`);
    }
}
class Manager extends Employee {
    constructor(name, company, phone, teamSize) {
        super(name, company, phone);
        this.printInfo = () => {
            super.printInfo();
            console.log(`Team size: ${this.teamSize}`);
        };
        this.teamSize = teamSize;
    }
}
const emp = new Employee("Nguyen Van A", "Rikkei Academy", "0123456789");
emp.printInfo();
console.log("=========================");
const manager = new Manager("Tran Thi A", "Rikkei Academy", "0321654987", 9);
manager.printInfo();
//# sourceMappingURL=index.js.map