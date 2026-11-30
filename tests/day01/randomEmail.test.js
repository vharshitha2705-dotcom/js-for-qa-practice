
const randomEmail = require("../../utils/randomEmail");

test("should generate an email with the correct domain", () => {
    const email = randomEmail("harshitha");
    expect(email).toContain("@gmail.com");
});

test("should include the provided username in the email", () => {
    const email = randomEmail("tester");
    expect(email).toMatch(/^tester\d{4}@gmail\.com$/);
});

test("should generate a valid email format", () => {
    const email = randomEmail("qa");
    expect(email).toMatch(/^[a-zA-Z0-9]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/);
});

test("should generate a 4-digit random number", () => {
    const email = randomEmail("user");
    const randomNumber = email.match(/\d{4}/);
    expect(randomNumber).not.toBeNull();
});
