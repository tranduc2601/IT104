export{};
function findElement<T>(arr: T[], value: T): T | undefined {
    for (let item of arr) {
        if (item === value) {
            return item;
        }
    }
    return undefined;
}

console.log(findElement<number>([1, 2, 3, 4, 5], 3)); 
console.log(findElement<string>(["a", "b", "c"], "b")); 
console.log(findElement<string>(["a", "b", "c"], "z"));
