let numbers = [1, 2, 2, 3, 4, 4];

let uniqueNumbers = numbers.filter((value, index) => numbers.indexOf(value) === index);

console.log(uniqueNumbers);

