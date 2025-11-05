export{};
class Vehicle{
    public name: string;
    protected year: number;
    private company:string;
    readonly id: number;

    constructor(id:number,name:string,year:number,company:string){
        this.id=id;
        this.name=name;
        this.year=year;
        this.company=company;
    }
    getInfo=():string => `ID: ${this.id}, Name: ${this.name}, Year: ${this.year},Company: ${this.company}`
    getCompany=():string => this.company;
    setCompany=(newCompany: string):void=>{
        this.company=newCompany;
    };
}
const v1=new Vehicle(1,"Honda AirBlade",2025, "Honda");
console.log(v1.name);
console.log(v1.getInfo());
v1.setCompany("Honda");
console.log(v1.getCompany());