"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Vehicle {
    constructor() {
        this.speedUp = () => {
            this.speed += 10;
            console.log(`Tang toc: ${this.speed} km/h`);
        };
        this.slowDown = () => {
            if (this.speed > 0) {
                this.speed -= 10;
            }
            console.log(`Giam toc: ${this.speed} km/h`);
        };
        this.stop = () => {
            this.speed = 0;
            console.log(`Dung xe, toc do: ${this.speed} km/h`);
        };
        this.speed = 0;
    }
}
const myCar = new Vehicle();
myCar.speedUp();
myCar.speedUp();
myCar.slowDown();
myCar.stop();
//# sourceMappingURL=index.js.map