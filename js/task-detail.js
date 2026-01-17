const params = new URLSearchParams(window.location.search);
const taskId = params.get("id"); // string

const taskText = document.getElementById("task-text");
const taskStatus = document.getElementById("task-status");
const btnFinish = document.getElementById("btn-finish");
const btnReopen = document.getElementById("btn-reopen");
const btnDelete = document.getElementById("btn-delete");

fetch("http://localhost:3000/todos")
  .then(res => res.json())
  .then(data => {
    const tasks = data[0].todolist;

    const task = tasks.find(t => t.id.toString() === taskId);

    if (!task) {
      taskText.textContent = "Tâche introuvable";
      taskStatus.textContent = "";
      btnFinish.style.display = "none";
      btnReopen.style.display = "none";
      btnDelete.style.display = "none";
      return;
    }

    taskText.textContent = "Tâche : " + task.text;
    taskStatus.textContent = "Statut : " + (task.is_complete ? "Terminée" : "À faire");

    if (task.is_complete) {
      btnFinish.style.display = "none";
      btnReopen.style.display = "inline";
    } else {
      btnFinish.style.display = "inline";
      btnReopen.style.display = "none";
    }

    btnFinish.addEventListener("click", () => {
      task.is_complete = true;
      taskStatus.textContent = "Statut : Terminée";
      btnFinish.style.display = "none";
      btnReopen.style.display = "inline";
    });

    btnReopen.addEventListener("click", () => {
      task.is_complete = false;
      taskStatus.textContent = "Statut : À faire";
      btnFinish.style.display = "inline";
      btnReopen.style.display = "none";
    });

    btnDelete.addEventListener("click", () => {
      taskText.textContent = "Tâche supprimée";
      taskStatus.textContent = "";
      btnFinish.style.display = "none";
      btnReopen.style.display = "none";
      btnDelete.style.display = "none";
    });

  })
  .catch(err => console.error("Erreur :", err));
