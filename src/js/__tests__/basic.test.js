import Validator from "../basic";

test("function returns true", () => {
  const name = "ff-444j";
  const validator = new Validator();
  validator.validateUsername(name);
  expect(validator.validateUsername(name)).toBe(true);
});


test("function returns false", () => {
  const name = "ff44844j";
  const validator = new Validator();
  validator.validateUsername(name);
  expect(validator.validateUsername(name)).toBe(false);
});
