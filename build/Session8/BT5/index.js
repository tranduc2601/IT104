"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function findFirstDivisibleByTwo(arr) {
    for (let item of arr) {
        if (item % 2 === 0) {
            return item;
        }
    }
    return undefined;
}
console.log(findFirstDivisibleByTwo([1, 3, 5, 7]));
console.log(findFirstDivisibleByTwo([1, 3, 4, 7]));
console.log(findFirstDivisibleByTwo([2, 5, 9, 11]));
//# sourceMappingURL=index.js.map