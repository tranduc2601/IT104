"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let firstName = "john";
let lastName = "doe";
function capitalize(word) {
    if (!word)
        return "";
    return word.charAt(0).toUpperCase() + word.slice(1);
}
firstName = capitalize(firstName);
lastName = capitalize(lastName);
const fullName = `${firstName} ${lastName}`;
console.log("Full name: ", fullName);
//# sourceMappingURL=index.js.map