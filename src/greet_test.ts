import { strictEqual } from "node:assert/strict";
import { test } from "node:test";
import { greet } from "./greet.ts";

test("greets by name", () => {
  strictEqual(greet("Wazoo"), "Hello, Wazoo!");
});
