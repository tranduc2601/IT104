export{};
const toNum =(value:string |number):number => {
  return typeof value ==="number"? value : parseFloat(value);
};
const add=(a:string | number,b:string|number):number=>{
  return toNum(a)+toNum(b);
};
const sub =( a:string|number,b:string|number):number=> {
  return toNum(a)-toNum(b);
};
const mul=(a:string|number,b:string|number):number=>{
  return toNum(a)*toNum(b);
};
const div=(a:string |number,b:string |number): number=> {
  const x=toNum(a);
  const y=toNum(b);
  if(y===0){
    console.log("Loi: chia khong duoc cho 0");
    return NaN;
  }
  return x/y;
};
console.log(add("10",5));
console.log(sub(20,"8"));
console.log(mul("3","7"));
console.log(div(100,"25"));