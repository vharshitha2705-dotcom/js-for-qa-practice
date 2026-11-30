function removeExtraSpaces(input) {

    let words = input.split(" ");
    let newWords = [];
    for (let word of words) {
        if (word !== "") {
            newWords.push(word.trim());
        }
    }
    let newInput = newWords.join(" ");
    return newInput;

}

module.exports = removeExtraSpaces;