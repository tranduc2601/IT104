"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Employee {
    constructor(name, company, phone) {
        this.getPhone = () => {
            return this.phone;
        };
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
    setPhone(newPhone) {
        this.phone = newPhone;
    }
    printInfo() {
        console.log(`Ten: ${this.name}`);
        console.log(`Cong ty: ${this.company}`);
        console.log(`SDT: ${this.phone}`);
    }
}
const emp = new Employee("Nguyen Van A", "Rikkei", "0123456789");
console.log("Truy cap public: ", emp.name);
console.log("SDT qua getter:", emp.getPhone());
emp.printInfo();
//# sourceMappingURL=index.js.map