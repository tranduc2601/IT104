const typeConsole =(type ="log")=>{
    if(type==="warn"){
        console.warn(`Day la type: ${type}`);
    }else if (type==="error"){
        console.error(`Day la type: ${type}`);
    }else{
        console.log(`Day la type: ${type}`);
    }
};

typeConsole("log");
typeConsole("warn");
typeConsole("error");
typeConsole();//defult