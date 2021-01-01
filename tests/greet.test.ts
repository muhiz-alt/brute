import { greet } from "../src/greet";

test("greet returns hello message", () => {
  expect(greet("World")).toBe("Hello World!");
});
