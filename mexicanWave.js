// 1.  The input string will always consist of lowercase letters and spaces, but may be empty,
//  in which case you must return an empty array. 
// 2.  If the character in the string is whitespace then pass over it as if it was an empty seat

function wave(str){
  const word = str.split("")
  console.log(word)
  let newArray = word.map((char,i)=>{
    return word.slice(0, i).join("") +
    char.toUpperCase() +
    word.slice(i + 1).join("");
  })
  return newArray
}

console.log(wave("hello"))