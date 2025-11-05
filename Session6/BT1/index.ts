export{};
abstract class Shape{
    protected name: string;
    constructor(name: string){
        this.name=name;
    }
    getName=(): string => this.name;
    abstract getSize(): void;
}
class Rectangle extends Shape {
    private width:number;
    private height:number;

    constructor(name: string, width: number,height: number){
        super(name);
        this.width=width;
        this.height=height;
    }
    getSize=():void=> {
        console.log(`${this.getName()}: chieu rong:${this.width},chieu dai:${this.height}`);
    };
}
const rect = new Rectangle("Hinh chu nhat", 5,10);
console.log("Ten hinh:", rect.getName());
rect.getSize();