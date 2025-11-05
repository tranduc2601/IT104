export{};
class Student {
    private id: number;
    private name: string;

    constructor(id: number, name: string){
        this.id=id;
        this.name=name;
    }
    getId=()=>this.id;
    getName=()=>this.name;
    setName=(newName:string)=> this.name= newName;
}
let allStudents: Student[]=[];
const addToAllStudents=(student: Student)=>{
    allStudents.push(student);
};

class Classroom{
    students: Student[];
    constructor(){
        this.students=[];
    }
    showStudents=()=>{
        console.log("Danh sach hoc sinh:");
        this.students.forEach(st=>{
            console.log(`ID: ${st.getId()}-Name: ${st.getName()}`);
        });
    };
    addStudent=(student: Student)=>{
        this.students.push(student);
    };
    filterStudent=(id:number)=>{
        return this.students.find(st=>st.getId()===id);
    };
    addStudentInClass=(id:number)=>{
        const index=allStudents.findIndex(st=>st.getId()===id);
        if(index!==-1){
            this.students.push(allStudents[index]);
            allStudents.splice(index,1);
        }
    };
    removeStudent =(id:number):void=>{
      const index =this.students.findIndex(st=>st.getId()===id);
      if(index!==-1){
        const removed =this.students.splice(index,1)[0];
        allStudents.push(removed);
        console.log(`Da xoa hoc sinh co id ${id} khoi lop`);
      }else{
        console.log(`Khong tim thay hoc sinh voi id=${id} trong lop`);
      }
    };
    editStudent=(id:number,newName:string):void=>{
      const student=this.students.find(st=>st.getId()===id);
      if(student){
        student.setName(newName);
        console.log(`Da doi ten hoc sinh co ID${id} thanh "${newName}"`);
      }else{
        console.log(`Khong tim thay hoc sinh co ID ${id} de sua`);
      }
    };

}

for (let i=1;i<=6;i++){
    addToAllStudents(new Student(i,`Student ${i}`));
}

let classA=new Classroom();
let classB=new Classroom();

classA.addStudentInClass(1);
classA.addStudentInClass(2);
classA.addStudentInClass(3);


classB.addStudentInClass(4);
classB.addStudentInClass(5);
classB.addStudentInClass(6);


console.log("=====Class A=====");
classA.showStudents();

console.log("=====Class B=====");
classB.showStudents();


classA.editStudent(2,"Nguyen Van B");

classB.removeStudent(5);

console.log("\nDanh sach sau khi chinh sua:");
console.log("=====Class A=====");
classA.showStudents();
console.log("=====Class B=====");
classB.showStudents();



console.log("===All Students Left ");
console.log(allStudents.map(s=>`${s.getId()}-${s.getName()}`));