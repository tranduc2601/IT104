export{};
abstract class Job{
    type: string;
    constructor(type:string){
        this.type=type;
    }
    printType=():void=>{
        console.log(`Loai cong viec: ${this.type}`);
    };
    abstract calculateSalary():number;
}
class FulltimeJob extends Job{
    constructor(){
        super("Fulltime");
    }
    calculateSalary=(): number=> {
        return 10_000_000;
    };
}
class ParttimeJob extends Job{
    workingHour: number;
    constructor(workingHour: number){
        super("Parttime");
        this.workingHour=workingHour;
    }
    calculateSalary=(): number =>{
        return 30_000*this.workingHour;
    };
}

const fulltime=new FulltimeJob();
const parttime = new ParttimeJob(80);

fulltime.printType();
console.log(`Luong: ${fulltime.calculateSalary().toLocaleString()} VND`);

parttime.printType();
console.log(`So gio lam: ${parttime.workingHour}`);
console.log(`Luong: ${parttime.calculateSalary().toLocaleString()}VND`);