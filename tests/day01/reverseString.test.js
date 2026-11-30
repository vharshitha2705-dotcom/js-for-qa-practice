const reverseString = require("../../problems/day01/reverseString");

test("should reverse a string", () => {
    expect(reverseString("hello")).toBe("olleh");
});

test("should reverse a string with Capital Letter", () => {
    expect(reverseString("Javascript")).toBe("tpircsavaJ");
});

test("should reverse a numerical String", () => {
    expect(reverseString("12345")).toBe("54321");
});

test("should reverse an empty string", () => {
    expect(reverseString("")).toBe("");
});

test("should return the same character for a single-character string", () => {
    expect(reverseString("A")).toBe("A");
});