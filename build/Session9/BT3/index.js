"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mergeObjects = (obj1, obj2) => {
    return { ...obj1, ...obj2 };
};
const person = { name: "Alice" };
const job = { role: "Developer" };
const result = mergeObjects(person, job);
console.log(result);
//# sourceMappingURL=index.js.map