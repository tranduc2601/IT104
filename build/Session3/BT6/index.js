"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let num1 = 10;
let num2 = 5;
let num3 = 0;
let num4 = "10";
let num5 = true;
num3 = num1 + num2;
console.log(`${num1}+${num2}=${num3}`);
num3 = num1 - num2;
console.log(`${num1}-${num2}=${num3}`);
num3 = num1 * num2;
console.log(`${num1}*${num2}=${num3}`);
num3 = num1 / num2;
console.log(`${num1}/${num2}=${num3}`);
let result1 = num4 + num5;
console.log(`num4("${num4}")+num5(${num5})=${result1}`);
let result2 = num1 + Number(num5);
console.log(`${num1}+${num5}=${result2}`);
let result3 = Number(num4) - Number(num5);
console.log(`${num4}-${num5}=${result3}`);
//khi cong string + boolean +> bl bi ep thanh "true"=> kq la chuoi "10true"
// khi number+boolean => bl true thanh 1, false thanh 0
//khi str dang so tham gia phep cac tinh toan=> auto ep thanh number
//# sourceMappingURL=index.js.map