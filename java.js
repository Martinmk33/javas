 1. Find the Smallest and Biggest Numbers 
 function minMax(arr) { return [Math.min(...arr), Math.max(...arr)]; }

// 2. Sum of Cubes function sumOfCubes(nums)
 { return nums.reduce((acc, n) => acc + n**3, 0); }

// 3. Filter out Strings from an Array 
function filterArray(arr) { return arr.filter(x => typeof x === "number"); }

// 4. Is the Number Symmetrical? 
function isSymmetrical(num) { let str = num.toString(); return str === str.split("").reverse().join(""); }

// 5. Special Arrays 
function isSpecialArray(arr) { return arr.every((x, i) => x % 2 === i % 2); }

// 6. Convert Key, Values in an Object to Array
 function toArray(obj) { return Object.entries(obj); }

// 7. Array of Multiples
 function arrayOfMultiples(num, length) { return Array.from({length}, (_, i) => num * (i + 1)); }

// 8. 25-Mile Marathon 
function marathonDistance(arr) { return arr.reduce((acc, x) => acc + Math.abs(x), 0) === 25; }