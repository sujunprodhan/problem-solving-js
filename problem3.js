let str = 'madam';
let reversedStr = '';

for (let i = str.length - 1; i >= 0; i--) {
  reversedStr += str[i];
}

let isPalindrome = str === reversedStr;
console.log(isPalindrome); 
