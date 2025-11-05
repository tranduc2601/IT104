export{};
interface Student{
    name:string;
    age:number;
    email: string;
}

const student: Student={
    name:"Tran Minh Duc",
    age:19,
    email:"2601minhduc@gmail.com"
};
function introduceStudent(s:Student):string{
    return `Ten em la ${s.name}, em ${s.age} tuoi, email cua em la: ${s.email}`;
}

console.log(introduceStudent(student));