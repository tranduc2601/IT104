"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function partialUpdate(obj, updates) {
    return { ...obj, ...updates };
}
const person1 = { name: 'John', age: 30, job: 'Developer' };
const result1 = partialUpdate(person1, { age: 31 });
console.log(result1);
const person2 = { name: 'Ana', age: 30, job: 'Developer' };
const result2 = partialUpdate(person2, { name: 'Ely', job: 'Designer' });
console.log(result2);
//# sourceMappingURL=index.js.map