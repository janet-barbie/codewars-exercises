//given a string, replace every letter with its position in the alphabet.
//If anything in the text isn't a letter, ignore it and don't return it.

function alphabetPosition(text) {
    const lower = text.toLowerCase().split('')
    console.log(lower)
    let positions = []
    for(let char of lower){
       // console.log(char)
        let code = char.charCodeAt(0)
        //console.log(code)
        if(code>= 97 && code <= 122){
            let newCode = code - 96
            positions.push(newCode)
            
        }
     

    }
    return positions.join(" ")
}

//Input = "The sunset sets at twelve o' clock."
//Output = "20 8 5 19 21 14 19 5 20 19 5 20 19 1 20 20 23 5 12 22 5 15 3 12 15 3 11"

console.log(alphabetPosition('Text'))
