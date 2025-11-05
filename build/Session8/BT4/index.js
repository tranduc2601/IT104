"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function mergeObjects(obj1, obj2) {
    return { ...obj1, ...obj2 };
}
const person = { name: "Alice", age: 25 };
const job = { title: "Developer", salary: 1500 };
const merged = mergeObjects(person, job);
console.log(merged);
//# sourceMappingURL=index.js.map