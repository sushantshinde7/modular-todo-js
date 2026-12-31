import { test } from "node:test";
import assert from "node:assert/strict";
import {
  toggleTask,
  updateText,
  removeTask,
  filterTasks,
  countTasks,
  cleanTasks,
} from "../src/tasks/taskLogic.js";

const tasks = [
  { id: "a", text: "A", completed: false, isPinned: false },
  { id: "b", text: "B", completed: true, isPinned: false },
  { id: "c", text: "C", completed: false, isPinned: true },
];

const ids = (list) => list.map((task) => task.id);

test("toggleTask flips one field of one task", () => {
  const result = toggleTask(tasks, "a", "completed");
  assert.equal(result[0].completed, true);
  assert.equal(result[1].completed, true);
  assert.equal(tasks[0].completed, false); // original not changed
});

test("updateText changes only the matching task", () => {
  const result = updateText(tasks, "b", "New");
  assert.deepEqual(result.map((t) => t.text), ["A", "New", "C"]);
});

test("removeTask removes by id", () => {
  assert.deepEqual(ids(removeTask(tasks, "b")), ["a", "c"]);
});

test("removeTask ignores an id that is already gone", () => {
  assert.equal(removeTask(tasks, "zzz").length, 3);
});

test("filterTasks puts pinned tasks first", () => {
  assert.deepEqual(ids(filterTasks(tasks, "all")), ["c", "a", "b"]);
  assert.deepEqual(ids(tasks), ["a", "b", "c"]); // original order kept
});

test("filterTasks shows the right tasks in each tab", () => {
  assert.deepEqual(ids(filterTasks(tasks, "completed")), ["b"]);
  assert.deepEqual(ids(filterTasks(tasks, "pending")), ["c", "a"]);
  assert.deepEqual(ids(filterTasks(tasks, "pinned")), ["c"]);
});

test("countTasks counts every tab", () => {
  assert.deepEqual(countTasks(tasks), {
    all: 3,
    completed: 1,
    pending: 2,
    pinned: 1,
  });
});

test("cleanTasks drops bad items and fills missing fields", () => {
  const result = cleanTasks(
    [null, { text: 5 }, { text: "  " }, { text: "keep" }],
    () => "new-id"
  );
  assert.deepEqual(result, [
    { text: "keep", id: "new-id", completed: false, isPinned: false },
  ]);
});