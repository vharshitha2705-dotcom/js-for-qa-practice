
const isPalindrome = require("../../problems/day01/isPalindrome");

test("should return true for a palindrome string", () => {
    expect(isPalindrome("racecar")).toBe(true);
});

test("should return true for a palindrome with capital letters", () => {
    expect(isPalindrome("Madam")).toBe(true);
});

test("should return true for a numerical palindrome string", () => {
    expect(isPalindrome("12321")).toBe(true);
});

test("should return true for a single character", () => {
    expect(isPalindrome("A")).toBe(true);
});

test("should return true for a single numerical character", () => {
    expect(isPalindrome("1")).toBe(true);
});

test("should return true for an empty string", () => {
    expect(isPalindrome("")).toBe(true);
});

test("should return false for a non-palindrome string", () => {
    expect(isPalindrome("hello")).toBe(false);
});
