function analyzeText(str){
    if(typeof str !== 'string'){
        'Invalid';
    }
    if(str.trim() === ""){
       return 'Invalid';
    }
    let words = str.split(" ");
    let longestWord = " ";
    for(let word of words){
        if(word.length>longestWord.length){
            longestWord = word;
        }
    }
    let totalCharacter = str.split(" ").join("").length;

    return{
        longestWord: longestWord,
        token: totalCharacter,
    };

} console.log(analyzeText('I love Programming and JS is fun'));