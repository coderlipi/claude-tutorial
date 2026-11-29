const { loadTasks, saveTasks } = require("./store");
const { newId, formatTask } = require("./utils");

function addTask(text) {
  if (!text) {
    console.log("Please write the task text.");
    return;
  }
  const tasks = loadTasks();
  tasks.push({ id: newId(tasks), text: text, createdAt: new Date().toISOString() });
  saveTasks(tasks);
  console.log("Added: " + text);
}

function listTasks() {
  const tasks = loadTasks();
  if (tasks.length === 0) {
    console.log("No tasks yet.");
    return;
  }
  for (const task of tasks) {
    console.log(formatTask(task));
  }
}

function removeTask(id) {
  const tasks = loadTasks();
  const remaining = tasks.filter((task) => task.id !== id);
  saveTasks(remaining);
  console.log("Removed task " + id);
}

module.exports = { addTask, listTasks, removeTask };
