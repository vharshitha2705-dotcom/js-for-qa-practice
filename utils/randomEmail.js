function generateRandomEmail(username){

    const randomNumber = Math.floor(Math.random() * 9000) + 1000;
    return username + randomNumber + '@gmail.com';
    
}

module.exports = generateRandomEmail ;