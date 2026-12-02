//Write a function that will return the count of distinct case-insensitive alphabetic characters and numeric digits 
// that occur more than once in the input string. The input string can be assumed to contain only alphabets (
// both uppercase and lowercase) and numeric digits.

function duplicateCount(text){
    const string = text.toLowerCase()
    const elements = new Set()
    const duplicates = new Set()
    for (let char of string){
        if(elements.has(char)){
            duplicates.add(char)
        }else{
            elements.add(char)
        }
    }
    return duplicates.size
  }
  // counting distinct values that duplicate

  console.log(duplicateCount("ABBA"))
  console.log(duplicateCount("abcde"))
  console.log(duplicateCount("aA11"))
  console.log(duplicateCount("Indivisibility"))


