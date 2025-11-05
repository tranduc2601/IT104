const mergeSortedArrays = (arr1, arr2) => {
  const merged = [...arr1, ...arr2];
  merged.sort((a, b) => a - b);
  return merged;
};
console.log(mergeSortedArrays([1, 2, 3, 5], [4, 6, 7, 8]));
console.log(mergeSortedArrays([2, 5, 10], [1, 3, 7, 9]));
