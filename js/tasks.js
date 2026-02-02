const welcome = document.getElementById("welcome");
const prenom = localStorage.getItem("prenom");
if (prenom) {
  welcome.textContent = "Bonjour " + prenom + " 👋";
}

fetch("http://localhost:3000/todos")
  .then(response => response.json())
  .then(data => {
    const tasks = data[0].todolist;
    const taskList = document.getElementById("task-list");
    taskList.innerHTML = "";

    tasks.forEach(task => {
      const li = document.createElement("li");
      li.className = task.done ? "done" : "todo";

      const taskText = document.createElement("span");
      taskText.textContent = task.text;
      li.appendChild(taskText);

      const button = document.createElement("button");
      button.textContent = "Détails";
      button.addEventListener("click", () => {
        window.location.href = "task-detail.html?id=" + task.id;
      });

      li.appendChild(button);
      taskList.appendChild(li);
    });
  })
  .catch(error => console.error(error));
