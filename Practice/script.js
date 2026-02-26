function newPrice (currentPrice, discount){
    let discountPrice = (currentPrice*discount)/100;
    let givingPrice = currentPrice - discountPrice;
    
    if(typeof currentPrice !== 'number' || typeof discount!== 'number'){
        return 'Invalid';
    } 
    return givingPrice.toFixed(3);
} console.log(newPrice('1500',20))