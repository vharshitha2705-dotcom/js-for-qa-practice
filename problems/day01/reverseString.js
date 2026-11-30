// Model - 1
function reverseString(input) {

    let reverseString = "";
    for (let i = input.length - 1; i >= 0; i--) {
        reverseString += input.charAt(i);
    }
    return reverseString;
}

// Model - 2
function reverseStringInBuilt(input) {

    const reversed = input.split("").reverse().join("");
    return reversed;

}

module.exports = reverseString;