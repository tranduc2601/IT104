export{};
interface Person {
    name: string;
    age: number;
}

interface Employee{
    employeeId: string;
    department: string;
}
type StaffMember= Person & Employee;
const printStaffInfo= ( staff: StaffMember):void =>{
    console.log(`Nhan vien: ${staff.name}(${staff.age} tuoi), Ma nhan vien: ${staff.employeeId} - Phong: ${staff.department}`);
};

const staff: StaffMember ={
    name: "Tran Minh Duc",
    age: 19,
    employeeId: "DEV001",
    department: "Developer",
};
printStaffInfo(staff);