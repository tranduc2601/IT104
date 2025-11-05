export{};
class Vehicle {
    name: string;
    year:number;
    company:string
    constructor(name:string, year:number,company:string){
        this.name=name;
        this.year=year;
        this.company=company;
    }
    printInfo():void{
        console.log(`Ten xe: ${this.name},Nam san xuat: ${this.year}, Hang: ${this.company}`);
    }
}
const vehicle1=new Vehicle("Huracan",2014,"Lamborghini");
const vehicle2=new Vehicle("H2R",2014,"Kawasaki");

vehicle1.printInfo();
vehicle2.printInfo();