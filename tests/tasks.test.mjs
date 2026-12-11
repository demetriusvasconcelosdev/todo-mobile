import test from "node:test";
import assert from "node:assert/strict";
import { completed } from "../src/domain/tasks.ts";
test("tasks rules", () =>
  assert.equal(completed([{ done: true }, { done: false }]), 1));
