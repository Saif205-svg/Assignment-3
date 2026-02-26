function validOtp(otp){
    const length = otp.length;
    if(typeof otp != 'string'){
        return 'Invalid';
    }
    if(length != 8){
        return false;
    }
    if(!otp.startsWith('ph-')){
        return false;
    } 
    return true;
} console.log(validOtp('ph-1234215'))