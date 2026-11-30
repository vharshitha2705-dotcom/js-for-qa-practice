function countCharacter(input,requiredChar){

    let count = 0;
    for(let char of input){
        if(char === requiredChar){
            count++;
        }
    }
    return count;
    
}

module.exports = countCharacter;