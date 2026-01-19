let text = 'hello world';
let words = text.split(' '); 
let capitalizedWords = [];

for (let i = 0; i < words.length; i++) {
  let word = words[i];
  let capitalizedWord = word[0].toUpperCase() + word.slice(1);
  capitalizedWords.push(capitalizedWord);
}

let result = capitalizedWords.join(' '); 

