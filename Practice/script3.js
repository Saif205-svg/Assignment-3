function finalScore(omr){
    //check typeOf
    if(typeof omr != 'object'){
        return 'Invalid';
    }

    if(!('right' in omr) || !('wrong' in omr) || !('skip' in omr)){
        return 'Invalid';
    }
    let omrRight = omr.right;
    let omrWrong = omr.wrong;
    let omrSkip = omr.skip;

    const total = omrRight + omrWrong+omrSkip;
    if(total !==100){
        return 'Invalid';
    }
    let score = (omrRight*1) - (omrWrong*0.5);
    return Math.round(score);
} console.log(finalScore({ right: 80, wrong: 25, skip: 0 }))