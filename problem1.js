// input = hello
// output= olleh

function reverseString(rever) {
  let reversed = '';

  for (let i = rever.length - 1; i >= 0; i--) {
    reversed = reversed + rever[i];
  }

  return reversed;
}

console.log(reverseString('hello')); 
