// problem-2
function validOtp(otp) {
    //stor otp length
    let length = otp.length;
    //check otp type
    if(typeof otp !== 'string'){
        return 'Invalid';
    }

    // check startswith
    if(!otp.startsWith('ph-')){
        return false;
    }

    //check otp length
    if(length !== 8){
        return false;
    } 
    return true;
} console.log(validOtp(12345678));

