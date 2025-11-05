export{};
let firstName: string ="john";
let lastName: string = "doe";

function capitalize(word:string ):string {
    if(!word) return "";
    return word.charAt(0).toUpperCase()+word.slice(1);
}

firstName=capitalize(firstName);
lastName=capitalize(lastName);
const fullName:string =`${firstName} ${lastName}`;
console.log("Full name: ",fullName); 