
const countCharacter = require("../../problems/day01/countCharacter");

test("should count occurrences of a character in a string", () => {
    expect(countCharacter("javascript", "a")).toBe(2);
});

test("should return 0 if the character is not present", () => {
    expect(countCharacter("javascript", "z")).toBe(0);
});

test("should count repeated characters", () => {
    expect(countCharacter("success", "s")).toBe(3);
});

test("should handle uppercase characters", () => {
    expect(countCharacter("JavaScript", "J")).toBe(1);
});

test("should handle numerical strings", () => {
    expect(countCharacter("11223311", "1")).toBe(4);
});

test("should return 0 for an empty string", () => {
    expect(countCharacter("", "a")).toBe(0);
});

test("should count a single character string", () => {
    expect(countCharacter("A", "A")).toBe(1);
});
