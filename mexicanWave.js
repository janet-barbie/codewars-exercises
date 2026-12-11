// 1.  The input string will always consist of lowercase letters and spaces, but may be empty,
//  in which case you must return an empty array. 
// 2.  If the character in the string is whitespace then pass over it as if it was an empty seat


function wave(str) {
  return str.split("")
    .map((char, i) => {
      return char === " "
        ? null
        : str.slice(0, i) +
          char.toUpperCase() +
          str.slice(i + 1);
    })
    .filter(item => item !== null);
}
