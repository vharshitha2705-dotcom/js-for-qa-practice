
const capitalizeWords = require("../../problems/day01/capitalizeWords");

test("should capitalize the first letter of every word", () => {
    expect(capitalizeWords("hello world")).toBe("Hello World");
});

test("should capitalize the first letter of a single word", () => {
    expect(capitalizeWords("hello")).toBe("Hello");
});

test("should not change a word whose first letter is already capitalized", () => {
    expect(capitalizeWords("Level")).toBe("Level");
});

test("should return the same string if it contains only numbers", () => {
    expect(capitalizeWords("1234")).toBe("1234");
});

test("should handle multiple spaces between words", () => {
    expect(capitalizeWords("hello   world")).toBe("Hello World");
});

test("should handle leading and trailing spaces", () => {
    expect(capitalizeWords("  hello world  ")).toBe("Hello World");
});
