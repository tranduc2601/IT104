export{};
function checkBoolean<T extends boolean>(value: T): void {
  if (value) {
    console.log("Xin chào");
  } else {
    console.log("Tạm biệt");
  }
}

let isGreeting: boolean = true;
checkBoolean(isGreeting); 

let isGoodbye: boolean = false;
checkBoolean(isGoodbye);  
