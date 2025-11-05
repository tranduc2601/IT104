"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Vehicle {
    constructor(name, speed, id) {
        this.slowDown = () => {
            if (this.speed > 0) {
                this.speed -= 1;
            }
        };
        this.speedUp = () => {
            this.speed += 1;
        };
        this.showSpeed = () => {
            console.log(`Toc do hien tai cua ${this.name}: ${this.speed} km/h`);
        };
        this.name = name;
        this.speed = speed;
        this.id = id;
    }
}
class Bicycle extends Vehicle {
    constructor(name, speed, id, gear) {
        super(name, speed, id);
        this.showInfo = () => {
            console.log(`Xe dap: Ten:${this.name}, Toc do: ${this.speed} km/h, ID: ${this.id}, Gear: ${this.gear}`);
        };
        this.gear = gear;
    }
}
const bike = new Bicycle("Xe dap the thao", 15, 100, 7);
bike.showSpeed();
bike.speedUp();
bike.showSpeed();
bike.slowDown();
bike.showSpeed();
bike.showInfo();
//# sourceMappingURL=index.js.map