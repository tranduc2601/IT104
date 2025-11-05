"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let scores = [1.1, 2.2, 3.3, 4.4, 5.5, 6.6, 7.75, 8.8, 9.9, 9.8];
let avg = (arr) => {
    let total = arr.reduce((sum, score) => sum + score, 0);
    return total / arr.length;
};
console.log("Diem trung binh: ", avg(scores).toFixed(2));
//# sourceMappingURL=index.js.map