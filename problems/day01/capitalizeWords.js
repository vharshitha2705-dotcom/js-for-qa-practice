function capitalizeWords(input) {

    let words = input.split(" ");
    let remainingWord = "";
    let newWord = "";
    let newWords = [];
    for (let word of words) {
        if (word !== "") {
            word = word.trim();
            remainingWord = word.slice(1);
            newWord = word[0].toUpperCase() + remainingWord;
            newWords.push(newWord.trim());
        }
    }
    const newInput = newWords.join(" ");
    return newInput;

}

module.exports = capitalizeWords;