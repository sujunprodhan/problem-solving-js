let word = 'programming';
let vowels = 'aeiou';
let vowelCount = 0;

for (let i = 0; i < word.length; i++) {
  if (vowels.includes(word[i])) {
    vowelCount++;
  }
}

console.log(vowelCount); // 3
