"use strict";
class Rectangle {
    constructor(width, height) {
        this._width = width;
        this._height = height;
    }
    get width() {
        return this._width;
    }
    set width(value) {
        if (value > 0)
            this._width = value;
        else
            console.log("Chiều rộng phải > 0");
    }
    get height() {
        return this._height;
    }
    set height(value) {
        if (value > 0)
            this._height = value;
        else
            console.log("Chiều dài phải > 0");
    }
    get area() {
        return this._width * this._height;
    }
    get perimeter() {
        return 2 * (this._width + this._height);
    }
}
const rect = new Rectangle(10, 5);
console.log("Chiều rộng:", rect.width);
console.log("Chiều dài:", rect.height);
console.log("Diện tích:", rect.area);
console.log("Chu vi:", rect.perimeter);
rect.width = 20;
rect.height = 15;
console.log("\nSau khi cập nhật:");
console.log("Chiều rộng:", rect.width);
console.log("Chiều dài:", rect.height);
console.log("Diện tích:", rect.area);
console.log("Chu vi:", rect.perimeter);
//# sourceMappingURL=index.js.map