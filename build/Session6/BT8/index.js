"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const toNum = (value) => {
    return typeof value === "number" ? value : parseFloat(value);
};
const add = (a, b) => {
    return toNum(a) + toNum(b);
};
const sub = (a, b) => {
    return toNum(a) - toNum(b);
};
const mul = (a, b) => {
    return toNum(a) * toNum(b);
};
const div = (a, b) => {
    const x = toNum(a);
    const y = toNum(b);
    if (y === 0) {
        console.log("Loi: chia khong duoc cho 0");
        return NaN;
    }
    return x / y;
};
console.log(add("10", 5));
console.log(sub(20, "8"));
console.log(mul("3", "7"));
console.log(div(100, "25"));
//# sourceMappingURL=index.js.map