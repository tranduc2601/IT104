export{};
class Employee {
    public name: string;
    protected company: string;
    private phone: string;

    constructor(name:string, company:string, phone: string){
        this.name=name;
        this.company=company;
        this.phone=phone;
    }
    printInfo():void{
        console.log(`Name: ${this.name}`);
        console.log(`Company: ${this.company}`);
        console.log(`Phone: ${this.phone}`);
    }
}
class Manager extends Employee{
    private teamSize:number;
    constructor(name: string,company:string,phone:string,teamSize:number){
        super(name,company,phone);
        this.teamSize=teamSize;
    }
    printInfo=():void=>{
        super.printInfo();
        console.log(`Team size: ${this.teamSize}`);
    }
}
const emp =new Employee("Nguyen Van A", "Rikkei Academy","0123456789");
emp.printInfo();
console.log("=========================");
const manager =new Manager("Tran Thi A","Rikkei Academy","0321654987",9);
manager.printInfo();