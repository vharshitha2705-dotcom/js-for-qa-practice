function isPalindrome(input) {

    let inputLowerCase = input.toLowerCase();
    let reverseInput = inputLowerCase.split("").reverse().join("");
    return inputLowerCase === reverseInput;

}

module.exports = isPalindrome;