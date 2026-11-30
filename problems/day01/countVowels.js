function countVowels(input) {

    let newInput = input.toLowerCase();
    const vowels = ['a', 'e', 'i', 'o', 'u'];
    let vowelCount = 0;
    for (let char of newInput) {
        if (vowels.includes(char)) {
            vowelCount++;
        }
    }
    return vowelCount;

}

module.exports = countVowels;