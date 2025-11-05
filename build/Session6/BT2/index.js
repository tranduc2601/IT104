"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Job {
    constructor(type) {
        this.printType = () => {
            console.log(`Loai cong viec: ${this.type}`);
        };
        this.type = type;
    }
}
class FulltimeJob extends Job {
    constructor() {
        super("Fulltime");
        this.calculateSalary = () => {
            return 10000000;
        };
    }
}
class ParttimeJob extends Job {
    constructor(workingHour) {
        super("Parttime");
        this.calculateSalary = () => {
            return 30000 * this.workingHour;
        };
        this.workingHour = workingHour;
    }
}
const fulltime = new FulltimeJob();
const parttime = new ParttimeJob(80);
fulltime.printType();
console.log(`Luong: ${fulltime.calculateSalary().toLocaleString()} VND`);
parttime.printType();
console.log(`So gio lam: ${parttime.workingHour}`);
console.log(`Luong: ${parttime.calculateSalary().toLocaleString()}VND`);
//# sourceMappingURL=index.js.map