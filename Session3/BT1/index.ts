export{};
let userName1: string;
let age: number;
let job: string;

const setUserInfo=(name: string,userAge: number,userJob:string):void =>{
    userName=name;
    age=userAge;
    job=userJob;

    console.log(`Username: ${userName}`);
    console.log(`Age: ${age}`);
    console.log(`Job: ${job}`);
};

setUserInfo("Nguyen Van A",20, "Dev");