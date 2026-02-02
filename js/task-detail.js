const urlParams = new URLSearchParams(window.location.search);
const taskId = urlParams.get("id");

fetch("http://localhost:3000/todos")
  .then(res => res.json())
  .then(data => {
    const tasks = data[0].todolist;
    const task = tasks.find(t => t.id == taskId);

    if (!task) return;

    const taskText = document.getElementById("task-text");
    const taskStatus = document.getElementById("task-status");

    taskText.textContent = task.text;
    updateStatus(taskStatus, task.done);

    document.getElementById("btn-finish").addEventListener("click", () => {
      task.done = true;
      updateStatus(taskStatus, true);
    });

    document.getElementById("btn-reopen").addEventListener("click", () => {
      task.done = false;
      updateStatus(taskStatus, false);
    });

    document.getElementById("btn-delete").addEventListener("click", () => {
      alert("Tâche supprimée !");
    });
  });

function updateStatus(el, done) {
  el.textContent = "Statut : " + (done ? "Terminée ✅" : "À faire ⏳");
  el.style.color = done ? "green" : "orange";
}
