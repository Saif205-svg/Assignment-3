//problem-4
function gonoVote(array) {
    // check array or not array
    if(!Array.isArray(array)){
        return 'Invalid';
    }
    let count = {};
    for(let checkProperty of array){
       if(count [checkProperty]){
        count[checkProperty]++;
       } else{
        count[checkProperty] = 1;
       }
       
    }
    let values = Object.values(count)
    let maxCount = Math.max(...values);
    let minCount = Math.min(...values);
    
    if(maxCount === minCount){
        return 'equal';
    } else if(maxCount>=3){
        return true;
    } else{
        return false;
    }
} console.log(gonoVote(["ha", "ha", "ha", "na"]));
