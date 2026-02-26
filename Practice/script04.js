function gonoVote (array){
    if(!Array.isArray(array)){
        return 'Invalid';
    }
    let count = {};
    for(let  vote  of array){
        if(count[vote]){
            count[vote]++;
        } else{
             count[vote] = 1;
        }
    }
    let value = Object.values(count);
    let maxVote = Math.max(...value);
    let minVote = Math.min(...value);
    if(maxVote===minVote){
        return 'equal';
    } else if(maxVote>=3){
        return 'true';
    } else{
        return false;
    }

}console.log(gonoVote(['ha','na','ha','na']));