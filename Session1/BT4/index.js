const checkParity=(num)=>{
    if(typeof num!=="number"){
        console.log('${num} is not a number');
        return;
    }
    if(num%2===0){
        console.log('${num} is an even number');
    }else{
        console.log('${num} is odd');
    }
};

checkParity("a");
checkParity(10);
checkParity(7);