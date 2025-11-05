"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let studenst = ["Hải", "Đức", "Phụng", "Thảo", "Hà"];
const printStudent = (arr) => {
    console.log("Danh sach sinh vien: ");
    arr.forEach((name, index) => {
        console.log(`${index + 1}. ${name}`);
    });
};
printStudent(studenst);
//# sourceMappingURL=index.js.map