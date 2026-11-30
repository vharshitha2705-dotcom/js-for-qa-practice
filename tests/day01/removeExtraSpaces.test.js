
const removeExtraSpaces = require("../../problems/day01/removeExtraSpaces");

test("should replace multiple internal spaces with a single space", () => {
    expect(removeExtraSpaces("hello   world")).toBe("hello world");
});

test("should remove leading and trailing spaces and extra internal spaces", () => {
    expect(removeExtraSpaces("  JavaScript   is fun  ")).toBe("JavaScript is fun");
});

test("should return the same string if there are no extra spaces", () => {
    expect(removeExtraSpaces("QA Engineer")).toBe("QA Engineer");
});

test("should remove leading and trailing spaces from a numeric string", () => {
    expect(removeExtraSpaces("  12345")).toBe("12345");
});

test("should return an empty string for an empty string", () => {
    expect(removeExtraSpaces("")).toBe("");
});

test("should handle a string containing only spaces", () => {
    expect(removeExtraSpaces("     ")).toBe("");
});
