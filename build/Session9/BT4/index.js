"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const withDefault = (value) => {
    return value !== undefined ? value : "default";
};
console.log(withDefault());
console.log(withDefault(42));
console.log(withDefault(true));
console.log(withDefault("Rikkei"));
//# sourceMappingURL=index.js.map