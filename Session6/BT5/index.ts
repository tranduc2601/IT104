export{};
interface ChangeSpeed{
  speedUp:()=> void;
  slowDown:()=> void;
  stop:()=>void;
}
class Vehicle implements ChangeSpeed {
  private speed: number;
  constructor(){
    this.speed=0;
  }
  speedUp=():void=>{
    this.speed+=10;
    console.log(`Tang toc: ${this.speed} km/h`);
  };
  slowDown=():void=>{
    if(this.speed>0){
      this.speed-=10;
    }
    console.log(`Giam toc: ${this.speed} km/h`);
  };
  stop=():void=>{
    this.speed=0;
    console.log(`Dung xe, toc do: ${this.speed} km/h`);
  };
}

const myCar=new Vehicle();
myCar.speedUp();
myCar.speedUp();
myCar.slowDown();
myCar.stop();