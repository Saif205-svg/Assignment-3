//problem01
function newPrice(currentPrice , discount ){
    const discountPrice = (currentPrice * discount)/100;
    const finalProductPrice = currentPrice - discountPrice;

    if(typeof currentPrice !== 'number' || typeof discount !== 'number' ){
        return 'Invalid'
    }
    return finalProductPrice.toFixed(3);
} console.log(newPrice(1500,20))
