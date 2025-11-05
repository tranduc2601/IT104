"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Shape {
    constructor(name) {
        this.getName = () => this.name;
        this.name = name;
    }
}
class Rectangle extends Shape {
    constructor(name, width, height) {
        super(name);
        this.getSize = () => {
            console.log(`${this.getName()}: chieu rong:${this.width},chieu dai:${this.height}`);
        };
        this.width = width;
        this.height = height;
    }
}
const rect = new Rectangle("Hinh chu nhat", 5, 10);
console.log("Ten hinh:", rect.getName());
rect.getSize();
//# sourceMappingURL=index.js.map