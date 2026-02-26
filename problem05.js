//problem-5
function  analyzeText(str) {
     
    //check data type 
    if(typeof str !== 'string'){
        return 'Invalid';
    }
    if(str.trim() === ""){
        return "Invalid";
    }
    let words = str.split(" ");
    
    let longWord = "";
    for(let word of words){
        if(word.length> longWord.length){
            longWord = word;
        }
    }
    let totalCharacter = str.split(" ").join("").length;
    return {
        longwords: longWord,
        token: totalCharacter,
    };
} console.log(analyzeText(12345));


