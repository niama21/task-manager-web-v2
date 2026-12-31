
const test = require("node:test");
const assert = require("node:assert");

const { defaultTasks, addTask } = require("../tasks.js");

// Test 1 : ajouter une tâche
test("addTask ajoute une tâche", function () {
  const tasks = defaultTasks();

  addTask(tasks, "Préparer le TP");

  assert.strictEqual(tasks.length, 5);
  assert.strictEqual(tasks[4].title, "Préparer le TP");
});

// Test 2 : refuser un titre vide
test("addTask ignore un titre vide", function () {
  const tasks = defaultTasks();

  addTask(tasks, "   ");

  assert.strictEqual(tasks.length, 4);
});
