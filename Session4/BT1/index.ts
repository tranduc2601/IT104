export{};
let  studenst: string[] =["Hải","Đức","Phụng", "Thảo","Hà"];
const printStudent=(arr:string[]):void => {
    console.log("Danh sach sinh vien: ");
    arr.forEach((name,index)=>{
        console.log(`${index+1}. ${name}`);
    });
    
};

printStudent(studenst);