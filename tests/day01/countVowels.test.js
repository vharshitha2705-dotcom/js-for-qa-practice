
const countVowels = require("../../problems/day01/countVowels");

test("should return the correct vowel count for a lowercase string", () => {
    expect(countVowels("hello")).toBe(2);
});

test("should return the correct vowel count for a mixed-case string", () => {
    expect(countVowels("JavaScript")).toBe(3);
});

test("should return the correct count for an uppercase vowel string", () => {
    expect(countVowels("AEIOU")).toBe(5);
});

test("should return 0 for a string without vowels", () => {
    expect(countVowels("rhythm")).toBe(0);
});
