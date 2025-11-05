"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function findElement(arr, value) {
    for (let item of arr) {
        if (item === value) {
            return item;
        }
    }
    return undefined;
}
console.log(findElement([1, 2, 3, 4, 5], 3));
console.log(findElement(["a", "b", "c"], "b"));
console.log(findElement(["a", "b", "c"], "z"));
//# sourceMappingURL=index.js.map