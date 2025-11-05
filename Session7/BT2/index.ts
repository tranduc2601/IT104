export{};
class Vehicle{
    protected name:string;
    protected speed:number;
    protected id: number;

    constructor(name:string,speed:number,id:number){
        this.name=name;
        this.speed=speed;
        this.id=id;
    }
    slowDown=():void=>{
        if(this.speed>0){
            this.speed-=1;
        }
    };
    speedUp=():void =>{
        this.speed+=1;
    };
    showSpeed=():void=>{
        console.log(`Toc do hien tai cua ${this.name}: ${this.speed} km/h`);
    };
}
    class Bicycle extends Vehicle{
        private gear:number;
        constructor(name:string,speed:number,id:number,gear:number){
            super(name,speed,id);
            this.gear=gear;
        }
        showInfo=():void=>{
            console.log(`Xe dap: Ten:${this.name}, Toc do: ${this.speed} km/h, ID: ${this.id}, Gear: ${this.gear}`);
        };
    }
    const bike =new Bicycle("Xe dap the thao",15,100,7)
    bike.showSpeed();
    bike.speedUp();
    bike.showSpeed();
    bike.slowDown();
    bike.showSpeed();
    bike.showInfo();
