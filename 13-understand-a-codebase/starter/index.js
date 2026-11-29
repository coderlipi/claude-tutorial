const { addTask, listTasks, removeTask } = require("./commands");

const [command, ...rest] = process.argv.slice(2);

if (command === "add") {
  addTask(rest.join(" "));
} else if (command === "list") {
  listTasks();
} else if (command === "remove") {
  removeTask(Number(rest[0]));
} else {
  console.log("Usage: node index.js add TEXT | list | remove ID");
}
