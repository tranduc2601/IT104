"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Vehicle {
    constructor(id, name, year, company) {
        this.getInfo = () => `ID: ${this.id}, Name: ${this.name}, Year: ${this.year},Company: ${this.company}`;
        this.getCompany = () => this.company;
        this.setCompany = (newCompany) => {
            this.company = newCompany;
        };
        this.id = id;
        this.name = name;
        this.year = year;
        this.company = company;
    }
}
const v1 = new Vehicle(1, "Honda AirBlade", 2025, "Honda");
console.log(v1.name);
console.log(v1.getInfo());
v1.setCompany("Honda");
console.log(v1.getCompany());
//# sourceMappingURL=index.js.map