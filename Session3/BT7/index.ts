export{};
const removeDuplicateChars = (str:string):string=>{
  let result = "";
  for(let i=0;i<str.length;i++){
    if(!result.includes(str[i])){
      result+= str[i];
    }
  }
  return result;

};

console.log(removeDuplicateChars("banana"));
console.log(removeDuplicateChars("hello world"));