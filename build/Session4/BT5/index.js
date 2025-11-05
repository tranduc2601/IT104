"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const printStaffInfo = (staff) => {
    console.log(`Nhan vien: ${staff.name}(${staff.age} tuoi), Ma nhan vien: ${staff.employeeId} - Phong: ${staff.department}`);
};
const staff = {
    name: "Tran Minh Duc",
    age: 19,
    employeeId: "DEV001",
    department: "Developer",
};
printStaffInfo(staff);
//# sourceMappingURL=index.js.map