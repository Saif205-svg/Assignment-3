//problem-03
function finalScore(omr){
    let omrRight = omr.right;
    let omrWrong = omr.wrong;
    let omrSkip = omr.skip;

    //check typeOf
    if( typeof omr !== "object"){
        return 'Invalid';
    }
    if (!("right" in omr) || !("wrong" in omr) || !("skip" in omr)) {
        return "Invalid";
    }
    const total = omrRight+omrWrong+omrSkip;
    if(total !== 100){
        return 'Invalid'
    }
    const score = (omrRight*1) - (omrWrong * 0.5)
    return Math.round(score);

} console.log(finalScore({  right: 67, wrong: 23, skip: 10 }));