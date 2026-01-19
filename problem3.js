function isPalindrome(str) {
  let reversed = '';

  //  Reverse the string
  for (let i = str.length - 1; i >= 0; i--) {
    reversed = reversed + str[i];
  }

  //  Compare original and reversed
  if (str === reversed) {
    return true;
  } else {
    return false;
  }
}

// Testing
console.log(isPalindrome('madam')); 
console.log(isPalindrome('hello'));
