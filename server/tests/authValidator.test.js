import test from "node:test";
import assert from "node:assert/strict";
import { loginSchema, registerSchema } from "../src/validators/authValidator.js";

test("auth schemas trim and lowercase email addresses", () => {
  const login = loginSchema.parse({
    email: "  PERSON@EXAMPLE.COM ",
    password: "password",
  });
  const registration = registerSchema.parse({
    name: " Person ",
    email: "  PERSON@EXAMPLE.COM ",
    password: "password",
  });

  assert.equal(login.email, "person@example.com");
  assert.equal(registration.email, "person@example.com");
  assert.equal(registration.name, "Person");
});
