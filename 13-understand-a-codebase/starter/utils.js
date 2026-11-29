function newId(tasks) {
  return tasks.length + 1;
}

function formatTask(task) {
  return task.id + ". " + task.text + " (" + task.createdAt.slice(0, 10) + ")";
}

module.exports = { newId, formatTask };
