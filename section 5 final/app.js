function TaskManager() {
  let tasks = []; // private (closure)
function addTask(name, delay) {
    tasks.push({ name, delay });
    console.log("Task added:", name);
  }function runTasks() {
    tasks.forEach(function (task) {
      setTimeout(
        function () {
          console.log("task execute", task.name);
        }.bind(this),
        task.delay
      )
    });
  }


  return {
    addTask,
    runTasks
  };
}
// runtime usage
const manager = TaskManager();
manager.addTask("download dile", 1000);
manager.addTask("process data", 2000);
manager.addTask("upload result", 3000);

manager.runTasks();
