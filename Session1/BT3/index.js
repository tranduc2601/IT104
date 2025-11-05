const students = [
    {id: 1, name:"Tran Van A"},
    {id: 2, name:"Tran Van B"},
    {id: 3, name:"Tran Van C"},    
];

students.forEach(student => {
    console.log('Xin chao ${student.name}! Ma so sinh vien cua ban la: ${student.id}');
});